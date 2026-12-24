// bench 네임스페이스 — 벤치 페이지 UI(연결·감지·모델 선택·시나리오·실행 진행·차트·결과·이벤트 로그). ko가 진실의 원천.
import type { InferenceEngine } from "@llm-bench/shared";

// 벤치 스트림 error 이벤트 코드 → 사람이 읽는 힌트. 알 수 없는 코드는 힌트 없음(null 폴백).
const errors: Record<string, string> = {
  request_timeout: "요청 시간 초과",
  upstream_exception: "업스트림 처리 예외",
  provider_or_model_unavailable: "프로바이더/모델 준비 상태 불가",
  pre_bench_wait_timeout: "사전 대기 시간 초과 — 다른 추론이 계속 실행 중",
  between_iteration_wait_timeout: "이터레이션 간 대기 시간 초과 — 다른 추론이 계속 실행 중",
  total_wait_budget_exceeded: "누적 대기 예산 초과로 중단",
  contention_max_retries_exceeded: "오염 재시도 한도 초과로 런 중단",
  cancelled: "사용자 정지로 중단",
};

// 모델 표 정렬 상태 라벨 — 컬럼 id로 조회(임의 문자열 인덱싱).
const sortLabels: Record<string, string> = {
  id: "모델 id",
  publisher: "게시자",
  label: "label",
  params_string: "규모",
  size_bytes: "디스크",
};

