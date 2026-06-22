import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getTeam, teams } from "@/lib/data";

type PageProps = {
  params: Promise<{ teamSlug: string }>;
};

export function generateStaticParams() {
  return teams.map((team) => ({ teamSlug: team.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { teamSlug } = await params;
  const team = getTeam(teamSlug);
  if (!team) return {};

  return {
    title: `${team.name} 직관 가이드`,
    description: `${team.city} ${team.stadium} 방문자를 위한 주차, 교통, 숙소, 먹거리, 응원 문화 가이드`
  };
}

export default async function TeamPage({ params }: PageProps) {
  const { teamSlug } = await params;
  const team = getTeam(teamSlug);
  if (!team) notFound();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-10 sm:px-6">
      <section className="py-8">
        <Link href="/" className="mb-5 inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-black text-slate-600 shadow-sm">
          ← 팀 선택으로
        </Link>
        <div className={`rounded-3xl bg-gradient-to-br ${team.color} p-6 text-white shadow-card`}>
          <div className="text-5xl">{team.emoji}</div>
          <h1 className="mt-4 text-4xl font-black tracking-tight">{team.name}</h1>
          <div className="mt-4 grid gap-2 text-white/90">
            <p>📍 {team.city}</p>
            <p>🏟️ {team.stadium}</p>
            <p>⚾ {team.summary}</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-black text-night">직관 준비 메뉴</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/teams/${team.slug}/${category.slug}`}
              className="flex min-h-24 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
            >
              <span className="text-3xl">{category.icon}</span>
              <strong className="text-lg text-night">{category.title}</strong>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
