<script lang="ts">
  import { slide } from 'svelte/transition';
  import '../landing.css';

  const plans = [
    {
      name: 'Starter',
      rate: 59,
      rateLabel: '₹59',
      desc: 'For small teams getting started with core HR automation.',
      color: '#6366f1',
      minEmp: 1,
      maxEmp: 50,
      features: [
        'Payroll processing',
        'Attendance & leave tracking',
        'Employee self-service portal',
        'Onboarding workflows',
        'Email support',
      ],
      cta: 'Start Free Trial',
      href: '/login',
      highlight: false,
    },
    {
      name: 'Growth',
      rate: 129,
      rateLabel: '₹129',
      desc: 'For scaling teams that need advanced hiring and performance tools.',
      color: '#2563eb',
      minEmp: 1,
      maxEmp: 500,
      features: [
        'Everything in Starter',
        'ATS & talent acquisition',
        'Performance management',
        'Benefits administration',
        'AI-powered analytics',
        'Priority support & SLA',
        'Custom integrations',
      ],
      cta: 'Get Started',
      href: '/login',
      highlight: true,
    },
    {
      name: 'Enterprise',
      rate: 0,
      rateLabel: 'Custom',
      desc: 'Volume pricing for large organisations with global operations.',
      color: '#0d9488',
      minEmp: 500,
      maxEmp: null,
      features: [
        'Everything in Growth',
        'Global payroll & compliance',
        'Multi-entity & multi-country',
        'Dedicated Customer Success Manager',
        'Custom SLA & uptime guarantee',
        'On-premise deployment option',
        'SSO & advanced security',
      ],
      cta: 'Contact Sales',
      href: '/login',
      highlight: false,
    },
  ];

  const faqs = [
    { q: 'Is there a free trial?', a: 'Yes — all plans include a 14-day free trial with no credit card required.' },
    { q: 'How does per-employee billing work?', a: 'You are billed for the number of active employees in your account at the start of each billing cycle. Adding or removing employees is pro-rated automatically.' },
    { q: 'Do you offer annual billing discounts?', a: 'Yes — annual billing saves up to 30% compared to monthly rates. Toggle to Annual above to see discounted rates.' },
    { q: 'Can I switch plans anytime?', a: 'Absolutely. Upgrade or downgrade anytime from your account settings — billing adjusts immediately.' },
    { q: 'Is my data secure?', a: 'We use AES-256 encryption, are SOC 2 Type II certified, and host data in ISO 27001-compliant Indian data centres.' },
  ];

  let openFaq = $state<number | null>(null);
  let annual   = $state(false);
  let empCount = $state(50);

  let starterTotal  = $derived(Math.round(empCount * 59  * (annual ? 0.7 : 1)));
  let growthTotal   = $derived(Math.round(empCount * 129 * (annual ? 0.7 : 1)));
  let period        = $derived(annual ? '/year' : '/month');
</script>

<svelte:head>
  <title>Pricing — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">
</svelte:head>

<div style="min-height:100vh;background:var(--surface);font-family:'DM Sans',sans-serif;">

<!-- Hero -->
<div style="background:var(--surface);padding:60px 32px 72px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;top:-100px;left:50%;transform:translateX(-50%);width:600px;height:600px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;max-width:640px;margin:0 auto;">
    <span class="section-label" style="color:rgba(96,165,250,.9);display:inline-block;margin-bottom:16px;">Simple, Transparent Pricing</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(32px,5vw,52px);color:var(--ink);line-height:1.05;letter-spacing:-.03em;margin-bottom:14px;">
      Plans that grow<br><em style="color:rgba(96,165,250,1);">with your team</em>
    </h1>
    <p style="font-size:15px;color:var(--ink-soft);;line-height:1.7;max-width:480px;margin:0 auto 24px;">
      No hidden fees. No per-feature paywalls. Just the tools your HR team needs — at a price that scales.
    </p>
    <div style="display:inline-flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--border);border-radius:100px;padding:5px 6px;cursor:pointer;" onclick={() => annual = !annual}>
      <span style="padding:6px 18px;background:{!annual?'var(--white)':'transparent'};border-radius:100px;font-size:13px;font-weight:600;color:{!annual?'var(--ink)':'var(--ink-muted)'};transition:all .2s;box-shadow:{!annual?'var(--shadow-sm)':'none'};">Monthly</span>
      <span style="padding:6px 18px;background:{annual?'var(--white)':'transparent'};border-radius:100px;font-size:13px;font-weight:600;color:{annual?'var(--ink)':'var(--ink-muted)'};transition:all .2s;box-shadow:{annual?'var(--shadow-sm)':'none'};">Annual <span style="color:#10b981;font-size:11px;font-weight:700;">−30%</span></span>
    </div>
  </div>
