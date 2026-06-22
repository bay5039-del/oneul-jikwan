"use client";

import { useMemo, useState } from "react";
import { costTable, teams, type TeamSlug, type TransportType } from "@/lib/data";

const regions = ["서울", "대전", "대구", "광주", "창원", "부산"];
const transportLabels: Record<TransportType, string> = {
  bus: "고속버스",
  train: "기차",
  car: "자가용"
};

function formatWon(value: number) {
  return `${Math.round(value).toLocaleString("ko-KR")}원`;
}

export function CostCalculator() {
  const [from, setFrom] = useState("서울");
  const [teamSlug, setTeamSlug] = useState<TeamSlug>("lotte-giants");
  const [people, setPeople] = useState(2);
  const [transport, setTransport] = useState<TransportType>("bus");
  const [stay, setStay] = useState(false);

  const costs = useMemo(() => {
    const table = costTable[teamSlug];
    const safePeople = Math.max(1, people);
    const transportCost =
      transport === "car"
        ? table.transport[transport][from]
        : table.transport[transport][from] * safePeople;
    const hotelCost = stay ? table.hotel * Math.ceil(safePeople / 2) : 0;
    const ticketCost = table.ticket * safePeople;
    const mealCost = table.meal * safePeople;

    return {
      transportCost,
      hotelCost,
      ticketCost,
      mealCost,
      total: transportCost + hotelCost + ticketCost + mealCost
    };
  }, [from, people, stay, teamSlug, transport]);

  return (
    <section className="rounded-2xl border border-green-900/10 bg-white p-5 shadow-card">
      <div className="mb-5">
        <p className="text-sm font-black text-clay">원정 비용 계산기</p>
        <h2 className="mt-1 text-2xl font-black text-night">대략 얼마 들지 먼저 계산해보세요</h2>
      </div>

      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          출발 지역
          <select className="h-12 rounded-xl border border-slate-200 bg-white px-3 text-base" value={from} onChange={(event) => setFrom(event.target.value)}>
            {regions.map((region) => (
              <option key={region}>{region}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-700">
          도착 팀
          <select className="h-12 rounded-xl border border-slate-200 bg-white px-3 text-base" value={teamSlug} onChange={(event) => setTeamSlug(event.target.value as TeamSlug)}>
            {teams.map((team) => (
              <option key={team.slug} value={team.slug}>
                {team.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-700">
          인원
          <input className="h-12 rounded-xl border border-slate-200 bg-white px-3 text-base" min={1} max={12} type="number" value={people} onChange={(event) => setPeople(Number(event.target.value))} />
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-700">
          교통수단
          <select className="h-12 rounded-xl border border-slate-200 bg-white px-3 text-base" value={transport} onChange={(event) => setTransport(event.target.value as TransportType)}>
            {Object.entries(transportLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-slate-700">
          <input className="size-5 accent-green-700" type="checkbox" checked={stay} onChange={(event) => setStay(event.target.checked)} />
          숙박 여부
        </label>
      </div>

      <div className="mt-5 grid gap-2 rounded-2xl bg-slate-50 p-4">
        <CostRow label="예상 교통비" value={costs.transportCost} />
        <CostRow label="예상 숙박비" value={costs.hotelCost} />
        <CostRow label="예상 티켓비" value={costs.ticketCost} />
        <CostRow label="예상 식비" value={costs.mealCost} />
        <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-3 text-lg font-black text-night">
          <span>예상 총 비용</span>
          <strong>{formatWon(costs.total)}</strong>
        </div>
      </div>

      <p className="mt-4 text-xs leading-5 text-slate-500">
        ※ 예상 비용이며 실제 금액은 시기와 예약 상황에 따라 달라질 수 있습니다.
      </p>
    </section>
  );
}

function CostRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm text-slate-700">
      <span>{label}</span>
      <strong className="text-night">{formatWon(value)}</strong>
    </div>
  );
}