export const bench = {
  errors,
  sortLabels,

  // 연결 / 감지
  detectButton: "연결 / 감지",
  detectAria: "연결 / 감지: 연결 및 프로바이더 감지",
  detecting: "프로바이더 감지 중…",
  apiKeyLabel: "API 키 (선택)",
  apiKeyPlaceholder: "Bearer / 게이트웨이 키",
  persistApiKeyLabel: "이 Base URL에 API 키 저장 (로컬 디스크, 평문)",
  persistApiKeyHintA: "끄면 같은 탭에서만 ",
  persistApiKeyHintB: "에 보관되어 새로고침은 유지되나 브라우저를 닫으면 사라질 수 있습니다. 켜면 ",
  persistApiKeyHintC: " 평문으로 남으며 XSS 등에 노출될 수 있습니다.",

  // 시나리오 선택
  runScenariosLabel: "실행 시나리오",
  categoryText: "텍스트",
  categoryVision: "비전",
  categoryAgent: "에이전트",
  scenarioRequiredHint: "실행할 시나리오를 1개 이상 선택해야 합니다.",
  settingsInitial: "초기값",
  settingsRecommended: "권장값",
  settingsInitialTitle:
    "하네스 공장 기본값으로 되돌립니다. 프로파일 자동, 사고 켜기, Qwen3.8 effort low, max_tokens 비움, 로드·메모리·오염 가드도 기본값. Base URL·API 키는 유지합니다.",
  settingsRecommendedTitle:
    "모델 카드 권장으로 맞춥니다. 사고 켜기, 처리량 모드 끄기, Qwen3.8 effort xhigh, max_tokens는 비워 시나리오별 권장값을 씁니다. 로드·메모리·오염 가드는 바꾸지 않습니다.",
  toggleTextTitle: (n: number) => `텍스트 시나리오 ${n}개 토글`,
  toggleVisionTitle: (n: number) => `비전 시나리오 ${n}개 토글`,
  toggleAgentTitle: "에이전트 시나리오 토글",
  selectAllCategoriesTitle: "텍스트 + 비전 + 에이전트 전체 선택",
  textCountButton: (n: number) => `텍스트 (${n}개)`,
  visionCountButton: (n: number) => `비전 (${n}개)`,
  agentCountButton: (n: number) => `에이전트 (${n}개)`,
  selectAllCountButton: (n: number) => `전체 선택 (${n}개)`,
  clearAll: "모두 해제",
  textScenariosHeading: "텍스트 시나리오",
  visionScenariosHeading: "비전 시나리오",
  visionScenariosNote: "(opt-in · 비전 미지원 모델은 400/거부 가능 · 호출 비용 ↑)",
  agentScenariosHeading: "에이전트 시나리오",
  agentScenariosNote: "(opt-in · 멀티턴 agent_loop)",
  customAgentScenariosHeading: "커스텀 · 에이전트 시나리오",
  customAgentScenariosNote: "(agent_loop · 사용자 등록 — 서버에 등록된 것)",

  // 로드/언로드·메모리·오염 가드 토글
  unloadOthersTitleLmStudio:
    "감지된 모델 목록에 있는 다른 모델에 대해 unload를 시도합니다. 다른 클라이언트가 지금 추론 중이어도 구분 없이 강제 종료됩니다. 목록에 없는 로드는 건드리지 못합니다.",
  onlyLmStudio: "LM Studio·Unsloth Studio에서만 적용됩니다.",
  unloadOthersLabel: "벤치 대상 외 모델 언로드 (LM Studio · Unsloth Studio)",
  unloadOthersHint:
    "켜면 각 벤치 시작 전 감지된 다른 모델 키에 대해 unload를 베스트 에포트로 호출합니다. 다른 클라이언트/프로세스가 그 모델로 지금 추론 중이어도 활동 여부를 확인하지 않고 강제 종료됩니다. 실패해도 벤치는 계속됩니다.",
  inactiveOnCurrentProvider: " 현재 프로바이더에서는 비활성입니다.",
  autoUnloadTitleLmStudio: "시작 시점에 이미 VRAM에 있던 모델은 언로드하지 않고, 이번 실행이 load로 올린 경우에만 끝날 때 unload를 시도합니다.",
  autoUnloadLabel: "벤치 후 대상 모델 자동 언로드 (LM Studio · Unsloth Studio)",
  autoUnloadHint: "이미 로드되어 있던 모델은 그대로 두고, 이번 벤치에서 로드한 경우에만 런 종료 시 unload를 베스트 에포트로 호출합니다.",
  memFitTitle: "후보 로드 전 필요 RAM vs 여유 RAM을 예측합니다. 안 맞을 때의 동작을 고릅니다 (LM Studio).",
  memFitLabel: "메모리-핏 프리플라이트 (LM Studio)",
  memFitHintA: "후보 로드 전 필요 RAM을 예측해 로그합니다. 안 맞으면: ",
  memFitUnload: "언로드-해서-맞추기",
  memFitHintB: "는 다른 로드된 모델을 비워 자리를 만들고, ",
  memFitSkip: "건너뛰기",
  memFitHintC: "는 raw 400 대신 사유를 기록하고 스킵합니다. 기본(예측만)은 그대로 진행합니다.",
  memFitUnloadRiskHint: "다른 클라이언트/프로세스가 지금 사용 중인 모델도 활동 여부를 확인하지 않고 강제 언로드될 수 있습니다.",
  memFitOptionLog: "예측만(로그)",
  memFitOptionSkip: "안 맞으면 건너뛰기",
  loadTtlTitle:
    "로드 시 TTL(초)을 적용해 유휴 후 자동 언로드합니다. LM Studio는 JIT 로딩(첫 추론 요청), Ollama는 keep_alive로 적용됩니다.",
  loadTtlLabel: "모델 로드 TTL(초) — LM Studio · Ollama",
  loadTtlHintA:
    "로드 시 지정 시간(초) 동안만 모델을 상주시키고 유휴 후 자동 언로드합니다. 비우면 미적용(기존 동작). LM Studio는 JIT 로딩(첫 추론 요청) 페이로드의 ",
  loadTtlHintB: ", Ollama는 네이티브 ",
  loadTtlHintC: "로 적용됩니다. Ollama는 추론(",
  loadTtlHintD: ")이 keep_alive를 기본 5분으로 리셋하므로 벤치 종료 후 지정 TTL을 다시 적용합니다.",
  /** TTL을 아예 싣지 못한 경우(명시적 load 폴백 등). */
  loadTtlNotApplied: (modelId: string) =>
    `${modelId}: 로드 TTL 미적용 — TTL을 실을 수 없었습니다(유휴 자동 언로드 없음)`,
  /** 이미 상주 중이라 TTL을 걸 수 없었던 경우 — LM Studio Idle TTL은 JIT 로드 시점에만 설정된다. */
  loadTtlNotAppliedResident: (modelId: string) =>
    `${modelId}: 로드 TTL 미적용 — 모델이 이미 상주 중입니다. LM Studio는 JIT 로드 시점에만 TTL을 걸 수 있어, 적용하려면 먼저 언로드해야 합니다`,
  /** 서버가 ttl 필드를 400/422로 거절한 경우(구버전). */
  loadTtlRejected: (modelId: string) =>
    `${modelId}: 로드 TTL 거부됨 — 서버가 ttl 필드를 거절해 TTL 없이 진행했습니다(유휴 자동 언로드 없음)`,
  /** ttl을 보냈고 2xx를 받았지만 적용을 확인할 수 없는 경우. */
  /** `lms ps`로 실제 ttl을 읽어 확인한 경우 — 유일하게 "걸렸다"고 말할 수 있는 상태다. */
  loadTtlApplied: (modelId: string) => `${modelId}: 로드 TTL 적용 확인 (lms ps)`,
  loadTtlUnknown: (modelId: string) =>
    `${modelId}: 로드 TTL 적용 여부 확인 불가 — 요청은 성공했지만 OpenAI 호환 서버는 모르는 필드를 조용히 무시할 수 있습니다`,

  notApplied: "미적용",
  contentionGuardTitle: "다른 추론(같은/다른 모델)이 실행 중이면 시작 전 대기하고, 벤치 중 감지되면 오염된 측정 런만 폐기 후 재측정합니다.",
  contentionGuardLabel: "오염 가드 (다른 추론 감지 시 대기·재측정)",
  contentionGuardHint: "GPU util·/metrics·lms ps로 활성 추론을 감지합니다. 신호가 없는 환경에서는 자동으로 비실효 처리됩니다.",
  betweenIterationTimeoutLabel: "반복 사이 대기 한도(초)",
  betweenIterationTimeoutHint: "누적 제한과 별개입니다. 기본 30초, 최대 300초. 빈 값은 기본값, 0은 추가 대기 없음입니다.",
  guardDiagnosticsLabel: "오염 가드 관측 기록",
  guardIdleConfirmed: "유휴 확인",
  guardPrecedingFailure: "직전 요청 실패",
  guardServerBusy: "서버 요청 잔존",
  guardGpuBusy: "GPU 사용률 기준 초과",
  guardIdlePending: "연속 유휴 확인 미충족",
  guardServerUnknown: "서버 상태 확인 불가",
  preBenchTimeoutLabel: "사전 대기 한도(초)",
  totalWaitBudgetLabel: "런 전체 대기 한도(초)",
  totalWaitBudgetEnabledLabel: "런 전체 누적 대기 제한",
  totalWaitBudgetTitle: "기본 해제. busy 감지 이후 유휴 복귀 확인까지의 실제 대기를 합산합니다. 개별 대기 제한과 재시도 제한은 계속 적용됩니다.",
  totalWaitBudgetHint: "선택 적용 · 활성화 시 300초, 최대 1800초. 0은 busy 감지 시 즉시 중단하며, 빈 값은 누적 제한 없음입니다.",
  retriesPerRunLabel: "런당 재시도 횟수",

  // 모델 선택 · 프로파일
  modelSelectHeading: "모델 선택",
  profileDetailLink: "프로파일 수치·규칙 상세",
  profile: "프로파일",
  profileSelectAria: "벤치 프로파일",
  profileAuto: "자동(모델 id로 추론)",
  profileUnknown: "unknown (기본 샘플링)",
  thinkingIntentLabel: "사고(thinking) 의도",
  thinkingLockedTitle: "성능 측정 모드에서 off로 고정됩니다",
  thinkingOn: "켜기 (기본)",
  thinkingOff: "끄기 (Qwen·Nemotron: enable_thinking=false)",
  throughputModeLabel: "성능 측정 모드(처리량)",
  throughputHintA: "처리량 비교용 apples-to-apples 측정 — 사고 ",
  throughputHintB: " 단일 라우트 · max_tokens ",
  throughputHintC: " 고정. 켜면 위 사고·max_tokens·preset 설정은 무시됩니다.",
  throughputNoChatRoute: "이 프로바이더는 chat_completions 라우트가 없어 사용할 수 없습니다.",
  maxTokensLabel: "max_tokens (비워두면 모델 카드 권장값)",
  maxTokensPlaceholder: "예: 32768",
  qwen38ReasoningEffortLabel: "Qwen3.8 reasoning_effort",
  qwen38ReasoningEffortHint:
    "모델 카드 기본은 xhigh지만 사고 토큰이 폭주해 하네스 기본은 low입니다. 정확도가 필요하면 올리세요.",
  preserveThinkingHint: "에이전트형 멀티턴에서만 켜는 것을 권장합니다.",
  settingsGroupProfile: "프로파일 · 사고",
  settingsGroupLoad: "모델 로드 · 메모리",
  settingsGroupContention: "오염 가드",
  settingsGroupSampling: "샘플링",
  presetOverrideLabel: "preset 강제 (비우면 자동)",
  presetAuto: "자동",
  samplingOverridesLabel: "samplingOverrides (JSON 객체)",
  samplingOverridesInvalid: "유효한 JSON 객체가 아닙니다 — 오버라이드가 적용되지 않습니다",
  noModelsPrefix: "감지된 모델이 없습니다. Base URL·API 키를 확인한 뒤 다시 ",
  noModelsSuffix: "를 실행하세요.",
  emptyModelsPrefix: "아직 모델 목록이 없습니다. ",
  emptyModelsSuffix: "를 실행하면 목록이 여기에 표시됩니다.",

  // 시나리오 상세 링크
  scenarioDetailDocLink: "시나리오 상세 문서",

  // 벤치 실행 액션
  runSelected: "선택 모델 벤치",
  runSelectedAria: "선택 모델 벤치: 선택 모델 벤치 실행",
  runMissing: "빠진 시나리오만",
  runMissingAria: "빠진 시나리오만: 최신 설정 결과가 없는 시나리오만 벤치 실행",
  selectScenarioTitle: "실행할 시나리오를 1개 이상 선택하세요",
  pauseBtn: "일시정지",
  pauseBtnAria: "벤치 실행 일시정지",
  resumeBtn: "재개",
  resumeBtnAria: "일시정지된 벤치 재개",
  stopBtn: "긴급 정지",
  stopBtnAria: "벤치 실행 긴급 정지",

  // 벤치 실행 확인 다이얼로그
  confirmRun: "벤치 실행",
  confirmRunMissingTitle: "빠진 시나리오만 실행",
  confirmGapFillHint:
    "현재 벤치 설정으로 실측이 없는 시나리오만 실행합니다. 구버전 결과는 최신으로 치지 않습니다.",
  gapFillModelSummary: (missing: number, covered: number) =>
    `돌릴 ${missing}개 · 이미 최신 ${covered}개`,
  gapFillSkippedHeading: "이미 최신 — 건너뜀",
  gapFillAllCovered: "선택한 모델·시나리오는 모두 현재 설정으로 결과가 있습니다.",
  gapFillPreviewFailed: "빠진 시나리오를 조회하지 못했습니다.",
  sqliteUnavailableGapFill:
    "SQLite를 사용할 수 없어 빠진 시나리오를 찾을 수 없습니다. 서버의 DB 파일 경로·권한·잠금 상태를 확인하세요.",
  nothingToRunGapFill: "실행할 시나리오가 없습니다. 모두 현재 설정 결과가 있습니다.",
  confirmOrderLabel: "실행 순서 · 모델 ",
  confirmOrderUnit: "개",
  confirmLmStudioLoadNote: " · LM Studio에서 로드/언로드가 동작할 수 있습니다.",
  confirmUnslothLoadNote: " · Unsloth Studio에서 로드/언로드가 동작할 수 있습니다(sk-unsloth API 키 필요).",
  confirmReorderHint: "위/아래로 직렬 실행 순서를 바꿀 수 있습니다.",
  moveUpAria: (modelId: string) => `${modelId} 위로 이동`,
  moveDownAria: (modelId: string) => `${modelId} 아래로 이동`,
  confirmUnloadOthersOn:
    "벤치 대상 외 모델 언로드가 켜져 있습니다(감지 목록 기준). 다른 클라이언트가 지금 사용 중인 모델도 구분 없이 강제 종료될 수 있습니다.",
  confirmMemFitUnloadOn:
    "메모리-핏 정책이 '언로드-해서-맞추기'로 설정되어 있습니다. 메모리가 부족하면 다른 로드된 모델을(다른 클라이언트가 사용 중이어도 구분 없이) 강제 언로드할 수 있습니다.",
  confirmAutoUnloadOn: "이번 벤치에서 로드한 대상 모델만 끝날 때 자동 언로드합니다(이미 로드된 모델은 유지).",
  confirmLoadTtl: (seconds: number, via: string) =>
    `모델 로드 TTL ${seconds}초를 적용합니다(${via}). 모델이 이미 상주 중이면 적용되지 않을 수 있습니다.`,
  estimatedFromOtherQuant: (quant: string) => `다른 양자화(${quant}) 기록 기준`,
  estimatedTotalLabel: (text: string, covered: number, total: number) =>
    `예상 총 소요 ~${text} · 이력 있음 ${covered}/${total}개`,

  // 메트릭 차트
  metricsChartHeading: "메트릭 차트",
  thisSession: "이번 세션",
  compareStoredLast: "저장된 마지막 런 비교",
  loadCompare: "비교 불러오기",
  compareHint: "선택 모델 2개 이상 · 비교 불러오기 실행",
  chartModels: "차트 모델",
  compareSelectTwo: "비교 차트를 보려면 위에서 모델을 2개 이상 선택하세요.",
  selectModelToShow: "표시할 모델을 하나 이상 선택하세요.",

  // 결과 · 프리뷰 · 로그
  resultsTableHeading: "결과 테이블",
  tokenPreview: "토큰 프리뷰 (스트림)",
  logHeading: "로그",
  collapseServerRuns: "목록 접기: 서버 런 목록 접기",
  loadServerRuns: "서버 런 목록: 서버에 저장된 벤치 런 목록 불러오기",
  collapseList: "목록 접기",
  serverRunsList: "서버 런 목록",
  downloadLastJsonAria: "마지막 결과 JSON 내보내기: 마지막 결과 JSON 다운로드",
  downloadLastJson: "마지막 결과 JSON 내보내기",
  sqliteStoredRuns: "SQLite 저장 런 (클릭 시 첫 시나리오 상세)",
  closeList: "목록 닫기",
  docLoading: "문서 로딩 중…",

  // 토스트 (sonner) — 발화 시점 로케일로 읽음
  detectFirst: "먼저 연결 / 감지를 실행하세요.",
  compareNeedTwoModels: "비교하려면 모델을 2개 이상 선택하세요.",
  compareApiError: (status: number) => `비교 API 오류 (${status})`,
  sqliteUnavailableCompare:
    "SQLite를 사용할 수 없어 저장된 런을 불러올 수 없습니다. 서버의 DB 파일 경로·권한·잠금 상태를 확인하세요.",
  compareFewerThanTwoStored: "저장된 최종 런이 있는 모델이 2개 미만입니다. 동일 Base URL에서 벤치를 먼저 실행하세요.",
  compareLoaded: "저장된 마지막 런 기준 비교 차트를 불러왔습니다.",
  runsListError: (status: number) => `런 목록 오류 (${status})`,
  sqliteDisabledRunsList: "SQLite 비활성화 — 서버 런 목록을 사용할 수 없습니다.",
  serverRunsCount: (n: number) => `서버 런 ${n}건`,
  runDetailError: (status: number) => `런 조회 실패 (${status})`,
  noScenarioData: "시나리오 데이터가 없습니다.",
  detectFailed: "프로바이더 감지에 실패했습니다.",
  /**
   * 도달 실패 사유. 서버는 분류 코드와 원문 진단(errno)만 보내고 문장은 여기서 만든다 —
   * 서버가 문장을 만들면 en·ja UI에 한국어가 그대로 샌다.
   */
  reachabilityMessage: (code: string | undefined, detail?: string) => {
    const head =
      code === "connect_timeout"
        ? "시간 안에 연결이 열리지 않았습니다. 포트와 방화벽(호스트 쪽 인바운드 차단)을 확인하세요."
        : code === "refused"
          ? "연결이 거부되었습니다. 해당 포트에서 서버가 실행 중인지 확인하세요."
          : code === "dns"
            ? "호스트 이름을 찾지 못했습니다. 주소 철자를 확인하세요."
            : code === "tls"
              ? "TLS 연결에 실패했습니다. http/https 선택과 인증서를 확인하세요."
              : code === "partial"
                ? "모델 목록 경로 일부만 응답했습니다. 네트워크 또는 프록시 설정을 확인하세요."
                : "Base URL에 연결할 수 없습니다. 서버가 켜져 있는지·주소·방화벽을 확인하세요.";
    return detail ? `${head} (${detail})` : head;
  },
  noModelsHintLmStudio: "LM Studio에서 모델을 로드한 뒤 다시 시도하세요.",
  noModelsHintGeneric: "모델 목록이 비어 있습니다. Base URL·API 키를 확인하세요.",
  detectedNoModels: (hint: string) => `감지됐지만 모델이 없습니다. ${hint}`,
  detectSuccess: (provider: string, count: number) => `감지 완료 · ${provider} · 모델 ${count}개`,
  detectRequestError: "감지 요청 중 오류가 발생했습니다.",
  selectScenarioToRun: "실행할 시나리오를 1개 이상 선택하세요.",
  selectModelToBench: "벤치할 모델을 하나 이상 선택하세요.",
  benchDoneWithIssues: "벤치 종료 — 오류·미완료 스트림이 있었습니다. 로그를 확인하세요.",
  benchAllDone: "벤치가 모두 완료되었습니다.",
  benchCancelledToast: "벤치를 정지했습니다.",

  // 진행 요약 · 이벤트 로그 (BenchProgressPanel · pushBenchLine)
  streamConnecting: "스트림 연결 중…",
  lastState: (rest: string) => `마지막 상태 · ${rest}`,
  benchIdle: "벤치 대기 중. 모델을 선택한 뒤 실행하세요.",
  progressHeading: "벤치 실행 단계",
  progressRate: "실행률",
  progressRateValue: (pct: number, completed: number, total: number) => `실행률 ${pct}% · ${completed}/${total}`,
  etaRemaining: (text: string) => `~${text} 남음`,
  etaWaiting: "대기 중…",
  eventLogHeading: "이벤트 로그",
  eventLogAria: "벤치 스트림 이벤트 로그",
  eventLogEmpty: "이벤트 수신 대기…",
  eventRunStart: (rid: string) => `런 시작 · ${rid}`,
  eventMemFitDetail: (required: string, free: string) => `필요 ~${required}, 여유 ${free}`,
  eventMemSkip: (modelId: string, detail: string) => `메모리 부족으로 건너뜀 · ${modelId} · ${detail}`,
  eventMemUnloadOthers: (modelId: string, detail: string) => `메모리 확보 위해 다른 모델 언로드 · ${modelId} · ${detail}`,
  eventModelLoaded: (modelId: string) => `모델 로드 완료 · ${modelId}`,
  unloadPhaseAfterBench: "벤치 후 ",
  unloadPhasePreflightFit: "메모리 확보 ",
  eventUnloadDone: (phase: string, modelId: string, status: string) => `${phase}언로드 완료 · ${modelId} · ${status}`,
  eventUnloadFail: (phase: string, modelId: string, status: string) => `${phase}언로드 실패 · ${modelId} · ${status}`,
  iterWarmup: (cur: number, total: number) => `워밍업 ${cur}/${total}`,
  iterMeasured: (cur: number, total: number) => `측정 ${cur}/${total}`,
  eventScenarioStart: (scenarioId: string, api: string, iterLabel: string) => `시작 · ${scenarioId} · ${api} (${iterLabel})`,
  eventRunFinished: (modelId: string) => `런 완료 · ${modelId}`,
  eventCompletionSummary: (completed: number, planned: number, warnings: number) => `완료 ${completed}/${planned} · 경고 ${warnings}건`,
  eventRunCancelled: (modelId: string) => `정지됨 · ${modelId}`,
  waitPhasePre: "사전",
  waitPhaseBetween: "반복간",
  eventContentionWaiting: (where: string, reason: string, gpu: string, elapsedMs: number) =>
    `대기 · ${where} · ${reason}${gpu} (${elapsedMs}ms)`,
  eventContentionResumed: (waitedMs: number) => `재개 · ${waitedMs}ms 대기 후`,
  eventRunPaused: "⏸ 일시정지됨",
  eventRunResumed: "▶ 재개됨",
  eventIterationDiscarded: (cur: number, max: number, scenarioId: string, reason: string) =>
    `오염 폐기 · 재측정 ${cur}/${max} · ${scenarioId} · ${reason}`,
  guardIneffective: " · 가드 비실효(신호 없음)",
  eventContentionSummary: (discarded: number, maxWaitMs: number, eff: string, abort = "") =>
    `오염 요약 · 폐기 ${discarded}회 · 최대대기 ${maxWaitMs}ms${eff}${abort}`,
  eventContentionAbort: (reason: string) => ` · 중단 ${reason}`,
  eventAggregateDone: (scenarioId: string, apiLabel: string) => `집계 완료 · ${scenarioId} · ${apiLabel}`,
  eventRequestFailed: (modelId: string, err: string) => `요청 실패 · ${modelId}: ${err}`,
  /** 새로고침 후 서버 큐를 되살렸을 때 — 완료된 모델 수와 큐 전체 모델 수. */
  eventQueueRestored: (done: number, total: number) => `큐 복원 · ${done}/${total} 완료`,
  eventRestoredFromDb: (runs: number, rows: number) => `저장된 결과 복원 · 런 ${runs}건 (${rows}행)`,
  eventRestoreFailed: (runId: string) => `저장된 결과를 불러오지 못했습니다 · ${runId}`,
  queueConflictActive:
    "이 서버에서 이미 벤치 큐가 실행 중입니다. 연결/감지를 다시 누르면 진행 상황에 재연결합니다.",
  runConflictActive: "이 서버에서 다른 벤치가 실행 중입니다. 끝난 뒤 다시 시도하세요.",
  // 진단 로그(appendLog) — 언로드 결과·미완료 스트림
  logUnloadDone: (phase: string, modelId: string, status: string) => `${phase}모델 언로드 완료 · ${modelId} · HTTP ${status}`,
  logUnloadFail: (phase: string, modelId: string, status: string) => `${phase}모델 언로드 실패 · ${modelId} · HTTP ${status}`,
  logBenchIncomplete: (modelId: string) => `bench incomplete: run_finished 없음 model=${modelId}`,

  // 모델 표 (ModelTable)
  sortNone: "정렬: 없음",
  sortAsc: "오름차순",
  sortDesc: "내림차순",
  sortLine: (name: string, dir: string) => `정렬: ${name} · ${dir}`,
  deselectShown: "표시된 항목 해제",
  selectShown: "표시된 항목 선택",
  selectModelAria: (id: string) => `${id} 선택`,
  colParams: "규모",
  colDisk: "디스크",
  colPublisher: "게시자",
  duplicateModelIdTitle: (n: number) =>
    `이 baseUrl에서 동일 id 모델이 ${n}개 감지됨 — LM Link 등으로 실제 실행 위치가 모호할 수 있습니다`,
  duplicateModelIdAria: (n: number) => `동일 id 모델 ${n}개 감지 — 실행 위치가 모호할 수 있음`,
  modelFilterPlaceholder: "모델 id·label 검색 (예: mtp)",
  modelFilterAria: "모델 필터",
  clearFilter: "필터 지우기",
  modelListCaption: "감지된 모델 목록",
  noMatchingModels: "일치하는 모델이 없습니다",
  toggleSelectAria: (id: string) => `${id} 선택 토글`,
  selectedCount: (n: number, total: number) => `선택 ${n} / ${total}`,
  filterShown: (q: string, count: number) => ` · 필터 "${q}": ${count}개 표시`,
  someSelected: " · 일부 선택됨",
  selectionLockedDuringBench: " · 벤치 실행 중에는 선택을 바꿀 수 없습니다.",
  profileDocNavTitle: "프로파일 문서 페이지로 이동",
  navigate: "이동",
  leaveForProfileDoc: "현재 화면을 떠나 프로파일 문서 페이지로 이동합니다.",
  benchRunningNavNote: "벤치가 진행 중입니다 — 화면만 바뀌며 실행은 백그라운드에서 계속됩니다.",

  // 프로바이더 요약 (ProviderSummary)
  serverUnreachable: "서버에 닿지 못했습니다.",
  partialModelList: "모델 목록 경로 일부만 응답했습니다.",
  detectStep: (hint: string) => `감지 단계: ${hint}`,
  modelCount: (n: number) => `모델 ${n}개`,
  /** OpenAI 호환 엔진 힌트 — 고유명사 유지. 반환 타입을 명시해 enum에 값이 늘면 case 누락이 컴파일 오류가 된다. */
  engineLabel: (engine: InferenceEngine): string => {
    switch (engine) {
      case "sglang":
        return "SGLang";
      case "vllm":
        return "vLLM";
      case "llamacpp":
        return "llama.cpp";
      case "tgi":
        return "TGI";
      case "apple_fm":
        return "Apple Foundation Models";
    }
  },

  // 시나리오 안내 카드 (ScenarioGuideCards)
  scenarioGuideHeading: "벤치 시나리오 안내",
  scenarioGuideSummary: (n: number) => `${n}개 카드`,
  scenarioGuideIntroA: "각 카드는 해당 시나리오가 무엇을 검증하는지 요약합니다. ",
  scenarioGuideIntroB: " 뱃지 카드는 이미지 입력을 받으며 비전 미지원 모델에서는 400을 받을 수 있습니다.",
  enlargeImageAria: (id: string) => `${id} 이미지 확대`,
  enlarge: "확대",
  passFailCriteria: "합격 / 불합격 기준",
  noDescription: "등록된 설명이 없습니다.",
  // ── 6단계 아코디언 (StepSection / QueueStatusChips) ──────────────────────────
  wizard: {
    step1Title: "연결",
    step2Title: "시나리오 선택",
    step3Title: "설정",
    step4Title: "모델 선택",
    step5Title: "실행 / 진행상황",
    step6Title: "결과",
    stepNumberAria: (n: number) => `${n}단계`,
    stepDoneAria: "완료",
    queueStatus: {
      pending: "대기",
      running: "진행 중",
      paused: "일시정지",
      done: "완료",
      doneWithErrors: "부분 오류",
      failed: "실패",
      cancelled: "중지됨",
    },
    queueMore: (n: number) => `외 ${n}개`,
    queueMoreAria: (n: number) => `표시하지 않은 모델 ${n}개`,
    step1Summary: (label: string, models: number) => `${label} · 모델 ${models}개`,
    /** 닿지 못한 연결을 "URL · 모델 0개"로 적으면 접힌 요약이 연결됨처럼 읽힌다. */
    step1Unreachable: (label: string) => `${label} · 닿지 못함`,
    step1NotConnected: "연결되지 않음",
    step2Summary: (selected: number, total: number) => `${selected}/${total} 선택`,
    step3MaxDefault: "권장값",
    step4Summary: (selected: number, total: number) => `${selected} / ${total} 선택`,
    step6Summary: (models: number, results: number) => `모델 ${models}개 · 결과 ${results}건`,
    step6Empty: "아직 없음",
    queueListAria: "실행 큐 상태",
  },
};
