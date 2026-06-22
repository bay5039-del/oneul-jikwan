import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory, getTeam, teams } from "@/lib/data";

type PageProps = {
  params: Promise<{ teamSlug: string; categorySlug: string }>;
};

export function generateStaticParams() {
  return teams.flatMap((team) =>
    categories.map((category) => ({
      teamSlug: team.slug,
      categorySlug: category.slug
    }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { teamSlug, categorySlug } = await params;
  const team = getTeam(teamSlug);
  const category = getCategory(categorySlug);
  if (!team || !category) return {};

  return {
    title: `${team.name} ${category.title}`,
    description: `${team.city} ${team.stadium} ${category.title} 정보와 직관 준비 팁`
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { teamSlug, categorySlug } = await params;
  const team = getTeam(teamSlug);
  const category = getCategory(categorySlug);
  if (!team || !category) notFound();

  const paragraphs = team.content[category.slug];

  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-10 sm:px-6">
      <section className="py-8">
        <Link href={`/teams/${team.slug}`} className="mb-5 inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-black text-slate-600 shadow-sm">
          ← {team.name} 가이드
        </Link>
        <div className={`rounded-3xl bg-gradient-to-br ${team.color} p-6 text-white shadow-card`}>
          <p className="text-sm font-bold text-white/80">
            {team.city} · {team.stadium}
          </p>
          <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            {category.icon} {team.name}
            <br />
            {category.title}
          </h1>
        </div>
      </section>

      <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <h2 className="text-2xl font-black text-night">핵심 가이드</h2>
        <div className="mt-5 grid gap-4">
          {paragraphs.map((paragraph, index) => (
            <section key={paragraph} className="rounded-2xl bg-slate-50 p-4">
              <p className={`text-sm font-black ${team.accent}`}>TIP {index + 1}</p>
              <p className="mt-2 text-lg leading-8 text-slate-700">{paragraph}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
