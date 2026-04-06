<script lang="ts">
  import '../landing.css';

  const sections = [
    {
      num: '01',
      title: 'Introduction and Agreement',
      body: 'By accessing or using the EmployPath platform ("Service"), you agree to be bound by these Terms and Conditions ("Terms"). EmployPath provides an enterprise-grade cloud human resources information system, applicant tracking, and payroll infrastructure. If you disagree with any part of the terms, you may not access the Service.',
    },
    {
      num: '02',
      title: 'Enterprise Subscription and Billing',
      body: 'Features and capabilities are billed dynamically based on your organization\'s active headcount and the specific modules enabled in your SaaS contract. You agree to provide a valid payment method. Modifying headcount tiers during an active billing cycle will result in automated, pro-rated ledger adjustments applied to the following invoice.',
    },
    {
      num: '03',
      title: 'Data Privacy, Encryption, and Security',
      body: 'EmployPath commits to maintaining industry-standard administrative, physical, and technical safeguards for your organization\'s data. All global payroll ledgers and personal identifiable information (PII) are encrypted at rest using AES-256 and in transit via TLS 1.3 protocol architectures.',
    },
    {
      num: '04',
      title: 'User Responsibilities and Governance',
      body: 'You are explicitly responsible for maintaining the strict confidentiality of your master administrator accounts. You agree to notify EmployPath immediately of any unauthorized access to your tenant. Under no circumstances may reverse engineering of the abstract pathway matching algorithms occur.',
    },
    {
      num: '05',
      title: 'Artificial Intelligence Matching Compliance',
      body: 'If utilizing the ATS (Applicant Tracking System), the EmployPath AI matching engine provides objective suggestions. Organizations remain solely responsible for final employment decisions and maintaining compliance with local non-discrimination and equal opportunity directives within their respective operational jurisdictions.',
    },
    {
      num: '06',
      title: 'Intellectual Property',
      body: 'The Service, including its UI, software code, exclusive wordmarks, and documentation are the exclusive property of EmployPath Inc. Nothing in these Terms gives you a right to utilize the EmployPath name, trademarks, logos, domain names, or other distinctive brand features without prior explicit contractual consent.',
    },
    {
      num: '07',
      title: 'Termination and Off-boarding',
      body: 'You may securely request termination of your workspace at any time. EmployPath strongly recommends initiating a comprehensive data export prior to permanent workspace deletion. We reserve the right to suspend or terminate accounts in instances of severe Terms violations.',
    },
  ];
</script>

<svelte:head>
  <title>Terms and Conditions — EmployPath</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>


<!-- Page body starts here, nav is provided by global layout -->
<div style="padding-top:0; background:var(--white);">

  <section class="hero" style="padding-top:80px; padding-bottom:64px;">
    <div class="hero-badge">
      <div class="hero-badge-dot">
        <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      </div>
      Legal · Effective April 3, 2026
    </div>
    <h1 class="hero-title" style="font-size:clamp(40px,5vw,64px);">
      Terms and <em>Conditions</em>
    </h1>
    <p class="hero-sub">
      Please read these terms carefully before subscribing to the EmployPath Enterprise Infrastructure.
    </p>
    <div class="hero-cta">
      <a href="/" class="btn btn-outline btn-lg">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
        Back to Home
      </a>
      <a href="/login" class="btn btn-primary btn-lg">Get Started Free</a>
    </div>
  </section>
</div>

<!-- Content — uses landing page surface + preview-card aesthetic -->
<div style="background:var(--surface); padding:0 48px 96px;">
  <div style="max-width:860px; margin:0 auto;">

    <!-- Section cards — mirrors pipeline-card / testimonial-card structure -->
    {#each sections as s, i}
      <div
        class="testimonial-card reveal"
        style="margin-bottom:16px; border-radius:var(--r-lg); padding:36px 40px; display:flex; gap:32px; align-items:flex-start;"
      >
        <!-- Number — stat-num style -->
        <div style="font-family:'Instrument Serif',serif; font-size:36px; line-height:1; color:var(--border-dark); flex-shrink:0; width:48px; text-align:right; margin-top:4px;">{s.num}</div>
        <div style="flex:1;">
          <div style="font-size:17px; font-weight:600; color:var(--ink); margin-bottom:10px;">{s.title}</div>
          <div style="font-size:14px; color:var(--ink-muted); line-height:1.75;">{s.body}</div>
        </div>
      </div>
    {/each}

    <!-- Contact footer card -->
    <div style="background:var(--surface); border-radius:var(--r-lg); padding:40px 40px; margin-top:32px; position:relative; overflow:hidden;">
      <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,0.3) 0%,transparent 70%);pointer-events:none;"></div>
      <span class="section-label" style="color:rgba(96,165,250,0.9);">Legal Inquiries</span>
      <h2 style="font-family:'Instrument Serif',serif; font-size:28px; color:var(--ink); margin:10px 0 12px; line-height:1.2; position:relative;z-index:1;">Have questions about these <em style="color:rgba(96,165,250,1);">Terms?</em></h2>
      <p style="font-size:14px; color:var(--ink-soft); margin-bottom:28px; line-height:1.7; position:relative;z-index:1;">For legal inquiries, data protection requests, or compliance architecture concerns, contact our Legal Engineering division.</p>
      <a href="mailto:legal@employpath.com" class="btn btn-white btn-lg" style="position:relative;z-index:1;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        legal@employpath.com
      </a>
    </div>
  </div>
</div>

<!-- Footer — exact match from landing page -->
<footer>
  <div>
    <div class="footer-brand"><span></span>EmployPath</div>
    <div class="footer-copy">2026 EmployPath · Built by Darion Group. All rights reserved.</div>
  </div>
  <div class="footer-links">
    <a href="/terms">Privacy</a>
    <a href="/terms">Terms</a>
    <a href="/">Security</a>
    <a href="/">Contact</a>
  </div>
</footer>

<style>
  @media (max-width: 900px) {
    div[style*="padding:0 48px"] {
      padding: 0 20px 64px !important;
    }
  }
</style>
