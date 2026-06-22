export type CategorySlug =
  | "parking"
  | "transport"
  | "hotel"
  | "food"
  | "cheering"
  | "tips"
  | "return-home";

export type TeamSlug = "lotte-giants" | "nc-dinos";

export type TransportType = "bus" | "train" | "car";

export const categories: Array<{
  slug: CategorySlug;
  title: string;
  icon: string;
}> = [
  { slug: "parking", title: "주차", icon: "🚗" },
  { slug: "transport", title: "교통", icon: "🚇" },
  { slug: "hotel", title: "숙소", icon: "🏨" },
  { slug: "food", title: "먹거리", icon: "🍗" },
  { slug: "cheering", title: "응원 문화 & 응원가", icon: "📣" },
  { slug: "tips", title: "직관 팁", icon: "👀" },
  { slug: "return-home", title: "귀가 팁", icon: "🏃" }
];

export const teams = [
  {
    slug: "lotte-giants",
    emoji: "L",
    name: "롯데 자이언츠",
    city: "부산",
    stadium: "사직야구장",
    summary: "KBO 최고의 응원 문화를 경험할 수 있는 구장",
    color: "from-red-600 to-rose-700",
    accent: "text-red-700",
    border: "border-red-100",
    content: {
      parking: [
        "사직야구장 주변은 경기 시작 2시간 전부터 빠르게 혼잡해집니다.",
        "초행이라면 대중교통을 우선 추천하고, 자차 이용 시 만차 대안을 미리 정해두세요.",
        "경기 종료 직후 출차가 지연될 수 있어 부산 여행 일정은 여유 있게 잡는 편이 좋습니다."
      ],
      transport: [
        "부산 도시철도와 시내버스를 함께 쓰면 접근이 편합니다.",
        "부산역이나 김해공항에서 바로 이동한다면 짐 보관 장소를 먼저 확인하세요.",
        "경기 종료 직후에는 역과 정류장이 붐비므로 막차 시간을 꼭 체크하세요."
      ],
      hotel: [
        "서면은 교통과 식사 선택지가 많아 원정 팬에게 무난합니다.",
        "연산, 동래 쪽은 사직야구장 접근을 중시할 때 좋습니다.",
        "해운대와 광안리는 부산 여행을 함께 즐기려는 일정에 잘 맞습니다."
      ],
      food: [
        "경기 전 구장 주변 식당은 대기가 길어질 수 있어 포장 메뉴도 좋은 선택입니다.",
        "부산 여행과 함께라면 돼지국밥, 밀면, 회, 분식 코스를 붙이기 좋습니다.",
        "여름 경기에는 물과 시원한 음료를 충분히 준비하세요."
      ],
      cheering: [
        "사직야구장은 뜨거운 응원 분위기로 유명합니다.",
        "처음 방문해도 주변 팬들을 따라가면 자연스럽게 응원에 녹아들 수 있습니다.",
        "응원석은 에너지가 강하므로 조용히 보고 싶다면 좌석 위치를 신중히 고르세요."
      ],
      tips: [
        "모바일 티켓, 보조배터리, 날씨에 맞는 옷차림을 먼저 챙기세요.",
        "응원을 크게 즐기고 싶다면 응원석 근처를, 경기 흐름을 보고 싶다면 중앙 쪽 좌석을 고려하세요.",
        "우천 가능성이 있으면 우산보다 주변 관람에 방해가 적은 우비가 편합니다."
      ],
      "return-home": [
        "승리 경기나 주말 경기는 출구와 대중교통이 한꺼번에 붐빕니다.",
        "원정 복귀라면 KTX와 고속버스 시간을 경기 전 미리 확인하세요.",
        "연장전 가능성을 고려해 너무 빠듯한 복귀 일정은 피하는 편이 좋습니다."
      ]
    }
  },
  {
    slug: "nc-dinos",
    emoji: "NC",
    name: "NC 다이노스",
    city: "창원",
    stadium: "창원NC파크",
    summary: "국내 최고 수준의 관람 환경을 가진 최신식 구장",
    color: "from-blue-700 to-sky-700",
    accent: "text-blue-700",
    border: "border-blue-100",
    content: {
      parking: [
        "창원NC파크 주변은 경기 전후 차량이 몰리므로 도착 시간을 넉넉하게 잡으세요.",
        "가족 단위 방문이라면 주차 위치와 입장 게이트 동선을 함께 확인하는 것이 좋습니다.",
        "출차 지연을 피하려면 경기 종료 직후보다 잠시 여유를 두는 방법도 있습니다."
      ],
      transport: [
        "창원 시내 이동은 버스와 택시를 함께 고려하는 편이 현실적입니다.",
        "창원중앙역, 창원역, 마산역 중 도착 지점에 따라 구장 이동 시간이 달라집니다.",
        "부산에서 당일치기로 온다면 돌아가는 교통편 시간을 먼저 고정해두세요."
      ],
      hotel: [
        "창원 중심가는 식사와 이동 선택지가 안정적입니다.",
        "마산권 숙소는 경기 전후 지역 먹거리를 함께 즐기기 좋습니다.",
        "부산 여행과 묶는 일정이라면 부산 숙박 후 창원 당일 이동도 고려할 수 있습니다."
      ],
      food: [
        "구장 근처 식당은 경기 시작 전 붐빌 수 있어 대기 시간을 감안하세요.",
        "창원NC파크는 관람 환경이 좋아 구장 내 식음료를 즐기기에도 좋습니다.",
        "마산 어시장, 아구찜, 지역 분식 등을 일정에 붙이면 원정 만족도가 올라갑니다."
      ],
      cheering: [
        "창원NC파크는 쾌적한 관람 환경과 응원이 함께 살아나는 구장입니다.",
        "팀 컬러 굿즈나 유니폼을 준비하면 사진과 응원 모두 즐기기 좋습니다.",
        "가족과 편하게 보고 싶다면 시야와 이동 편의성을 함께 고려하세요."
      ],
      tips: [
        "모바일 티켓, 보조배터리, 창원 도착지와 구장 이동 시간을 확인하세요.",
        "경기 시작 전 여유 있게 도착해 구장 분위기를 둘러보는 것을 추천합니다.",
        "여름 경기에는 더위 대비가 필요하고, 우천 예보가 있으면 우비를 준비하세요."
      ],
      "return-home": [
        "경기 종료 직후 출구와 주변 도로가 잠시 혼잡해질 수 있습니다.",
        "택시를 이용한다면 구장 바로 앞보다 조금 떨어진 지점이 수월할 수 있습니다.",
        "KTX, 시외버스, 고속버스 시간은 연장전 가능성까지 고려해 예약하세요."
      ]
    }
  }
] as const;

