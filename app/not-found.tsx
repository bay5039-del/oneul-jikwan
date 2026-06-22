import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto grid min-h-[60vh] w-full max-w-3xl place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-black text-clay">404</p>
        <h1 className="mt-2 text-3xl font-black text-night">페이지를 찾을 수 없습니다</h1>
        <p className="mt-3 text-slate-600">오늘직관 메인에서 팀을 다시 선택해주세요.</p>
        <Link href="/" className="mt-6 inline-flex h-12 items-center rounded-xl bg-night px-5 text-sm font-black text-white">
          메인으로 가기
        </Link>
      </div>
    </main>
  );
}
