import type { Messages } from "../ko";

// bench — ko와 키가 정확히 일치해야 함(타입이 강제).
export const bench: Messages["bench"] = {
  errors: {
    request_timeout: "Request timeout",
    upstream_exception: "Upstream processing exception",
    provider_or_model_unavailable: "Provider/model not ready",
    pre_bench_wait_timeout: "Pre-bench wait timeout — other inference still running",
    between_iteration_wait_timeout: "Between-iteration wait timeout — other inference still running",
    total_wait_budget_exceeded: "Aborted: total wait budget exceeded",
    contention_max_retries_exceeded: "Run aborted: contention retry limit exceeded",
    cancelled: "Stopped by user",
  },
  sortLabels: {
    id: "model id",
    publisher: "publisher",
    label: "label",
    params_string: "size",
    size_bytes: "disk",
  },

  // Connect / detect
  detectButton: "Connect / Detect",
  detectAria: "Connect / Detect: Connect and detect provider",
  detecting: "Detecting provider…",
  apiKeyLabel: "API key (optional)",
  apiKeyPlaceholder: "Bearer / gateway key",
  persistApiKeyLabel: "Save API key for this base URL (local disk, plaintext)",
  persistApiKeyHintA: "When off, it is kept only in this tab's ",
  persistApiKeyHintB:
    " so it survives a reload but may be lost when you close the browser. When on, it stays in ",
  persistApiKeyHintC: " as plaintext and can be exposed via XSS and similar.",

  // Scenario selection
  runScenariosLabel: "Scenarios to run",
  categoryText: "Text",
  categoryVision: "Vision",
  categoryAgent: "Agent",
  scenarioRequiredHint: "Select at least one scenario to run.",
  settingsInitial: "Initial",
  settingsRecommended: "Recommended",
  settingsInitialTitle:
    "Reset to harness factory defaults: profile auto, thinking on, Qwen3.8 effort low, empty max_tokens, and load/memory/contention defaults. Base URL and API key are kept.",
  settingsRecommendedTitle:
    "Apply model-card recommendations: thinking on, throughput mode off, Qwen3.8 effort xhigh, empty max_tokens so per-scenario recommended values apply. Load/memory/contention settings are left unchanged.",
  toggleTextTitle: (n) => `Toggle ${n} text scenarios`,
  toggleVisionTitle: (n) => `Toggle ${n} vision scenarios`,
  toggleAgentTitle: "Toggle agent scenarios",
  selectAllCategoriesTitle: "Select all — text + vision + agent",
  textCountButton: (n) => `Text (${n})`,
  visionCountButton: (n) => `Vision (${n})`,
  agentCountButton: (n) => `Agent (${n})`,
  selectAllCountButton: (n) => `Select all (${n})`,
  clearAll: "Clear all",
  textScenariosHeading: "Text scenarios",
  visionScenariosHeading: "Vision scenarios",
  visionScenariosNote: "(opt-in · non-vision models may 400/refuse · higher call cost ↑)",
  agentScenariosHeading: "Agent scenarios",
  agentScenariosNote: "(opt-in · multi-turn agent_loop)",
  customAgentScenariosHeading: "Custom · agent scenarios",
  customAgentScenariosNote: "(agent_loop · user-registered — those registered on the server)",

  // Load/unload · memory · contention guard toggles
  unloadOthersTitleLmStudio:
    "Attempts to unload other models in the detected model list. This force-stops them even if another client is generating with them right now. Loads not in the list can't be touched.",
  onlyLmStudio: "Applies only to LM Studio and Unsloth Studio.",
  unloadOthersLabel: "Unload models other than the bench target (LM Studio · Unsloth Studio)",
  unloadOthersHint:
    "When on, before each bench it best-effort calls unload on other detected model keys. It force-stops them without checking whether another client/process is generating with that model right now. The bench continues even if it fails.",
  inactiveOnCurrentProvider: " Inactive on the current provider.",
  autoUnloadTitleLmStudio:
    "Models already in VRAM at start are not unloaded; only models this run loaded are unloaded when it finishes.",
  autoUnloadLabel: "Auto-unload target models after bench (LM Studio · Unsloth Studio)",
  autoUnloadHint:
    "Leaves already-loaded models as-is, and only when this bench loaded them does it best-effort call unload at run end.",
  memFitTitle:
    "Predicts required RAM vs free RAM before loading a candidate. Choose what happens when it doesn't fit (LM Studio).",
  memFitLabel: "Memory-fit preflight (LM Studio)",
  memFitHintA: "Predicts and logs required RAM before loading a candidate. If it doesn't fit: ",
  memFitUnload: "Unload-to-fit",
  memFitHintB: " frees other loaded models to make room, and ",
  memFitSkip: "Skip",
  memFitHintC: " records the reason and skips instead of a raw 400. The default (predict only) proceeds as usual.",
  memFitUnloadRiskHint:
    "A model another client/process is using right now can be force-unloaded without checking whether it's active.",
  memFitOptionLog: "Predict only (log)",
  memFitOptionSkip: "Skip if it doesn't fit",
  loadTtlTitle:
    "Applies a load TTL (sec) to auto-unload after idle. Applied via LM Studio JIT loading (first inference request) and Ollama keep_alive.",
  loadTtlLabel: "Model load TTL (sec) — LM Studio · Ollama",
  loadTtlHintA:
    "Keeps the model resident only for the given time (sec) and auto-unloads after idle. Leave empty to disable (existing behavior). LM Studio uses the JIT-load (first inference request) payload field ",
  loadTtlHintB: ", Ollama uses native ",
  loadTtlHintC: ". Since Ollama inference (",
  loadTtlHintD:
    ") resets keep_alive to the default 5 minutes, the given TTL is re-applied after the bench finishes.",
  /** When the ttl could not be sent at all (e.g. fell back to an explicit load). */
  loadTtlNotApplied: (modelId: string) =>
    `${modelId}: load TTL not applied — the ttl could not be sent (no idle auto-unload)`,
  /** Already resident — LM Studio only sets Idle TTL at JIT-load time. */
  loadTtlNotAppliedResident: (modelId: string) =>
    `${modelId}: load TTL not applied — the model is already resident. LM Studio can only set a TTL at JIT-load time, so it must be unloaded first`,
  /** The server rejected the ttl field with 400/422 (older builds). */
  loadTtlRejected: (modelId: string) =>
    `${modelId}: load TTL rejected — the server refused the ttl field, so the run continued without it (no idle auto-unload)`,
  /** ttl was sent and accepted with 2xx, but acceptance does not prove it took effect. */
  loadTtlApplied: (modelId: string) => `${modelId}: load TTL confirmed applied (lms ps)`,
  loadTtlUnknown: (modelId: string) =>
    `${modelId}: load TTL could not be confirmed — the request succeeded, but OpenAI-compatible servers may silently ignore unknown fields`,

  notApplied: "Not applied",
  contentionGuardTitle:
    "If other inference (same/other model) is running, it waits before starting; if detected mid-bench, it discards only the contaminated measured runs and re-measures.",
  contentionGuardLabel: "Contention guard (wait/re-measure when other inference is detected)",
  contentionGuardHint:
    "Detects active inference via GPU util·/metrics·lms ps. In environments with no signal it is automatically treated as ineffective.",
  betweenIterationTimeoutLabel: "Between-iteration wait limit (sec)",
  betweenIterationTimeoutHint: "Independent of the cumulative limit. Default 30s, maximum 300s. Blank uses the default; zero disallows extra waiting.",
  guardDiagnosticsLabel: "Contention guard observations",
  guardIdleConfirmed: "Idle confirmed",
  guardPrecedingFailure: "Preceding request failure",
  guardServerBusy: "Server requests remain",
  guardGpuBusy: "GPU utilization above threshold",
  guardIdlePending: "Consecutive idle confirmation pending",
  guardServerUnknown: "Server state unavailable",
  preBenchTimeoutLabel: "Pre-bench wait limit (sec)",
  totalWaitBudgetLabel: "Run-wide wait budget (sec)",
  totalWaitBudgetEnabledLabel: "Limit cumulative wait for this run",
  totalWaitBudgetTitle: "Off by default. Counts elapsed time from busy detection through confirmed idle recovery. Per-gate timeouts and retry limits still apply.",
  totalWaitBudgetHint: "Optional · suggested 300s, maximum 1800s. Zero stops on busy detection; blank means no cumulative limit.",
  retriesPerRunLabel: "Retries per run",

  // Model selection · profile
  modelSelectHeading: "Model selection",
  profileDetailLink: "Profile values & rules detail",
  profile: "Profile",
  profileSelectAria: "Bench profile",
  profileAuto: "Auto (infer from model id)",
  profileUnknown: "unknown (default sampling)",
  thinkingIntentLabel: "Thinking intent",
  thinkingLockedTitle: "Locked to off in performance-measurement mode",
  thinkingOn: "On (default)",
  thinkingOff: "Off (Qwen·Nemotron: enable_thinking=false)",
  throughputModeLabel: "Performance-measurement mode (throughput)",
  throughputHintA: "Apples-to-apples measurement for throughput comparison — thinking ",
  throughputHintB: " single route · max_tokens ",
  throughputHintC: " fixed. When on, the thinking·max_tokens·preset settings above are ignored.",
  throughputNoChatRoute: "This provider has no chat_completions route, so it can't be used.",
  maxTokensLabel: "max_tokens (leave empty for the model card's recommended value)",
  maxTokensPlaceholder: "e.g. 32768",
  qwen38ReasoningEffortLabel: "Qwen3.8 reasoning_effort",
  qwen38ReasoningEffortHint:
    "The model card defaults to xhigh, but reasoning tokens balloon, so the harness defaults to low. Raise it when you need accuracy.",
  preserveThinkingHint: "Recommended only for agent-style multi-turn.",
  settingsGroupProfile: "Profile · thinking",
  settingsGroupLoad: "Model load · memory",
  settingsGroupContention: "Contention guard",
  settingsGroupSampling: "Sampling",
  presetOverrideLabel: "Force preset (empty = auto)",
  presetAuto: "Auto",
  samplingOverridesLabel: "samplingOverrides (JSON object)",
  samplingOverridesInvalid: "Not a valid JSON object — the override won't be applied",
  noModelsPrefix: "No models detected. Check the Base URL·API key, then run ",
  noModelsSuffix: " again.",
  emptyModelsPrefix: "No model list yet. Run ",
  emptyModelsSuffix: " and the list will appear here.",

  // Scenario detail link
  scenarioDetailDocLink: "Scenario detail docs",

  // Bench run action
  runSelected: "Bench selected models",
  runSelectedAria: "Bench selected models: Run bench on selected models",
  runMissing: "Missing scenarios only",
  runMissingAria: "Missing scenarios only: Run bench only for scenarios missing latest-settings results",
  selectScenarioTitle: "Select at least one scenario to run",
  pauseBtn: "Pause",
  pauseBtnAria: "Pause the running bench",
  resumeBtn: "Resume",
  resumeBtnAria: "Resume the paused bench",
  stopBtn: "Stop",
  stopBtnAria: "Emergency-stop the running bench",

  // Bench run confirm dialog
  confirmRun: "Run bench",
  confirmRunMissingTitle: "Run missing scenarios only",
  confirmGapFillHint:
    "Runs only scenarios that have no measurement under the current bench settings. Older-version results do not count as latest.",
  gapFillModelSummary: (missing: number, covered: number) =>
    `${missing} to run · ${covered} already current`,
  gapFillSkippedHeading: "Already current — skipped",
  gapFillAllCovered: "Every selected model and scenario already has results for the current settings.",
  gapFillPreviewFailed: "Could not look up missing scenarios.",
  sqliteUnavailableGapFill:
    "SQLite is unavailable, so missing scenarios cannot be determined. Check the server DB path, permissions, and locks.",
  nothingToRunGapFill: "Nothing to run. Everything already has results for the current settings.",
  confirmOrderLabel: "Run order · ",
  confirmOrderUnit: " models",
  confirmLmStudioLoadNote: " · load/unload may run in LM Studio.",
  confirmUnslothLoadNote: " · load/unload may run in Unsloth Studio (sk-unsloth API key required).",
  confirmReorderHint: "Use up/down to change the serial run order.",
  moveUpAria: (modelId) => `Move ${modelId} up`,
  moveDownAria: (modelId) => `Move ${modelId} down`,
  confirmUnloadOthersOn:
    "Unloading models other than the bench target is on (based on the detected list). A model another client is using right now can be force-stopped without distinction.",
  confirmMemFitUnloadOn:
    "The memory-fit policy is set to 'Unload-to-fit'. If memory is tight, other loaded models can be force-unloaded (even if another client is using them) without distinction.",
  confirmAutoUnloadOn:
    "Only target models loaded in this bench are auto-unloaded when it finishes (already-loaded models are kept).",
  confirmLoadTtl: (seconds, via) =>
    `Applying model load TTL ${seconds}s (${via}). It may not apply if the model is already resident.`,
  estimatedFromOtherQuant: (quant) => `Based on another quant (${quant})`,
  estimatedTotalLabel: (text, covered, total) => `Estimated total ~${text} · history for ${covered}/${total}`,

  // Metric charts
  metricsChartHeading: "Metric charts",
  thisSession: "This session",
  compareStoredLast: "Compare stored last runs",
  loadCompare: "Load comparison",
  compareHint: "2+ selected models · run Load comparison",
  chartModels: "Chart models",
  compareSelectTwo: "Select 2 or more models above to view the comparison chart.",
  selectModelToShow: "Select at least one model to display.",

  // Results · preview · log
  resultsTableHeading: "Results table",
  tokenPreview: "Token preview (stream)",
  logHeading: "Log",
  collapseServerRuns: "Collapse list: Collapse server run list",
  loadServerRuns: "Server run list: Load the bench runs stored on the server",
  collapseList: "Collapse list",
  serverRunsList: "Server run list",
  downloadLastJsonAria: "Export last results JSON: Download last results JSON",
  downloadLastJson: "Export last results JSON",
  sqliteStoredRuns: "SQLite-stored runs (click for the first scenario's detail)",
  closeList: "Close list",
  docLoading: "Loading docs…",

  // Toasts (sonner) — read at fire-time locale
  detectFirst: "Run Connect / Detect first.",
  compareNeedTwoModels: "Select 2 or more models to compare.",
  compareApiError: (status) => `Comparison API error (${status})`,
  sqliteUnavailableCompare:
    "SQLite is unavailable, so stored runs can't be loaded. Check the server's DB file path, permissions, and lock state.",
  compareFewerThanTwoStored:
    "Fewer than 2 models have a stored final run. Run a bench first on the same Base URL.",
  compareLoaded: "Loaded the comparison chart from the stored last runs.",
  runsListError: (status) => `Run list error (${status})`,
  sqliteDisabledRunsList: "SQLite disabled — the server run list is unavailable.",
  serverRunsCount: (n) => `${n} server run${n === 1 ? "" : "s"}`,
  runDetailError: (status) => `Failed to fetch run (${status})`,
  noScenarioData: "No scenario data.",
  detectFailed: "Failed to detect the provider.",
  reachabilityMessage: (code, detail) => {
    const head =
      code === "connect_timeout"
        ? "The connection didn't open in time. Check the port and the host's inbound firewall."
        : code === "refused"
          ? "The connection was refused. Check a server is running on that port."
          : code === "dns"
            ? "The host name couldn't be resolved. Check the address spelling."
            : code === "tls"
              ? "The TLS handshake failed. Check the http/https choice and the certificate."
              : code === "partial"
                ? "Only some of the model-list routes responded. Check your network or proxy settings."
                : "Can't connect to the Base URL. Check the server is up, the address, and the firewall.";
    return detail ? `${head} (${detail})` : head;
  },
  noModelsHintLmStudio: "Load a model in LM Studio, then try again.",
  noModelsHintGeneric: "The model list is empty. Check the Base URL·API key.",
  detectedNoModels: (hint) => `Detected but no models. ${hint}`,
  detectSuccess: (provider, count) => `Detected · ${provider} · ${count} model${count === 1 ? "" : "s"}`,
  detectRequestError: "An error occurred during the detect request.",
  selectScenarioToRun: "Select at least one scenario to run.",
  selectModelToBench: "Select at least one model to bench.",
  benchDoneWithIssues: "Bench ended — there were errors/incomplete streams. Check the log.",
  benchAllDone: "All benches completed.",
  benchCancelledToast: "Bench stopped.",

  // Progress summary · event log (BenchProgressPanel · pushBenchLine)
  streamConnecting: "Connecting stream…",
  lastState: (rest) => `Last state · ${rest}`,
  benchIdle: "Bench idle. Select models, then run.",
  progressHeading: "Bench run steps",
  progressRate: "Progress",
  progressRateValue: (pct, completed, total) => `Progress ${pct}% · ${completed}/${total}`,
  etaRemaining: (text) => `~${text} remaining`,
  etaWaiting: "Waiting…",
  eventLogHeading: "Event log",
  eventLogAria: "Bench stream event log",
  eventLogEmpty: "Waiting for events…",
  eventRunStart: (rid) => `Run started · ${rid}`,
  eventMemFitDetail: (required, free) => `need ~${required}, free ${free}`,
  eventMemSkip: (modelId, detail) => `Skipped: not enough memory · ${modelId} · ${detail}`,
  eventMemUnloadOthers: (modelId, detail) => `Unloading other models to free memory · ${modelId} · ${detail}`,
  eventModelLoaded: (modelId) => `Model loaded · ${modelId}`,
  unloadPhaseAfterBench: "after-bench ",
  unloadPhasePreflightFit: "memory-reclaim ",
  eventUnloadDone: (phase, modelId, status) => `${phase}unload done · ${modelId} · ${status}`,
  eventUnloadFail: (phase, modelId, status) => `${phase}unload failed · ${modelId} · ${status}`,
  iterWarmup: (cur, total) => `warmup ${cur}/${total}`,
  iterMeasured: (cur, total) => `measured ${cur}/${total}`,
  eventScenarioStart: (scenarioId, api, iterLabel) => `start · ${scenarioId} · ${api} (${iterLabel})`,
  eventRunFinished: (modelId) => `Run finished · ${modelId}`,
  eventCompletionSummary: (completed, planned, warnings) => `Complete ${completed}/${planned} · ${warnings} warning(s)`,
  eventRunCancelled: (modelId) => `Stopped · ${modelId}`,
  waitPhasePre: "pre-bench",
  waitPhaseBetween: "between-iter",
  eventContentionWaiting: (where, reason, gpu, elapsedMs) => `waiting · ${where} · ${reason}${gpu} (${elapsedMs}ms)`,
  eventContentionResumed: (waitedMs) => `resumed · after ${waitedMs}ms wait`,
  eventRunPaused: "⏸ paused",
  eventRunResumed: "▶ resumed",
  eventIterationDiscarded: (cur, max, scenarioId, reason) =>
    `contention discard · re-measure ${cur}/${max} · ${scenarioId} · ${reason}`,
  guardIneffective: " · guard ineffective (no signal)",
  eventContentionSummary: (discarded, maxWaitMs, eff, abort = "") =>
    `contention summary · discarded ${discarded}× · max wait ${maxWaitMs}ms${eff}${abort}`,
  eventContentionAbort: (reason) => ` · abort ${reason}`,
  eventAggregateDone: (scenarioId, apiLabel) => `aggregate done · ${scenarioId} · ${apiLabel}`,
  eventRequestFailed: (modelId, err) => `request failed · ${modelId}: ${err}`,
  eventQueueRestored: (done, total) => `queue restored · ${done}/${total} done`,
  eventRestoredFromDb: (runs, rows) => `restored saved results · ${runs} run(s) (${rows} rows)`,
  eventRestoreFailed: (runId) => `could not load saved results · ${runId}`,
  queueConflictActive:
    "A bench queue is already running on this server. Press Connect/Detect again to reattach to it.",
  runConflictActive: "Another bench is running on this server. Try again once it finishes.",
  logUnloadDone: (phase, modelId, status) => `${phase}model unloaded · ${modelId} · HTTP ${status}`,
  logUnloadFail: (phase, modelId, status) => `${phase}model unload failed · ${modelId} · HTTP ${status}`,
  logBenchIncomplete: (modelId) => `bench incomplete: no run_finished, model=${modelId}`,

  // Model table (ModelTable)
  sortNone: "Sort: none",
  sortAsc: "ascending",
  sortDesc: "descending",
  sortLine: (name, dir) => `Sort: ${name} · ${dir}`,
  deselectShown: "Deselect shown",
  selectShown: "Select shown",
  selectModelAria: (id) => `Select ${id}`,
  colParams: "Size",
  colDisk: "Disk",
  colPublisher: "Publisher",
  duplicateModelIdTitle: (n) =>
    `${n} models with this id detected at this baseUrl — actual execution target may be ambiguous (e.g. LM Link)`,
  duplicateModelIdAria: (n) => `Duplicate model id, ${n} detected — execution target may be ambiguous`,
  modelFilterPlaceholder: "Search model id·label (e.g. mtp)",
  modelFilterAria: "Model filter",
  clearFilter: "Clear filter",
  modelListCaption: "Detected model list",
  noMatchingModels: "No matching models",
  toggleSelectAria: (id) => `Toggle ${id} selection`,
  selectedCount: (n, total) => `Selected ${n} / ${total}`,
  filterShown: (q, count) => ` · Filter "${q}": ${count} shown`,
  someSelected: " · some selected",
  selectionLockedDuringBench: " · selection can't be changed while a bench is running.",
  profileDocNavTitle: "Go to the profile docs page",
  navigate: "Go",
  leaveForProfileDoc: "Leave this screen and go to the profile docs page.",
  benchRunningNavNote: "A bench is running — only the screen changes; execution continues in the background.",

  // Provider summary (ProviderSummary)
  serverUnreachable: "Couldn't reach the server.",
  partialModelList: "Only some of the model-list routes responded.",
  detectStep: (hint) => `Detection step: ${hint}`,
  modelCount: (n) => `${n} model${n === 1 ? "" : "s"}`,
  engineLabel: (engine) => {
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

  // Scenario guide cards (ScenarioGuideCards)
  scenarioGuideHeading: "Bench scenario guide",
  scenarioGuideSummary: (n) => `${n} card${n === 1 ? "" : "s"}`,
  scenarioGuideIntroA: "Each card summarizes what the scenario verifies. ",
  scenarioGuideIntroB: " badge cards take image input and may 400 on models without vision support.",
  enlargeImageAria: (id) => `Enlarge ${id} image`,
  enlarge: "Enlarge",
  passFailCriteria: "Pass / fail criteria",
  noDescription: "No description registered.",
  // ── Six-step accordion (StepSection / QueueStatusChips) ─────────────────────
  wizard: {
    step1Title: "Connect",
    step2Title: "Scenarios",
    step3Title: "Settings",
    step4Title: "Models",
    step5Title: "Run / progress",
    step6Title: "Results",
    stepNumberAria: (n) => `Step ${n}`,
    stepDoneAria: "done",
    queueStatus: {
      pending: "queued",
      running: "running",
      paused: "paused",
      done: "done",
      doneWithErrors: "partial errors",
      failed: "failed",
      cancelled: "cancelled",
    },
    queueMore: (n) => `+${n} more`,
    queueMoreAria: (n) => `${n} more model${n === 1 ? "" : "s"} not shown`,
    step1Summary: (label, models) => `${label} · ${models} model${models === 1 ? "" : "s"}`,
    step1Unreachable: (label) => `${label} · unreachable`,
    step1NotConnected: "Not connected",
    step2Summary: (selected, total) => `${selected}/${total} selected`,
    step3MaxDefault: "recommended",
    step4Summary: (selected, total) => `${selected} / ${total} selected`,
    step6Summary: (models, results) => `${models} model${models === 1 ? "" : "s"} · ${results} result${results === 1 ? "" : "s"}`,
    step6Empty: "None yet",
    queueListAria: "Run queue status",
  },
};
