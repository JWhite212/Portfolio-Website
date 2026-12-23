import portfolioPreview from "@/public/corpcomment.png";
import meetingMindDashboardImg from "@/public/meetingMindDashboardScreen.png";
import meetingMindMeetingsImg from "@/public/meetingMindMeetingsScreen.png";
import meetingMindRecordImg from "@/public/meetingMindManualRecordScreen.png";
import meetingMindSettings1Img from "@/public/meetingMindSettingsScreen1.png";
import meetingMindSettings2Img from "@/public/meetingMindSettingsScreen2.png";
import medTrackerDashboardImg from "@/public/medicationTrackerDashboard.png";
import medTrackerMedsImg from "@/public/medicationTrackerMedications.png";
import medTrackerAddImg from "@/public/medicationTrackerAddMedication.png";
import medTrackerHistoryImg from "@/public/medicationTrackerHistory.png";
import medTrackerAnalyticsImg from "@/public/medicationTrackerAnalytics.png";
import medTrackerTrendsImg from "@/public/medicationTrackerAnalyticsTrends.png";
import medTrackerCustomiseImg from "@/public/medicationTrackerCustomise.png";
import medTrackerLightImg from "@/public/medicationTrackerLightTheme.png";
import medTrackerPosterImg from "@/public/medicationTrackerWalkthroughPoster.jpg";
import snacklessProgrammeImg from "@/public/snacklessProgramme.png";
import snacklessOnboardingImg from "@/public/snacklessOnboarding.png";
import snacklessCompletionImg from "@/public/snacklessCompletion.png";
import snacklessAccessImg from "@/public/snacklessAccess.png";
import plantSystemImg from "@/public/plantSystem.jpg";
import vendingMachineImg from "@/public/vendingMachine.png";
import type {
  CaseStudy,
  ContactConfig,
  ContactLink,
  EducationItem,
  ExperienceItem,
  NavigationItem,
  Profile,
  SkillGroup,
} from "@/lib/types";

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Approach", href: "/#approach", sectionId: "approach" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const profile: Profile = {
  name: "Jamie White",
  role: "Software & Solutions Engineer",
  location: "United Kingdom",
  heroEyebrow: "Jamie White / software engineer / UK-based",
  heroHeadline:
    "Building and shipping software that stays maintainable after the first release — mobile, web, and the systems behind them.",
  heroSummary:
    "I work across the stack and take features from design through to production: a Flutter wellness app in beta on both stores, a SvelteKit medication tracker with a native macOS client, and a local-first desktop transcription tool. I care about testing, clear boundaries, and code that reads well six months later.",
  availability:
    "Working as a Software and Solutions Engineer and open to roles where I can take more ownership of production systems.",
  quickFacts: [
    "Flutter and Dart, BLoC architecture, published to TestFlight and Google Play",
    "TypeScript across Next.js, SvelteKit, and Node — typed end to end",
    "Testing, CI, and security hardening as part of delivery, not after it",
  ],
  proofPoints: [
    {
      label: "Build style",
      value: "Maintainable first",
      detail:
        "I favour readable architecture, typed boundaries, and implementation detail that stays easy to extend.",
    },
    {
      label: "Technical range",
      value: "Mobile to systems",
      detail:
        "Recent work crosses a Flutter app in beta on both app stores, typed web applications on Next.js and SvelteKit, and a native macOS client sharing domain logic with its web counterpart.",
    },
    {
      label: "Working habits",
      value: "Calm delivery",
      detail:
        "I care about collaboration, dependable execution, and finishing work to a standard that feels intentional.",
    },
  ],
  about: [
    "I am motivated by software that stays understandable after the first version ships. That means modelling the problem clearly, choosing tools for the job rather than for novelty, and keeping implementation detail honest.",
    "The work I am most proud of shares a shape: a real user-facing product, a test suite I trust, and architecture decisions I can still justify. That covers a thirty-day coaching app in beta, a medication tracker hardened over several security review passes, and embedded prototypes that tie software decisions to real-world behaviour.",
  ],
  principles: [
    "Design the model before chasing the UI.",
    "Prefer clear tradeoffs over clever complexity.",
    "Treat testing and structure as part of the product.",
    "Carry ideas through from architecture to final polish.",
  ],
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "snackless",
    title: "Snackless",
    summary:
      "A Flutter wellness app delivering a 30-day audio coaching programme with day-gated content, resumable background playback, and offline-first daily tracking. In beta on TestFlight and Google Play.",
    role: "Solo developer",
    period: "2025 – 2026",
    problem:
      "Behaviour-change programmes fail when the app gets in the way. Users needed to move through thirty sequential days of audio coaching without losing their place, without being able to skip ahead and break the programme's structure, and without the app becoming useless the moment their connection dropped mid-session. The content also had to stay behind a subscription boundary, which meant authentication, token refresh, and access checks all had to be reliable rather than best-effort.",
    approach: [
      "Structured the codebase feature-first with strict layer boundaries (presentation, application, domain, data) so each feature owns its own vertical slice. The rules are enforced by convention and documented: no HTTP client in the application layer, no Flutter imports in the domain layer, which keeps business logic pure Dart and directly testable.",
      "Centralised the day-unlock rules into a single pure-Dart policy object rather than scattering conditionals through the UI. Unlocking is driven by two independent paths — elapsed time and completion — and resolving both in one place removed a class of bugs where different screens disagreed about whether a day was available.",
      "Built the network layer as a stack of composable Dio interceptors, each with one responsibility: attaching auth headers, refreshing expired tokens, retrying transient failures, and logging with sensitive fields redacted.",
    ],
    technicalDecisions: [
      {
        title: "A single unlock policy in the domain layer",
        detail:
          "ProgrammeUnlockPolicy is pure Dart with no Flutter or I/O dependencies. It resolves the highest unlocked day as max(currentDay, highestCompleted + 1), clamped to the programme length, so time-based progression and completion-based progression cannot disagree. Because it is a pure function it is unit tested directly, and every screen asks the same object rather than reimplementing the rule.",
      },
      {
        title: "BLoC with hydrated state for resumability",
        detail:
          "State lives in flutter_bloc, with hydrated_bloc persisting the blocs that matter — programme progress, navigation, completion settings — to disk automatically. Reopening the app restores position without a bespoke save/restore path, and the persistence concern stays out of the UI entirely.",
      },
      {
        title: "Composable Dio interceptors over a monolithic client",
        detail:
          "Auth, token refresh, retry, and redacted logging are four separate interceptors rather than branching logic inside one client. Each is independently testable and independently removable, and the redaction interceptor means debug logging can stay enabled without leaking tokens.",
      },
      {
        title: "Background audio through audio_service",
        detail:
          "Coaching sessions play through audio_service and just_audio so playback survives backgrounding and integrates with OS media controls. Session position is tracked so a user can leave mid-session and resume where they stopped rather than restarting the day.",
      },
    ],
    stack: [
      "Flutter",
      "Dart",
      "BLoC",
      "hydrated_bloc",
      "GoRouter",
      "get_it",
      "Freezed",
      "Dio",
      "Hive",
      "Firebase",
      "audio_service",
      "just_audio",
    ],
    outcome: [
      "Shipped to beta on both platforms — TestFlight for iOS and a Google Play closed beta — against a live backend, with Firebase Crashlytics reporting from real devices.",
      "Sustained 736 commits across ten months on a single codebase, ending at 143 Dart source files and roughly 18,700 lines under lib/.",
      "Built a 155-case test suite across 36 files, with a GitHub Actions workflow configured for format checks, static analysis, and coverage reporting.",
      "Note: the repository is private and the code is commercially owned, so it is not linkable here. The architecture and decisions described above are drawn from the codebase directly.",
    ],
    links: [
      {
        label: "Live product",
        href: "https://snacklessnow.com",
        kind: "live",
      },
    ],
    media: [
      {
        src: snacklessProgrammeImg,
        alt: "Snackless programme list with completed days checked, beside a day's detail screen showing the audio player, notes field, and food log",
        caption:
          "The daily loop. Left: the 30-day programme, with completed days checked and the next unlocked. Right: a day's session — audio coaching with resumable playback, a notes field, and the food log.",
      },
      {
        src: snacklessOnboardingImg,
        alt: "Snackless welcome screen followed by two in-app coach marks explaining audio playback and the food log",
        caption:
          "First-run onboarding. Coach marks introduce the audio session and the food log in context, at the moment each is first needed, rather than front-loading a tutorial.",
      },
      {
        src: snacklessCompletionImg,
        alt: "Snackless final programme days, the completion celebration screen, and the day-30 feedback form",
        caption:
          "The end of the programme — the closing days, the completion celebration, and the day-30 feedback form that submits back to the backend.",
      },
      {
        src: snacklessAccessImg,
        alt: "Snackless sign-in screen beside the subscription gate shown to users without an active subscription",
        caption:
          "Authentication and the subscription boundary. Without an active subscription the programme content stays locked and the user is routed to purchase rather than shown empty screens.",
      },
    ],
    featured: true,
    metrics: [
      {
        label: "Commits over 10 months",
        value: "736",
        detail:
          "Sustained solo development from July 2025 to May 2026 on one codebase.",
      },
      {
        label: "Test cases",
        value: "155",
        detail: "Across 36 test files and roughly 7,200 lines of test code.",
      },
      {
        label: "Feature modules",
        value: "10",
        detail:
          "Each owning its own presentation, application, domain, and data layers.",
      },
      {
        label: "Build flavours",
        value: "3",
        detail: "Separate development, staging, and production entry points.",
      },
    ],
    architecture: [
      "Feature-first structure under lib/features — account, audio, auth, daily_data, feedback, onboarding, programme, programme_day, shell, today — each owning its own presentation, application, domain, and data layers.",
      "Strict unidirectional flow: UI renders from BLoC state, BLoCs coordinate repositories, repositories own data sources. The domain layer is pure Dart with no Flutter imports, so it is deterministic and directly testable.",
      "A Dio client composed of four single-responsibility interceptors — auth header injection, 401 token refresh, transient retry, and redacted logging.",
      "Local persistence split by purpose: Hive for feature caches and offline reads, hydrated_bloc for automatic state restoration, and flutter_secure_storage for tokens.",
      "Firebase provides Crashlytics, Firestore, and Analytics; audio_service and just_audio drive background playback with OS media controls.",
      "Three build flavours (development, staging, production) with a shared bootstrap entry point, so environment configuration never leaks into feature code.",
    ],
    features: [
      {
        title: "30-day gated programme",
        detail:
          "Content unlocks day by day, driven by a single domain policy that resolves elapsed time and completion progress into one answer so no two screens disagree.",
      },
      {
        title: "Resumable background audio",
        detail:
          "Sessions continue playing when the app is backgrounded, integrate with OS media controls, and resume from the last position rather than restarting.",
      },
      {
        title: "Daily journaling and food log",
        detail:
          "Per-day notes, a snack-plan checklist, and a food log with timestamps and optional ratings, cached locally so entries survive connection loss.",
      },
      {
        title: "Subscriber-gated access",
        detail:
          "Authentication with automatic token refresh and a subscription check; users without an active subscription are routed to sign-up rather than shown locked content.",
      },
      {
        title: "Guided onboarding",
        detail:
          "An interactive coach-mark tutorial introduces the programme structure on first run.",
      },
      {
        title: "Localisation-ready",
        detail:
          "All user-facing strings flow through Flutter's l10n pipeline with ARB resources rather than being hardcoded in widgets.",
      },
    ],
    challenges: [
      {
        title: "Two sources of truth for whether a day is unlocked",
        detail:
          "Days unlock either because enough time has elapsed or because the previous day was completed, and early on the rule was reimplemented per screen. That let the programme list and the day page disagree. Consolidating into ProgrammeUnlockPolicy — a pure function taking current day, completed set, and programme length — made the rule testable in isolation and removed the disagreement by construction.",
      },
      {
        title: "Keeping debug logging safe on a subscription API",
        detail:
          "Useful network logs and auth tokens travel in the same requests. Rather than disabling logging in release or relying on remembering to strip fields, redaction is its own interceptor in the chain, so sensitive values are removed at one known point regardless of who added the log call.",
      },
      {
        title: "Preserving position across app lifecycle",
        detail:
          "Users leave mid-session and return later, sometimes after the OS has evicted the app. Rather than a bespoke persistence path, progress-bearing blocs are hydrated, so restoration is a property of the state layer instead of logic each screen must remember to run.",
      },
    ],
  },
  {
    slug: "context-recall",
    title: "Context Recall",
    summary:
      "Context Recall is a local-first macOS meeting assistant for consented recordings. It captures user-controlled local audio sources, transcribes meetings with MLX Whisper, stores transcripts locally, and supports privacy-conscious meeting recall of decisions, action items, and context.",
    role: "Solo developer",
    period: "Personal project",
    problem:
      "Taking manual notes during meetings splits your attention between listening and writing, producing inconsistent records that miss key decisions. Existing transcription tools either require visible bot participants that change how people behave in meetings, or stream raw audio to external servers — a non-starter for sensitive business discussions. I wanted a privacy-conscious meeting recall workflow with user-controlled capture, local-first processing, and professional consent-first operation for sensitive discussions.",
    approach: [
      "Designed the system as a Python daemon (FastAPI on localhost) paired with a Tauri v2 desktop app. Capture is user-controlled and limited to configured local audio sources, with consented recordings merged and normalised for reliable downstream transcription.",
      "Built the transcription pipeline around MLX Whisper for efficient on-device speech-to-text. Added energy-based speaker diarisation to distinguish the user from remote participants, producing speaker-labelled timestamped transcripts without unnecessary network transfer of raw audio.",
      "Connected the transcript output to either a local Ollama instance or the Claude API for structured summarisation. The system generates meeting summaries with action items, key decisions, and attendee contributions, then exports to Markdown with YAML frontmatter (optimised for Obsidian) or directly to Notion databases.",
    ],
    technicalDecisions: [
      {
        title: "Tauri v2 with React and TypeScript frontend",
        detail:
          "Chose Tauri over Electron for a significantly smaller binary size and native Rust performance. The React frontend provides a polished interface with real-time audio meters, streaming transcripts, waveform visualisation, and a command palette (Cmd+K) — all styled with Tailwind CSS and managed with Zustand state.",
      },
      {
        title: "Local-first transcription with MLX Whisper",
        detail:
          "Runs the entire speech-to-text pipeline on-device using MLX Whisper's CTranslate2 backend, avoiding cloud transcription APIs entirely. This keeps all meeting audio on the machine, addresses privacy requirements for sensitive discussions, and eliminates per-minute API costs.",
      },
      {
        title: "Dual audio capture via BlackHole",
        detail:
          "Captures both system audio (remote speakers) and microphone input through separate channels using the BlackHole virtual audio driver on macOS. The streams are merged post-capture with RMS normalisation, producing clean mixed audio without requiring participants to install anything.",
      },
    ],
    stack: [
      "Tauri v2",
      "Rust",
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "MLX Whisper",
      "Claude API",
      "SQLite",
      "Tailwind CSS",
    ],
    outcome: [
      "Shipped a local-first meeting pipeline for consented recordings, from user-controlled capture through transcription to structured summaries.",
      "All audio capture and transcription stays on-device, making the tool suitable for confidential discussions where cloud-based alternatives are not appropriate.",
      "Built a polished desktop application with live audio meters, streaming transcripts, full-text search across meeting history, waveform playback, and multiple export formats including Obsidian-compatible Markdown and native Notion pages.",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/JWhite212/context-recall",
        kind: "repository",
      },
    ],
    media: [
      {
        src: meetingMindDashboardImg,
        alt: "Context Recall dashboard showing live recording interface with audio meters and transcript",
        caption:
          "The main dashboard during an active recording — real-time audio levels, streaming transcript, and meeting controls.",
      },
      {
        src: meetingMindMeetingsImg,
        alt: "Context Recall meetings list with search and meeting history",
        caption:
          "Meeting history view with full-text search across all transcripts and summaries.",
      },
      {
        src: meetingMindRecordImg,
        alt: "Context Recall manual recording interface with waveform visualisation",
        caption:
          "Manual recording mode with waveform visualisation and speaker-labelled playback controls.",
      },
      {
        src: meetingMindSettings1Img,
        alt: "Context Recall general settings panel showing recording defaults and app preferences",
        caption:
          "General settings — recording defaults, consent and capture behaviour, and app-wide preferences in one panel.",
      },
      {
        src: meetingMindSettings2Img,
        alt: "Context Recall advanced settings panel for transcription model, AI provider, and export targets",
        caption:
          "Advanced settings — transcription model selection, AI provider routing between local Ollama and Claude, and Notion / Obsidian export configuration.",
      },
    ],
    featured: true,
    githubUrl: "https://github.com/JWhite212/context-recall",
    metrics: [
      {
        label: "Network calls during transcription",
        value: "0",
        detail:
          "All speech-to-text runs on-device via MLX Whisper + CTranslate2.",
      },
      {
        label: "Audio sources per meeting",
        value: "2",
        detail:
          "System audio + microphone captured in parallel and RMS-normalised.",
      },
      {
        label: "Export targets",
        value: "3",
        detail:
          "Markdown (Obsidian-compatible), native Notion pages, plain-text transcript.",
      },
      {
        label: "AI providers supported",
        value: "Local + cloud",
        detail:
          "Ollama for fully offline summaries, Claude API for higher-quality cloud summaries.",
      },
    ],
    architecture: [
      "Tauri v2 shell with a React and TypeScript frontend handles the desktop UI, window management, and native integration points while keeping the binary small.",
      "A Python FastAPI daemon bound to localhost runs alongside the shell, responsible for meeting detection, lifecycle state, and orchestrating the audio capture subsystem.",
      "Dual audio capture pulls system output through the BlackHole virtual driver and microphone input in parallel, then merges the two streams with RMS normalisation so neither side dominates the mix.",
      "The transcription pipeline runs MLX Whisper on a CTranslate2 backend with energy-based diarisation, producing speaker-labelled timestamped segments without any network traffic.",
      "A summary layer routes transcripts to either a local Ollama model or the Claude API, so the same pipeline supports fully offline operation or higher-quality cloud summaries.",
      "An export layer writes Markdown with YAML frontmatter for Obsidian or pushes structured pages into Notion databases, while SQLite stores meeting metadata and backs full-text search across history.",
    ],
    features: [
      {
        title: "Auto meeting detection",
        detail:
          "Provides guided capture controls so users can start and stop consented recordings intentionally without per-meeting reconfiguration.",
      },
      {
        title: "Dual-channel audio capture",
        detail:
          "Captures remote participants and the local microphone on separate channels so transcripts can distinguish speakers reliably.",
      },
      {
        title: "Real-time audio meters",
        detail:
          "Live level meters for both channels give immediate feedback that capture is healthy before a meeting starts.",
      },
      {
        title: "Streaming transcript",
        detail:
          "Transcribed segments appear as they are produced so the user can follow the record as the meeting runs rather than waiting for a post-call export.",
      },
      {
        title: "Command palette (Cmd+K)",
        detail:
          "Keyboard-first access to recording controls, search, and navigation keeps the interface out of the way during active calls.",
      },
      {
        title: "Full-text meeting search",
        detail:
          "SQLite-backed full-text search spans every transcript and summary, with data and logs stored in app-managed local paths under user control.",
      },
      {
        title: "Obsidian + Notion export",
        detail:
          "Writes Markdown with YAML frontmatter for Obsidian vaults or native pages into Notion databases, letting meetings flow into existing knowledge systems.",
      },
    ],
    challenges: [
      {
        title: "Keeping two live audio streams in sync without drift",
        detail:
          "The system audio and microphone arrive from different devices with independent clocks, so small drift accumulates quickly. Capture runs on a shared frame clock, each stream is RMS-normalised so neither side dominates the mix, and frame-aligned mixing is handled on fixed-size buffers rather than by concatenating raw chunks, which keeps the merged output aligned with the transcript timeline.",
      },
      {
        title: "Running MLX Whisper efficiently without blocking the UI",
        detail:
          "The FastAPI daemon hosts transcription on a background worker and streams partial segments to the Tauri frontend over a local HTTP and WebSocket bridge. The UI only awaits small incremental messages, the Python side pushes results as soon as a segment is ready, and the async boundaries are scoped tightly so the React layer never has to wait on a long-running inference call.",
      },
      {
        title: "Handling Teams meeting edge cases reliably",
        detail:
          "Teams calls change shape mid-meeting — mute toggles, breakout rooms, and screen-share transitions all alter the audio graph. Detection reads mute state and active device changes explicitly, breakouts are treated as scoped sub-sessions rather than new meetings, and any capture failure falls back to manual recording rather than silently dropping audio, so the record stays trustworthy even when the call does something unexpected.",
      },
    ],
  },
  {
    slug: "medication-tracker",
    title: "MedTracker",
    summary:
      "A SvelteKit medication tracking app with one-tap dose logging, live time-since counters, per-medication adherence analytics, and inventory management — built server-first with a dark glassmorphism UI.",
    role: "Solo developer",
    period: "Personal project",
    problem:
      "Medication adherence is hard because existing tools feel clinical, lack fast one-tap logging, don't show live 'time since last dose' counters, and rarely offer honest per-medication adherence analytics. I wanted a server-first app that kept data private and scoped per-user, handled timezone-correct analytics, and delivered a polished dark-mode interface that made daily tracking feel effortless rather than clinical.",
    approach: [
      "Built the entire mutation layer around SvelteKit form actions with use:enhance progressive enhancement, so every create, update, and delete goes through the server with no client-side data library. This keeps the trust boundary clear and means the app works without JavaScript for core flows.",
      "Implemented live 'time since last dose' counters using Svelte 5 $effect and setInterval on a 60-second tick with visibilitychange recalculation, giving a real-time feel without requiring WebSocket infrastructure.",
      "Designed a dual-colour system with 8 visual patterns (solid, split, gradient, diagonal stripes, horizontal stripes, polka dots, checkerboard, radial) so medications are visually distinguishable at a glance — faster recognition than reading labels.",
    ],
    technicalDecisions: [
      {
        title: "SvelteKit server actions over REST API",
        detail:
          "All mutations are form actions with use:enhance progressive enhancement. This eliminates the need for a separate API layer, keeps the trust boundary on the server, and means core functionality works even without client-side JavaScript.",
      },
      {
        title: "Drizzle ORM with Neon serverless Postgres",
        detail:
          "Type-safe schema definitions that generate correct SQL, paired with Neon's serverless driver for fast cold starts on Vercel. Migrations are version-controlled via drizzle-kit.",
      },
      {
        title: "Lucia v3 and Arctic for authentication",
        detail:
          "Database-backed sessions validated in hooks.server.ts on every request, with Google and GitHub OAuth via Arctic. Password hashing uses Argon2, and the registration flow includes a Have I Been Pwned k-anonymity breach check.",
      },
      {
        title: "Audit log with JSONB diffs",
        detail:
          "Every create, update, and delete operation captures before and after field values as JSONB diffs, providing a complete change history for trust and debuggability.",
      },
    ],
    stack: [
      "SvelteKit",
      "Svelte 5",
      "TypeScript",
      "Tailwind CSS v4",
      "PostgreSQL",
      "Neon",
      "Drizzle ORM",
      "Lucia v3",
      "Arctic",
      "Zod",
      "Resend",
      "PDFKit",
      "Argon2",
      "Vitest",
      "Playwright",
      "Vercel",
    ],
    outcome: [
      "Shipped a full production app on Vercel with authentication, analytics, reminders, PDF/CSV export, and a mobile-first responsive UI — demonstrating end-to-end ownership from schema design through deployment.",
      "Achieved a real-time feel without WebSocket infrastructure by structuring client reactivity through Svelte 5 runes, keeping the architecture simple while the experience feels live.",
      "Built a complete auth system with email verification, password reset, OAuth linking, session management, and rate limiting — proving I can handle security-sensitive flows independently.",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/JWhite212/medication-tracker",
        kind: "repository",
      },
      {
        label: "Live demo",
        href: "https://medication-tracker.jamiewhite.site",
        kind: "live",
      },
    ],
    media: [
      {
        src: medTrackerDashboardImg,
        alt: "MedTracker dashboard showing one dose due with a Log now button, the doses done today, and the doses still to come",
        caption:
          "Today view: what is due now with one-tap Log now, what is done with live time-since counters, and what is still to come.",
      },
      {
        src: medTrackerMedsImg,
        alt: "MedTracker medications list with colour patterns, supply estimates, and 14-day trend lines",
        caption:
          "Medication library with dual-colour patterns, last-taken time, days of supply left, and a 14-day adherence sparkline for each one.",
      },
      {
        src: medTrackerAddImg,
        alt: "MedTracker add medication form with colour picker and fixed-time schedule",
        caption:
          "Add-medication form with colour and pattern picker, interval, fixed-time or as-needed schedules, and per-medication reminder settings.",
      },
      {
        src: medTrackerHistoryImg,
        alt: "MedTracker dose history grouped by day with filters",
        caption:
          "Dose history grouped by day, filterable by medication, status, date range, notes, and side effects.",
      },
      {
        src: medTrackerAnalyticsImg,
        alt: "MedTracker analytics with insights, day streak, average adherence, and a 90-day activity heatmap",
        caption:
          "Analytics overview: plain-language insights, day streak, average adherence, dose volume, and a 90-day activity heatmap.",
      },
      {
        src: medTrackerTrendsImg,
        alt: "MedTracker analytics showing adherence over time and consistency by weekday",
        caption:
          "Adherence over time and consistency by weekday, computed per medication in the user's own timezone.",
      },
      {
        src: medTrackerCustomiseImg,
        alt: "MedTracker dashboard in customise mode with section controls and layout presets",
        caption:
          "Customise mode: reorder or hide dashboard sections on the real page, or apply a layout preset.",
      },
      {
        src: medTrackerLightImg,
        alt: "MedTracker dashboard in the light theme",
        caption:
          "The same dashboard in the light theme, with every colour pairing held to WCAG contrast by tests.",
      },
    ],
    video: {
      src: "/medicationTrackerWalkthrough.mp4",
      poster: medTrackerPosterImg,
      title: "MedTracker walkthrough video",
      caption:
        "A 43-second walkthrough of ten features, rendered from the animated tour on the app's own landing page.",
    },
    featured: true,
    githubUrl: "https://github.com/JWhite212/medication-tracker",
    metrics: [
      {
        label: "Client-side data libraries",
        value: "0",
        detail:
          "All mutations go through SvelteKit form actions — no client-side data fetching or caching library needed.",
      },
      {
        label: "Auth providers",
        value: "3",
        detail:
          "Email/password with verification, Google OAuth, and GitHub OAuth via Arctic.",
      },
      {
        label: "Visual patterns per med",
        value: "8",
        detail:
          "Solid, split, gradient, diagonal stripes, horizontal stripes, polka dots, checkerboard, and radial.",
      },
      {
        label: "Export formats",
        value: "PDF + CSV",
        detail:
          "Full dose history exportable as formatted PDF via PDFKit or raw CSV for spreadsheet analysis.",
      },
    ],
    architecture: [
      "Svelte 5 runes ($props, $state, $derived, $effect) power the client-side reactivity layer, keeping component state predictable and the template syntax minimal.",
      "SvelteKit form actions handle every web mutation through +page.server.ts loaders and actions, with use:enhance providing progressive enhancement so the app degrades gracefully without JavaScript.",
      "Drizzle ORM provides type-safe query building against a Neon serverless PostgreSQL database, with schema definitions that double as the migration source via drizzle-kit.",
      "Lucia v3 manages database-backed sessions validated in hooks.server.ts on every request, with Arctic handling OAuth flows for Google and GitHub providers.",
      "Resend delivers transactional email for verification codes, password resets, and a daily Vercel Cron job at /api/cron/reminders that sends overdue medication alerts.",
      "CSP headers, per-route rate limiting, Zod validation on every form action, and user_id scoping on every database query form the security boundary.",
      "A versioned /api/v1 JSON surface sits beside the form actions, because a native client cannot post SvelteKit form actions. Both surfaces funnel through the same service layer into the same schema, so a dose logged on either is the same row.",
      "A native macOS client (Swift 6, SwiftUI, GRDB/SQLite) consumes that API offline-first: writes land in a local outbox and drain to the server when connectivity allows, with server IDs reconciled back into local rows.",
    ],
    features: [
      {
        title: "Quick-log one-tap dosing",
        detail:
          "Colour-coded medication pills on the dashboard allow single-tap dose logging without navigating away from the main view.",
      },
      {
        title: "Live time-since counters",
        detail:
          "Every logged dose shows a live 'time since' counter updated every 60 seconds via $effect, with visibilitychange recalculation when the tab regains focus.",
      },
      {
        title: "My Day schedule timeline",
        detail:
          "Groups scheduled medications by time-of-day period (morning, afternoon, evening, night) with one-tap logging directly from the schedule.",
      },
      {
        title: "Dual-colour and 8 patterns",
        detail:
          "Each medication gets a primary and optional secondary colour rendered through 8 CSS background patterns for instant visual recognition.",
      },
      {
        title: "Adherence and streak analytics",
        detail:
          "Calculates expected vs actual doses over configurable periods, showing per-medication adherence percentages and consecutive-day streaks.",
      },
      {
        title: "90-day activity heatmap",
        detail:
          "A GitHub-style contribution heatmap showing dose activity density across the last 90 days, with day-of-week and time-of-day distribution charts.",
      },
      {
        title: "PDF and CSV export",
        detail:
          "Full dose history exportable as a formatted PDF report via PDFKit or as raw CSV for spreadsheet analysis and medical appointments.",
      },
      {
        title: "Offline-first native client",
        detail:
          "A macOS client shares the domain rules with the web app but keeps its own local SQLite store, so dose logging works with no connection and reconciles when the network returns. Its sync layer is complete and covered by 406 tests across six Swift packages on the feature branch where it currently lives; the user interface is still in progress.",
      },
    ],
    challenges: [
      {
        title: "Keeping per-user data strictly scoped",
        detail:
          "Every database query filters by user_id on the server side, enforced in hooks.server.ts before any loader or action runs. There is no client-side route that can access another user's data because the scoping happens at the query layer, not the route layer.",
      },
      {
        title: "Timezone-correct analytics across UTC storage",
        detail:
          "All timestamps are stored as UTC in PostgreSQL. Analytics queries use SQL AT TIME ZONE with the user's configured IANA timezone to group doses by local date, while the frontend uses Intl.DateTimeFormat for display — keeping the source of truth in UTC while the experience feels local.",
      },
      {
        title: "Preventing OAuth account takeover on linking",
        detail:
          "When a user signs in via OAuth with an email that matches an existing email/password account, the system requires email verification before linking. This prevents an attacker from creating a Google account with someone else's email and hijacking their MedTracker account.",
      },
      {
        title: "Ordering dependent writes in an offline outbox",
        detail:
          "A user can create a medication offline and log a dose against it seconds later, before the server has ever assigned that medication an ID. The outbox therefore sends one command per request rather than batching, so the server-assigned ID from the first can be substituted into the second, and the ID rewrite plus the outbox status flip happen in a single local transaction. Porting the domain logic also surfaced timezone bugs in the original TypeScript around DST boundaries; those were deliberately not reproduced, and the divergences are recorded rather than left implicit.",
      },
    ],
  },
  {
    slug: "automatic-plant-watering-system",
    title: "Automatic IoT Plant Watering System",
    summary:
      "A sensor-driven plant care prototype that combines embedded programming, environmental control, and a monitoring interface to automate day-to-day plant management.",
    role: "Independent builder",
    period: "Personal project",
    problem:
      "Static watering schedules ignore the real condition of the plant and its environment. I wanted a system that could react to live sensor data, keep the environment stable, and give useful visibility into what the hardware was doing.",
    approach: [
      "Built the control loop around environmental sensor readings rather than a fixed schedule, so watering decisions could respond to actual conditions.",
      "Combined Arduino and ESP32 work with a lightweight web interface to surface readings, graph behaviour, and make the system easier to reason about from software as well as hardware.",
      "Used predictive logic and control-system thinking to balance watering, lighting, and temperature instead of treating each variable as an isolated feature.",
    ],
    technicalDecisions: [
      {
        title: "Sensor-led automation",
        detail:
          "The core behaviour is driven by measured conditions, which makes the system more adaptable than timer-based watering alone.",
      },
      {
        title: "Predictive decision layer",
        detail:
          "Logistic regression and KNN were used to inform watering decisions, giving the prototype a more analytical basis than a simple threshold script.",
      },
      {
        title: "Closed-loop environmental control",
        detail:
          "A PID-based control system handled temperature and lighting so the project could operate as a broader plant-care system, not only a pump trigger.",
      },
    ],
    stack: [
      "Arduino",
      "ESP32",
      "C++",
      "IoT",
      "Sensor integration",
      "PID control",
      "Web interface",
    ],
    outcome: [
      "Brought together embedded programming, hardware integration, software design, and interface work in one coherent project.",
      "Strengthened my confidence working across disciplines where software decisions have direct real-world effects.",
      "Created a case study that shows curiosity beyond standard CRUD applications.",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/JWhite212/Automatic-IOT-Plant-Watering-System",
        kind: "repository",
      },
    ],
    media: [
      {
        src: plantSystemImg,
        alt: "Plant watering system project preview",
        caption:
          "A prototype that links sensors, control logic, and software visibility into one plant-care workflow.",
      },
    ],
    featured: true,
    githubUrl:
      "https://github.com/JWhite212/Automatic-IOT-Plant-Watering-System",
  },
  {
    slug: "java-vending-machine",
    title: "Java Vending Machine",
    summary:
      "A Java project focused on object-oriented design, domain modelling, and testable implementation rather than surface-level feature count.",
    role: "Independent builder",
    period: "Coursework and personal refinement",
    problem:
      "I wanted a project that made software design quality visible. The goal was not only to simulate a vending machine, but to build it in a way that demonstrated clear modelling, maintainability, and sound object-oriented thinking.",
    approach: [
      "Modelled the machine around well-scoped responsibilities so inventory, payment handling, and product behaviour stayed understandable and testable.",
      "Used the project as a way to practise core Java engineering habits: strong encapsulation, clean abstractions, and careful separation between behaviour and state.",
      "Backed the implementation with JUnit tests to show that the design could be verified and evolved instead of existing as one-off coursework code.",
    ],
    technicalDecisions: [
      {
        title: "Domain-first class design",
        detail:
          "The code is shaped around the responsibilities of the vending domain, which keeps behaviour easier to reason about than a single monolithic implementation.",
      },
      {
        title: "OOP principles made explicit",
        detail:
          "Encapsulation, abstraction, inheritance, and polymorphism are visible in the structure of the system rather than being treated as theory only.",
      },
      {
        title: "Testing as part of design",
        detail:
          "JUnit coverage helped validate behaviours and reinforced the idea that a clean design should be straightforward to exercise in tests.",
      },
    ],
    stack: [
      "Java",
      "JUnit",
      "Object-oriented design",
      "Domain modelling",
      "Design principles",
    ],
    outcome: [
      "Produced a compact project that communicates software engineering fundamentals clearly.",
      "Reinforced habits around modelling, readability, and testability that transfer directly into production codebases.",
      "Created a useful example of how I think about code quality beyond just shipping features.",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/JWhite212/VendingMachine",
        kind: "repository",
      },
    ],
    media: [
      {
        src: vendingMachineImg,
        alt: "Java vending machine project preview",
        caption:
          "A focused Java build designed to showcase object-oriented thinking, maintainable structure, and testable behaviour.",
      },
    ],
    featured: false,
    githubUrl: "https://github.com/JWhite212/VendingMachine",
  },
  {
    slug: "portfolio-platform-redesign",
    title: "Portfolio Platform Redesign",
    summary:
      "A rebuild of my personal site into an employer-focused portfolio platform with dedicated case studies, typed content, and a cleaner conversion path.",
    role: "Designer and developer",
    period: "Ongoing personal product",
    problem:
      "The older portfolio looked dated, concentrated too much information into a single scrolling page, and did not communicate technical judgement or delivery quality clearly enough for engineering roles.",
    approach: [
      "Reframed the site around employer-first storytelling: stronger hierarchy, fewer generic components, clearer project narratives, and dedicated detail pages for selected work.",
      "Moved the site content into a typed local model so profile copy, navigation, case studies, metadata, and contact details all stay consistent.",
      "Used the rebuild to improve both presentation and implementation quality, including route-level metadata, structured data, and a more deliberate contact flow.",
    ],
    technicalDecisions: [
      {
        title: "Typed content architecture",
        detail:
          "Profile data, navigation, skills, experience, and project narratives are centralised so the site behaves more like a maintainable product than a hard-coded landing page.",
      },
      {
        title: "Hybrid App Router structure",
        detail:
          "The homepage works as a high-level editorial overview, while dedicated `/projects/[slug]` routes carry deeper case-study detail for the strongest work.",
      },
      {
        title: "Inline contact feedback with server action delivery",
        detail:
          "The contact form is a server action that escapes input, builds HTML and plain-text bodies inline, and delivers through Resend — with validation, a honeypot spam trap, in-memory rate limiting, and env-backed runtime configuration.",
      },
    ],
    stack: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Server Actions",
      "Resend",
      "Structured data",
    ],
    outcome: [
      "Turned the portfolio into a clearer representation of how I think, build, and communicate as an engineer.",
      "Improved both the visual quality and the underlying implementation model instead of treating design and engineering as separate concerns.",
      "Created a reusable foundation for future case studies without adding CMS overhead.",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/JWhite212/Portfolio-Website",
        kind: "repository",
      },
    ],
    media: [
      {
        src: portfolioPreview,
        alt: "Portfolio platform preview",
        caption:
          "A portfolio rebuild focused on clearer storytelling, stronger hierarchy, and a more maintainable content structure.",
      },
    ],
    featured: true,
    githubUrl: "https://github.com/JWhite212/Portfolio-Website",
  },
];

