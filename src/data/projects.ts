import { z } from "zod";

/**
 * Project interface defined with Zod for runtime validation
 * Following Constitution Principle IV: Strict Validation & Type Safety
 */
export const ProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  origin: z.string().optional(),
  brandSignal: z.string().optional(),
  productFlow: z.array(z.string()).optional(),
  keyDecisions: z.array(z.string()).optional(),
  proofSignals: z.array(z.string()).optional(),
  description: z.string(), // Markdown supported
  techStack: z.array(z.string()),
  liveUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
  imageUrl: z.string(),
  accentColor: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/), // Hex color validation
  year: z.string().optional(),
  status: z.string().optional(),
  focus: z.string().optional(),
  videoUrl: z.string().optional(),
});

export type Project = z.infer<typeof ProjectSchema>;

const featuredOrder = [
  "assetdesk",
  "lol-roughcut-studio",
  "minions-bid",
  "minion-forge",
  "Synapso.dev",
  "threads-autoposter",
  "persona-style",
  "ai-doc-agent",
  "youtube-notebooklm-platform",
];

const rawProjects: Project[] = [
  {
    id: "assetdesk",
    title: "AssetDesk",
    summary:
      "IT 문의 티켓과 장비·SaaS 라이선스를 한 흐름으로 관리하는 사내 IT 운영 플랫폼.",
    origin:
      "문의는 메신저에, 자산 대장은 엑셀에 흩어져 있으면 담당자가 장비 이력을 매번 찾아야 합니다. 퇴사자의 장비와 유료 계정 회수도 놓치기 쉽습니다. AssetDesk는 티켓, 자산, 임직원 정보를 연결해 이 문제를 풉니다.",
    brandSignal:
      "티켓 처리와 자산 회수를 따로 두지 않고, 퇴사 티켓 하나로 장비와 라이선스 회수까지 이어지게 한 업무용 서비스입니다.",
    productFlow: [
      "임직원이 보유 장비를 연결해 문의를 등록",
      "우선순위와 영업시간에 따라 처리 기한을 계산",
      "담당자가 칸반 보드에서 처리하고 장비와 라이선스를 지급·회수",
      "퇴사 티켓을 만들면 회수할 항목을 체크리스트로 생성",
    ],
    keyDecisions: [
      "행 잠금과 DB 유니크 조건을 함께 적용해, 한 장비가 두 사람에게 지급되지 않도록 설계",
      "주말·공휴일과 사용자 회신을 기다린 시간은 SLA에서 제외하고, 최우선 장애는 24시간 기준으로 계산",
      "회수 체크리스트가 끝나지 않으면 퇴사 티켓을 완료할 수 없도록 제한",
    ],
    proofSignals: [
      "권한, 자산, SLA, 퇴사 처리 등 백엔드 테스트 23개 통과",
      "CI에서 PostgreSQL 마이그레이션 적용과 되돌리기 검사",
      "임직원, IT 담당자, 관리자 역할별 화면과 권한 분리",
    ],
    description: `# AssetDesk

## 주요 기능

- **헬프데스크:** 티켓 등록, 칸반 보드, 담당자 전용 내부 메모, 만족도 평가
- **자산 관리:** 장비 지급·회수 이력, QR 라벨, CSV 내보내기, SaaS 라이선스 좌석 관리
- **운영 관리:** 대시보드, 실시간 알림, SLA·공휴일 설정, 변경 전후를 비교하는 감사 로그

## 중복 지급을 막는 방법

두 담당자가 같은 장비를 동시에 지급할 수 있습니다. 장비 행을 잠근 상태에서 처리하고, 반납되지 않은 지급 기록은 장비마다 하나만 남도록 DB 조건을 추가했습니다.

## 공정한 처리 시간

처리 기한은 평일 업무시간을 기준으로 계산합니다. 사용자의 답을 기다리는 동안에는 시간이 멈추고, 답이 오면 다시 흐릅니다.

## 다음 단계

AI 문서 검색을 위한 pgvector 저장 구조를 준비했습니다. 검색과 답변 생성은 아직 구현 전입니다.

## 작업 방식

AI 코딩 도구를 활용해 구현했습니다. 저는 해결할 문제와 기능의 우선순위를 정하고, 결과를 직접 사용하며 개선 방향을 결정했습니다.
`,
    techStack: [
      "React 19",
      "TypeScript",
      "TanStack Query",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/tuosm9390/assetdesk",
    imageUrl: "/images/project-assetdesk.webp",
    accentColor: "#4f39f6",
    year: "2026",
    status: "active",
  },
  {
    id: "lol-roughcut-studio",
    title: "LoL RoughCut Studio",
    summary:
      "롤 녹화 영상에서 주요 장면을 찾아 하이라이트 영상과 썸네일까지 만드는 편집 도구.",
    origin:
      "긴 게임 녹화에서 쓸 장면을 찾고 자르는 일은 반복적입니다. 하이라이트의 기준도 한타, 오브젝트, 대화처럼 다양합니다. 그래서 정답 하나를 고르는 대신, 여러 신호로 초안을 만들고 사람이 고치는 방식을 택했습니다.",
    brandSignal:
      "자동 편집에서 끝나지 않고, 사람이 컷을 고르고 다듬어 완성 영상까지 만들 수 있는 데스크톱·웹 편집기입니다.",
    productFlow: [
      "녹화 영상을 넣으면 화면과 소리를 분석",
      "킬, 한타, 오브젝트, 소리가 커진 구간으로 컷 초안을 생성",
      "컷 목록과 타임라인에서 고르고 다듬기",
      "자막, 음악, 전환 효과를 넣어 MP4와 썸네일로 내보내기",
    ],
    keyDecisions: [
      "외부 API 없이 화면과 소리만으로 초안을 만들고, Riot API와 Gemini 분석은 데스크톱의 선택 기능으로 분리",
      "개인 화면 영상에서 K/D/A를 읽었다면 색으로 추측한 킬은 사용하지 않음",
      "데스크톱과 웹이 화면과 판단 로직을 공유하고, 영상 처리만 FFmpeg와 WebCodecs로 분리",
      "웹 버전은 영상을 서버로 보내지 않고 브라우저에서 분석",
    ],
    proofSignals: [
      "CI에서 테스트 459개 통과, 5개 제외 (2026년 12월 31일 기준)",
      "합성 영상을 실제 FFmpeg로 처리하는 통합 테스트 포함",
      "데스크톱 앱과 설치 없이 쓰는 웹 버전을 한 저장소에서 빌드",
    ],
    description: `# LoL RoughCut Studio

## 주요 기능

- **자동 초안:** 경기 구간을 나누고 킬, 한타, 오브젝트 장면을 찾아 컷으로 구성
- **편집:** 트림, 분할, 병합, 배속, 실행 취소를 지원하는 타임라인
- **완성:** 장면 자막, 배경음악, 효과음, 전환 효과, 밴픽 화면, 썸네일 제작

## 문제 해결: 작은 게임 숫자 읽기

초기 시험에서 범용 OCR은 게임 숫자 14개 중 약 11개만 맞혀 목표인 98%에 못 미쳤습니다. 게임 글꼴에 맞춘 분류기로 바꾼 뒤, 스크린샷 7장의 점수, K/D/A, 시간을 모두 맞혔습니다.

이 결과는 초기 시제품의 소규모 시험 기준이며, 현재 제품 전체의 정확도를 뜻하지 않습니다.

## 오디오 싱크

편집 시간을 소수가 아닌 정수 프레임 기반으로 계산합니다. 긴 영상에서도 반올림 오차가 쌓이지 않게 하기 위한 선택입니다.

## 한계

한국어 클라이언트와 기본 HUD 크기를 기준으로 인식합니다. 웹 버전은 최신 Chrome과 Edge를 지원합니다.

## 작업 방식

AI 코딩 도구를 활용해 구현했습니다. 저는 해결할 문제와 기능의 우선순위를 정하고, 결과를 직접 사용하며 개선 방향을 결정했습니다.
`,
    techStack: [
      "Electron",
      "React 19",
      "TypeScript",
      "Konva",
      "Zustand",
      "FFmpeg",
      "WebCodecs",
      "Tesseract.js",
      "Gemini API",
    ],
    liveUrl: "https://lol-roughcut-studio.tuosm123.workers.dev",
    imageUrl: "/images/project-lol-roughcut-studio.webp",
    accentColor: "#f59e0b",
    year: "2026",
    status: "active",
  },
  {
    id: "minion-forge",
    title: "협곡 졸병 대장간",
    summary: "다섯 캐릭터의 무기를 강화하며 주간 순위를 겨루는 웹 게임.",
    origin:
      "확률 강화의 긴장감에 시즌 순위, 칭호, 도감, 꾸미기를 더했습니다. 공개 후에도 공지, 밸런스, 모바일 화면을 계속 개선하고 있습니다.",
    brandSignal:
      "공개 후 실제 참가자의 플레이를 바탕으로 밸런스와 화면을 고쳐 가는 운영형 웹 게임입니다.",
    productFlow: [
      "닉네임과 PIN으로 참가하거나 순위 없이 연습",
      "골드와 조각으로 무기를 강화하거나 판매",
      "최고 기록을 주간 순위에 반영",
      "매주 월요일 0시에 새 시즌 시작",
    ],
    keyDecisions: [
      "순위전의 강화 결과와 점수는 서버가 계산",
      "직전 요청이 다시 도착하면 강화를 반복하지 않고 저장된 결과를 반환",
      "서버와 화면이 같은 규칙 파일을 사용해 안내된 확률과 실제 확률을 일치",
      "무료 서버 한도를 고려해 10연속 강화를 요청 한 번으로 처리",
    ],
    proofSignals: [
      "순위전 참가자 25명 (2026년 12월 30일 공개, 2027년 1월 1일 집계)",
      "강화 시도 8만 8천 회 이상 (같은 날 공개 순위 기준 최소값)",
      "참가자 11명이 한 무기 이상 +30 달성",
    ],
    description: `# 협곡 졸병 대장간

## 주요 기능

- **강화:** 단계마다 성공, 유지, 하락, 파괴 확률을 화면에 공개
- **경쟁:** 무기별 순위와 다섯 무기 합산 순위, 주간 시즌
- **수집:** 무기 도감, 칭호, 무기 빛깔과 배경 꾸미기

## 결과를 믿을 수 있게

순위전에서는 브라우저가 아닌 서버가 강화 결과를 정합니다. 네트워크 문제로 같은 요청이 다시 도착해도 골드가 두 번 빠지거나 강화가 반복되지 않도록, 요청 번호를 확인하고 저장된 결과를 돌려줍니다.

## 운영하며 개선한 점

- **밸런스:** 상위권에 골드가 쌓이지 않도록 +25 이상의 강화 비용을 30% 올리고 판매가를 낮췄습니다. 2027년 1월 4일 시즌부터 적용됩니다.
- **모바일:** 세로 화면에서 최고 강화 단계가 보이지 않던 문제를 고치고, 재발을 막는 테스트를 추가했습니다.
- **서버 한도:** 하루 사용량을 넘으면 빈 화면 대신 안내를 보여줍니다.

## 작업 방식

AI 코딩 도구를 활용해 구현했습니다. 저는 해결할 문제와 기능의 우선순위를 정하고, 결과를 직접 사용하며 개선 방향을 결정했습니다.
`,
    techStack: ["JavaScript", "Cloudflare Workers", "Durable Objects", "SQLite"],
    liveUrl: "https://minion-forge.pages.dev",
    imageUrl: "/images/project-minion-forge.webp",
    accentColor: "#2b6cb0",
    year: "2026",
    status: "production",
  },
  {
    id: "Synapso.dev",
    title: "Synapso.dev",
    summary:
      "PRD와 GitHub 활동을 AI가 교차 분석해 프로젝트 진행률, drift, blocker, risk를 추적하는 Project Memory SaaS.",
    origin:
      "커밋과 이슈에는 프로젝트의 실제 변화가 남지만, 계획 대비 어디까지 왔고 무엇이 틀어졌는지는 매번 따로 정리해야 했습니다. 그 상태 점검을 AI가 대신 하도록 만들었습니다.",
    brandSignal:
      "블로그 자동 생성기에서 Project Memory로 피벗하며, 기존 인증·GitHub 연동·결제 인프라를 유지한 채 핵심 가치 제안을 프로젝트 상태 추적으로 바꾼 SaaS입니다.",
    productFlow: [
      "프로젝트와 PRD를 등록하고 선택적으로 GitHub 저장소를 연결",
      "최근 커밋 Diff, PR, 이슈 맥락을 수집해 불필요한 파일을 필터링",
      "Gemini Structured Output으로 진행률, drift, blocker, risk를 분석",
      "스냅샷을 저장하고 대시보드에서 시계열 상태 변화를 표시",
    ],
    keyDecisions: [
      "NextAuth v5에서 GitHub Numeric ID를 사용자 식별자로 고정",
      "GitHub 연결 전에도 PRD만으로 baseline 스냅샷을 생성하도록 설계",
      "Gemini responseSchema로 JSON 응답 구조를 강제해 파싱 오류를 방지",
      "PortOne 빌링키 정기결제와 payment_events 멱등성으로 구독 흐름을 구성",
    ],
    proofSignals: [
      "프로젝트 등록, GitHub 활동 수집, AI 분석, 스냅샷 저장, 대시보드 표시까지 5단계 파이프라인 구현",
      "analysis_runs와 state_snapshots로 분석 실행과 상태 변화를 감사 추적",
      "Lazy Reset 사용량 제한, 실패 시 사용량 롤백, Cron 보안 토큰 등 운영 안전장치 포함",
    ],
    description: `# Synapso.dev 기술 설명서

Synapso.dev는 GitHub 활동과 프로젝트 문서를 결합해 프로젝트의 현재 상태, 진행률, 리스크, 방향 변화, 다음 작업을 구조화하는 AI-native Project Memory 서비스입니다. 단순한 프로젝트 목록이나 문서 저장소가 아니라, 실제 개발 활동과 PRD/Evidence 문서를 근거로 “지금 이 프로젝트가 어디까지 왔고 무엇을 봐야 하는가”를 판단하는 상태판을 만드는 데 초점을 둡니다.

이 문서는 현재 코드베이스를 기준으로 아키텍처, 핵심 파이프라인, 데이터 모델, 주요 구현 방식, 기술 스택을 정리합니다.

## 프로젝트 개요

| 항목 | 내용 |
| --- | --- |
| 제품명 | Synapso.dev |
| 핵심 목적 | AI와 함께 진행하는 프로젝트의 맥락 손실을 줄이는 Project Memory |
| 주요 사용자 | 여러 실험과 구현을 동시에 진행하는 solo builder 또는 소규모 개발자 |
| 핵심 입력 | 프로젝트 thesis, 현재 PRD, Evidence 문서, GitHub commit, Pull Request, Issue |
| 핵심 출력 | 상태 스냅샷, 진행률, current phase, blocker/risk/drift 개수, watch next, evidence 목록 |

제품의 중심 엔터티는 \`projects\`입니다. 각 프로젝트는 원래 가설인 \`original_thesis\`, 현재 방향인 \`current_thesis\`, GitHub 저장소 연결 정보, 현재 PRD, Evidence 문서, 분석 실행 이력, 상태 스냅샷을 갖습니다.

## 핵심 파이프라인

상태 분석은 [lib/project-refresh.ts](lib/project-refresh.ts)에서 orchestration됩니다.

\`\`\`text
Project + Current Plan + Applied Evidence Docs
        │
        ├─ GitHub commits, PRs, issues 수집
        │
        ├─ Evidence coverage와 누락 문서 계산
        │
        ├─ Gemini structured output 분석
        │
        ├─ state_snapshots 저장
        │
        └─ analysis_runs 상태 업데이트
\`\`\`

### 1. 기준 데이터 로드

\`refreshProjectState\`는 프로젝트 ID를 받아 \`projects\`, 현재 \`project_plans\`, 적용된 \`project_documents\`를 읽습니다. PRD는 \`project_plans\`가 source of truth이고, roadmap, backlog, sprint plan, decision log, technical design, risk log, release/ops learning 같은 Evidence 문서는 \`project_documents\`에 저장됩니다.

문서 요약은 \`summarizeStoredProjectDocuments\`와 \`buildDocumentSummary\`를 통해 readiness, 적용 여부, content preview로 압축됩니다. 이 요약은 Gemini 프롬프트와 snapshot metadata 양쪽에 사용됩니다.

### 2. GitHub evidence 수집

GitHub 연동은 [lib/github.ts](lib/github.ts)가 담당합니다. 사용자의 GitHub OAuth access token을 받아 최근 commit을 조회하고, 각 commit의 diff, 관련 Pull Request, commit/PR 본문에 언급된 Issue 번호를 수집합니다.

수집 과정에서는 분석 노이즈를 줄이기 위해 lockfile, 환경 파일, 빌드 결과물, 바이너리와 미디어 파일을 제외합니다. 이 필터링은 AI 분석에 실제 설계와 구현 변화가 들어가도록 하기 위한 장치입니다.

### 3. AI 상태 분석

[lib/project-memory-ai.ts](lib/project-memory-ai.ts)는 Gemini SDK를 사용해 프로젝트 상태를 JSON으로 생성합니다. 프롬프트는 다음 맥락을 포함합니다.

- 프로젝트 이름, 설명, original thesis, current thesis.
- 현재 PRD 또는 계획 문서.
- 적용된 Evidence 문서의 타입, readiness, preview.
- 최근 commit diff의 파일명, 상태, 추가/삭제량.
- 관련 Pull Request와 Issue의 제목, 상태, 작성자, 본문 요약.
- 출력 언어 지침. \`ko\`와 \`en\`을 분리해 자연스러운 로컬라이즈된 결과를 만듭니다.

응답은 Gemini \`responseSchema\`로 제한됩니다. 필요한 필드는 \`summary\`, \`progressPercent\`, \`currentPhase\`, \`blockerCount\`, \`riskCount\`, \`driftCount\`, \`watchNext\`, \`planProgress\`, \`drift\`입니다. 이후 코드에서 진행률과 카운트는 보수적으로 clamp되고, watch next와 drift 항목 수는 UI에 맞게 제한됩니다.

### 4. fallback baseline 생성

GitHub 저장소가 없거나 access token을 사용할 수 없으면 Gemini 분석 대신 baseline snapshot을 생성합니다. 이 fallback은 “아직 GitHub 활동이 연결되지 않은 상태”를 명확히 표시하고, PRD 존재 여부에 따라 초기 진행률과 watch next를 다르게 구성합니다.

이 방식은 빈 화면을 피하면서도 없는 evidence를 꾸며내지 않도록 설계된 안전장치입니다.

### 5. snapshot과 run 저장

분석이 시작되면 \`analysis_runs\`에 pending run을 만들고 processing으로 업데이트합니다. 성공하면 \`state_snapshots\`에 결과를 저장하고 run을 completed로 바꿉니다. 실패하면 error message와 함께 failed로 기록합니다.

snapshot의 \`raw_output_json\`에는 생성 모드, repo/token 상태, commit/PR/issue 개수, plan summary, document coverage, fallback reason이 들어갑니다. UI는 이 metadata를 사용해 상태 품질과 evidence coverage를 보여줍니다.

## 프로젝트 구조

\`\`\`text
synapso.dev/
├── app/
│   ├── [locale]/                 # ko/en 페이지, 프로젝트 화면, 관리자 화면
│   ├── actions/                  # 서버 액션
│   └── api/                      # 인증 API, GitHub API, 프로젝트 API, 관리자 API
├── components/
│   ├── projects/                 # Project Memory 상태판과 문서 workspace UI
│   └── ui/                       # 공통 UI 컴포넌트
├── lib/
│   ├── projects.ts               # 프로젝트, 계획, run, snapshot persistence
│   ├── project-refresh.ts        # 상태 분석 orchestration
│   ├── project-memory-ai.ts      # Gemini 상태 분석
│   ├── project-documents.ts      # Evidence 문서 저장과 적용 상태
│   ├── project-document-*.ts     # 문서 템플릿, view model, AI draft 생성
│   ├── github.ts                 # GitHub context 수집
│   ├── api-utils.ts              # 인증, 권한, API 응답 helper
│   └── types.ts                  # 도메인 타입
├── scripts/                      # Supabase SQL과 운영 보조 스크립트
├── tests/                        # Vitest 테스트
├── doc/rules/                    # 프로젝트 규칙과 작업 지침
└── messages/                     # next-intl ko/en 메시지
\`\`\`

## 상세 기능 구현

### 인증과 권한

인증은 [auth.ts](auth.ts)의 NextAuth v5 설정이 중심입니다. GitHub provider는 \`read:user user:email repo\` scope를 사용하고, 최초 로그인 시 GitHub numeric ID를 session user id로 고정합니다. 이는 NextAuth v5의 내부 UUID가 로그인마다 바뀌는 문제를 피하고, Supabase \`profiles.id\`와 프로젝트 \`owner_id\`를 안정적으로 연결하기 위한 결정입니다.

권한 확인은 두 층으로 나뉩니다.

- 라우트 수준에서는 NextAuth \`authorized\` callback이 공개 페이지, 로그인 필요 페이지, 관리자 페이지를 분기합니다.
- API와 서버 액션 수준에서는 [lib/api-utils.ts](lib/api-utils.ts)의 \`requireAuth\`, \`requireAdminAuth\`, \`requireProjectOwnership\`이 현재 세션과 리소스 소유권을 다시 확인합니다.

이중 검증 구조는 IDOR 방지를 위해 중요합니다. 클라이언트 URL이나 화면 상태가 아니라 서버에서 프로젝트 owner를 다시 비교합니다.

### 프로젝트 CRUD와 PRD 저장

[lib/projects.ts](lib/projects.ts)는 Supabase admin client를 사용해 프로젝트와 관련 데이터를 읽고 씁니다. 프로젝트 생성 시 이름을 slug로 변환하고, 같은 사용자 안에서 중복 slug가 생기면 \`-1\`, \`-2\` 형태로 unique slug를 만듭니다.

현재 PRD는 \`project_plans\`의 \`is_current = true\` 행으로 저장됩니다. \`upsertCurrentProjectPlan\`은 기존 current plan이 있으면 업데이트하고, 없으면 새 버전을 생성합니다. 첫 구현은 프로젝트당 현재 문서 하나를 중심으로 단순하게 설계되어 있습니다.

### Project State Page

[app/[locale]/projects/[id]/page.tsx](app/[locale]/projects/[id]/page.tsx)는 상태판의 핵심 화면입니다. 최신 snapshot, run 목록, snapshot history, current plan을 병렬로 읽고 다음 정보를 렌더링합니다.

- progress, current phase, drift count, blocker/risk count.
- 요약과 watch next.
- 데이터 품질 체크. PRD 연결, repo 연결, GitHub activity 포함 여부.
- review readiness. summary, watch next, evidence, plan coverage가 충분한지.
- 두 번째 refresh 이후의 변화량. progress, drift, risk, blocker delta.
- commit coverage, PR evidence, Issue evidence, snapshot history.
- plan progress와 drift 항목.

이 화면은 단순 결과 표시가 아니라 snapshot의 품질을 사용자가 검토할 수 있게 만드는 운영 대시보드 역할을 합니다.

### Evidence 문서 관리

Evidence 문서 기능은 [app/[locale]/projects/[id]/documents/page.tsx](app/[locale]/projects/[id]/documents/page.tsx)와 [components/projects/ProjectDocumentsWorkspace.tsx](components/projects/ProjectDocumentsWorkspace.tsx)가 담당합니다.

문서 타입은 다음 8종입니다.

| 타입 | 역할 |
| --- | --- |
| \`prd\` | 현재 제품 목표와 acceptance criteria의 기준선 |
| \`roadmap\` | milestone과 일정 흐름 |
| \`backlog\` | 작업 항목과 우선순위 |
| \`sprint_plan\` | 현재 cycle의 실행 계획 |
| \`decision_log\` | 방향 전환과 의사결정 기록 |
| \`technical_design\` | 데이터 흐름, 인터페이스, 오류 경로, 테스트 계획 |
| \`risk_log\` | blocker, risk, dependency 추적 |
| \`release_ops_learning\` | 출시, 운영, 회고 기록 |

PRD는 \`project_plans\`에 저장되고 나머지는 \`project_documents\`에 저장됩니다. \`buildProjectDocumentViewModels\`는 저장된 문서가 없어도 템플릿 기반 draft view model을 만들어 사용자가 바로 편집할 수 있게 합니다.

### AI 문서 초안 생성

[lib/project-document-draft-ai.ts](lib/project-document-draft-ai.ts)는 현재 프로젝트, PRD, 관련 Evidence 문서, 최신 snapshot을 바탕으로 문서 초안을 생성합니다. 각 문서 타입에는 별도의 authoring guidance가 있습니다.

예를 들어 technical design은 데이터 흐름, 인터페이스, 저장 데이터, 외부 호출, Error Paths, Security, Test Plan을 채우도록 유도합니다. risk log는 blocker와 risk를 probability/impact 기준으로 분류하도록 유도합니다.

모든 초안 생성은 JSON schema로 \`title\`과 \`contentMarkdown\`을 받습니다. 알 수 없는 사실은 \`TBD\`, \`unknown\`, \`needs validation\`으로 남기도록 프롬프트가 강제합니다.

### Drift 검토

[app/[locale]/projects/[id]/drift/page.tsx](app/[locale]/projects/[id]/drift/page.tsx)는 최신 snapshot과 직전 snapshot을 비교해 새로 생긴 drift와 해소된 drift를 계산합니다. drift는 단순한 코드 변경이 아니라 제품 방향, 범위, 실행 방식의 변화로 취급됩니다.

화면은 original thesis, current thesis, next validated thesis를 timeline 형태로 보여주고, drift item의 \`original\`, \`current\`, \`why\`, \`evidence_refs\`를 표시합니다.

### API 설계

프로젝트 API는 App Router route handler로 구현되어 있습니다.

| Route | 역할 |
| --- | --- |
| \`app/api/projects/route.ts\` | 프로젝트 목록과 생성 |
| \`app/api/projects/[id]/route.ts\` | 단일 프로젝트 조회와 수정 |
| \`app/api/projects/[id]/refresh/route.ts\` | 상태 refresh 실행 |
| \`app/api/projects/[id]/drift/route.ts\` | drift 관련 데이터 조회 |
| \`app/api/github/route.ts\` | GitHub 기본 연동 |
| \`app/api/github/repos/route.ts\` | 사용자 GitHub repo 목록 |
| \`app/api/admin/**\` | 관리자 tester와 user 관리 |

입력 검증에는 Zod가 사용됩니다. API 응답은 \`apiSuccess\`, \`apiError\` helper로 통일하고, 인증 오류는 \`AuthError\` 타입으로 구분합니다.

### Supabase 데이터 모델

핵심 스키마는 [scripts/add-project-memory-core.sql](scripts/add-project-memory-core.sql)와 [scripts/add-project-documents.sql](scripts/add-project-documents.sql)에 정의되어 있습니다.

| Table | 역할 |
| --- | --- |
| \`profiles\` | GitHub 계정 기반 사용자 프로필과 역할 |
| \`projects\` | 프로젝트 기준선, thesis, GitHub repo 연결 |
| \`project_plans\` | 현재 PRD 또는 계획 문서 |
| \`project_documents\` | PRD 외 Evidence 문서 |
| \`analysis_runs\` | refresh 실행 상태와 실패 기록 |
| \`state_snapshots\` | AI 분석 결과와 evidence metadata |

RLS 정책은 프로젝트 owner 기준입니다. \`project_plans\`, \`analysis_runs\`, \`state_snapshots\`, \`project_documents\`는 모두 연결된 \`projects.owner_id = auth.uid()::text\` 조건으로 접근을 제한합니다.

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| Framework | Next.js 16 App Router |
| UI | React 19, Tailwind CSS v4, CSS variables |
| Auth | NextAuth v5 beta, GitHub OAuth |
| Database | Supabase PostgreSQL, RLS |
| AI | Google Gemini SDK, structured JSON output |
| GitHub | Octokit REST API |
| Markdown | react-markdown, remark-gfm, rehype-highlight, rehype-sanitize |
| Validation | Zod |
| Email | Resend, React Email |
| Test | Vitest, Testing Library, jsdom |
| Deploy | Vercel |
| i18n | next-intl, \`ko\`와 \`en\` locale routing |

## 테스트와 검증

현재 테스트는 문서 템플릿, 문서 view model, AI draft prompt, 문서 action input, API JSON parsing, 제거된 도메인 잔재 확인을 다룹니다.

대표 테스트 파일은 다음과 같습니다.

| 파일 | 검증 내용 |
| --- | --- |
| \`tests/project-document-templates.test.ts\` | Evidence 템플릿 구조와 문서 타입 metadata |
| \`tests/project-document-view-models.test.ts\` | PRD와 stored document를 화면 모델로 변환하는 로직 |
| \`tests/project-document-draft-ai.test.ts\` | AI 초안 프롬프트가 필요한 맥락과 지침을 포함하는지 |
| \`tests/project-document-action-inputs.test.ts\` | 문서 apply/supersede 입력 parsing |
| \`lib/__tests__/parseBody.test.ts\` | API body parsing 동작 |
| 제거 도메인 잔재 확인 테스트 | 삭제된 파일, dependency, config, UI 잔재가 없는지 |

\`package.json\`에는 \`test\` script가 없으므로 전체 테스트는 \`npx vitest\` 또는 \`npx vitest run\`으로 실행합니다. 빌드 검증은 \`npm run build\`, lint는 \`npm run lint\`입니다.

## 주요 구현 특징

### Evidence 중심의 AI 분석

AI 분석은 단순히 프로젝트 설명을 요약하지 않습니다. PRD, Evidence 문서, commit diff, PR, Issue를 모두 prompt에 넣고, 결과도 evidence 목록과 함께 snapshot에 저장합니다. 이 구조는 “AI가 왜 이런 판단을 했는지”를 사용자가 다시 검토할 수 있게 합니다.

### 문서 readiness와 적용 상태 분리

문서는 존재 여부만으로 분석에 들어가지 않습니다. \`readiness\`와 \`is_applied\`가 분리되어 있어 draft 문서는 관리 화면에서 편집할 수 있지만, 분석에는 적용된 문서만 사용할 수 있습니다. 이 덕분에 작성 중인 문서가 상태 판단을 오염시키지 않습니다.

### baseline fallback

GitHub 연결이 없어도 프로젝트는 빈 상태로 남지 않습니다. baseline snapshot은 PRD와 thesis만으로 초기 상태를 만들고, GitHub evidence가 부족하다는 점을 \`raw_output_json.fallbackReason\`에 남깁니다. 이 방식은 사용자에게 다음 연결 작업을 안내하면서도 근거 없는 분석을 피합니다.

### snapshot history 기반 변화 추적

상태판은 최신 snapshot만 보여주지 않고 이전 snapshot과 비교합니다. progress, drift, risk, blocker delta를 계산해 프로젝트가 좋아지고 있는지, 방향 변화가 늘고 있는지 확인할 수 있습니다.

### 서버 중심 권한 검증

프로젝트 읽기와 변경은 모두 서버에서 session user id와 \`project.owner_id\`를 비교합니다. API, 서버 액션, 페이지 단에서 같은 원칙을 반복 적용해 URL 조작이나 클라이언트 상태 오염에 의존하지 않습니다.

### 타입과 스키마 기반 안정성

도메인 타입은 [lib/types.ts](lib/types.ts)에 모여 있고, 외부 입력은 Zod로 검증됩니다. Gemini 응답도 schema를 지정해 받기 때문에 UI가 기대하는 필드가 없는 응답을 줄입니다.

## 개발과 운영 관점

이 프로젝트는 아직 일반 PR CI가 아니라 로컬 검증 중심으로 운영됩니다. 일반적인 작업 검증 순서는 다음과 같습니다.

\`\`\`bash
npx vitest run
npm run lint
npm run build
\`\`\`

데이터베이스 변경은 Supabase SQL Editor에서 \`scripts/*.sql\`을 적용하는 방식입니다. Project Memory core schema와 Project Documents schema는 분리되어 있어, 문서 기능을 점진적으로 적용할 수 있습니다.

## 포트폴리오 관점의 기술적 난이도

Synapso.dev의 핵심 난이도는 “AI 호출을 붙인 대시보드”가 아니라, 신뢰 가능한 프로젝트 상태 판단을 만들기 위한 evidence pipeline에 있습니다.

- GitHub 활동과 문서 evidence를 함께 다루는 orchestration.
- AI 출력의 schema화와 fallback 설계.
- 프로젝트 owner 기준의 서버 권한 검증.
- 문서 readiness, 적용 상태, stale 판단을 포함한 Evidence 관리 UX.
- snapshot history와 drift 비교를 통한 상태 변화 추적.
- 한국어와 영어를 모두 고려한 App Router 기반 i18n.

결과적으로 이 프로젝트는 AI 기반 요약 기능보다 “프로젝트 운영 판단을 데이터와 문서로 재현 가능하게 만드는 시스템”에 가깝습니다.
`,
    techStack: [
      "Next.js",
      "TypeScript",
      "GitHub API",
      "Gemini API",
      "Supabase",
      "PortOne",
      "next-intl",
    ],
    liveUrl: "https://synapso.dev",
    githubUrl: "https://github.com/tuosm9390/Synapso.dev",
    imageUrl: "/images/project-synapso-main.png",
    accentColor: "#f43f5e",
  },
  {
    id: "minions-bid",
    title: "Minions Bid (League Auction Tool)",
    summary:
      "리그 오브 레전드 커뮤니티 리그를 위한 실시간 선수 경매, 일정 편성, 경기 결과, 명예의 전당까지 이어지는 시즌 운영 도구.",
    origin:
      "여러 팀장이 동시에 참여하는 커뮤니티 리그 경매를 수동으로 운영하면 상태 동기화, 권한 관리, 일정 기록이 모두 흩어집니다. 그 운영 비용을 줄이기 위해 만들었습니다.",
    brandSignal:
      "단발성 드래프트 페이지가 아니라, 경매 결과를 리그 일정과 우승 기록까지 이어 붙인 커뮤니티 시즌 운영 시스템입니다.",
    productFlow: [
      "방 생성에서 팀장·선수 입력, Excel 업로드, 역할별 링크 발급까지 처리",
      "공개 입찰은 Firestore client transaction과 rules 검증으로 저지연 처리",
      "비공개 입찰은 서버 액션 경계에서 제출, 잠금, 공개, 낙찰을 분리",
      "완료된 경매 로스터를 리그 일정과 명예의 전당 기록으로 연결",
    ],
    keyDecisions: [
      "Firestore를 canonical state로, Realtime Database를 fanout/presence 전용으로 분리",
      "auction_revision으로 RTDB 이벤트와 Firestore snapshot의 순서 뒤집힘을 방어",
      "역할 링크는 httpOnly 쿠키와 Firebase custom token claim으로 검증",
      "방 링크에서 인증 토큰을 제거하고 private auth 문서에 역할 token을 저장",
    ],
    proofSignals: [
      "공개 입찰, 비공개 입찰, 만료 복구, 주최자 presence guard까지 경매 운영 흐름 구현",
      "리그 일정 생성, 경기 결과 등록, 일정 종료, 명예의 전당 자동 등록까지 시즌 관리로 확장",
      "Firestore rules smoke, room auth audit, Playwright fixture 기반 E2E 검증 스크립트 포함",
    ],
    description: `# Minions Bid

작성일: 2026-06-01

## 프로젝트 개요

Minions Bid는 리그 오브 레전드 커뮤니티 리그를 위한 실시간 선수 경매와 시즌 운영 도구입니다. 경매방 생성, 팀장과 선수 등록, 공개 입찰 또는 비공개 입찰, 리그 일정 편성, 경기 결과 등록, 우승팀 명예의 전당 아카이브를 하나의 운영 흐름으로 연결합니다.

제품의 핵심 가치는 세 가지입니다.

1. 여러 팀장이 동시에 참여하는 경매 상태를 낮은 지연과 높은 정합성으로 동기화합니다.
2. 일반 계정 가입 없이 역할별 링크와 서버 검증으로 주최자, 팀장, 관전자 권한을 분리합니다.
3. 단발 경매 결과를 일정과 명예의 전당으로 이어 붙여 커뮤니티 시즌 운영 비용을 줄입니다.

시각 언어는 \`DESIGN.md\`의 Cyber-Pixel 시스템을 따릅니다. 두꺼운 검정 테두리, 고대비 노랑/파랑/빨강, 픽셀 폰트, CRT 감성, 3D 아이콘을 사용해 일반 SaaS 대시보드가 아니라 라이브 이벤트 운영 화면처럼 보이게 설계했습니다.

## 핵심 기능

### 실시간 경매

- 방 이름, 팀 수, 팀당 인원, 팀장 포함 방식, 경매 방식, 기본 포인트를 설정해 방을 생성합니다.
- 팀장과 선수 정보는 수동 입력 또는 Excel 업로드로 등록합니다.
- Excel 업로드는 닉네임, 소환사의 협곡 티어, 주/부라인, 무작위 총력전, 전략적 팀 전투, 한마디를 파싱합니다.
- 주최자, 팀장, 관전자 링크를 발급하고 각 역할별 UI와 권한을 제공합니다.
- 선수 추첨, 공개 입찰, 낙찰, 유찰, 재경매, 드래프트 영입을 처리합니다.
- 비공개 입찰 모드에서는 제출, 잠금, 점수공개 카드 애니메이션, 확정, 동점 재입찰을 별도 파이프라인으로 처리합니다.
- organizer와 모든 팀장이 접속 중일 때만 경매가 진행되며, 연결 누락 시 presence guard가 일시정지합니다.

### 리그 일정 관리

- 완료된 경매 아카이브 또는 활성 방 로스터를 바탕으로 리그 일정을 생성합니다.
- 날짜별 경기, 경기 시간, 단계 라벨, 세트 로그, 경기 결과, 메모를 관리합니다.
- 일정 변경과 결과 등록은 관리자 코드 검증을 통과한 서버 액션만 수행합니다.
- 완료 일정은 기본 읽기 전용이고, 관리자 코드 확인 후 편집할 수 있습니다.
- 일정 종료 시 우승팀을 선택해 명예의 전당에 자동 등록합니다.

### 명예의 전당

- 우승 기록을 전시 카드 형태로 조회합니다.
- 경매 아카이브 기반 수동 등록과 일정 종료 기반 자동 등록을 모두 지원합니다.
- 같은 archive 또는 schedule이 중복 등록되지 않도록 deterministic id와 legacy 중복 검사를 함께 사용합니다.
- 관리자 코드로 우승 기록을 등록하거나 삭제합니다.

### 운영 보조

- 홈 화면은 업데이트 피드와 주요 이동 포털을 제공합니다.
- PWA manifest, robots, sitemap, 서비스 워커 등록 흐름을 포함합니다.
- 브라우저에 \`window.__auctionLatencyMarkers__\`를 남겨 실시간 경매 지연을 디버그할 수 있습니다.
- 운영 스크립트로 방 인증 토큰 감사, Firestore/RTDB rules smoke, legacy token 마이그레이션, 아카이브 seed를 제공합니다.

## 아키텍처

Minions Bid는 Next.js App Router 기반 React 애플리케이션이며 Firebase를 상태 저장소와 인증 보조 계층으로 사용합니다.

\`\`\`text
Browser
  -> Next.js App Router
  -> React Client Components
  -> Zustand auction store
  -> Server Actions / Route Handlers
  -> Firebase Admin SDK
  -> Firestore canonical state
  -> Realtime Database fanout and presence
\`\`\`

### 데이터 저장소 역할

Firestore는 정본 상태입니다.

- \`rooms/{roomId}\`는 현재 경매 hot state를 저장합니다.
- \`rooms/{roomId}/teams\`는 팀장, 포인트, 로스터 슬롯 정보를 저장합니다.
- \`rooms/{roomId}/players\`는 선수 상태, 낙찰 팀, 낙찰가, 티어 정보를 저장합니다.
- \`rooms/{roomId}/bids\`는 공개 입찰 감사 이력입니다.
- \`rooms/{roomId}/messages\`는 채팅과 시스템 메시지의 영속 기록입니다.
- \`rooms/{roomId}/sealed_bid_rounds\`는 비공개 입찰 라운드와 제출 문서를 저장합니다.
- \`room_auth_secrets/{roomId}\`와 \`team_tokens/{teamId}\`는 역할별 private token 저장소입니다.
- \`auction_archives\`는 완료된 경매 결과 스냅샷입니다.
- \`league_schedules\`와 하위 \`match_days\`는 일정과 날짜별 경기 목록입니다.
- \`hall_of_fame\`은 우승 기록입니다.

Realtime Database는 저지연 fanout과 presence를 담당합니다.

- \`signals/{roomId}/auctionEvent\`는 최신 경매 이벤트 envelope를 전달합니다.
- \`signals/{roomId}/auctionEvents/{eventId}\`는 이벤트 추적과 디버그에 사용됩니다.
- \`signals/{roomId}/latestMessage\`는 최신 메시지를 빠르게 전파합니다.
- \`presence/{roomId}\`는 주최자와 팀장 접속 상태를 추적합니다.

이 분리는 의도적입니다. Firestore는 정합성, transaction, 감사 이력, snapshot 복구에 강하고 RTDB는 짧은 이벤트와 접속 상태 fanout에 적합합니다. 화면은 RTDB로 빠르게 반응하되 최종 수렴은 항상 Firestore room canonical state와 \`auction_revision\`을 기준으로 합니다.

## 핵심 파이프라인

### 1. 방 생성과 역할 링크

\`CreateRoomModal\`과 \`useCreateRoom()\`이 입력을 수집하고 \`createRoom()\` 서버 액션이 Firestore 문서를 생성합니다. 서버는 room, team, player 문서와 private auth 문서를 만들고, 주최자와 팀장 링크를 반환합니다.

링크 자체에는 역할 토큰을 장기 저장하지 않습니다. 신규 방의 public room/team 문서에는 역할 token을 저장하지 않고, \`room_auth_secrets\` 계층을 정식 저장 위치로 사용합니다. 기존 데이터 호환을 위해 legacy public token fallback은 읽을 수 있지만, 새 구조의 기준은 private auth 문서입니다.

### 2. 역할 인증과 Firebase custom token

이 프로젝트는 일반 로그인 계정 대신 역할 링크를 사용합니다. room auth 흐름은 링크의 room, role, team, token을 검증하고 httpOnly 쿠키를 기록합니다. 쿠키 이름은 room, role, team을 포함해 한 브라우저에서 여러 역할 링크를 열 때 충돌을 줄입니다.

\`/api/room-auth/firebase-token\`은 검증된 쿠키를 바탕으로 Firebase custom token을 발급합니다. custom claim에는 \`roomId\`, \`role\`, \`teamId\`가 들어가며, direct bid에서 Firestore Security Rules가 요청자의 방과 팀을 검증하는 근거가 됩니다.

### 3. 공개 입찰 hot path

공개 입찰은 지연 시간이 가장 민감한 경로입니다. 그래서 \`placeBidDirect()\`가 Firestore 클라이언트 SDK transaction을 1차 경로로 사용합니다.

처리 흐름은 다음과 같습니다.

1. 팀장이 입찰 버튼을 누릅니다.
2. 클라이언트가 room 문서와 \`bids\` 서브컬렉션을 transaction으로 갱신합니다.
3. Firestore rules가 role, roomId, teamId, 금액, 잔액, 현재 선수, timer, \`auction_revision\` 증가를 검증합니다.
4. 성공하면 Firestore room snapshot이 모든 클라이언트에 1차 전파됩니다.
5. \`broadcastBidEvent()\` 서버 액션이 RTDB 이벤트, \`last_auction_event\`, 시스템 메시지를 뒤따라 생성합니다.
6. direct bid가 실패하면 기존 Server Action \`placeBid()\`로 fallback합니다.

direct bid는 bid id를 \`eventId\`로 반환하고, 브라우저 latency marker와 후속 RTDB envelope가 같은 id를 공유합니다. 이를 통해 \`client-response\`, \`rtdb\`, \`room-fallback\` 적용 시점을 하나의 marker chain으로 묶어 p95 지연을 추적할 수 있습니다.

공개 입찰 타이머 정책은 \`auctionTimings.ts\`의 공유 상수로 관리합니다.

- 일반 경매 시작은 10초입니다.
- 입찰 단위와 최초 최소 입찰가는 10P입니다.
- 남은 시간이 8초 이하일 때 성공한 입찰은 타이머를 8초 기준으로 연장합니다.
- \`auction_revision\`은 timestamp가 아니라 room 단위 단조 증가 counter입니다.

### 4. 비공개 입찰

비공개 입찰은 \`auction_mode === "SEALED_BID"\`일 때 활성화됩니다. 공개 입찰의 \`active_bid\`, \`BID_PLACED\`, \`placeBidDirect()\`를 사용하지 않고 서버 액션 중심으로 동작합니다.

처리 단계는 다음과 같습니다.

1. \`startSealedBidRound()\`가 새 라운드를 만들고 \`SEALED_BID_STARTED\` 이벤트를 발행합니다.
2. 팀장은 \`submitSealedBid()\`로 본인 금액만 제출합니다.
3. 제출 문서는 \`sealed_bid_rounds/{roundId}/submissions/{teamId}\`에 저장됩니다.
4. 타이머 중에는 제출 금액과 제출 여부를 다른 팀장이나 주최자에게 공개하지 않습니다.
5. \`lockSealedBidRound()\`가 라운드를 잠그고 \`SEALED_BID_LOCKED\`를 발행합니다.
6. \`revealSealedBidRound()\`가 공개 카드 결과를 계산하고 \`SEALED_BID_REVEALED\`를 발행합니다.
7. \`SealedBidBoard\`가 카드 공개 애니메이션을 진행합니다.
8. \`completeSealedBidReveal()\`이 낙찰, 유찰, 또는 동점 재입찰을 확정합니다.

재입찰은 별도 화면 상태가 아니라 \`eligibleTeamIds\`가 있는 새 비공개 입찰 라운드입니다. 최고가 동점 팀만 제출할 수 있고, 직전 최고 금액이 최소 금액이 됩니다.

### 5. 실시간 수렴과 복구

\`useFirebaseRealtime()\`은 Firestore room snapshot, teams, players, messages, RTDB auction event를 구독하고 Zustand store를 갱신합니다. RTDB 이벤트가 늦거나 누락되면 Firestore room snapshot의 \`last_auction_event\`와 canonical hot state로 수렴합니다.

\`recoverExpiredAuction()\`은 만료된 공개 경매를 \`awardPlayer()\`로 확정하고, 비공개 입찰에서는 라운드를 잠급니다. 여러 클라이언트가 동시에 복구를 깨워도 클라이언트 recovery key와 서버 transaction 멱등성이 중복 처리를 흡수합니다.

주최자와 모든 팀장이 접속되어 있어야 경매가 진행됩니다. 연결이 하나라도 빠지면 organizer presence guard가 경매를 일시정지하고, 모두 다시 연결되면 재개합니다. \`/api/auction-watchdog\`는 선택적 backup route이며 핵심 경매 상태를 자동 진행하지 않습니다.

### 6. 일정 관리

일정 기능은 \`src/features/schedules\`에 분리되어 있습니다.

1. \`getLeagueScheduleCatalog()\`가 일정 목록과 연결 가능한 경매 아카이브를 로드합니다.
2. \`createLeagueSchedule()\`이 관리자 코드 검증 후 \`league_schedules\` 문서를 생성합니다.
3. 일정 문서는 \`rosterSourceType\`과 \`rosterSourceId\`로 room 또는 archive 로스터를 직접 참조합니다.
4. \`getLeagueScheduleTimeline()\`이 날짜별 \`match_days\`, 로스터, 다음 경기 목록을 조합합니다.
5. \`saveLeagueScheduleDay()\`가 날짜별 경기 목록을 transaction으로 저장하고 revision을 증가시킵니다.
6. \`registerLeagueMatchResult()\`가 세트 로그와 점수를 검증해 경기 결과를 반영합니다.
7. \`completeLeagueSchedule()\`이 우승팀을 선택하고 \`hall_of_fame/schedule:{scheduleId}\` 문서를 만듭니다.

일정 기능은 경매처럼 초저지연이 핵심은 아니지만, 날짜 범위, 로스터 팀, 중복 배정, 경기 결과 불변식이 중요합니다. 클라이언트 payload는 신뢰하지 않고 서버 액션에서 재검증합니다.

### 7. 명예의 전당

명예의 전당은 \`src/features/hall-of-fame\`에 구현되어 있습니다. \`getHallOfFameEntries()\`는 전시 데이터를 조회하고, \`getAvailableArchives()\`는 아직 등록되지 않은 경매 아카이브를 제공합니다. \`registerHallOfFameEntry()\`는 archive를 서버에서 다시 조회해 \`hall_of_fame/archive:{archiveId}\` 문서로 저장하며, legacy random id 문서가 같은 archive를 이미 사용했는지도 검사합니다.

이 설계 덕분에 경매 종료 결과와 리그 일정 우승 결과가 같은 전시 계층으로 모입니다.

## 프로젝트 구조

\`\`\`text
src/
  app/
    api/                         route handlers, auth, fixture APIs
    room/[id]/                   실시간 경매방 page와 client shell
    hall-of-fame/                명예의 전당 페이지
    league-schedule/             일정 페이지
    auction-timer-lab/           타이머 정책 실험 페이지
    layout.tsx                   metadata, font, PWA shell
    page.tsx                     홈 런처와 업데이트 피드
  components/
    create-room/                 방 생성 wizard 단계
    ui/                          Cyber-Pixel icon, overlay, timer helpers
    LeagueScheduleManager.tsx    일정 관리 client shell
    ScheduleMatchDayEditor.tsx   경기 편성 및 결과 입력
  features/
    auction/
      api/                       방, 경매, 채팅, 인증 서버 액션
      components/                경매 보드, 팀 목록, 채팅, 입찰 컨트롤
      hooks/                     realtime, presence, auth, control hooks
      realtime/                  Firebase client/server adapter
      store/                     Zustand state와 selectors
      utils/                     event, auth, roster, display, latency helpers
    schedules/
      api/                       일정 CRUD, 결과 등록, fixture
      utils/                     경기 규칙, 시간, 다음 경기, 전적 계산
    hall-of-fame/
      api/                       우승 기록 조회, 등록, 삭제
      components/                전시 카드와 등록 모달
  lib/
    firebase.ts                  client Firebase 초기화
    firebaseAdmin.ts             Admin SDK 초기화와 named database 지원
  proxy.ts                       Next proxy와 emulator CSP 경계
playwright/                      경매와 일정 E2E
scripts/                         운영 감사, migration, seed, E2E runner
doc/                             아키텍처, 보안, DB, 실시간 계약 문서
\`\`\`

## 기술 스택

| 영역 | 사용 기술 | 역할 |
|---|---|---|
| Framework | Next.js 16 App Router | 페이지, route handlers, server actions |
| UI | React 19 | 경매방과 일정 관리 client UI |
| Language | TypeScript | 도메인 타입과 서버/클라이언트 계약 |
| Styling | Tailwind CSS 4 | Cyber-Pixel 디자인 토큰과 레이아웃 |
| State | Zustand | 경매방 전역 realtime 상태 |
| Database | Firestore | room canonical state, schedules, archives, hall of fame |
| Realtime | Firebase Realtime Database | auction event fanout, latest message, presence |
| Server SDK | Firebase Admin SDK | 서버 권한 mutation, custom token, migration |
| Animation | Framer Motion, motion | 추첨, 카드 공개, UI transition |
| Excel | xlsx | 팀장/선수 업로드 파싱 |
| Test | Vitest, Testing Library | 단위와 컴포넌트 회귀 테스트 |
| E2E | Playwright | 경매 production validation, OS/browser smoke |

## 검증 전략

경매 핵심 변경은 단위 테스트만으로 완료하지 않습니다. Vitest로 helper와 store/hook 회귀를 잡고, Playwright로 실제 브라우저에서 organizer, leader, viewer 역할 분리와 realtime 수렴을 확인합니다.

주요 명령은 다음과 같습니다.

\`\`\`bash
npm run test
npm run build
npm run test:e2e:auction
npm run test:e2e:auction:compat
npm run test:e2e:multi-pc
npm run test:e2e:auction:8leaders
npm run test:e2e:auction:8leaders:emulator
npm run smoke:room-rules
npm run audit:room-auth-secrets
\`\`\`

최근 추가된 OS 호환성 검증은 로컬 Chromium smoke와 GitHub Actions의 Ubuntu, Windows, macOS 매트릭스로 대표 공개 입찰 흐름을 확인합니다. 브라우저 엔진 차이는 Ubuntu에서 Chromium, Firefox, WebKit 매트릭스로 분리합니다.

## 주요 구현 특징

- Firestore와 RTDB 역할을 분리해 빠른 반응성과 최종 정합성을 동시에 확보했습니다.
- 공개 입찰 hot path는 Firestore client transaction으로 지연을 줄이되, Firestore rules와 custom token claim으로 최종 방어선을 유지합니다.
- 비공개 입찰은 공개 입찰과 다른 서버 액션 파이프라인으로 구현해 제출 비공개성과 카드 공개 UX를 분리했습니다.
- \`auction_revision\`을 단조 증가 counter로 사용해 stale RTDB event와 Firestore fallback ordering을 제어합니다.
- role/team-specific cookie와 private auth 문서로 여러 역할 링크를 같은 브라우저에서 열어도 충돌을 줄입니다.
- 일정과 명예의 전당은 경매 결과를 장기 운영 데이터로 전환하는 별도 도메인으로 분리되어 있습니다.
- Cyber-Pixel 디자인 시스템은 단순 장식이 아니라 경매장의 정보 밀도, 긴장감, 공동 관전 경험을 강화하는 제품 언어로 사용됩니다.
`,
    techStack: [
      "Next.js",
      "TypeScript",
      "Firebase",
      "Zustand",
      "Framer Motion",
      "Tailwind CSS",
      "Playwright",
    ],
    liveUrl: "https://minionsbid.vercel.app",
    githubUrl: "https://github.com/tuosm9390/minionsbid",
    imageUrl: "/images/project-minions-bid.png",
    accentColor: "#f59e0b",
  },
  {
    id: "persona-style",
    title: "Persona Style AI",
    summary:
      "사진 한 장으로 나를 분석할 수 있다면? 퍼스널 컬러·체형 AI 분석 → 결제 → 공유 카드 → PDF까지 6단계 풀파이프라인.",
    origin:
      "퍼스널 스타일 분석을 단순 콘텐츠가 아니라 사용자가 저장하고 공유할 수 있는 제품 흐름으로 만들고 싶었습니다.",
    brandSignal:
      "AI 분석 결과를 결제, PDF 리포트, 공유 카드까지 이어지는 완성형 사용자 경험으로 전환했습니다.",
    productFlow: [
      "사진/텍스트 입력을 분석 모드별 프롬프트로 변환",
      "Gemini 폴백 체인으로 퍼스널 컬러, 체형, 분위기 분석",
      "결제, 프리미엄 PDF 리포트, 공유 카드, 궁합 매칭으로 확장",
    ],
    keyDecisions: [
      "Supabase Auth, RLS, pgvector를 사용해 사용자 데이터와 유사도 매칭 처리",
      "Satori + Resvg로 서버사이드 공유 카드 이미지를 생성",
      "Sentry와 Gemini 에러 분류로 분석 실패 원인을 추적 가능하게 구성",
    ],
    proofSignals: [
      "AI 분석 결과가 저장, 구매, 다운로드, 공유 행동으로 이어지는 6단계 흐름",
      "LocalStorage fallback과 DB 저장을 함께 둬 로그인 전후 사용성을 유지",
      "PortOne 결제 검증과 프리미엄 분석 API를 분리해 유료 기능 경계를 명확화",
    ],
    description: `# PersonaStyle — AI 퍼스널 스타일 & 컬러 분석 서비스

## 프로젝트 개요 (Overview)

PersonaStyle은 **Google Gemini AI**를 핵심 엔진으로 활용하는 퍼스널 컬러 및 스타일 분석 서비스다. 사진 한 장 혹은 텍스트 자기소개만으로 AI가 퍼스널 컬러 시즌, 체형, 얼굴형을 분석하고, 패션·뷰티·라이프스타일 전반에 걸친 구체적인 스타일링 가이드를 제공한다.

단순한 분석을 넘어 **바이럴 공유 카드 생성**, **페르소나 궁합 매칭**, **실시간 트렌드 집계**, **프리미엄 PDF 리포트**까지 갖춘 완결된 SaaS 프로덕트다.

| 항목 | 내용 |
|------|------|
| 프레임워크 | Next.js 16.1.6 (App Router) + React 19 |
| 언어 | TypeScript (strict) |
| AI | Google Gemini 1.5 Flash / Pro |
| 백엔드/DB | Supabase (PostgreSQL + pgvector + RLS) |
| 인증 | Supabase Auth (Magic Link, Social Login) |
| 결제 | Portone (iamport) |
| 모니터링 | Sentry (서버/엣지/클라이언트 전계층) |
| 배포 | Vercel |

---

## 핵심 파이프라인 (Core Pipeline)

\`\`\`
[사용자 입력]
    │
    ├─ 사진 업로드 → 클라이언트에서 압축 (1024px, quality 0.7)
    └─ 텍스트 입력 → 그대로 전달
           │
           ▼
[POST /api/analyze]
    │  1. Zod 스키마 검증 (analyzeRequestSchema)
    │  2. 입력 모드 판별 (photo / text / combined)
    │  3. AnalysisService.performAnalysis() 실행
    │       ├─ buildPrompt() → 모드별 프롬프트 조립
    │       ├─ FALLBACK_MODELS 순회 (Pro → Flash → Flash-8B)
    │       │     ├─ 성공 → JSON 파싱 + Zod VisualProfile 검증
    │       │     ├─ RATE_LIMIT → 재시도 대기 후 retry
    │       │     ├─ DAILY_QUOTA_EXHAUSTED → 다음 모델로 전환
    │       │     └─ SPENDING_CAP / INVALID_KEY → 즉시 중단 & 에러 throw
    │       └─ 범주화된 GeminiErrorInfo 반환 (7가지 에러 유형)
    │
    ▼
[클라이언트 수신]
    │  1. saveAnalysisToHistory() 실행
    │       ├─ Supabase 세션 있음 → DB INSERT (analysis_history)
    │       └─ 세션 없음 → LocalStorage fallback (최대 20개)
    │  2. AnalysisResultDisplay 렌더링
    │
    ▼
[공유 / 확장]
    ├─ GET /api/share/[id]      → Satori + Resvg로 1080×1920 PNG 생성
    ├─ POST /api/match          → pgvector 코사인 유사도 + Gemini 궁합 텍스트
    ├─ GET /api/trend           → persona_stats 테이블 실시간 조회
    └─ POST /api/premium/analyze → Gemini 1.5 Pro 심층 분석 + PDF 생성
\`\`\`

---

## 프로젝트 구조 (Project Structure)

\`\`\`
src/
├── app/                          # Next.js App Router (페이지 + API)
│   ├── api/
│   │   ├── analyze/              # 메인 분석 API
│   │   ├── share/[id]/           # 공유 카드 이미지 생성 API
│   │   ├── match/                # 페르소나 매칭 API
│   │   ├── trend/                # 트렌드 통계 API
│   │   ├── premium/
│   │   │   ├── analyze/          # 프리미엄 심층 분석 API
│   │   │   └── pdf/[id]/         # PDF 리포트 다운로드 API
│   │   └── payment/verify/       # 결제 검증 API (Portone)
│   ├── analyze/
│   │   ├── page.tsx              # 분석 입력 페이지 (Client Component)
│   │   └── [id]/page.tsx         # 공유 가능한 분석 결과 페이지 (SSR + 동적 OG)
│   ├── history/                  # 분석 히스토리
│   ├── match/                    # 페르소나 매칭
│   ├── trend/                    # 트렌드 페이지
│   ├── premium/[id]/             # 프리미엄 리포트
│   ├── checkout/                 # 결제 체크아웃
│   └── login/                    # 로그인 (Magic Link + Social)
│
├── features/                     # 기능 기반 아키텍처
│   ├── analyze/
│   │   ├── components/           # UploadForm, TextInput, AnalysisResult
│   │   └── services/
│   │       └── analysisService.ts  # 핵심 분석 서비스 (폴백 로직 포함)
│   ├── home/                     # HeroSection, FeaturesSection
│   ├── shared/
│   │   ├── components/           # ShareImage (Satori용 React 컴포넌트)
│   │   ├── hooks/
│   │   └── types/
│   ├── match/                    # 매칭 UI
│   └── premium/
│       └── components/
│           └── PDFTemplate.tsx   # @react-pdf/renderer 기반 PDF 템플릿
│
├── lib/                          # 공유 유틸리티 및 서비스 레이어
│   ├── gemini.ts                 # Gemini 클라이언트 + 에러 분류기 (7종)
│   ├── prompts.ts                # 모드별 프롬프트 팩토리 (image/text/combined/premium)
│   ├── validation.ts             # Zod 스키마 (요청 + VisualProfile)
│   ├── history.ts                # 하이브리드 히스토리 (Supabase + LocalStorage)
│   ├── matching.ts               # 벡터 유사도 + Gemini 궁합 텍스트
│   ├── payment.ts                # Portone 결제 트랜잭션 관리
│   ├── pdf.tsx                   # React PDF 스트림/버퍼 생성
│   ├── trend.ts                  # 페르소나 통계 RPC 호출
│   ├── logger.ts                 # Sentry 연동 구조화 로거
│   └── supabase/                 # 서버/클라이언트 Supabase 클라이언트
│
├── types/
│   ├── types.ts                  # AnalysisResult, VisualAnalysisProfile 등 핵심 타입
│   └── viral.ts                  # PersonaDesignConfig, PERSONA_DESIGN_TOKENS
│
├── contexts/
│   ├── AuthContext.tsx           # Supabase 세션 전역 관리
│   └── LanguageContext.tsx       # ko / en 다국어 전환
│
└── middleware.ts                 # Supabase SSR 세션 갱신 (Edge Runtime)
\`\`\`

---

## 상세 기능 구현 (Technical Implementation)

### 1. 멀티모달 AI 분석 엔진

**핵심 문제**: Gemini API 할당량 초과 및 일시적 제한 발생 시 서비스 중단 방지

**해결 방법**: \`AnalysisService\`에 3단계 폴백 시스템 구현

\`\`\`typescript
// 모델 우선순위: Pro → Flash → Flash-8B
const FALLBACK_MODELS = [PREMIUM_MODEL_NAME, DEFAULT_MODEL, "gemini-1.5-flash-8b"];

for (const modelName of FALLBACK_MODELS) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try { /* ... */ }
    catch (err) {
      const errorInfo = categorizeGeminiError(err); // 7가지 에러 유형 분류
      if (errorInfo.type === "DAILY_QUOTA_EXHAUSTED") break; // 다음 모델로
      if (errorInfo.type === "RATE_LIMIT") await sleep(retryDelay); // 재시도
      if (errorInfo.type === "SPENDING_CAP_EXHAUSTED") throw; // 즉시 중단
    }
  }
}
\`\`\`

**입력 모드 3가지** — 모드에 따라 프롬프트가 다르게 조립된다:
- \`photo\`: 사진만 → \`ADVANCED_VISUAL_ANALYSIS_INSTRUCTION\` + Fitzpatrick Scale 기반 피부톤 정규화
- \`text\`: 텍스트만 → 성격/상황 기반 추론 프롬프트
- \`combined\`: 사진 + 텍스트 → 시각 분석과 자기소개를 교차 분석하는 통합 프롬프트

**응답 스키마**: AI 응답을 Zod \`visualAnalysisSchema\`로 검증. 얼굴형(6종), 체형(6종), Fitzpatrick 피부톤(6단계) 등 열거형 값으로 정규화.

---

### 2. 서버사이드 공유 카드 생성

**기술**: Satori (JSX → SVG) + @resvg/resvg-js (SVG → PNG)

분석 결과의 \`persona_type\`에 따라 \`PERSONA_DESIGN_TOKENS\`에서 고유한 배경색, 패턴 유형, 액센트 컬러를 결정한다. 최종 이미지는 **1080×1920 (9:16)** PNG로 생성되어 소셜 미디어 공유에 최적화된다.

\`\`\`typescript
// 폰트는 최초 요청 시 한 번만 로드하여 메모리 캐싱
let fontCache: ArrayBuffer | null = null;

const svg = await satori(<ShareCard data={...} />, {
  width: 1080, height: 1920,
  fonts: [{ name: 'Noto Sans KR', data: fontCache!, weight: 400 }],
});
const png = new Resvg(svg).render().asPng();
\`\`\`

생성된 이미지는 \`Cache-Control: public, max-age=31536000, immutable\`로 CDN 영구 캐싱된다. 이미지 접근 시 \`share_count\`도 원자적으로 증가한다.

분석 결과 페이지(\`/analyze/[id]\`)는 **동적 OG 메타태그**를 서버에서 생성하여 SNS 공유 시 분석 결과 카드가 자동으로 미리보기에 표시된다.

---

### 3. 벡터 기반 페르소나 궁합 매칭

**기술 스택**: pgvector (PostgreSQL 확장) + Gemini Embedding (1536차원)

Supabase에 \`vector(1536)\` 컬럼을 갖는 \`analysis_history\` 테이블에 각 분석의 임베딩이 저장된다. 궁합 계산은 PostgreSQL RPC 함수를 통해 서버에서 수행된다.

\`\`\`sql
-- 코사인 유사도 계산 (pgvector 코사인 거리 연산자)
RETURN 1 - (v1 <=> v2);
\`\`\`

매칭 결과는 단순 점수를 넘어, Gemini가 두 페르소나 유형과 점수를 바탕으로 **한국어 궁합 리포트 텍스트**를 생성한다. 보안상 \`source_id\`의 소유권을 서버에서 검증한 후에만 매칭이 실행된다.

---

### 4. 프리미엄 분석 + PDF 리포트

**접근 제어**: 프리미엄 분석 API는 \`payment_transactions\` 테이블의 \`status = 'paid'\` 레코드를 서버에서 직접 확인한다. 클라이언트에서 넘어오는 어떤 값도 신뢰하지 않는 Zero-Trust 접근 방식.

**분석 수준**: 기본 분석이 \`gemini-1.5-flash\`를 사용한다면, 프리미엄은 \`gemini-1.5-pro\`를 사용하며 프롬프트도 전혀 다르다. 컬러 심리학, 퍼스널 브랜드 전략, 비즈니스/소셜/캐주얼 시나리오별 파워 드레싱 가이드, 1년 액션 플랜까지 생성된다.

**PDF 생성**: \`@react-pdf/renderer\`의 \`renderToBuffer()\`로 \`PDFTemplate\` React 컴포넌트를 서버에서 직접 PDF 바이너리로 변환한다.

---

### 5. 하이브리드 데이터 지속성

로그인 여부에 상관없이 서비스가 동작하도록 이중 저장 전략을 구현했다.

| 조건 | 저장소 | 특징 |
|------|--------|------|
| 로그인 + Supabase 설정 됨 | Supabase DB | UUID로 영구 공유 가능, 크로스 디바이스 동기화 |
| 비로그인 | LocalStorage | 최대 20개, 브라우저 내 임시 저장 |

\`saveAnalysisToHistory()\`는 Supabase 저장 실패 시 자동으로 LocalStorage로 폴백하며, 반환값으로 사용 가능한 ID를 항상 제공한다.

---

### 6. 보안 및 관측 가능성

**Row Level Security (RLS)**: 모든 테이블에 RLS를 활성화. 각 정책은 \`auth.uid() = user_id\` 조건으로 소유권을 강제한다. 프리미엄 리포트는 결제 완료 레코드가 존재하는 경우에만 SELECT를 허용하는 복합 정책을 적용했다.

**트렌드 집계의 익명성**: \`refresh_persona_stats()\` RPC는 \`user_id\`를 전혀 참조하지 않고 순수 집계(COUNT, RATIO)만 수행하여 개인 식별 정보가 통계에 노출되지 않는다.

**Sentry 전계층 연동**: \`sentry.client.config.ts\`, \`sentry.server.config.ts\`, \`sentry.edge.config.ts\`로 각 런타임별 설정을 분리. \`logger.error()\`는 항상 Sentry에 예외를 캡처하고, \`logger.warn()\`은 경고 레벨 이벤트를 전송한다.

**입력 검증**: 모든 API 라우트는 Zod 스키마 검증을 통과한 후에만 비즈니스 로직을 실행한다.

---

## 데이터베이스 스키마 (Database Schema)

\`\`\`
analysis_history
├── id (UUID, PK)
├── user_id (FK → auth.users)
├── input_type (photo | text | combined)
├── summary, analysis, fashion, beauty, action_items (JSONB)
├── visual_profile (JSONB) — Fitzpatrick, 체형, 얼굴형 등 정규화 데이터
├── embedding (VECTOR(1536)) — pgvector 코사인 유사도용
├── persona_type, core_keywords
├── is_public, share_count
└── RLS: 소유자만 SELECT / INSERT / DELETE

persona_matches
├── source_id, target_id (FK → analysis_history)
├── score (0~100, 코사인 유사도 기반)
└── analysis_text (Gemini 생성 궁합 텍스트)

persona_stats
├── persona_type (UNIQUE)
├── count, ratio
└── refresh_persona_stats() RPC로 익명 집계 갱신

premium_reports
├── analysis_id (FK → analysis_history)
├── deep_analysis_json (JSONB)
├── payment_id (FK → payment_transactions)
└── RLS: 결제 완료(status='paid') 시에만 접근 허용

payment_transactions
├── merchant_uid (UNIQUE)
├── imp_uid (Portone 결제 고유 ID)
├── status ENUM (ready | paid | cancelled | failed)
└── RLS: 소유자만 조회 / 수정 가능
\`\`\`

---

## 사용 기술 및 라이브러리 (Tech Stack)

### Frontend
| 분류 | 라이브러리 | 용도 |
|------|-----------|------|
| 프레임워크 | Next.js 16 (App Router) | SSR, 동적 메타태그, API Routes |
| UI | React 19, Tailwind CSS v4 | 컴포넌트, 스타일링 |
| 애니메이션 | Framer Motion | 페이지 전환, 로딩 UX |
| 아이콘 | Lucide React | 아이콘 시스템 |
| 토스트 | Sonner | 비침습적 알림 |
| 폰트 | Montserrat + Cormorant (Google Fonts) | 디스플레이 + 바디 타이포그래피 |

### Backend & AI
| 분류 | 라이브러리 | 용도 |
|------|-----------|------|
| AI | @google/generative-ai | Gemini 1.5 Flash / Pro 멀티모달 추론 |
| 데이터베이스 | @supabase/supabase-js + @supabase/ssr | PostgreSQL + pgvector + Auth + Storage |
| 서버 이미지 생성 | satori + @resvg/resvg-js | JSX → SVG → PNG 서버사이드 렌더링 |
| PDF | @react-pdf/renderer | 서버사이드 A4 PDF 생성 |
| 검증 | zod v4 | API 입력 및 AI 응답 스키마 검증 |
| 결제 | Portone (iamport) | 신용카드, 카카오페이 등 국내 결제 |

### 관측 가능성 & 품질
| 분류 | 라이브러리 | 용도 |
|------|-----------|------|
| 에러 추적 | @sentry/nextjs | 클라이언트/서버/엣지 전계층 에러 모니터링 |
| 단위 테스트 | Vitest + @testing-library/react | 컴포넌트 및 서비스 테스트 |
| E2E 테스트 | Playwright | 브라우저 통합 테스트 |
| 린터 | ESLint (Next.js config) | 코드 품질 |

---

## 주요 구현 특징 (Key Highlights)

1. **Graceful AI Degradation**: 단일 모델 의존 없이 3개 Gemini 모델을 체인으로 연결. 에러 유형(할당량 초과 / 레이트 리밋 / 결제 한도 초과)에 따라 재시도·모델전환·즉시중단을 구분하여 서비스 가용성을 극대화했다.

2. **서버사이드 이미지 파이프라인**: 공유 카드 이미지를 클라이언트가 아닌 서버에서 생성(Satori + Resvg)함으로써 일관된 렌더링 품질을 보장하고, CDN 영구 캐싱으로 이후 요청의 비용을 0으로 만들었다.

3. **Privacy-First 벡터 DB 설계**: pgvector 기반 유사도 검색을 PostgreSQL RPC 레이어에 캡슐화하여 클라이언트에 벡터 데이터가 노출되지 않는다. 트렌드 통계는 순수 집계만 수행하여 역추적이 불가능하다.

4. **Zero-Trust 결제 검증**: 프리미엄 기능 접근 시 클라이언트의 어떤 값도 신뢰하지 않고, 서버에서 직접 \`payment_transactions\` 테이블의 \`status = 'paid'\`를 검증한다. DB 수준의 복합 RLS 정책으로 이중 보호를 구현했다.

5. **하이브리드 스토리지 패턴**: 로그인 없이도 서비스 핵심 기능이 동작하도록 Supabase ↔ LocalStorage 이중 저장 전략을 구현. 로그인 후에는 자동으로 클라우드 동기화된다.

6. **동적 OG 이미지 연계**: \`/analyze/[id]\` 페이지는 서버에서 분석 데이터를 조회하여 \`generateMetadata()\`로 동적 OG 태그를 생성하고, \`og:image\`를 공유 카드 API(\`/api/share/[id]\`)와 연결한다. SNS 공유 시 분석 결과 카드가 자동 미리보기로 표시된다.

7. **Fitzpatrick Scale 기반 시각 분석**: 단순한 "밝은/어두운 피부"가 아닌 의학적으로 표준화된 Fitzpatrick Scale(Type I~VI)을 적용하여 피부톤을 정규화한다. AI 응답을 Zod 열거형 스키마로 검증함으로써 데이터 정합성을 보장한다.
`,
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Gemini API",
      "Supabase",
      "Satori",
    ],
    liveUrl: "https://persona-style.vercel.app",
    imageUrl: "/images/project-persona-style.png",
    accentColor: "#a855f7",
  },
  {
    id: "spend-intervention",
    title: "멈칫",
    summary:
      "지출 후회는 항상 하루 뒤에 온다. 소비 직후 AI가 개입하는 PWA — 오픈뱅킹·익명 커뮤니티·실시간 부채 지표.",
    origin:
      "소비 후회는 늘 늦게 오기 때문에, 지출 직후에 생각을 멈추게 하는 개입 도구가 필요하다고 느꼈습니다.",
    brandSignal:
      "일상의 작은 후회를 AI 피드백, 금융 데이터, 커뮤니티 흐름이 결합된 행동 변화 제품으로 바꿨습니다.",
    description: `# 멈칫 — 소비 개입 PWA

## 프로젝트 개요 (Overview)

**멈칫**은 부채 상환을 전제로 한 소비 개입 앱이다. 사용자는 Google 로그인 후 실명 계정과 분리된 **익명 프로필**로 소비를 기록하고 커뮤니티 활동을 한다.

핵심 경험은 세 단계다.

1. 지출 기록 즉시 → Gemini 2.5 Flash 기반 AI 피드백 생성
2. "지금 이 소비가 부채 해방을 얼마나 늦추는가" 실시간 지표 제공
3. 소비를 익명 커뮤니티 이야기로 변환 → 양방향 반응(정신 차려 / 힘내) 수집

| 항목 | 내용 |
|------|------|
| 프레임워크 | Next.js 16.2 (App Router) + React 19 |
| 언어 | TypeScript (strict) |
| AI | Gemini 2.5 Flash |
| 백엔드/DB | Firebase Auth + Firestore + Firestore REST 직접 래핑 |
| 상태관리 | Zustand (세션) + SWR (서버 상태 캐시) |
| 배포 | Vercel (PWA) |

---

## 핵심 파이프라인 (Core Pipeline)

\`\`\`
[Google 로그인]
    │
    ▼
/api/auth/bootstrap
    ├─ Firebase ID 토큰 검증 (Google Identity Toolkit)
    ├─ Users / IdentityMappings / Profiles 초기화
    └─ 익명 프로필 + 총부채 반환
           │
           ▼
[지출 등록 /api/spendings]
    ├─ generateSpendingFeedback() → Gemini 2.5 Flash
    └─ Firestore Spendings 컬렉션 저장
           │
           ▼
[홈 대시보드]
    ├─ 최근 7일 일평균 소비
    ├─ 총부채 ÷ 소비 페이스 = 상환 추정 일수
    └─ KFTC 오픈뱅킹 거래 → Spendings 변환
           │
           ▼
[익명 커뮤니티]
    └─ 지출 연결 게시글 + 양방향 반응 투표
\`\`\`

---

## 상세 기능 구현 (Technical Implementation)

### 1. 실명·익명 이중 정체성 분리

\`Users\`, \`IdentityMappings\`, \`Profiles\` 세 컬렉션으로 정체성을 명시적으로 분리했다. 로그인 UID와 커뮤니티 익명 ID는 매핑 문서로만 연결되며, 게시글·투표는 항상 익명 ID 기준으로 처리된다.

### 2. 소비 개입 포인트

지출 저장 직전 Gemini 2.5 Flash에 사용자의 총부채와 지출 이유를 포함한 프롬프트를 전송해 AI 피드백을 생성한다. AI는 브라우저가 아닌 서버에서만 호출된다.

### 3. Firestore REST + 사용자 토큰 (권한 재사용)

Firestore Admin SDK 대신 \`firestore-rest.ts\`를 통해 REST API를 호출하고 Firebase ID 토큰을 그대로 전달한다. 서버가 우회 권한을 갖지 않고 Firestore Rules를 단일 권한 경계로 재사용하는 구조다.

### 4. KFTC 오픈뱅킹 연동

- \`/api/openbanking/connect/start\`: state·UID·토큰을 httpOnly 쿠키에 저장 후 KFTC 인가 URL 반환
- \`/api/openbanking/connect/callback\`: state 검증 → access token 교환 → 계좌 메타데이터 저장
- \`syncKftcSpendings()\`: 출금 거래만 \`Spendings\`로 변환, \`OpenBankingTransactions\`에 원본 보관(중복 방지)

### 5. Dev Preview 모드

로그인 없이 홈·커뮤니티·글쓰기 전체 흐름을 확인할 수 있는 프리뷰 레이어를 1급 기능으로 포함. 별도 mock 서버 없이 더미 사용자·지표·게시글로 실제 UI 경로를 그대로 따라간다.

---

## 사용 기술 및 라이브러리 (Tech Stack)

| 분류 | 기술 |
|------|------|
| Framework | Next.js 16.2 App Router, React 19 |
| Auth / DB | Firebase Auth, Firestore, Firestore REST |
| AI | Google Generative AI SDK (Gemini 2.5 Flash) |
| 상태 | Zustand (세션), SWR (서버 캐시) |
| Styling | Tailwind CSS v4 |
| PWA | @ducanh2912/next-pwa |
| Testing | Playwright |

---

## 주요 구현 특징 (Key Highlights)

1. **소비 개입 타이밍**: 저장 직전 AI 피드백 생성으로 지출 직후 즉각적인 인터벤션 포인트를 설계했다.
2. **이중 정체성 아키텍처**: 실명 계정과 익명 프로필을 3개 컬렉션으로 명시 분리, Firestore Rules에서 익명 ID 소유권을 강제 검증한다.
3. **오픈뱅킹 도메인 분리**: 외부 금융 데이터를 Connections / Accounts / Transactions / Tokens로 분리해 내부 Spendings 도메인과 결합도를 최소화했다.
4. **서버 권한 우회 금지**: Admin SDK 대신 사용자 토큰을 서버에서도 그대로 사용해 Firestore Rules를 단일 권한 경계로 유지했다.
`,
    techStack: [
      "Next.js",
      "TypeScript",
      "Firebase",
      "Gemini API",
      "Zustand",
      "SWR",
    ],
    liveUrl: "https://spend-intervention.vercel.app",
    imageUrl: "/images/project-spend-intervention.png",
    accentColor: "#f97316",
  },
  {
    id: "cafe-book",
    title: "Cafe Book (카페 도감)",
    summary:
      "가 본 카페를 기억하고, 브루잉 레시피를 정리하기 위해 만들었습니다. 카카오 지도 + Firebase 실시간 동기화로 만든 카페 기록·레시피 공유 플랫폼.",
    origin:
      "좋았던 카페와 커피 경험을 사진첩이나 메모장에 흩어두는 방식이 아쉬워서 만들었습니다.",
    brandSignal:
      "개인 기록 욕구를 지도, 실시간 동기화, 레시피 공유가 있는 생활형 서비스로 구성했습니다.",
    description: `# Cafe Book 프로젝트 설명서

## 프로젝트 개요

Cafe Book은 카페 지도 탐색, 카페 평가와 즐겨찾기, 커피 레시피 기록과 공유를 하나의 SPA로 묶은 React 기반 웹 애플리케이션입니다. Firebase Auth와 Firestore를 백엔드로 사용하고, Kakao Maps SDK와 Kakao REST API를 통해 지도, 위치, 카페 이미지 탐색 흐름을 구성합니다.

이 프로젝트의 핵심 가치는 실제 서버 애플리케이션을 별도로 두지 않고도 인증, 권한, 데이터 저장, 지도 UX, PWA 배포, E2E 검증까지 프론트엔드 중심으로 운영 가능하게 만든 점입니다.

## 핵심 사용자 흐름

\`\`\`text
사용자
  ├─ 홈(\`/\`)에서 지도, 레시피, 커뮤니티로 이동
  ├─ 지도(\`/map\`)에서 카페 검색, 현재 위치 이동, 카페 카드 확인
  ├─ 로그인 후 레시피(\`/recipe\`) 작성, 수정, 삭제
  ├─ 레시피 상세(\`/recipe/:id\`)에서 공개 레시피 조회, 복사, 가이드 실행
  ├─ 커뮤니티(\`/community\`)에서 공개 레시피 피드 탐색
  └─ 관리자(\`/admin\`)에서 카페 CRUD, 이미지 캐시 초기화, 집계 필드 마이그레이션
\`\`\`

## 아키텍처

Cafe Book은 Vite가 번들링하는 클라이언트 사이드 React 애플리케이션입니다. \`src/main.tsx\`가 React 앱을 부트스트랩하고, \`src/App.tsx\`가 \`BrowserRouter\`와 라우트 보호 컴포넌트를 조합합니다.

\`\`\`text
cafe-book/
├── src/
│   ├── api/                  # Firebase, Kakao, E2E mock 데이터 접근 계층
│   ├── components/           # 공용 UI, 지도/카페 카드, 라우트 가드
│   ├── components/recipe/    # 레시피 폼, 카드, 타임라인, 가이드, 소셜 UI
│   ├── hooks/                # 인증, 카페, 레시피, 위치, 이미지 로딩 상태 관리
│   ├── pages/                # 라우트 단위 화면
│   ├── types/                # Cafe, User, Recipe 등 도메인 타입
│   ├── utils/                # 검색, 레시피 계산, Kakao SDK 로딩, 에러 변환
│   └── test/                 # Vitest 전역 설정과 일부 단위 테스트
├── tests/
│   ├── e2e/                  # Playwright 사용자 흐름 테스트
│   └── unit/                 # Vitest 단위/렌더 테스트
├── firebase.json             # Firebase Hosting, Firestore database 설정
├── firestore.rules           # Firestore 권한 정책
├── vite.config.ts            # React, PWA, Vitest 설정
└── playwright.config.ts      # E2E 서버와 브라우저 프로젝트 설정
\`\`\`

## 데이터와 권한 모델

Firestore 컬렉션은 코드와 보안 규칙 기준으로 \`cafes\`, \`interactions\`, \`users\`, \`recipes\`, \`recipeLikes\`, \`recipeComments\`를 사용합니다.

| 도메인 | 주요 파일 | 권한 모델 |
| --- | --- | --- |
| 카페 | \`src/api/cafeApi.ts\` | 누구나 읽기 가능, 생성/삭제는 관리자만 가능, 이미지와 집계 필드는 제한적 업데이트 허용 |
| 카페 상호작용 | \`src/api/interactionApi.ts\` | 누구나 읽기 가능, 인증 사용자는 자신의 리뷰와 즐겨찾기만 쓰기 가능 |
| 레시피 | \`src/api/recipeApi.ts\` | 공개 레시피는 누구나 읽기 가능, 비공개와 쓰기 작업은 작성자 중심 |
| 레시피 소셜 | \`src/api/recipeInteractionApi.ts\` | 좋아요와 댓글은 인증 사용자 중심, 공개 레시피 댓글은 공개 조회 가능 |
| 관리자 | \`src/hooks/useAdminStatus.ts\`, \`firestore.rules\` | \`users/{uid}.role == admin\` 또는 \`admin@cafebook.com\` 이메일 기준 |

Firebase 초기화는 \`src/api/firebase.ts\`에서 수행합니다. Firestore는 네트워크 차단 환경 대응을 위해 \`experimentalForceLongPolling\`을 사용하고, 반복 실패 시 \`terminate\`와 IndexedDB persistence 초기화를 통해 자가 치유를 시도합니다.

## 지도와 위치 흐름

지도 화면은 \`src/pages/MapPage.tsx\`가 상태를 조합하고 \`src/components/MapContainer.tsx\`가 Kakao Map 렌더링을 담당합니다. Kakao SDK 로딩은 \`src/utils/mapLoader.ts\`에서 분리되어 있고, E2E 환경에서는 실제 지도 SDK 대신 테스트 가능한 대체 DOM을 렌더링합니다.

현재 위치 흐름은 \`src/hooks/useGeolocation.ts\`에서 권한 상태와 좌표 요청을 관리합니다. \`MapPage\`는 위치 요청 성공 시 선택된 카페를 해제하고 지도 중심을 즉시 갱신합니다. 모바일에서는 하단 Archives 패널 상태에 따라 현재 위치 버튼, 권한 안내, 선택 카페 카드의 위치를 조절합니다.

## 레시피 도메인

레시피는 \`src/types/recipe.ts\`의 \`Recipe\`와 \`ExtractionStep\` 타입을 중심으로 구현되어 있습니다. 단순 텍스트 기록이 아니라 원두명, 원산지, 로스팅 포인트, 물 온도, 원두량, 물량, 추출 비율, 단계별 물 사용량, 누적 물량, 단계 시간, 향미 프로필과 태그를 구조화해 저장합니다.

레시피 작성과 수정은 \`src/components/recipe/RecipeForm.tsx\`를 공유합니다. 상세 화면은 \`src/pages/RecipeDetailPage.tsx\`에서 소유자 권한, 공개 여부, 복사, 삭제, 타임라인, 추출 가이드, 향미 시각화를 함께 처리합니다. 과거 데이터의 단계 시간이 누락된 경우 \`src/pages/recipeDetailTiming.tsx\`에서 상세 화면 진입 시점에 계산해 표시하는 lazy normalization 방식을 사용합니다.

## 테스트 전략

테스트는 Vitest와 Playwright를 함께 사용합니다.

| 계층 | 명령 | 범위 |
| --- | --- | --- |
| 타입과 번들 | \`npm run build\` | \`tsc\`와 Vite production build |
| 단위 테스트 | \`npm run test:unit\` | 유틸, 훅, 인증, 레시피 계산, 소셜 로직 |
| E2E 테스트 | \`npm run test:e2e\` | 로그인, 관리자 CRUD, 지도, 레시피 작성/상세, 공개 접근 |

E2E에서는 \`window.isE2ETest\` 플래그를 사용합니다. API 계층은 개발 모드와 이 플래그를 확인해 Firestore 대신 \`localStorage\`의 \`mock_user\`, \`mock_cafes\`, \`mock_recipes\`, \`mock_interaction_*\` 데이터를 사용합니다. 이 방식은 실제 Firebase 데이터를 오염시키지 않으면서 라우팅과 UI 흐름을 브라우저에서 검증하기 위한 프로젝트 고유 패턴입니다.

## PWA와 배포

\`vite-plugin-pwa\`가 \`vite.config.ts\`에서 설정되어 있으며, 앱 이름, 아이콘, \`standalone\` display, portrait orientation, Workbox runtime caching을 구성합니다. Firebase Hosting은 \`firebase.json\`에서 \`dist\`를 public directory로 사용하고, SPA 직접 경로 새로고침을 위해 모든 경로를 \`/index.html\`로 rewrite합니다. \`public/_redirects\`도 동일하게 \`/* /index.html 200\` fallback을 제공합니다.

## 기술 스택

| 영역 | 사용 기술 |
| --- | --- |
| 앱 프레임워크 | React 18, TypeScript 5, Vite 5 |
| 라우팅 | React Router DOM v7 |
| 스타일링 | Tailwind CSS, Radix UI primitives, class-variance-authority, tailwind-merge |
| 지도 | Kakao Maps JavaScript SDK, \`react-kakao-maps-sdk\`, Kakao REST Image Search |
| 백엔드 | Firebase Auth, Firestore, Firebase Hosting |
| PWA | \`vite-plugin-pwa\`, Workbox runtime caching |
| 테스트 | Vitest, Testing Library, Playwright |

## 구현상의 특징

- Firebase API 접근을 \`src/api\`에 집중시켜 화면은 대부분 훅과 API 함수에 의존합니다.
- 지도 화면은 PC와 모바일의 레이아웃 요구가 달라 \`Layout\`, \`Sidebar\`, \`MapPage\`, \`MapContainer\`, \`CafeInfoPanel\`이 역할을 나눕니다.
- E2E mock은 테스트 파일이 아니라 런타임 API 계층에서 분기하므로 실제 사용자 흐름과 가까운 방식으로 검증합니다.
- Firestore rules는 클라이언트 권한 모델과 맞물려 공개 읽기, 소유자 쓰기, 관리자 전용 작업을 분리합니다.
- 레시피 상세는 공개 접근과 로그인 사용자 기능이 공존하므로 \`ProtectedRoute\`가 아닌 상세 내부 권한 검사를 사용합니다.
`,
    techStack: [
      "React",
      "TypeScript",
      "Firebase",
      "Kakao Maps API",
      "Tailwind CSS",
    ],
    liveUrl: "https://cafe-book.vercel.app",
    imageUrl: "/images/project-cafe-book.png",
    accentColor: "#ff9800",
  },
  {
    id: "threads-autoposter",
    title: "Threads Auto-Poster",
    summary:
      "매일 콘텐츠 올리는 게 귀찮았다. 트렌드 수집→AI 작성→자동 발행까지, Threads 운영 전체를 자동화한 시스템.",
    origin:
      "매일 트렌드를 찾고 글을 쓰고 발행하는 반복 작업이 귀찮아서, 콘텐츠 운영 흐름 자체를 자동화했습니다.",
    brandSignal:
      "크롤링, AI 생성, 발행, 성과 추적을 연결해 반복 업무를 운영 가능한 자동화 시스템으로 만들었습니다.",
    productFlow: [
      "개발/AI 소스에서 트렌드와 뉴스를 수집",
      "Gemini로 주제를 선별하고 Threads 포맷 콘텐츠를 생성",
      "예약 발행, 인사이트 수집, 성과 기반 few-shot 개선으로 순환",
    ],
    keyDecisions: [
      "루트 Node.js 워커와 Next.js 대시보드를 분리해 운영과 분석을 나눔",
      "Firestore를 운영 상태 기준 저장소로 두고 로컬 JSON을 부트스트랩/폴백으로 사용",
      "최근 발행 이력과 품질 분석을 반영해 중복과 포맷 단조로움을 줄임",
    ],
    proofSignals: [
      "크롤링, 생성, 승인/보류, 발행, 성과 추적까지 콘텐츠 운영 전 과정을 자동화",
      "Meta Threads API 연동과 토큰/스케줄 관리 흐름 포함",
      "품질 리포트와 few-shot 예시 승격으로 생성 결과를 반복 개선",
    ],
    description: `# Threads Auto-Poster

## 개요

\`threads-autoposter\`는 매일 개발 및 AI 관련 이슈를 수집하고, 이를 Threads용 게시물로 생성한 뒤 자동 발행하고, 이후 수집한 성과 데이터를 다음 생성 과정에 다시 반영하는 TypeScript 기반 운영 시스템입니다.

현재 저장소는 성격이 다른 두 애플리케이션을 함께 포함합니다.

1. 루트 디렉터리의 Node.js 워커 및 운영 제어 영역
2. \`dashboard/\` 하위의 별도 Next.js 분석 대시보드

실질적인 핵심은 루트 워커입니다. 이 워커는 외부 소스를 크롤링하고, Gemini로 핵심 트렌드를 선별하고, 최근 발행 이력과 비교해 중복을 걸러내고, 한국어 또는 영어 Threads 글을 생성하고, 승인된 글을 발행하며, 이후 인사이트를 수집하고, 성과가 좋은 게시물을 few-shot 예시로 승격시켜 다음 생성 품질을 높입니다.

## 제품 범위

이 프로젝트는 단순히 스케줄에 맞춰 LLM 결과를 올리는 봇이 아닙니다. 하나의 콘텐츠 파이프라인 안에 다음 역할이 함께 묶여 있습니다.

- 여러 개발자 커뮤니티에서 트렌드 수집
- 단순 키워드 규칙이 아닌 AI 기반 주제 선별
- 최근 발행 이력 기준 중복 억제
- 프롬프트 메모리, 톤 제약, 성과 피드백이 들어간 스레드 생성
- Threads 댓글 체인을 포함한 자동 게시
- 스케줄, 토픽, 보류 게시물, 성과 지표를 다루는 운영 대시보드
- 글쓰기 패턴과 포맷 다양성을 점검하는 품질 분석

즉, 이 저장소는 단발성 포스팅 스크립트보다는 Threads 운영 엔진에 가깝습니다.

## 아키텍처

### 1. 워커 런타임

루트 워커는 [\`src/index.ts\`](/D:/development/threads-autoposter/src/index.ts)에서 시작됩니다. 이 엔트리포인트는 환경변수 기반 설정을 로드하고, 현재 실행 상태를 출력하며, \`--now\` 및 \`--dry-run\` 플래그를 처리하고, 일반 실행 시에는 스케줄러 싱글턴을 시작합니다.

핵심 오케스트레이터는 [\`src/services/scheduler.ts\`](/D:/development/threads-autoposter/src/services/scheduler.ts)에 있습니다. 이 스케줄러는 다음 책임을 가집니다.

- 사용자 정의 스케줄 또는 discovery mode 스케줄 관리
- 일 단위 스케줄 새로고침
- 일간 및 주간 품질 분석 작업 실행
- 지연 수집 방식의 Threads 인사이트 작업 실행
- 전체 콘텐츠 파이프라인 실행

### 2. 데이터 및 상태 모델

이 프로젝트는 두 가지 저장 계층을 함께 사용합니다.

- Firestore: 운영 시점의 기본 데이터베이스
- \`data/\` 디렉터리의 로컬 JSON 파일: 초기값, 일부 설정, 폴백 저장소

Firestore가 실질적인 기준 저장소인 영역은 다음과 같습니다.

- 보류 및 발행 게시물
- few-shot 예시
- 스케줄 설정
- 토큰 메타데이터
- 품질 분석 리포트

반면 로컬 파일도 여전히 운영상 의미가 있습니다.

- [\`data/topics.json\`](/D:/development/threads-autoposter/data/topics.json): 토픽, 제외 키워드, 신뢰 소스 설정
- [\`data/examples.json\`](/D:/development/threads-autoposter/data/examples.json): few-shot 예시의 시드 또는 백업
- [\`data/schedules.json\`](/D:/development/threads-autoposter/data/schedules.json): 스케줄 상태의 폴백 또는 초기 부트스트랩 데이터
- Docker 진입 시 비어 있는 \`/app/data\` 볼륨에 기본 파일 복사

이 구조는 의도적입니다. 운영 이력과 가변 상태는 Firestore에 두고, 초기 구성과 부트스트랩 데이터는 파일로 유지해 로컬 개발과 마이그레이션 비용을 낮추고 있습니다.

### 3. 운영 인터페이스

운영자가 쓰는 UI는 현재 두 개로 나뉘어 있습니다.

루트 애플리케이션은 [\`src/server.ts\`](/D:/development/threads-autoposter/src/server.ts)에서 Express 서버를 띄우고, [\`public/app.js\`](/D:/development/threads-autoposter/public/app.js) 기반의 정적 대시보드를 제공합니다. 이 레거시 제어면은 다음 기능을 담당합니다.

- 토픽 관리
- 제외 키워드 관리
- 신뢰 소스 관리
- 스케줄러 시작, 정지, 즉시 실행
- 동적 스케줄 추가 및 삭제
- 보류 게시물 수정, 승인, 즉시 발행, 삭제
- 로그 조회

반면 \`dashboard/\`는 별도의 Next.js 16 분석 대시보드입니다. 이 앱은 Firestore에서 발행 게시물을 직접 읽어와 스레드 목록과 일별 참여도 차트를 렌더링하고, 수동 인사이트 갱신도 제공합니다. 인증은 [\`dashboard/src/proxy.ts\`](/D:/development/threads-autoposter/dashboard/src/proxy.ts)와 [\`dashboard/src/app/actions/auth.ts\`](/D:/development/threads-autoposter/dashboard/src/app/actions/auth.ts)에서 구현된 쿠키 기반 비밀번호 게이트를 사용합니다.

## 핵심 데이터 흐름

전체 흐름을 이해하는 가장 좋은 진입점은 [\`src/services/scheduler.ts\`](/D:/development/threads-autoposter/src/services/scheduler.ts)의 파이프라인 실행 순서입니다.

### 1. 토큰 검증

실제 게시 전에 워커는 [\`src/auth/threads-auth.ts\`](/D:/development/threads-autoposter/src/auth/threads-auth.ts)를 통해 Threads 액세스 토큰을 검증합니다. 검증에 실패하면 토큰 갱신을 시도합니다. 또한 설정된 \`THREADS_USER_ID\`가 토큰 소유자와 다를 경우 이를 자동으로 바로잡습니다.

### 2. 멀티소스 수집

[\`src/services/multi-source-crawler.ts\`](/D:/development/threads-autoposter/src/services/multi-source-crawler.ts)는 전날 기준 콘텐츠를 다음 소스에서 수집합니다.

- Hacker News 상위 스토리
- 여러 Reddit 서브레딧
- dev.to 인기 글

구현상 \`Promise.allSettled\`를 사용하므로, 특정 소스 하나가 실패해도 전체 수집이 중단되지 않습니다. 이후 \`topics.json\`에 등록된 trusted source가 있으면 해당 기사 본문을 추가로 가져와 Gemini로 전문 용어와 핵심 주장을 추출하고, 점수 보정까지 수행합니다.

### 3. 트렌드 합성

[\`src/services/trend-analyzer.ts\`](/D:/development/threads-autoposter/src/services/trend-analyzer.ts)는 수집한 기사 목록을 압축된 형태로 Gemini에 전달하고, 2~3개의 구체적인 트렌드 토픽을 JSON 형식으로 반환받습니다. 이후 이를 내부 표준 구조인 \`ResearchedTopic\`으로 변환합니다.

여기서 중요한 점은 주제 묶음이 규칙 기반 클러스터링 코드가 아니라 모델 기반 의미 해석에 의해 결정된다는 것입니다.

### 4. 중복 억제

[\`src/services/topic-dedup.ts\`](/D:/development/threads-autoposter/src/services/topic-dedup.ts)는 새 후보 토픽을 최근 발행 이력과 비교합니다.

중복 판정은 2단계로 구성됩니다.

- 저비용 Jaccard 스타일 토큰 유사도 검사
- 애매한 경우에만 수행하는 Gemini 의미 중복 검사

의미 검사 자체가 실패하면 파이프라인은 차단보다 진행을 택합니다. 즉, 여기서는 fail-open 성향이 분명합니다.

### 5. 콘텐츠 생성

[\`src/services/content-generator.ts\`](/D:/development/threads-autoposter/src/services/content-generator.ts)는 시스템 전체에서 가장 많은 제품 의사결정이 응집된 계층입니다.

이 서비스는 다음 요소를 합쳐 긴 프롬프트를 구성합니다.

- 고정된 크리에이터 페르소나
- chain-of-thought 스타일의 작성 절차
- 강제된 스레드 구조
- 감정 톤 전략
- Firestore 또는 \`data/examples.json\`에서 읽은 few-shot 예시
- 최근 게시 이력
- 최근 결과물의 품질 경고
- 과거 성과에서 추출한 프롬프트 피드백

생성 결과는 본문과 댓글 체인뿐 아니라 감정 분석용 JSON 블록도 포함합니다. 생성기는 감정 조합이 약하면 재시도하며, 최종적으로 \`mainPost\`와 replies 형태로 파싱합니다.

### 6. 보류 게시물 저장

생성된 게시물은 [\`src/utils/pending-posts-manager.ts\`](/D:/development/threads-autoposter/src/utils/pending-posts-manager.ts)를 통해 Firestore의 \`pending-posts\` 컬렉션에 저장됩니다.

구현상 중요한 사실이 하나 있습니다. \`addPendingPost\`는 현재 새 게시물을 기본적으로 \`approved: true\` 상태로 저장합니다. 즉, 승인 API와 수정 API는 존재하지만, 기본 파이프라인은 생성 직후 자동 승인되고 같은 실행 흐름에서 곧바로 발행 가능한 상태가 됩니다.

### 7. 발행

[\`src/services/threads-publisher.ts\`](/D:/development/threads-autoposter/src/services/threads-publisher.ts)는 Threads 실제 발행을 담당합니다.

이 서비스는 다음 순서로 동작합니다.

- Threads Graph API로 미디어 컨테이너 생성
- 컨테이너 처리 대기
- 본문 게시
- \`reply_to_id\`를 이용한 댓글 체인 순차 게시
- 게시 단계별 재시도 처리
- 실제 발행 없이 출력만 하는 dry-run 지원

특히 컨테이너 게시 전 30초 대기와 댓글 간 5초 대기 같은 Threads API 특화 제약이 코드에 직접 반영되어 있습니다.

### 8. 발행 후 피드백 루프

발행이 끝나면 스케줄러는 permalink를 조회하고 Threads id를 기록합니다. 이후 [\`src/services/performance-tracker.ts\`](/D:/development/threads-autoposter/src/services/performance-tracker.ts)가 두 시점에서 참여 데이터를 수집합니다.

- 발행 후 약 22시간 시점
- 발행 후 약 6.5일 시점

이 데이터는 두 용도로 사용됩니다.

- 대시보드 분석 화면의 지표 렌더링
- 다음 생성 프롬프트에서 어떤 포맷과 훅이 잘 먹히는지에 대한 피드백 제공

### 9. 품질 분석과 예시 승격

[\`src/utils/quality-analyzer.ts\`](/D:/development/threads-autoposter/src/utils/quality-analyzer.ts)는 최근 게시물을 기준으로 출력 일관성을 점검합니다. 현재 확인하는 항목은 다음과 같습니다.

- 포맷 다양성
- 질문형 마무리 비율
- 첫 댓글 시작 문구 반복 여부
- 첫 줄 훅 다양성

또한 [\`src/utils/pending-posts-manager.ts\`](/D:/development/threads-autoposter/src/utils/pending-posts-manager.ts)의 \`promoteExcellentPosts()\`는 성과가 일정 기준을 넘는 게시물을 \`few-shot-examples\` 컬렉션으로 승격합니다. 별도의 학습 시스템 없이도 콘텐츠 생성 품질을 점진적으로 조정하는 방식입니다.

## 주요 기능 영역

### 트렌드 수집 및 정렬

이 프로젝트의 크롤러는 단순히 RSS나 API를 긁는 수준이 아닙니다. 여러 소스를 공통 \`CollectedArticle\` 구조로 정규화하고, 점수와 댓글 수를 포함한 메타데이터를 유지하고, trusted source에 대해서는 추가 LLM 기반 문맥 추출을 수행한 뒤, 그 결과를 정렬해 다음 단계로 넘깁니다.

### 프롬프트 엔지니어링이 곧 제품 로직

이 시스템의 차별점 상당수는 모델 래퍼가 아니라 프롬프트 설계 안에 있습니다. 콘텐츠 생성기는 다음과 같은 제품 의사결정을 담고 있습니다.

- 목소리와 페르소나
- 구조적 변주
- 감정 분포
- 반복 회피
- 링크 사용 방식
- Threads 포맷팅 규칙

즉, 여기서는 프롬프트가 단순 부속물이 아니라 핵심 비즈니스 로직입니다.

### 운영자가 개입 가능한 주제 경계

[\`src/config/topics.ts\`](/D:/development/threads-autoposter/src/config/topics.ts)는 운영자가 자동 수집 영역을 편집할 수 있게 해줍니다. 조정 가능한 축은 다음과 같습니다.

- 대상 토픽
- 제외 키워드
- 신뢰 소스

이 덕분에 시스템은 완전 자동 수집기라기보다 편집 방향을 지정할 수 있는 자동화 파이프라인이 됩니다.

### 이중 대시보드 구조

현재 저장소에는 운영 목적이 다른 두 UI가 공존합니다.

- 루트 Express + 정적 대시보드: 제어 중심
- 별도 Next.js 대시보드: 조회와 분석 중심

이 분리는 저장소가 단일 관리 화면에서 점차 역할 분리된 운영 도구로 이동하는 중이라는 신호로 읽을 수 있습니다.

## 프로젝트 구조

\`\`\`text
threads-autoposter/
├── src/
│   ├── index.ts                    # 워커 엔트리포인트 및 CLI 플래그 처리
│   ├── server.ts                   # 레거시 제어 대시보드용 Express 서버
│   ├── api/routes.ts               # 스케줄, 토픽, 보류 게시물 API
│   ├── auth/threads-auth.ts        # Threads 토큰 검증 및 갱신
│   ├── config/
│   │   ├── index.ts                # 환경변수 기반 런타임 설정
│   │   ├── schedules.ts            # 스케줄 저장 및 discovery mode 로직
│   │   └── topics.ts               # 토픽, 제외 키워드, 신뢰 소스 설정
│   ├── services/
│   │   ├── multi-source-crawler.ts
│   │   ├── trend-analyzer.ts
│   │   ├── topic-dedup.ts
│   │   ├── content-generator.ts
│   │   ├── emotional-analyzer.ts
│   │   ├── threads-publisher.ts
│   │   ├── threads-insights.ts
│   │   └── performance-tracker.ts
│   ├── utils/
│   │   ├── firebase.ts
│   │   ├── pending-posts-manager.ts
│   │   ├── quality-analyzer.ts
│   │   ├── gemini-fallback.ts
│   │   ├── env-updater.ts
│   │   ├── logger.ts
│   │   └── helpers.ts
│   └── __tests__/                  # 핵심 파이프라인 대상 Vitest 테스트
├── public/                         # Express가 서빙하는 레거시 브라우저 대시보드
├── data/                           # 시드 데이터 및 로컬 폴백 파일
├── scripts/                        # 운영용 스크립트 및 마이그레이션 스크립트
├── dashboard/                      # 별도 Next.js 분석 대시보드
└── Dockerfile                      # 워커 컨테이너 빌드 설정
\`\`\`

## 기술 스택

### 루트 워커

- Node.js 20
- TypeScript
- \`node-cron\`
- \`axios\`
- \`@google/genai\`
- \`firebase-admin\`
- \`winston\`
- \`vitest\`

### 대시보드 앱

- Next.js 16 App Router
- React 19
- Tailwind CSS v4
- Recharts
- Firebase Admin SDK

### 외부 연동 시스템

- Threads Graph API
- Hacker News API
- Reddit JSON 엔드포인트
- dev.to API
- Firestore

## 현재 검증 레일

2026-04-20 기준 이 저장소는 세 갈래 품질 레일을 유지합니다.

- [\`.github/workflows/validate-launch.yml\`](/D:/development/threads-autoposter/.github/workflows/validate-launch.yml): 루트 \`README.md\`와 \`docs/demo/*\` 공개 표면 검증
- [\`.github/workflows/dashboard-quality.yml\`](/D:/development/threads-autoposter/.github/workflows/dashboard-quality.yml): \`dashboard/\`의 \`eslint\`와 \`next build\` 검증
- [\`.github/workflows/root-quality.yml\`](/D:/development/threads-autoposter/.github/workflows/root-quality.yml): 루트 워커의 \`tsc\`, \`vitest\`, \`smoke:dry-run\` 검증

즉, 지금은 공개 표면, 운영 대시보드, 루트 워커가 각각 별도 품질 게이트를 가집니다.
루트 워커 쪽은 단순 타입/테스트뿐 아니라 CLI 엔트리포인트 분기까지 smoke test로 확인합니다.

## 주요 구현 결정

### Firestore 중심 운영, 파일 기반 부트스트랩 유지

코드베이스는 분명 로컬 JSON 중심 초기 버전에서 Firestore 기반 서비스로 진화한 상태입니다. 하지만 기존 파일 모델을 완전히 제거하지 않고 초기값과 폴백 용도로 남겨 두었습니다. 이 선택은 로컬 개발과 마이그레이션 비용을 낮추는 데 유리합니다.

### 모든 LLM 호출에 모델 폴백 적용

[\`src/utils/gemini-fallback.ts\`](/D:/development/threads-autoposter/src/utils/gemini-fallback.ts)는 Gemini 모델 목록을 순서대로 받아, 쿼터 초과나 호출 실패 시 다음 모델로 즉시 넘어갑니다. 자동화 워크로드에서는 이런 작은 안정성 계층이 실제 운영 품질에 직접 영향을 줍니다.

### 품질과 성과가 다시 생성으로 되돌아가는 구조

이 프로젝트는 "글 생성"과 "사후 분석"을 분리된 부수 기능으로 두지 않습니다. 최근 출력물의 품질 경고와 성과 인사이트가 다음 생성 프롬프트에 직접 주입됩니다. 별도 학습 인프라 없이도 적응형 생성 시스템처럼 동작하게 만드는 설계입니다.

### 발행 이력이 상태로 남는 구조

생성된 게시물은 발행 전에 저장되고, 발행 후에는 Threads id와 permalink가 기록되며, 나중에는 engagement 스냅샷도 같은 객체에 축적됩니다. 따라서 한 게시물의 생애주기를 생성부터 성과 수집까지 추적할 수 있습니다.

### 두 개의 대시보드는 서로 다른 운영 역할을 반영

레거시 대시보드는 제어면이고, Next.js 대시보드는 분석면입니다. 둘이 공존하면서 다소 중복 개념이 생기긴 했지만, 역할 자체는 분리되어 있어 현재 상태를 혼란이라기보다 이행 단계로 보는 편이 정확합니다.

## 왜 이 프로젝트가 기술적으로 흥미로운가

이 저장소가 흥미로운 이유는 프레임워크 자체보다 제품 동작 복잡도가 높기 때문입니다.

핵심 난점은 다음에 있습니다.

- 노이즈가 많은 외부 소스를 안정적인 콘텐츠 파이프라인으로 바꾸는 일
- LLM을 기사 보강, 주제 선별, 중복 판정, 글쓰기, 감정 분석 등 여러 역할에 쓰는 일
- 시간이 지나도 반복적인 출력으로 무너지지 않도록 상태를 유지하는 일
- 생성 품질과 실제 반응 데이터를 다음 프롬프트로 되먹이는 일
- 자동 실행과 인간 운영 제어를 함께 지원하는 일

결과적으로 이 프로젝트는 LLM 기반 자율 워크플로가 실제 운영 단계로 가면서 어떤 요소를 필요로 하는지 잘 보여주는 예시입니다. 저장소 안에는 이미 마이그레이션, 폴백, 지연형 지표 수집, 운영자 도구, 피드백 기반 프롬프트 개선 같은 현실적인 문제들이 모두 드러나 있습니다.
`,
    techStack: [
      "Node.js",
      "TypeScript",
      "Gemini API",
      "Meta Threads API",
      "node-cron",
    ],
    liveUrl: "https://threads-autoposter-one.vercel.app",
    githubUrl: "https://github.com/tuosm9390/threads-autoposter",
    imageUrl: "/images/project-threads-autoposter-overview.png",
    accentColor: "#000000",
  },
  {
    id: "sumpyo-flutter-app",
    title: "Sumpyo (숨표)",
    summary:
      "감정을 기록하면 AI가 처방전을 써준다면? Flutter 기반 모바일 심리 웰니스 앱 — 오프라인 대응·Supabase 동기화.",
    origin:
      "감정 기록이 단순 일기로 끝나지 않고, 바로 위로와 행동 가이드로 이어졌으면 해서 만들었습니다.",
    brandSignal:
      "개인 감정 데이터를 AI 처방, 로컬 캐시, 원격 동기화까지 이어지는 모바일 웰니스 흐름으로 설계했습니다.",
    description: `# 마음 약방 (Sumpyo AI)

## 프로젝트 개요 (Overview)
**마음 약방 (구 숨표 AI)**은 사용자의 감정을 분석하고 개인화된 심리 치유 처방전을 따뜻한 위로의 메시지로 제공하는 Flutter 기반 모바일 인공지능 애플리케이션입니다. 
복잡한 상태 관리를 Riverpod 기반 Clean Architecture로 추상화하였고, 오프라인 환경 대응을 위한 Local Storage(Hive)와 원격 서버(Supabase) 간의 양방향 동기화 구역을 설계하여 모바일 사용자들에게 안정적인 Wellness 경험을 제공합니다.

## 핵심 파이프라인 (Core Pipeline)
1. **사용자 컨텍스트 수집 (Context Gathering)**
   - 사용자의 입력뿐만 아니라 모바일 디바이스의 지리적 환경(Geolocator 기반 날씨나 지역 등)을 보조 데이터로 모바일 환경 내에서 로깅합니다.
2. **AI 처방전 생성 (AI Prescription)**
   - \`google_generative_ai\`를 활용하여 수집된 컨텍스트를 구조화된 프롬프트로 래핑하여 Gemini AI 모델로 요청, 감정 분석에 대한 위로와 행동 가이던스(처방전)를 응답받습니다.
3. **분산 저장소 처리 로직 (Local & Remote Store)**
   - 사용자의 민감한 기록과 처방 내용은 네트워크 불가 상황을 방어하기 위해 NoSQL 저장소인 \`Hive\`에 먼저 로컬 캐싱됩니다.
   - 인터넷 연결이 회복되는 라우팅 라이프사이클에서 \`Supabase\`를 통해 백업 및 원격 동기화를 비동기로 완료합니다.

## 프로젝트 구조 (Project Structure)
이 앱은 Feature-Driven Clean Architecture 기반으로 폴더를 응집화했습니다.
\`\`\`text
sumpyo-flutter-app/
├── lib/
│   ├── core/           # 공통 에러 핸들러, 네트워크 유틸, 플러그인 레지스트레이션
│   ├── features/       # 웰니스/사용자 감정 분석과 같은 도메인별 폴더
│   │   ├── .../domain          # 엔티티 (Freezed/Json Serializable) 및 레포지토리 인터페이스
│   │   ├── .../data            # Hive 로컬 데이터소스 및 Dio/Supabase API 구현체
│   │   └── .../presentation    # Riverpod 뷰모델 및 페이지 위젯 구현
│   └── shared/         # 전역 테마, Provider, 재사용 위젯 블록 (fl_chart 등)
├── doc/                        # 개발 로드맵 및 기술 명세서
└── pubspec.yaml                # 다트 종속성 관리 및 애셋 선언
\`\`\`

## 상세 기능 구현 (Technical Implementation)
- **선언적 뷰모델 바인딩 (Riverpod + Code Generation)**
  \`riverpod_annotation\`과 Freezed, Data Class Generator인 \`build_runner\`를 결합하여 개발 시 생기는 보일러플레이트를 대거 자동화했습니다. 도메인 레이어의 데이터 변이가 발생할 때 Immutable 객체를 복사하고 컴포넌트를 선언적으로 Rebuild하도록 설계했습니다.
- **GoRouter 기반 심층 네비게이션**
  모바일 앱 특성상 처방전 상세보기에서 메인, 설정 뷰로 넘어가는 복잡한 상태 천이를 \`go_router\` 딥링크 기반 경로로 추상화하여, 백스택(Back-Stack) 관리의 부작용이나 메모리 누수 오류를 방어했습니다.

## 사용 기술 및 라이브러리 (Tech Stack)
- **Framework & Language**: Flutter 3.27, Dart 3.6 
- **State Management**: flutter_riverpod 2.6
- **Routing**: go_router
- **Data Persistence**: Supabase (Remote DB/Auth), Hive 2.x (Local Cache Storage)
- **Code Generation**: Freezed, json_serializable
- **Tools / UI**: flutter_animate (상호작용 애니메이션), fl_chart (통계), google_generative_ai
`,
    techStack: ["Flutter", "Dart", "Firebase", "HealthKit", "Riverpod", "Hive"],
    liveUrl: "https://sumpyo.app",
    githubUrl: "https://github.com/tuosm/sumpyo-flutter-app",
    imageUrl: "/images/project-sumpyo-temp.png",
    accentColor: "#0ea5e9",
  },
  {
    id: "self-growth-dashboard",
    title: "Self Growth Dashboard",
    summary:
      "루틴·목표·회고를 한 화면에 담고 싶었다. 학습·운동·달성률을 Firestore로 추적하는 개인 성장 올인원 대시보드.",
    origin:
      "학습, 운동, 회고, 목표가 여러 도구에 흩어져 있어 하루의 성장 흐름을 한 화면에서 보고 싶었습니다.",
    brandSignal:
      "개인 루틴 문제를 데이터 저장, 통계, 피드백이 가능한 성장 관리 대시보드로 만들었습니다.",
    description: `# Self-Growth Dashboard

## 1. 프로젝트 개요

**Self-Growth Dashboard**는 개인의 루틴, 할 일, 일정, 달성률을 한 화면에서 관리하는 자기성장용 대시보드 웹 애플리케이션입니다.

현재 프로젝트는 **Firestore 기반 영속성 계층**을 중심으로 동작하며, 빠른 상호작용과 시각적 피드백에 초점을 둔 개인용 생산성 도구로 정리되어 있습니다.

## 2. 기술 스택

| 분류 | 기술 및 라이브러리 | 적용 목적 |
| --- | --- | --- |
| **Framework / Core** | Next.js 16, React 19 | App Router 기반 UI와 API 라우트 구성 |
| **State Management** | Zustand | 전역 상태 관리와 도메인별 slice 구조 |
| **Database / Backend** | Firebase Admin, Firestore | 서버 측 데이터 영속화와 문서 기반 저장 |
| **Styling & UI** | Tailwind CSS v4, clsx, tailwind-merge | 유틸리티 기반 스타일링과 클래스 조합 |
| **Visualization & Animation** | Recharts, Framer Motion | 통계 차트와 화면 전환 표현 |
| **Validation & Form** | React Hook Form, Zod | 폼 상태 관리와 입력 검증 |
| **Testing** | Vitest, Testing Library | 단위 테스트와 UI 테스트 |

## 3. 아키텍처 개요

- **Presentation Layer**: \`src/app\`, \`src/components\`
- **State Layer**: \`src/store\`
- **API Layer**: \`src/app/api\`
- **Repository Layer**: \`src/repositories/Firestore*\`
- **Utility Layer**: \`src/lib\`, \`src/hooks\`, \`src/types\`

데이터 흐름은 \`UI -> Zustand action -> API Route -> Firestore Repository -> Response\` 구조를 따릅니다.

## 4. 프로젝트 구조

\`\`\`text
src/
├── app/
│   ├── (dashboard)/
│   ├── api/
│   └── layout.tsx
├── components/
├── hooks/
├── lib/
├── repositories/
├── store/
└── types/
\`\`\`

## 5. 핵심 특징

- Firestore 기반의 단순한 서버 저장 구조
- Zustand slice 패턴을 이용한 확장 가능한 상태 관리
- 루틴, 투두, 일정, 분석을 동일한 UI 언어로 통합
- 라이트/다크 모드와 PWA 사용을 고려한 개인 대시보드 UX
`,
    techStack: [
      "Next.js",
      "TypeScript",
      "Chart.js",
      "Supabase",
      "Tailwind CSS",
    ],
    liveUrl: "https://self-growth-dashboard.vercel.app",
    imageUrl: "/images/project-growth.png",
    accentColor: "#d946ef",
  },
  {
    id: "investment-platform",
    title: "Invesight",
    summary:
      "뉴스가 너무 많아서 핵심만 보고 싶었다. 뉴스·RSS 3개 소스 AI 분석 후 WebGL 고성능 차트로 시각화하는 투자 정보 플랫폼.",
    origin:
      "투자 관련 뉴스가 너무 많아 핵심 맥락만 빠르게 보고 싶어서 만들었습니다.",
    brandSignal:
      "정보 과부하 문제를 크롤링, AI 요약, 고성능 차트 시각화가 결합된 리서치 도구로 바꿨습니다.",
    description: `# Investment Platform

## 프로젝트 개요 (Overview)
**Investment Platform**은 특정 금융 키워드나 종목명으로 웹 뉴스와 RSS 피드를 동적으로 크롤링하고, 수집된 데이터를 대시보드 형태로 제공하는 웹 애플리케이션입니다.
Next.js의 서버 사이드 리소스와 Cheerio를 활용하여 데이터를 스크래핑한 뒤, 클라이언트 영역에서 경량화된 차트 라이브러리를 통해 시계열 데이터 및 분석 결과를 직관적으로 시각화하는 데 중점을 두었습니다.

## 핵심 파이프라인 (Core Pipeline)
1. **데이터 수집 (Scraping & Crawling)**
   - \`cheerio\`를 활용하여 대상 웹페이지나 검색 결과(예: 네이버 검색 모바일/PC 버전)의 HTML DOM을 파싱하여 정형화된 뉴스 데이터로 추출합니다.
   - 런타임 환경에서 API 라우트를 통해 크롤러 스크립트(\`src/lib/crawler\`, \`test-crawler.ts\`)를 비동기로 실행하여 최신 데이터를 패치합니다.
2. **AI 데이터 분석 (Processing)**
   - \`@google/generative-ai\` (Gemini API)를 연동하여 단순한 헤드라인 추출을 넘어서, 금융 뉴스의 맥락을 파악하고 투자자 관점의 의미 있는 데이터로 정제/요약합니다.
3. **데이터 시각화 (Visualization)**
   - 수집 및 분석된 데이터를 \`lightweight-charts\`와 \`recharts\`를 사용하여 대시보드의 캔버스 및 SVG 차트로 렌더링합니다.

## 프로젝트 구조 (Project Structure)
\`\`\`text
investment-platform/
├── src/
│   ├── app/                # Next.js 16 App Router 구조
│   │   ├── api/            # 외부 API 또는 크롤러를 실행하는 서버사이드 엔드포인트
│   │   └── search/         # 특정 키워드/종목 검색결과 및 차트 대시보드 뷰
│   └── lib/                # 비즈니스/크롤러 모듈 디렉토리
├── test-crawler.ts         # 로컬 환경 크롤러 유닛 테스트 스크립트
├── crawler-log.txt         # 크롤링 에러/성공 상태를 담은 로그 기록
└── gstack-sketch.html/png  # 초기 퍼블리싱 UI 프로토타입 설계 파일
\`\`\`

## 상세 기능 구현 (Technical Implementation)
- **우회적 크롤링 파이프라인 컴포넌트화**
  동적으로 변화하는 타겟 사이트(예: 포털 검색)의 HTML 구조에 대응하기 위해 데이터를 패치(\`test-rss.ts\`, \`dump-mobile.ts\`)하고 Cheerio 셀렉터를 모듈화하여, 유지보수 비용을 낮추는 스크래핑 아키텍처를 설계했습니다.
- **성능 중심의 데이터 바인딩**
  빠른 차트 렌더링을 위해 TradingView의 \`lightweight-charts\`를 WebGL 캔버스 위에서 구동하여 수많은 시점에서 발생하는 데이터 틱(tick)의 브라우저 리플로우(Reflow)를 최소화했습니다.

## 사용 기술 및 라이브러리 (Tech Stack)
- **Frontend Core**: Next.js 16.1.6 (App Router), React 19
- **Data Fetching/Scraping**: \`axios\`, \`cheerio\` (HTML DOM Parser)
- **Data Visualization**: \`lightweight-charts\`, \`recharts\`
- **AI Processing**: \`@google/generative-ai\` (Gemini)
- **Styling**: \`clsx\`, \`lucide-react\`
`,
    techStack: [
      "Next.js",
      "TypeScript",
      "WebSocket",
      "Lightweight Charts",
      "Gemini API",
      "Cheerio",
    ],
    liveUrl: "https://investment-platform-smoky.vercel.app",
    imageUrl: "/images/project-investment.png",
    accentColor: "#10b981",
  },
  {
    id: "quote-builder",
    title: "스마트 견적서 생성기",
    summary:
      "견적서를 Word로 만드는 게 비효율적이었다. 노션 스타일 블록 에디터로 실시간 작성·계산·PDF 변환까지.",
    origin:
      "견적서를 매번 문서 편집기로 만들고 다시 PDF로 정리하는 과정이 비효율적이라 만들었습니다.",
    brandSignal:
      "반복 문서 작업을 블록 에디터, 실시간 계산, PDF 변환까지 갖춘 업무 도구로 제품화했습니다.",
    description: `# Quote Builder

## 프로젝트 개요 (Overview)
**Quote Builder**는 기업형 문서를 손쉽게 작성하고, WYSIWYG 에디터를 통해 실시간으로 견적 금액을 계산한 뒤, 이 데이터를 PDF로 변환하여 발송하거나 저장할 수 있는 문서 에디터 및 관리 애플리케이션입니다. 
Next.js 프레임워크와 Prisma ORM을 결합하여 견고한 백엔드 API를 제공하며, BlockNote.js의 JSON 블록 기반 에디터를 프론트엔드의 핵심 기능으로 채택하여 기존 HTML 기반 에디터가 갖는 복잡한 파싱 문제를 해결한 것이 특징입니다.

## 핵심 파이프라인 (Core Pipeline)
1. **문서 편집 (WYSIWYG Editing)**
   - \`@blocknote/react\` 및 \`@mantine/core\`를 활용해, 노션(Notion) 스타일의 블록 기반 WYSIWYG 에디터를 클라이언트에 제공합니다.
   - 견적서의 가격 테이블이나 서식이 포함된 블록 입력이 발생하면, 클라이언트 전역 상태 관리도구인 \`zustand\`를 통해 데이터 레이어에 실시간으로 반영하며 \`totalAmount\`를 산출합니다.
2. **저장 및 상태 관리 (Database Operations)**
   - 작성된 복합 JSON 블록 데이터는 PostgreSQL 환경과 연동된 Prisma ORM을 통해 \`Quotation\` 테이블 내 \`blocks(Json)\` 데이터 타입으로 영속화됩니다. DRAFT, SENT 등의 상태(\`status\`)와 Soft Delete 지원 필드(\`deletedAt\`)를 활용해 안정적인 문서 라이프사이클을 제공합니다.
3. **문서 동적 렌더링 및 Export (PDF Rendering)**
   - 작성된 견적서를 고객에게 발송하기 위해 고안된 파이프라인입니다. HTML DOM을 \`html-to-image\`와 \`html2canvas\`로 캡처한 뒤, 이를 \`jspdf\`를 통해 스케일링된 A4 기반 PDF 바이너리 파일로 변환합니다.

## 프로젝트 구조 (Project Structure)
\`\`\`text
quote-builder/
├── src/
│   ├── app/                # Next.js 16 App Router 기반 경로 및 페이지 레이아웃
│   └── components/         # Radix UI, Blocknote 기반 에디터 구현체 및 디자인 시스템
├── prisma/
│   └── schema.prisma       # 문서 엔티티(Quotation 등) 정의 및 PostgreSQL 모델링
├── package.json            # 애플리케이션 디펜던시
└── tailwind.config.ts      # Tailwind 유틸리티 및 tw-animate-css 등 UI 토큰 관리
\`\`\`

## 상세 기능 구현 (Technical Implementation)
- **JSON 기반 블록 에디팅 구조**
  보안 결함(XSS)과 CSS 충돌에 취약한 기존 Text-to-HTML(Summernote 등) 에디터 대신, 순수 JSON 노드 구조(예: \`{ type: "header", data: ... }\`)로 데이터를 구조화하는 BlockNote를 채택하여 데이터 파싱의 무결성과 에디터 확장의 유연성을 확보했습니다.
- **클라이언트 사이드 PDF 오프로딩 로직**
  수많은 사용자가 동시에 PDF 생성을 요청할 경우 백엔드의 CPU/RAM 사용량이 기하급수적으로 높아지는 Server-Side 렌더링 방식의 단점을 해결하고자, 모든 PDF 캡쳐 및 Draw 연산을 브라우저 자원을 활용하는 Client-Side(jsPDF/html2canvas) 로 위임하도록 아키텍처를 그렸습니다.
- **강력한 데이터 유효성 및 권한 부여 체계**
  Prisma 레이어 위에서 Soft Delete(\`deletedAt\` != null 체크) 필터링을 기본으로 유지하고, \`ownerId\` 검증 로직으로 본인이 작성한 문서만 접근 가능하도록 하는 엄격한 Multi-Tenant 논리를 따르고 있습니다.

## 사용 기술 및 라이브러리 (Tech Stack)
- **Frontend Core**: Next.js 16.1, React 19, Tailwind CSS v4
- **Editor & UI**: \`@blocknote/react\`, \`@mantine/core\`, \`radix-ui\`, \`zustand\` (클라이언트 상태)
- **Database & ORM**: PostgreSQL, Prisma (\`@prisma/client\`, \`@prisma/adapter-pg\`)
- **PDF Generation**: \`jspdf\`, \`html2canvas\`, \`html-to-image\`
`,
    techStack: [
      "Next.js",
      "TypeScript",
      "BlockNote",
      "Mantine",
      "jsPDF",
      "Tailwind CSS",
    ],
    liveUrl: "https://quote-builder-beige.vercel.app/",
    imageUrl: "/images/project-quote-builder.png",
    accentColor: "#0064ff",
  },
  {
    id: "ai-doc-agent",
    title: "AI Doc Agent",
    summary:
      "요구사항과 주제를 입력하면 AI가 문서 초안을 만들고, 품질 평가까지 거쳐 마크다운 문서로 정리하는 자동 문서 생성 에이전트.",
    origin:
      "프로젝트를 만들 때마다 기획서, 기술 문서, 회고 문서를 반복해서 작성하는 과정이 비효율적이라 자동화했습니다.",
    brandSignal:
      "아이디어와 컨텍스트를 문서 초안, 품질 평가, 최종 마크다운으로 이어지게 만든 AI 문서화 워크플로우입니다.",
    productFlow: [
      "주제, 문서 유형, 참고 컨텍스트를 입력",
      "Claude Haiku로 문서 초안을 생성",
      "Claude Sonnet으로 품질을 평가하고 보완 포인트를 정리",
      "SSE 스트림으로 생성 단계를 보여주고 최종 마크다운으로 출력",
    ],
    keyDecisions: [
      "Next.js 프론트엔드와 FastAPI 백엔드를 분리해 문서 생성 작업을 독립 처리",
      "초안 작성 모델과 평가 모델을 분리해 생성 속도와 품질 검토를 함께 확보",
      "SSE Streaming으로 오래 걸리는 생성 과정을 사용자에게 단계별로 노출",
    ],
    proofSignals: [
      "문서 유형 입력부터 초안 생성, 평가, 최종 포맷까지 하나의 작업 흐름으로 구현",
      "문서 자동 생성이라는 반복 업무를 AI 파이프라인으로 제품화",
      "단순 챗봇이 아니라 문서 산출물을 목표로 한 워크플로우형 도구",
    ],
    description: `# AI Doc Agent

## 프로젝트 개요

AI Doc Agent는 반복적으로 작성해야 하는 기획서, 기술 문서, 회고 문서, 작업 정리 문서를 자동 생성하기 위해 만든 AI 문서 생성 에이전트입니다.

주제와 문서 유형, 참고 컨텍스트를 입력하면 AI가 문서 초안을 만들고, 별도 평가 단계에서 품질을 점검한 뒤, 바로 사용할 수 있는 마크다운 문서로 정리하는 흐름을 목표로 했습니다.

## 왜 만들었나

개발 과정에서는 실제 구현만큼이나 문서화가 반복적으로 필요합니다. 기능 기획, API 설계, 기술 선택 이유, 작업 회고, 릴리즈 노트처럼 매번 새로 써야 하는 문서가 많지만, 초안 작성에 드는 시간이 커서 뒤로 밀리기 쉽습니다.

AI Doc Agent는 이 반복을 줄이기 위해 시작했습니다.

1. 문서화할 주제와 목적을 입력한다.
2. 필요한 컨텍스트를 함께 전달한다.
3. AI가 문서 초안을 작성한다.
4. 별도 모델이 품질과 누락을 평가한다.
5. 최종 마크다운 문서로 정리한다.

## 핵심 흐름

- 주제와 문서 유형을 입력하면 AI가 문서 초안을 생성
- 생성 과정은 SSE 스트림으로 단계별 표시
- Claude Haiku로 초안 작성, Claude Sonnet으로 품질 평가
- FastAPI 백엔드와 Next.js 프론트엔드 분리
- 최종 결과는 재사용 가능한 마크다운 문서로 정리

## 브랜딩 관점

이 프로젝트는 "AI에게 질문한다"에서 끝나지 않고, 실제 산출물인 문서를 만드는 흐름에 초점을 둡니다.

저는 AI를 단순 답변 도구가 아니라 반복 업무를 줄이고, 결과물을 일정한 형식으로 남기는 제품 흐름에 붙이는 방식으로 사용합니다. AI Doc Agent는 그 관점을 문서화 업무에 적용한 프로젝트입니다.

## 기술 구조

\`\`\`text
frontend (Next.js)
  -> SSE stream
backend (FastAPI)
  -> Step 1: 컨텍스트 수집
  -> Step 2: 초안 작성
  -> Step 3: 품질 평가
  -> Step 4: 결과 포맷
\`\`\`

## 사용 기술

- Next.js
- TypeScript
- FastAPI
- Python
- Claude API
- SSE Streaming
`,
    techStack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Claude API",
      "SSE",
      "Markdown",
    ],
    githubUrl: "https://github.com/tuosm9390/ai-doc-agent",
    imageUrl: "/images/project-ai-doc-agent.png",
    accentColor: "#38bdf8",
  },
  {
    id: "youtube-notebooklm-platform",
    title: "YouTube → NotebookLM Learning Platform",
    summary:
      "YouTube 채널의 새 영상을 자동 감지하고 NotebookLM 소스로 등록해, 학습 자료 수집과 복습 흐름을 자동화한 개인 학습 플랫폼.",
    origin:
      "새 기술을 영상으로 학습할 때 좋은 자료가 여러 채널에 흩어지고, 다시 정리하는 일이 반복돼서 자동 수집 흐름을 만들었습니다.",
    brandSignal:
      "AI를 코드 생성 보조에만 쓰지 않고, 학습 소스 수집·NotebookLM 등록·대시보드 확인까지 이어지는 개인 학습 인프라로 확장한 프로젝트입니다.",
    productFlow: [
      "설정한 YouTube 채널의 신규 영상을 주기적으로 확인",
      "이미 처리한 영상은 상태 파일로 중복 등록 방지",
      "신규 영상을 NotebookLM 소스로 추가",
      "대시보드에서 수집 현황, 채널별 진행률, 영상 검색과 필터링 확인",
    ],
    keyDecisions: [
      "크롤러와 Next.js 대시보드를 분리해 자동 수집 작업과 모니터링 UI를 독립 구성",
      "GitHub Actions와 Windows 작업 스케줄러를 모두 지원해 로컬/클라우드 실행 선택 가능",
      "YouTube Data API, NotebookLM 연동, Slack/Telegram 알림을 모듈별로 분리",
    ],
    proofSignals: [
      "YouTube 수집, 중복 방지, NotebookLM 등록, 대시보드 확인까지 학습 자동화 흐름 구현",
      "dry-run, force 실행, 특정 채널 처리 등 운영용 실행 모드 포함",
      "채널 설정과 수집 상태를 파일로 관리해 개인 학습 루틴에 맞게 확장 가능",
    ],
    description: `# YouTube -> NotebookLM Learning Platform

## 프로젝트 개요

YouTube -> NotebookLM Learning Platform은 YouTube 채널의 새 영상을 자동으로 감지하고, NotebookLM에 학습 소스로 등록하기 위해 만든 개인 학습 자동화 플랫폼입니다.

새로운 기술을 영상으로 학습할 때 문제는 좋은 자료가 부족한 것이 아니라, 여러 채널에 흩어진 자료를 계속 확인하고 다시 정리해야 한다는 점이었습니다. 이 프로젝트는 그 반복을 줄이기 위해 YouTube 수집, 중복 방지, NotebookLM 등록, 대시보드 확인을 하나의 흐름으로 묶었습니다.

## 핵심 흐름

1. \`config/channels.json\`에 학습할 YouTube 채널을 등록한다.
2. 크롤러가 설정된 채널의 신규 영상을 확인한다.
3. 이미 등록된 영상은 상태 파일을 기준으로 건너뛴다.
4. 신규 영상을 NotebookLM 소스로 추가한다.
5. 대시보드에서 채널별 수집 현황과 영상 목록을 확인한다.

## 주요 기능

- YouTube 채널 신규 영상 자동 감지
- NotebookLM 소스 등록 워크플로우
- 중복 등록 방지
- 채널별 진행률, 영상 검색, 필터링이 가능한 학습 대시보드
- Slack / Telegram 신규 영상 알림 옵션
- GitHub Actions 또는 Windows 작업 스케줄러 기반 예약 실행
- dry-run, force 실행, 특정 채널 처리 모드

## 프로젝트 구조

\`\`\`text
youtube-notebooklm-platform/
├── crawler/
│   ├── index.ts
│   ├── youtube.ts
│   ├── notebooklm.ts
│   ├── state.ts
│   ├── notify.ts
│   └── logger.ts
├── dashboard/
│   └── src/app/
│       ├── page.tsx
│       └── api/
├── config/
│   └── channels.json
├── data/
│   └── videos.json
├── .github/workflows/
│   └── youtube-crawler.yml
└── scripts/
    └── install-scheduler.ps1
\`\`\`

## 기술 구조

- \`crawler/index.ts\`: 전체 수집 실행 흐름
- \`crawler/youtube.ts\`: YouTube Data API 클라이언트
- \`crawler/notebooklm.ts\`: NotebookLM 등록 연동
- \`crawler/state.ts\`: 처리된 영상 상태 관리
- \`dashboard\`: Next.js 기반 모니터링 UI
- \`.github/workflows/youtube-crawler.yml\`: 클라우드 예약 실행
- \`scripts/install-scheduler.ps1\`: Windows 작업 스케줄러 등록

## 사용 기술

- TypeScript
- Node.js
- Next.js
- YouTube Data API
- NotebookLM
- GitHub Actions
- Windows Task Scheduler
`,
    techStack: [
      "TypeScript",
      "Node.js",
      "Next.js",
      "YouTube API",
      "NotebookLM",
      "GitHub Actions",
    ],
    imageUrl: "/images/project-youtube-notebooklm.png",
    accentColor: "#f59e0b",
  },
];

