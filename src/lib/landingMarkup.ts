// Preserved landing-page markup rendered inside the React component.
export const landingMarkup = `
<div aria-label="BriefReady cinematic introduction" class="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden select-none" id="intro-overlay">
<!-- Atmospheric ambient glow layers -->
<div class="pointer-events-none absolute inset-0">
<div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-soft-cyan/30 blur-3xl"></div>
<div class="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-aqua/20 blur-3xl"></div>
<div class="absolute bottom-1/4 right-1/3 translate-x-1/2 w-72 h-72 rounded-full bg-soft-peach/20 blur-3xl"></div>
</div>
<!-- Full-screen Canvas for Light Trail, Ripples, Particles & Sparkles -->
<canvas class="pointer-events-none absolute inset-0 w-full h-full" id="intro-canvas"></canvas>
<!-- Top Center Glowing Particle -->
<div class="seed-particle pointer-events-none absolute top-8 left-1/2 w-3.5 h-3.5 rounded-full bg-aqua" id="seed-particle"></div>
<!-- Center Stage for Logo Drop & Tagline -->
<div class="relative z-10 flex flex-col items-center justify-center px-gutter-lg text-center">
<div class="opacity-0 will-change-transform" id="intro-logo-wrap">
<img alt="BriefReady official logo" class="w-64 sm:w-80 md:w-96 h-auto object-contain" src="/briefready-visual-1.png"/>
</div>
<p aria-label="Clarity Begins Before Creation." class="mt-6 font-headline text-title-lg sm:text-headline-md text-slate-ink tracking-tight min-h-8" id="intro-tagline"></p>
</div>
<!-- Subtle Skip Intro Control -->
<button class="absolute bottom-8 right-8 z-20 inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/70 px-4 py-2 font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-lowest transition-colors duration-state-change" id="skip-intro-btn" type="button">
<span data-design-text-token="label-md">Skip Intro</span>
<span aria-hidden="true" class="material-symbols-outlined text-title-md">arrow_forward</span>
</button>
</div>
<div class="relative min-h-[1024px] flex flex-col is-revealed" data-stitch-vh="min-h-[1024px]===min-h-screen" id="landing-shell">
<!-- Subtle Animated Pastel Gradient Background -->
<div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
<div class="ambient-orb-1 absolute -top-32 -left-24 w-96 h-96 md:w-[540px] md:h-[540px] rounded-full bg-soft-cyan/35 blur-3xl"></div>
<div class="ambient-orb-2 absolute top-1/4 -right-28 w-80 h-80 md:w-[460px] md:h-[460px] rounded-full bg-soft-peach/35 blur-3xl"></div>
<div class="ambient-orb-1 absolute bottom-0 left-1/3 w-72 h-72 md:w-[420px] md:h-[420px] rounded-full bg-warm-yellow/30 blur-3xl"></div>
<div class="ambient-orb-2 absolute top-2/3 -left-16 w-64 h-64 md:w-[360px] md:h-[360px] rounded-full bg-aqua/20 blur-3xl"></div>
</div>
<!-- PREMIUM BRIEFREADY NAVIGATION -->
<header class="br-header sticky top-0 z-40 px-gutter-md sm:px-gutter-lg pt-4">

  <nav aria-label="Primary Navigation" class="br-navbar">

    <!-- BRAND -->
    <a class="br-brand" href="#home" aria-label="BriefReady Home">
      <img
        alt="BriefReady"
        src="/briefready-visual-1.png"
      />
    </a>

    <!-- DESKTOP NAVIGATION -->
    <ul class="br-nav-links hidden md:flex">

      <li>
        <a class="br-nav-link is-active" href="#home">
          Home
        </a>
      </li>

      <li>
        <a class="br-nav-link" href="#features">
          Features
        </a>
      </li>

      <li>
        <a class="br-nav-link" href="#how-it-works">
          How It Works
        </a>
      </li>

      <li>
        <a class="br-nav-link" href="#about">
          About
        </a>
      </li>

    </ul>

    <!-- RIGHT ACTIONS -->
    <div class="br-nav-actions">

      <a
        class="br-start-button"
        href="/workspace"
      >
        <span class="material-symbols-outlined br-sparkle">
          auto_awesome
        </span>

        <span>Get Started</span>

        <span class="br-button-arrow">↗</span>
      </a>

      <!-- MOBILE MENU -->
      <button
        aria-expanded="false"
        aria-label="Open navigation menu"
        class="br-mobile-toggle md:hidden"
        id="mobile-menu-toggle"
        type="button"
      >
        <span class="material-symbols-outlined">menu</span>
      </button>

    </div>

  </nav>

  <!-- MOBILE DRAWER -->
  <div
    class="md:hidden br-mobile-drawer"
    hidden=""
    id="mobile-nav-drawer"
  >

    <ul>

      <li>
        <a class="mobile-nav-link" href="#home">Home</a>
      </li>

      <li>
        <a class="mobile-nav-link" href="#features">Features</a>
      </li>

      <li>
        <a class="mobile-nav-link" href="#how-it-works">How It Works</a>
      </li>

      <li>
        <a class="mobile-nav-link" href="#about">About</a>
      </li>

    </ul>

  </div>

</header>
<!-- =================================================================== -->
<!-- HERO SECTION                                                        -->
<!-- =================================================================== -->
<main class="flex-1">
<section class="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg pt-12 pb-16 lg:pt-20 lg:pb-24" id="home">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-center">
<!-- Left Column: Hero Copy & CTAs -->
<div class="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
<span class="inline-flex items-center gap-gutter-sm px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-champagne-gold/60 text-light-on-surface shadow-sm" data-component-id="badge-status" data-component-type="badge" data-component-variant="status">
<span class="inline-block w-2 h-2 rounded-full bg-champagne-gold"></span>
<span class="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">AI-Powered Project Clarity</span>
</span>
<h1 class="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance" data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-xl">
              Turn Vague Ideas Into Clear Plans.
            </h1>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose" data-component-id="typography-body" data-component-type="typography" data-component-variant="body" data-design-text-token="body-lg">
              Stop guessing what your clients want. Transform project requests into structured, actionable briefs with AI-powered clarity.
            </p>
<div class="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
<a class="bg-light-primary text-light-on-primary rounded-full px-6 py-3.5 font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm shadow-md border border-champagne-gold/35 hover:opacity-95 hover:border-champagne-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua active:scale-95 transition-transform duration-state-change ease-state-change" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" href="/workspace">
<span data-design-text-token="label-lg">Create Your First Brief</span>
<span aria-hidden="true" class="text-champagne-gold font-bold">→</span>
</a>
<a class="bg-light-surface-container-lowest/80 backdrop-blur-md text-light-on-surface border border-light-outline-variant hover:border-champagne-gold/70 rounded-full px-6 py-3.5 font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua active:scale-95 transition-transform duration-state-change ease-state-change" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" href="#features">
<span data-design-text-token="label-lg">Explore Features</span>
</a>
</div>
</div>
<!-- Right Column: Floating Glassmorphic UI Preview Cards -->
<div class="lg:col-span-6 relative">
<!-- Soft pastel halo behind preview cards -->
<div class="pointer-events-none absolute -inset-4 rounded-xl bg-gradient-to-tr from-soft-mint/35 via-gold-container/30 to-soft-peach/25 blur-2xl"></div>
<div class="relative grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
<!-- Card 1: AI Clarity Score & Project-Type Identification -->
<article class="h-full bg-light-surface-container-lowest/85 backdrop-blur-xl border border-champagne-gold/45 rounded-xl p-gutter-lg shadow-lg text-light-on-surface flex flex-col justify-between gap-gutter-md hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change" data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated">
<header class="flex items-center justify-between gap-gutter-sm">
<div class="flex items-center gap-gutter-sm">
<span class="w-8 h-8 rounded-lg bg-soft-mint text-light-primary inline-flex items-center justify-center">
<span aria-hidden="true" class="material-symbols-outlined text-title-md">speed</span>
</span>
<h2 class="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">Clarity Score</h2>
</div>
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-gold-container text-on-gold-container border border-champagne-gold/50 font-label text-label-sm" data-component-id="badge-success" data-component-type="badge" data-component-variant="success">
<span data-design-text-token="label-sm">Website</span>
</span>
</header>
<div class="flex items-baseline gap-gutter-xs">
<span class="font-display text-display-lg text-light-primary tabular-nums" data-design-text-token="display-lg">72%</span>
<span class="font-mono text-mono-md text-light-on-surface-variant tabular-nums" data-design-text-token="mono-md">/ 100</span>
</div>
<div class="flex flex-col gap-gutter-xs">
<div class="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
<div class="h-full w-3/4 rounded-full bg-gradient-to-r from-light-primary to-champagne-gold"></div>
</div>
<p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    RAG checklist · 5 confirmed quotes verified
                  </p>
</div>
</article>
<!-- Card 2: Confirmed Requirements + Exact Quote Verification -->
<article class="h-full bg-light-surface-container-lowest/85 backdrop-blur-xl border border-light-outline-variant/70 rounded-xl p-gutter-lg shadow-lg text-light-on-surface flex flex-col gap-gutter-md hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change sm:translate-y-3" data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated">
<header class="flex items-center justify-between gap-gutter-sm">
<div class="flex items-center gap-gutter-sm">
<span class="w-8 h-8 rounded-lg bg-success-container text-on-success-container inline-flex items-center justify-center">
<span aria-hidden="true" class="material-symbols-outlined text-title-md">check_circle</span>
</span>
<h2 class="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">Confirmed Requirements</h2>
</div>
<span class="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums" data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric">
<span data-design-text-token="label-sm">5</span>
</span>
</header>
<ul class="flex flex-col gap-gutter-sm">
<li class="flex items-start gap-gutter-sm">
<span aria-hidden="true" class="material-symbols-outlined text-title-md text-success shrink-0 mt-0.5">verified</span>
<span class="font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">Responsive website (~5 pages)</span>
</li>
<li class="flex items-start gap-gutter-sm">
<span aria-hidden="true" class="material-symbols-outlined text-title-md text-success shrink-0 mt-0.5">verified</span>
<span class="font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">Contact forms &amp; pricing section</span>
</li>
<li class="flex items-start gap-gutter-sm">
<span aria-hidden="true" class="material-symbols-outlined text-title-md text-success shrink-0 mt-0.5">verified</span>
<span class="font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">Budget approx. ₹50,000 · Quote traced</span>
</li>
</ul>
</article>
<!-- Card 3: Unclear Details & Vague-Term Detection -->
<article class="h-full bg-light-surface-container-lowest/85 backdrop-blur-xl border border-champagne-gold/55 rounded-xl p-gutter-lg shadow-lg text-light-on-surface flex flex-col gap-gutter-md hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change" data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated">
<header class="flex items-center justify-between gap-gutter-sm">
<div class="flex items-center gap-gutter-sm">
<span class="w-8 h-8 rounded-lg bg-gold-container text-on-gold-container inline-flex items-center justify-center">
<span aria-hidden="true" class="material-symbols-outlined text-title-md text-champagne-gold">help_outline</span>
</span>
<h2 class="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">Unclear Details</h2>
</div>
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-gold-container text-on-gold-container border border-champagne-gold/40 font-label text-label-sm tabular-nums" data-component-id="badge-error" data-component-type="badge" data-component-variant="error">
<span data-design-text-token="label-sm">2</span>
</span>
</header>
<ul class="flex flex-col gap-gutter-sm">
<li class="rounded-lg bg-gold-container/70 border border-champagne-gold/30 px-3 py-2">
<p class="font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">
                      Vague term: "Modern" design style undefined.
                    </p>
</li>
<li class="rounded-lg bg-gold-container/70 border border-champagne-gold/30 px-3 py-2">
<p class="font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">
                      Unspecified timeline: "ASAP" lacks a date.
                    </p>
</li>
</ul>
</article>
<!-- Card 4: Missing Information & Clarification Questions -->
<article class="h-full bg-light-surface-container-lowest/85 backdrop-blur-xl border border-warm-yellow rounded-xl p-gutter-lg shadow-lg text-light-on-surface flex flex-col justify-between gap-gutter-md hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change sm:translate-y-3" data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated">
<header class="flex items-center justify-between gap-gutter-sm">
<div class="flex items-center gap-gutter-sm">
<span class="w-8 h-8 rounded-lg bg-warning-container text-on-warning-container inline-flex items-center justify-center">
<span aria-hidden="true" class="material-symbols-outlined text-title-md">warning_amber</span>
</span>
<h2 class="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">Missing Information</h2>
</div>
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm tabular-nums" data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning">
<span data-design-text-token="label-sm">4</span>
</span>
</header>
<ul class="flex flex-col gap-gutter-sm">
<li class="rounded-lg bg-warm-yellow/35 px-3 py-2">
<p class="font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">
                      Target audience, branding assets &amp; content.
                    </p>
</li>
<li class="rounded-lg bg-warm-yellow/35 px-3 py-2">
<p class="font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">
                      Hosting requirements · 3 client questions ready.
                    </p>
</li>
</ul>
</article>
</div>
</div>
</div>
</section>
<!-- =================================================================== -->
<!-- FEATURES SECTION                                                    -->
<!-- =================================================================== -->
<section class="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg py-section-md" id="features">
<div class="flex flex-col gap-gutter-sm mb-gutter-xl max-w-2xl">
<h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
            Every Messy Request, Structured in Seconds.
          </h2>
<p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
            BriefReady combines project-type identification, RAG-based checklists, and exact quote verification so nothing gets assumed.
          </p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
<article class="h-full bg-light-surface-container-lowest/80 backdrop-blur-xl border border-light-outline-variant/70 hover:border-champagne-gold/60 rounded-xl p-gutter-lg shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-transform duration-state-change ease-state-change flex flex-col gap-gutter-md" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive">
<span class="w-11 h-11 rounded-lg bg-soft-mint text-light-primary inline-flex items-center justify-center">
<span aria-hidden="true" class="material-symbols-outlined text-headline-md">fact_check</span>
</span>
<h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
              Smart Requirement Extraction
            </h3>
<p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Identifies project type, runs Confirmed / Unclear / Missing classification, and traces every requirement via exact quote verification.
            </p>
</article>
<article class="h-full bg-light-surface-container-lowest/80 backdrop-blur-xl border border-light-outline-variant/70 hover:border-champagne-gold/60 rounded-xl p-gutter-lg shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-transform duration-state-change ease-state-change flex flex-col gap-gutter-md" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive">
<span class="w-11 h-11 rounded-lg bg-gold-container text-on-gold-container border border-champagne-gold/40 inline-flex items-center justify-center">
<span aria-hidden="true" class="material-symbols-outlined text-headline-md text-champagne-gold">bolt</span>
</span>
<h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
              Vague-Term &amp; Gap Detection
            </h3>
<p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Flags subjective phrases like "modern" or "ASAP", benchmarks against a RAG-based requirement checklist, and computes your AI Clarity Score.
            </p>
</article>
<article class="h-full bg-light-surface-container-lowest/80 backdrop-blur-xl border border-light-outline-variant/70 hover:border-champagne-gold/60 rounded-xl p-gutter-lg shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-transform duration-state-change ease-state-change flex flex-col gap-gutter-md" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive">
<span class="w-11 h-11 rounded-lg bg-warm-yellow/60 text-light-tertiary inline-flex items-center justify-center">
<span aria-hidden="true" class="material-symbols-outlined text-headline-md">send</span>
</span>
<h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
              Briefs, Checklists &amp; Questions
            </h3>
<p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Produces structured brief generation, an interactive deliverables checklist, and ready-to-send client clarification questions.
            </p>
</article>
</div>
</section>
<!-- =================================================================== -->
<!-- HOW IT WORKS SECTION                                                -->
<!-- =================================================================== -->
<section class="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg py-section-md" id="how-it-works">
<div class="rounded-xl bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-outline-variant/70 p-gutter-lg sm:p-gutter-xl shadow-md">
<div class="flex flex-col gap-gutter-sm mb-gutter-xl max-w-xl">
<h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
              From Raw Request to Ready Brief
            </h2>
<p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Three focused steps before your kickoff call even starts.
            </p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
<div class="rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
<span class="font-mono text-mono-md text-light-primary tabular-nums" data-design-text-token="mono-md">Step 01</span>
<h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Drop In Client Notes</h3>
<p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Paste an email thread, meeting transcript, or rough bullet list.
              </p>
</div>
<div class="rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
<span class="font-mono text-mono-md text-light-primary tabular-nums" data-design-text-token="mono-md">Step 02</span>
<h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Review Clarity Score</h3>
<p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Inspect confirmed requirements, unclear details, and missing info at a glance.
              </p>
</div>
<div class="rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
<span class="font-mono text-mono-md text-light-primary tabular-nums" data-design-text-token="mono-md">Step 03</span>
<h3 class="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">Align &amp; Ship</h3>
<p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Send auto-drafted questions or export a signed-off brief to your team.
              </p>
</div>
</div>
</div>
</section>
<!-- =================================================================== -->
<!-- ABOUT / CTA SECTION                                                 -->
<!-- =================================================================== -->
<section class="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg py-section-md" id="about">
<div class="rounded-xl bg-gradient-to-br from-soft-mint/45 via-light-surface-container-lowest/90 to-gold-container/50 backdrop-blur-xl border border-champagne-gold/45 p-gutter-xl text-center shadow-lg flex flex-col items-center gap-gutter-lg" id="create-brief">
<h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance max-w-2xl" data-design-text-token="headline-lg">
            Clarity Begins Before Creation.
          </h2>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-xl" data-design-text-token="body-lg">
            Built for agencies, product leads, and independent studios who want every project to start on solid ground.
          </p>
<div class="flex flex-wrap items-center justify-center gap-gutter-md">
<a class="bg-light-primary text-light-on-primary rounded-full px-7 py-3.5 font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm shadow-md border border-champagne-gold/35 hover:opacity-95 hover:border-champagne-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua active:scale-95 transition-transform duration-state-change ease-state-change" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" href="/workspace">
<span data-design-text-token="label-lg">Create Your First Brief</span>
<span aria-hidden="true" class="text-champagne-gold font-bold">→</span>
</a>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="max-w-6xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl border-t border-light-outline-variant/60 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
<div class="flex items-center gap-gutter-md">
<img alt="BriefReady" class="h-7 w-auto object-contain" src="https://lh3.googleusercontent.com/aida/ALJJyrAlc0zEPJFmBhZsIhqzonDsHmEau8aZ6_eKaDjQhiFojbaxPod67f3P_x1XwxdMUUrADMlsc-E8k4IxQV5BKVkPm1AXmWdCswwA0zVt2l-_B_goGtC8sM5uwBXle-TjnHKN8Hml1wvJuvlaRDBvrvDgaCnFkhcjlwY7bbrF6fIEOoa5mwOsNvWf8HkgZf_lP5b_gHa1ouAUVCBNWqel8QcyOoxT4HashaAMVii1uiNxv8GLrRm45rGGKgI"/>
<span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
          Clarity Begins Before Creation.
        </span>
</div>

</footer>
</div>
`;