export const education: EducationItem[] = [
  {
    title: "Advanced Computer Science, MSc",
    grade: "Achieved: Distinction",
    institution: "University of Kent",
    period: "Postgraduate study",
    summary:
      "Expanded my software foundation with more advanced technical problem solving, deeper systems thinking, and project work that pushed beyond introductory development patterns.",
  },
  {
    title: "Computer Science, BSc (Hons)",
    grade: "Achieved: Upper Second Class Honours (2:1)",
    institution: "University of Kent",
    period: "Undergraduate foundation",
    summary:
      "Built the core grounding in programming, object-oriented design, databases, web development, and collaborative technical work that underpins the projects I continue to build.",
  },
];

export const experience: ExperienceItem[] = [
  {
    title: "Software and Solutions Engineer",
    organisation: "Quo Vadis CCS Ltd",
    location: "Remote",
    period: "Sep 2025 – Present",
    summary:
      "Build and configure customer-experience solutions on Genesys Cloud CX, shipping backend services and integrations that orchestrate workflows across voice and digital channels.",
    highlights: [
      "Design inbound IVR/Architect flows, queues, and routing that reduce handle time and improve first-contact resolution.",
      "Develop custom integrations with CRM/ITSM platforms (Salesforce, Zendesk, ServiceNow) using REST/webhooks and event-driven patterns.",
      "Ship backend services and tooling in Node.js/TypeScript and Python for workflow orchestration, data enrichment, and reporting.",
      "Translate client journey maps and SLAs into measurable solutions with monitoring, alerting, and CX KPI dashboards.",
      "Champion engineering quality through code reviews, testing, CI/CD, and IaC while meeting security and compliance requirements.",
    ],
  },
  {
    title: "Customer Assistant",
    organisation: "Morrisons",
    location: "Farnborough, England",
    period: "Nov 2024 – Aug 2025",
    summary:
      "Part-time customer-facing role providing friendly, efficient service and support in a busy retail environment.",
    highlights: [
      "Delivered consistent customer support across multiple departments.",
      "Maintained composure and helpfulness during peak trading periods.",
    ],
  },
  {
    title: "Field Sales Representative",
    organisation: "toob",
    location: "Farnborough, England",
    period: "May 2024 – Aug 2024",
    summary:
      "Full-time field sales role promoting broadband services directly to customers, combining persuasive communication with product knowledge.",
    highlights: [
      "Engaged prospective customers face-to-face to explain product benefits and close sales.",
      "Developed strong interpersonal and objection-handling skills in a target-driven environment.",
    ],
  },
  {
    title: "Kitchen and Front of House Staff",
    organisation: "Papas The Deep Blue",
    location: "Kent, England",
    period: "Aug 2021 – Apr 2024",
    summary:
      "Part-time role alongside completing BSc Computer Science and MSc Advanced Computer Science degrees, serving customers and preparing food in a fast-paced environment.",
    highlights: [
      "Served customers promptly and courteously while preparing high-quality food.",
      "Worked closely with a small team to deliver efficient service and maintain high standards.",
      "Balanced demanding academic workload with consistent professional reliability.",
    ],
  },
  {
    title: "Graduation Congregations & Open Day Assistant",
    organisation: "University of Kent",
    location: "Kent, England",
    period: "Jun 2022 – Jul 2023",
    summary:
      "Supported large-scale university events hosting over 1,000 guests, representing the institution to prospective students, current students, and their families.",
    highlights: [
      "Provided guidance, information, and support to ensure every attendee felt welcomed and informed.",
      "Collaborated with university staff to oversee event logistics, manage crowd flow, and resolve issues swiftly.",
      "Strengthened skills in customer service, problem-solving, and event coordination.",
    ],
  },
  {
    title: "Receptionist",
    organisation: "University of Kent's Careers and Employability Service",
    location: "Kent, England",
    period: "Jul 2022 – Nov 2022",
    summary:
      "First point of contact for students, staff, and business partners at the Careers and Employability Department, managing inquiries and coordinating appointments.",
    highlights: [
      "Managed student inquiries and coordinated appointments for the Careers team.",
      "Communicated with partnered businesses to support ongoing collaborations.",
      "Handled phone calls with a friendly, solutions-focused approach to address questions and resolve issues.",
    ],
  },
  {
    title: "Kitchen Staff",
    organisation: "McDonald's",
    location: "Farnborough, England",
    period: "Feb 2019 – Jan 2022",
    summary:
      "Part-time kitchen role completing orders quickly, efficiently, and to the highest standard in a fast-paced team environment.",
    highlights: [
      "Completed orders under time pressure while maintaining quality standards.",
      "Communicated and organised effectively within a large team to meet customer demand.",
      "Maintained high levels of cleanliness and workspace organisation.",
    ],
  },
  {
    title: "Sales Representative",
    organisation: "Clarks",
    location: "Ashford, England",
    period: "Jun 2021 – Aug 2021",
    summary:
      "Full-time sales role assisting customers through product fitting and selection while working towards personal sales targets.",
    highlights: [
      "Communicated with and guided customers to find the perfect products.",
      "Worked towards management-set sales targets in a customer-focused environment.",
    ],
  },
  {
    title: "Customer Assistant",
    organisation: "Asda",
    location: "Farnborough, England",
    period: "Apr 2017 – Oct 2018",
    summary:
      "Part-time retail role providing high levels of customer service and completing tasks collaboratively with the team.",
    highlights: [
      "Provided attentive customer service and fulfilled customer needs promptly.",
      "Collaborated with the team to complete tasks efficiently.",
    ],
  },
  {
    title: "Customer Assistant",
    organisation: "Marks and Spencer",
    location: "Surrey, England",
    period: "Dec 2016 – Jan 2017",
    summary:
      "Supported the clothing section during peak holiday season, assisting customers and ensuring stock availability in a fast-paced environment.",
    highlights: [
      "Assisted customers and organised displays during peak trading periods.",
      "Delivered friendly, efficient service to enhance the shopping experience.",
    ],
  },
];