</div>

<!-- Pricing cards -->
<div style="padding:0 32px 28px;background:var(--surface);">
  <div style="max-width:1080px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;margin-top:-36px;">
    {#each plans as plan}
      <div class="pipeline-card" style="
        border-radius:var(--r-lg);
        padding:28px 28px 24px;
        display:flex;flex-direction:column;
        {plan.highlight ? 'border:2px solid var(--accent);box-shadow:0 12px 48px rgba(37,99,235,.18);' : ''}
        position:relative;overflow:hidden;
      ">
        {#if plan.highlight}
          <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#2563eb,#60a5fa);"></div>
          <span style="position:absolute;top:16px;right:16px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;background:var(--accent);color:var(--ink);padding:3px 10px;border-radius:100px;">Most Popular</span>
        {/if}

        <div style="margin-bottom:16px;">
          <div style="width:36px;height:36px;border-radius:10px;background:{plan.color}18;display:flex;align-items:center;justify-content:center;margin-bottom:14px;">
            <div style="width:10px;height:10px;border-radius:50%;background:{plan.color};"></div>
          </div>
          <div style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:6px;">{plan.name}</div>
          <div style="font-size:11.5px;color:var(--ink-muted);line-height:1.6;">{plan.desc}</div>
        </div>

        <!-- Per-employee rate -->
        <div style="margin-bottom:6px;">
          <span style="font-family:'Plus Jakarta Sans',sans-serif;font-size:38px;font-weight:800;color:var(--ink);letter-spacing:-.03em;">{plan.rateLabel}</span>
          {#if plan.rate > 0}
            <span style="font-size:13px;color:var(--ink-muted);"> / employee / month</span>
          {/if}
        </div>
        {#if plan.rate > 0}
          <div style="font-size:11px;color:var(--ink-muted);margin-bottom:18px;padding:8px 12px;background:var(--surface);border-radius:var(--r-sm);">
            {#if annual}
              <span style="color:#10b981;font-weight:600;">Save 30%</span> — billed annually
            {:else}
              Billed monthly · <span style="color:var(--accent);cursor:pointer;" onclick={() => annual=true}>Switch to annual & save 30%</span>
            {/if}
          </div>
        {:else}
          <div style="font-size:11px;color:var(--ink-muted);margin-bottom:18px;">Volume discounts available · Contact sales</div>
        {/if}

        <div style="flex:1;margin-bottom:22px;display:flex;flex-direction:column;gap:9px;">
          {#each plan.features as feat}
            <div style="display:flex;align-items:center;gap:9px;font-size:13px;color:var(--ink-soft);">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="{plan.color}" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              {feat}
            </div>
          {/each}
        </div>

        <a href={plan.href} class="btn {plan.highlight ? 'btn-primary' : 'btn-outline'}" style="justify-content:center;font-size:14px;">
          {plan.cta}
        </a>
      </div>
    {/each}
  </div>
</div>

<!-- Cost estimator -->
<div style="max-width:740px;margin:0 auto;padding:16px 32px 56px;">
  <div class="mini-card" style="border-radius:var(--r-lg);padding:28px 32px;">
    <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--ink-muted);margin-bottom:4px;">Cost Estimator</div>
    <div style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:20px;">How much will it cost for your team?</div>

    <div style="margin-bottom:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span style="font-size:13px;font-weight:600;color:var(--ink);">Number of employees</span>
        <span style="font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;font-weight:800;color:var(--accent);">{empCount}</span>
      </div>
      <input type="range" min="5" max="500" step="5" bind:value={empCount}
        style="width:100%;accent-color:var(--accent);height:4px;cursor:pointer;"/>
      <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--ink-muted);margin-top:4px;">
        <span>5</span><span>500+</span>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r);padding:16px 18px;">
        <div style="font-size:11px;font-weight:600;color:#6366f1;margin-bottom:6px;text-transform:uppercase;letter-spacing:.08em;">Starter</div>
        <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;font-weight:800;color:var(--ink);">₹{starterTotal.toLocaleString('en-IN')}<span style="font-size:13px;font-weight:500;color:var(--ink-muted);">{period}</span></div>
        <div style="font-size:11px;color:var(--ink-muted);margin-top:4px;">₹{(annual?41:59).toLocaleString('en-IN')} × {empCount} employees</div>
      </div>
      <div style="background:{annual?'rgba(37,99,235,.06)':'var(--surface)'};border:2px solid {annual?'var(--accent)':'var(--border)'};border-radius:var(--r);padding:16px 18px;">
        <div style="font-size:11px;font-weight:600;color:var(--accent);margin-bottom:6px;text-transform:uppercase;letter-spacing:.08em;">Growth ⭐</div>
        <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;font-weight:800;color:var(--ink);">₹{growthTotal.toLocaleString('en-IN')}<span style="font-size:13px;font-weight:500;color:var(--ink-muted);">{period}</span></div>
        <div style="font-size:11px;color:var(--ink-muted);margin-top:4px;">₹{(annual?90:129).toLocaleString('en-IN')} × {empCount} employees</div>
      </div>
    </div>
    {#if empCount >= 200}
      <div style="margin-top:12px;padding:12px 14px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-sm);font-size:12.5px;color:#16a34a;">
        Your team qualifies for <strong>Enterprise volume pricing</strong> — contact us for a custom quote.
      </div>
    {/if}
  </div>
</div>

<!-- FAQs -->
<div style="max-width:720px;margin:0 auto;padding:16px 32px 80px;">
  <h2 style="font-family:'Instrument Serif',serif;font-size:28px;color:var(--ink);text-align:center;margin-bottom:32px;letter-spacing:-.02em;">
    Frequently asked <em>questions</em>
  </h2>
  {#each faqs as faq, i}
    <div style="border-bottom:1px solid var(--border);">
      <button
        onclick={() => openFaq = openFaq === i ? null : i}
        style="width:100%;display:flex;justify-content:space-between;align-items:center;padding:18px 0;background:none;border:none;cursor:pointer;text-align:left;"
      >
        <span style="font-size:14px;font-weight:600;color:var(--ink);">{faq.q}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--ink-muted);flex-shrink:0;transition:transform .2s;transform:{openFaq===i?'rotate(180deg)':'none'};">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      {#if openFaq === i}
        <div transition:slide={{ duration: 180 }} style="font-size:13.5px;color:var(--ink-soft);line-height:1.75;padding-bottom:18px;">{faq.a}</div>
      {/if}
    </div>
  {/each}
</div>

<!-- CTA banner -->
<div style="background:var(--surface);padding:60px 32px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;top:-80px;right:-80px;width:400px;height:400px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;">
    <h2 style="font-family:'Instrument Serif',serif;font-size:clamp(24px,3.5vw,36px);color:var(--ink);margin-bottom:12px;letter-spacing:-.02em;">
      Not sure which plan? <em style="color:var(--accent);">Talk to us.</em>
    </h2>
    <p style="font-size:14px;color:var(--ink-muted);margin-bottom:24px;">Our team will set you up with the right plan for your needs.</p>
    <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
      <a href="/login" class="btn btn-outline" style="border-color:var(--border);color:var(--ink);font-size:14px;">Start Free Trial</a>
      <a href="/login" class="btn btn-accent" style="font-size:14px;">Book a Demo</a>
    </div>
  </div>
</div>

<!-- Footer -->
<footer style="margin:0;border-top:1px solid var(--border);padding:32px 48px;display:flex;align-items:center;justify-content:space-between;background:var(--white);">
  <div>
    <div style="font-size:16px;font-weight:600;color:var(--ink);margin-bottom:4px;">EmployPath</div>
    <div style="font-size:12px;color:var(--ink-muted);">2026 EmployPath · All rights reserved.</div>
  </div>
  <div style="display:flex;gap:20px;">
    <a href="/terms" style="font-size:13px;color:var(--ink-muted);text-decoration:none;">Privacy</a>
    <a href="/terms" style="font-size:13px;color:var(--ink-muted);text-decoration:none;">Terms</a>
    <a href="/" style="font-size:13px;color:var(--ink-muted);text-decoration:none;">Home</a>
  </div>
</footer>

</div>
