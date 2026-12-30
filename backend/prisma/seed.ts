import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient, ProgrammeStatus, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.SEED_ADMIN_EMAIL || "supriya@takshstudies.com").toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "change-me-on-first-login";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: "Supriya Gaikwad",
      email: adminEmail,
      phone: "+91 74000 32221",
      passwordHash,
      role: UserRole.admin,
      emailVerifiedAt: new Date(),
    },
  });

  const artLaw = await prisma.programme.upsert({
    where: { slug: "art-law-authentication-provenance" },
    update: {},
    create: {
      title: "Art Law, Authentication & Provenance",
      slug: "art-law-authentication-provenance",
      description:
        "This six-week intensive certificate programme offers an interdisciplinary understanding of Art Law, bringing together intellectual property, copyright, contract law, authentication, provenance, art transactions and artist estate management.",
      duration: "6 Weeks",
      fee: 2499900, // ₹24,999 in paise
      status: ProgrammeStatus.published,
      assignmentBrief:
        "Prepare a 1,500–2,000 word provenance due-diligence and legal risk memorandum evaluating a modern Indian artwork with an incomplete ownership record between 1945 and 1978.",
      lessons: {
        create: [
          {
            order: 1,
            title: "Week 1 – Foundations of Art Law",
            text: "Introduction to Art Law and the global art market; understanding copyright, intellectual property, moral rights and ownership of artworks.",
          },
          {
            order: 2,
            title: "Week 2 – Artist Representation & Legal Agreements",
            text: "Artist-gallery relationships, licensing and commission agreements, contractual rights and obligations.",
          },
          {
            order: 3,
            title: "Week 3 – Authentication & Provenance",
            text: "Artwork authentication, provenance research and documentation, authentication certificates and due diligence.",
          },
          {
            order: 4,
            title: "Week 4 – Art Transactions, Fraud & Legal Liability",
            text: "Legal aspects of buying and selling artworks, forgery, counterfeit art, misrepresentation and transaction risks.",
          },
          {
            order: 5,
            title: "Week 5 – Artist Estates & Legacy Management",
            text: "Copyright inheritance, succession, artist estates, family governance, disputes and landmark legal cases.",
          },
          {
            order: 6,
            title: "Week 6 – Indian Art Law & Practical Applications",
            text: "Indian legal framework governing art, comparative international perspectives, and practical legal documentation.",
          },
        ],
      },
    },
  });

  const artBusiness = await prisma.programme.upsert({
    where: { slug: "art-business-entrepreneurship" },
    update: {},
    create: {
      title: "Art Business & Entrepreneurship",
      slug: "art-business-entrepreneurship",
      description:
        "Learn how art is priced, sold and built into a lasting business. Dissect primary vs. secondary pricing, auction dynamics, collector psychology, and sustainable art entrepreneurship.",
      duration: "6 Weeks",
      fee: 1650000, // ₹16,500 in paise
      status: ProgrammeStatus.published,
      assignmentBrief:
        "Submit a concise business brief proposing a pricing, collector outreach, and first-year revenue model for an emerging gallery or art advisory practice in India.",
      lessons: {
        create: [
          {
            order: 1,
            title: "Anatomy of the Global & Indian Art Market",
            text: "Primary galleries vs. secondary auction houses, price discovery, waiting lists and scarcity mechanics.",
          },
          {
            order: 2,
            title: "Valuation, Guarantees & Art as an Asset",
            text: "Comparable sales, condition adjustments, auction guarantees, liquidity and estate planning.",
          },
          {
            order: 3,
            title: "Building a Lasting Art Business",
            text: "Gallery economics, art fair ROI, advisory retainers and collector relationship management.",
          },
        ],
      },
    },
  });

  console.log("Seeded:", { adminEmail, programmes: [artLaw.slug, artBusiness.slug] });
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