export const skillsByGroup: SkillGroup[] = [
  {
    title: "Languages and fundamentals",
    summary:
      "A practical base in typed and object-oriented programming, with an emphasis on readability and maintainable structure.",
    skills: [
      "TypeScript",
      "Dart",
      "Swift",
      "JavaScript",
      "Java",
      "C++",
      "SQL",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Frontend and product delivery",
    summary:
      "Modern frontend work focused on responsive interfaces, interaction polish, and maintainable component architecture.",
    skills: [
      "Flutter",
      "React",
      "Next.js",
      "SvelteKit",
      "Tailwind CSS",
      "Framer Motion",
      "Gatsby",
      "Responsive UI",
    ],
  },
  {
    title: "Backend, data, and integration",
    summary:
      "Experience wiring together app behaviour, data handling, and supporting services for end-to-end delivery.",
    skills: [
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "GraphQL",
      "Resend",
    ],
  },
  {
    title: "Engineering practice",
    summary:
      "The habits that make codebases easier to trust, extend, and hand over to other engineers.",
    skills: [
      "JUnit",
      "Git",
      "Object-oriented design",
      "Testing",
      "Design principles",
      "Technical communication",
    ],
  },
];

export const contactConfig: ContactConfig = {
  email: "jamiecs@live.co.uk",
  cvHref: "/Jamie White CV.pdf",
  formIntro:
    "If you are hiring for a software engineering role, want to discuss one of the projects here, or would like a copy of my CV, I would be glad to hear from you.",
  availabilityNote:
    "I am currently open to software engineering opportunities in teams that value strong fundamentals, curiosity, and reliable delivery.",
  responseNote:
    "The fastest route is email, but you can also use the form and it will go directly to my inbox.",
  githubHref: "https://github.com/JWhite212",
  linkedInHref: "https://www.linkedin.com/in/jamie-white-swe/",
};

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    href: `mailto:${contactConfig.email}`,
    description: "Start a direct conversation.",
  },
  {
    label: "Download CV",
    href: contactConfig.cvHref,
    description: "Review the full experience summary.",
  },
  {
    label: "GitHub",
    href: contactConfig.githubHref,
    description: "Browse repositories and implementation work.",
    external: true,
  },
  {
    label: "LinkedIn",
    href: contactConfig.linkedInHref,
    description: "Professional profile and background.",
    external: true,
  },
];
