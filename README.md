# oneul-jikgwan

오늘직관은 KBO 직관과 원정 준비를 위한 모바일 우선 가이드 플랫폼입니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 열면 됩니다.

## 기술

- Next.js App Router
- TypeScript
- Tailwind CSS
- 데이터베이스 없음
- 콘텐츠는 `lib/data.ts` TypeScript 객체로 관리

## 주요 URL

- `/`
- `/teams/lotte-giants`
- `/teams/nc-dinos`
- `/teams/lotte-giants/parking`
- `/teams/lotte-giants/transport`
- `/teams/lotte-giants/hotel`
- `/teams/lotte-giants/food`
- `/teams/lotte-giants/cheering`
- `/teams/lotte-giants/tips`
- `/teams/lotte-giants/return-home`
- `/teams/nc-dinos/parking`
- `/teams/nc-dinos/transport`
- `/teams/nc-dinos/hotel`
- `/teams/nc-dinos/food`
- `/teams/nc-dinos/cheering`
- `/teams/nc-dinos/tips`
- `/teams/nc-dinos/return-home`

## 배포

Vercel에서 이 저장소를 연결한 뒤 기본 설정 그대로 배포할 수 있습니다.
빌드 명령은 `npm run build`입니다.
