"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Plus,
  Archive,
  Globe,
  Trash2,
  Pencil,
  AlertCircle,
  Loader2,
  Paperclip,
  UploadCloud,
} from "lucide-react";
import { takshApi, ApiLesson, ApiProgramme, formatPaiseINR } from "@/lib/api";

function toDateInput(iso?: string | null): string {
  if (!iso) return "";
  return iso.slice(0, 10);
}

function toIsoDate(dateStr: string): string | null {
  if (!dateStr.trim()) return null;
  return new Date(`${dateStr}T00:00:00.000Z`).toISOString();
}

export default function AdminProgrammesPage() {
  const [programmes, setProgrammes] = useState<ApiProgramme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Create programme state
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("6 Weeks");
  const [startDate, setStartDate] = useState("");
  const [feeRupees, setFeeRupees] = useState("24999");
  const [brief, setBrief] = useState("");
  const [dueDate, setDueDate] = useState("");

  // Edit programme state
  const [editingProgId, setEditingProgId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSlug, setEditSlug] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDuration, setEditDuration] = useState("");
  const [editStartDate, setEditStartDate] = useState("");
  const [editFeeRupees, setEditFeeRupees] = useState("");
  const [editStatus, setEditStatus] = useState<"draft" | "published" | "archived">("draft");
  const [editBrief, setEditBrief] = useState("");
  const [editDueDate, setEditDueDate] = useState("");

  // Add lesson state
  const [lessonProgId, setLessonProgId] = useState<string | null>(null);
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonText, setLessonText] = useState("");
  const [lessonVideo, setLessonVideo] = useState("");
  const [lessonFile, setLessonFile] = useState<File | null>(null);

  // Edit lesson state
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [editLessonTitle, setEditLessonTitle] = useState("");
  const [editLessonOrder, setEditLessonOrder] = useState("1");
  const [editLessonText, setEditLessonText] = useState("");
  const [editLessonVideo, setEditLessonVideo] = useState("");
  const [editLessonFileKey, setEditLessonFileKey] = useState<string | null>(null);
  const [editLessonFile, setEditLessonFile] = useState<File | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await takshApi.adminListProgrammes();
      setProgrammes(res.programmes);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load programmes. Ensure you are logged in as admin."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const startEditProgramme = (p: ApiProgramme) => {
    if (editingProgId === p.id) {
      setEditingProgId(null);
      return;
    }
    setEditingProgId(p.id);
    setEditTitle(p.title);
    setEditSlug(p.slug);
    setEditDescription(p.description);
    setEditDuration(p.duration);
    setEditStartDate(toDateInput(p.startDate));
    setEditFeeRupees(String(Math.round(p.fee / 100)));
    setEditStatus(p.status);
    setEditBrief(p.assignmentBrief || "");
    setEditDueDate(toDateInput(p.assignmentDueDate));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const feePaise = Math.round(Number(feeRupees) * 100);
      await takshApi.adminCreateProgramme({
        title: title.trim(),
        slug: slug.trim().toLowerCase(),
        description: description.trim(),
        duration: duration.trim(),
        startDate: toIsoDate(startDate),
        fee: feePaise,
        status: "draft",
        assignmentBrief: brief.trim() || null,
        assignmentDueDate: toIsoDate(dueDate),
      });
      setShowNew(false);
      setTitle("");
      setSlug("");
      setDescription("");
      setStartDate("");
      setBrief("");
      setDueDate("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create programme.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateProgramme = async (id: string, e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const feePaise = Math.round(Number(editFeeRupees) * 100);
      await takshApi.adminUpdateProgramme(id, {
        title: editTitle.trim(),
        slug: editSlug.trim().toLowerCase(),
        description: editDescription.trim(),
        duration: editDuration.trim(),
        startDate: toIsoDate(editStartDate),
        fee: feePaise,
        status: editStatus,
        assignmentBrief: editBrief.trim() || null,
        assignmentDueDate: toIsoDate(editDueDate),
      });
      setEditingProgId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update programme.");
    } finally {
      setSaving(false);
    }
  };

  const setStatus = async (id: string, status: "draft" | "published" | "archived") => {
    setError("");
    try {
      await takshApi.adminUpdateProgramme(id, { status });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status.");
    }
  };

  const uploadFileIfNeeded = async (file: File | null): Promise<string | undefined> => {
    if (!file) return undefined;
    const form = new FormData();
    form.append("file", file);
    const res = await takshApi.adminUploadLessonFile(form);
    return res.fileKey;
  };

  const handleAddLesson = async (prog: ApiProgramme, e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const uploadedKey = await uploadFileIfNeeded(lessonFile);
      const nextOrder = (prog.lessons?.length || 0) + 1;
      await takshApi.adminAddLesson(prog.id, {
        title: lessonTitle.trim(),
        order: nextOrder,
        text: lessonText.trim() || null,
        videoLink: lessonVideo.trim() || null,
        fileKey: uploadedKey ?? null,
      });
      setLessonTitle("");
      setLessonText("");
      setLessonVideo("");
      setLessonFile(null);
      setLessonProgId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add lesson.");
    } finally {
      setSaving(false);
    }
  };

  const startEditLesson = (l: ApiLesson) => {
    if (editingLessonId === l.id) {
      setEditingLessonId(null);
      return;
    }
    setEditingLessonId(l.id);
    setEditLessonTitle(l.title);
    setEditLessonOrder(String(l.order));
    setEditLessonText(l.text || "");
    setEditLessonVideo(l.videoLink || "");
    setEditLessonFileKey(l.fileKey ?? null);
    setEditLessonFile(null);
  };

  const handleUpdateLesson = async (lessonId: string, e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const uploadedKey = await uploadFileIfNeeded(editLessonFile);
      await takshApi.adminUpdateLesson(lessonId, {
        title: editLessonTitle.trim(),
        order: Number(editLessonOrder) || 1,
        text: editLessonText.trim() || null,
        videoLink: editLessonVideo.trim() || null,
        fileKey: uploadedKey !== undefined ? uploadedKey : editLessonFileKey,
      });
      setEditingLessonId(null);
      setEditLessonFile(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update lesson.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-ink-muted">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading programmes...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl text-ink">Programmes</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Add, edit, publish, or archive programmes and manage their lessons and final assignment.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowNew((v) => !v)}
          className="btn btn-green"
        >
          <Plus className="h-4 w-4" />
          New programme
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {showNew && (
        <form
          onSubmit={handleCreate}
          className="space-y-4 rounded-lg border border-border bg-white p-6"
        >
          <h3 className="font-display text-xl text-ink">Create programme</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-ink">Title</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Slug</label>
              <input
                required
                placeholder="art-law-authentication"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Duration</label>
              <input
                required
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Fee (INR)</label>
              <input
                required
                type="number"
                min={0}
                value={feeRupees}
                onChange={(e) => setFeeRupees(e.target.value)}
                className="field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Start date (optional)</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Assignment due date (optional)</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="field"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">Description</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Final assignment brief (optional)
            </label>
            <textarea
              rows={2}
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              className="field"
            />
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="btn btn-green">
              {saving ? "Saving..." : "Save draft"}
            </button>
            <button
              type="button"
              onClick={() => setShowNew(false)}
              className="btn btn-line"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {programmes.map((p) => (
          <div key={p.id} className="rounded-lg border border-border bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-display text-2xl text-ink">{p.title}</h3>
                  <span className="rounded border border-border bg-cream px-2 py-0.5 text-[11px] font-semibold uppercase text-ink">
                    {p.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-muted">
                  /{p.slug} · {p.duration} · {formatPaiseINR(p.fee)} ·{" "}
                  {p._count?.enrolments || 0} enrolments
                </p>
                <p className="mt-3 max-w-3xl text-sm text-ink-muted">{p.description}</p>
                {p.assignmentBrief && (
                  <p className="mt-2 max-w-3xl text-xs text-ink-muted">
                    <strong className="text-ink">Assignment brief:</strong> {p.assignmentBrief}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => startEditProgramme(p)}
                  className="inline-flex items-center gap-1.5 rounded border border-border bg-cream px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                {p.status !== "published" && (
                  <button
                    type="button"
                    onClick={() => setStatus(p.id, "published")}
                    className="inline-flex items-center gap-1.5 rounded border border-border bg-cream px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Publish
                  </button>
                )}
                {p.status !== "archived" && (
                  <button
                    type="button"
                    onClick={() => setStatus(p.id, "archived")}
                    className="inline-flex items-center gap-1.5 rounded border border-border bg-cream px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand"
                  >
                    <Archive className="h-3.5 w-3.5" />
                    Archive
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setLessonProgId(lessonProgId === p.id ? null : p.id);
                    setLessonFile(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded border border-border bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add lesson
                </button>
              </div>
            </div>

            {editingProgId === p.id && (
              <form
                onSubmit={(e) => handleUpdateProgramme(p.id, e)}
                className="mt-4 space-y-4 rounded-md border border-border bg-cream p-5"
              >
                <h4 className="font-display text-lg text-ink">Edit programme</h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-ink">Title</label>
                    <input
                      required
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">Slug</label>
                    <input
                      required
                      value={editSlug}
                      onChange={(e) => setEditSlug(e.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">Duration</label>
                    <input
                      required
                      value={editDuration}
                      onChange={(e) => setEditDuration(e.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">Fee (INR)</label>
                    <input
                      required
                      type="number"
                      min={0}
                      value={editFeeRupees}
                      onChange={(e) => setEditFeeRupees(e.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">Status</label>
                    <select
                      value={editStatus}
                      onChange={(e) =>
                        setEditStatus(e.target.value as "draft" | "published" | "archived")
                      }
                      className="field"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">Start date</label>
                    <input
                      type="date"
                      value={editStartDate}
                      onChange={(e) => setEditStartDate(e.target.value)}
                      className="field"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink">Description</label>
                  <textarea
                    required
                    rows={3}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="field"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Final assignment brief
                    </label>
                    <textarea
                      rows={2}
                      value={editBrief}
                      onChange={(e) => setEditBrief(e.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Assignment due date
                    </label>
                    <input
                      type="date"
                      value={editDueDate}
                      onChange={(e) => setEditDueDate(e.target.value)}
                      className="field"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={saving} className="btn btn-green">
                    {saving ? "Saving..." : "Save changes"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProgId(null)}
                    className="btn btn-line"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {lessonProgId === p.id && (
              <form
                onSubmit={(e) => handleAddLesson(p, e)}
                className="mt-4 space-y-3 rounded-md border border-border bg-cream p-4"
              >
                <input
                  required
                  placeholder="Lesson title"
                  value={lessonTitle}
                  onChange={(e) => setLessonTitle(e.target.value)}
                  className="field"
                />
                <input
                  placeholder="Video link (optional)"
                  value={lessonVideo}
                  onChange={(e) => setLessonVideo(e.target.value)}
                  className="field"
                />
                <textarea
                  rows={2}
                  placeholder="Lesson summary / notes (optional)"
                  value={lessonText}
                  onChange={(e) => setLessonText(e.target.value)}
                  className="field"
                />
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <UploadCloud className="h-3.5 w-3.5" />
                    Attach file (optional · PDF, DOC, DOCX, PPT, PPTX, TXT, PNG, JPG · max 25 MB)
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.png,.jpg,.jpeg"
                    onChange={(e) => setLessonFile(e.target.files?.[0] || null)}
                    className="mt-1.5 block w-full text-xs text-ink-muted file:mr-3 file:border file:border-border file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-ink"
                  />
                </div>
                <div className="flex gap-2">
                  <button type="submit" disabled={saving} className="btn btn-green">
                    {saving ? "Saving..." : "Save lesson"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLessonProgId(null)}
                    className="btn btn-line"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {(p.lessons || []).length > 0 && (
              <ul className="mt-4 divide-y divide-border border-t border-border pt-2">
                {(p.lessons || []).map((l) => (
                  <li key={l.id} className="py-2.5 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <span className="text-ink">
                          <span className="mr-2 font-mono text-xs text-ink-muted">
                            #{l.order}
                          </span>
                          {l.title}
                        </span>
                        {l.fileUrl && (
                          <a
                            href={l.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="ml-3 inline-flex items-center gap-1 text-xs font-medium text-ink-muted underline hover:text-ink"
                          >
                            <Paperclip className="h-3 w-3" />
                            File
                          </a>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => startEditLesson(l)}
                          className="rounded p-1 text-ink-muted hover:text-ink"
                          aria-label="Edit lesson"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await takshApi.adminDeleteLesson(l.id);
                            await load();
                          }}
                          className="rounded p-1 text-ink-muted hover:text-rose-700"
                          aria-label="Delete lesson"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {editingLessonId === l.id && (
                      <form
                        onSubmit={(e) => handleUpdateLesson(l.id, e)}
                        className="mt-3 space-y-3 rounded-md border border-border bg-cream p-4"
                      >
                        <div className="grid gap-3 sm:grid-cols-4">
                          <input
                            required
                            placeholder="Lesson title"
                            value={editLessonTitle}
                            onChange={(e) => setEditLessonTitle(e.target.value)}
                            className="field sm:col-span-3"
                          />
                          <input
                            required
                            type="number"
                            min={1}
                            placeholder="Order"
                            value={editLessonOrder}
                            onChange={(e) => setEditLessonOrder(e.target.value)}
                            className="field"
                          />
                        </div>
                        <input
                          placeholder="Video link (optional)"
                          value={editLessonVideo}
                          onChange={(e) => setEditLessonVideo(e.target.value)}
                          className="field"
                        />
                        <textarea
                          rows={2}
                          placeholder="Lesson summary / notes (optional)"
                          value={editLessonText}
                          onChange={(e) => setEditLessonText(e.target.value)}
                          className="field"
                        />
                        <div>
                          <label className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                            <UploadCloud className="h-3.5 w-3.5" />
                            Replace attached file (optional)
                          </label>
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.png,.jpg,.jpeg"
                            onChange={(e) => setEditLessonFile(e.target.files?.[0] || null)}
                            className="mt-1.5 block w-full text-xs text-ink-muted file:mr-3 file:border file:border-border file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-ink"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button type="submit" disabled={saving} className="btn btn-green">
                            {saving ? "Saving..." : "Save lesson"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingLessonId(null)}
                            className="btn btn-line"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
