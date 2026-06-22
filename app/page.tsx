import Link from "next/link";
import { CostCalculator } from "@/components/CostCalculator";
import { teams } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-10 sm:px-6">
      <section className="py-8 sm:py-12">
        <p className="text-sm font-black text-clay">KBO 직관과 원정 준비를 위한 가이드 플랫폼</p>
        <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight text-night sm:text-6xl">
          KBO 직관,
          <br />
          오늘직관에서 준비하세요.
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          주차, 교통, 숙소, 먹거리, 응원 문화와 귀가 팁까지 모바일에서 빠르게 확인하는 KBO 직관 가이드입니다.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {teams.map((team) => (
          <Link
            key={team.slug}
            href={`/teams/${team.slug}`}
            className={`rounded-2xl border ${team.border} bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg`}
          >
            <div className={`mb-4 inline-flex size-14 items-center justify-center rounded-full bg-gradient-to-br ${team.color} text-2xl font-black text-white`}>
              {team.emoji}
            </div>
            <h2 className="text-2xl font-black text-night">{team.name}</h2>
            <div className="mt-4 grid gap-2 text-slate-600">
              <p>📍 {team.city}</p>
              <p>🏟️ {team.stadium}</p>
              <p>⚾ {team.summary}</p>
            </div>
            <span className="mt-5 flex h-12 items-center justify-center rounded-xl bg-night px-4 text-sm font-black text-white">
              직관 가이드 보기
            </span>
          </Link>
        ))}
      </section>

      <div className="mt-6">
        <CostCalculator />
      </div>
    </main>
  );
}
