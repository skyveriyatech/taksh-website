"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Plus, Archive, Globe, Trash2, AlertCircle, Loader2 } from "lucide-react";
import { takshApi, ApiProgramme, formatPaiseINR } from "@/lib/api";

export default function AdminProgrammesPage() {
  const [programmes, setProgrammes] = useState<ApiProgramme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showNew, setShowNew] = useState(false);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("6 Weeks");
  const [feeRupees, setFeeRupees] = useState("24999");
  const [brief, setBrief] = useState("");

  const [lessonProgId, setLessonProgId] = useState<string | null>(null);
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonText, setLessonText] = useState("");
  const [lessonVideo, setLessonVideo] = useState("");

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

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const feePaise = Math.round(Number(feeRupees) * 100);
      await takshApi.adminCreateProgramme({
        title: title.trim(),
        slug: slug.trim().toLowerCase(),
        description: description.trim(),
        duration: duration.trim(),
        fee: feePaise,
        status: "draft",
        assignmentBrief: brief.trim() || null,
      });
      setShowNew(false);
      setTitle("");
      setSlug("");
      setDescription("");
      setBrief("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create programme.");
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

  const handleAddLesson = async (prog: ApiProgramme, e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const nextOrder = (prog.lessons?.length || 0) + 1;
      await takshApi.adminAddLesson(prog.id, {
        title: lessonTitle.trim(),
        order: nextOrder,
        text: lessonText.trim() || null,
        videoLink: lessonVideo.trim() || null,
      });
      setLessonTitle("");
      setLessonText("");
      setLessonVideo("");
      setLessonProgId(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add lesson.");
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
            <button type="submit" className="btn btn-green">
              Save draft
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
              </div>
              <div className="flex flex-wrap gap-2">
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
                  onClick={() =>
                    setLessonProgId(lessonProgId === p.id ? null : p.id)
                  }
                  className="inline-flex items-center gap-1.5 rounded border border-border bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add lesson
                </button>
              </div>
            </div>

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
                <button type="submit" className="btn btn-green">
                  Save lesson
                </button>
              </form>
            )}

            {(p.lessons || []).length > 0 && (
              <ul className="mt-4 divide-y divide-border border-t border-border pt-2">
                {(p.lessons || []).map((l) => (
                  <li
                    key={l.id}
                    className="flex items-center justify-between gap-4 py-2.5 text-sm"
                  >
                    <span className="text-ink">
                      <span className="mr-2 font-mono text-xs text-ink-muted">
                        #{l.order}
                      </span>
                      {l.title}
                    </span>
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