export const costTable: Record<
  TeamSlug,
  {
    ticket: number;
    meal: number;
    hotel: number;
    transport: Record<TransportType, Record<string, number>>;
  }
> = {
  "lotte-giants": {
    ticket: 18000,
    meal: 18000,
    hotel: 90000,
    transport: {
      bus: { 서울: 76000, 대전: 52000, 대구: 26000, 광주: 50000, 창원: 18000, 부산: 6000 },
      train: { 서울: 120000, 대전: 80000, 대구: 34000, 광주: 70000, 창원: 24000, 부산: 6000 },
      car: { 서울: 130000, 대전: 85000, 대구: 45000, 광주: 80000, 창원: 26000, 부산: 10000 }
    }
  },
  "nc-dinos": {
    ticket: 17000,
    meal: 17000,
    hotel: 85000,
    transport: {
      bus: { 서울: 72000, 대전: 48000, 대구: 30000, 광주: 52000, 창원: 6000, 부산: 18000 },
      train: { 서울: 110000, 대전: 76000, 대구: 38000, 광주: 72000, 창원: 6000, 부산: 24000 },
      car: { 서울: 120000, 대전: 80000, 대구: 48000, 광주: 82000, 창원: 10000, 부산: 26000 }
    }
  }
};

export function getTeam(slug: string) {
  return teams.find((team) => team.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