export const projects: Project[] = [...rawProjects].sort((a, b) => {
  const aIndex = featuredOrder.indexOf(a.id);
  const bIndex = featuredOrder.indexOf(b.id);

  if (aIndex === -1 && bIndex === -1) return 0;
  if (aIndex === -1) return 1;
  if (bIndex === -1) return -1;
  return aIndex - bIndex;
});

// Helper to provide fallback year/focus metadata if not defined
export function getProjectMetadata(project: Project) {
  const yearsMap: Record<string, string> = {
    "Synapso.dev": "2026",
    "minions-bid": "2026",
    "persona-style": "2026",
    "spend-intervention": "2026",
    "cafe-book": "2025",
    "threads-autoposter": "2025",
    "sumpyo-flutter-app": "2025",
    "self-growth-dashboard": "2024",
    "investment-platform": "2024",
    "quote-builder": "2024",
    "ai-doc-agent": "2025",
    "youtube-notebooklm-platform": "2025",
  };

  const statusMap: Record<string, string> = {
    "Synapso.dev": "active",
    "minions-bid": "production",
    "persona-style": "completed",
    "spend-intervention": "completed",
    "cafe-book": "completed",
    "threads-autoposter": "completed",
    "sumpyo-flutter-app": "completed",
    "self-growth-dashboard": "completed",
    "investment-platform": "completed",
    "quote-builder": "completed",
    "ai-doc-agent": "completed",
    "youtube-notebooklm-platform": "completed",
  };

  return {
    year: project.year || yearsMap[project.id] || "2026",
    status: project.status || statusMap[project.id] || "completed",
    focus: project.focus || project.techStack[0] || "Fullstack",
  };
}
