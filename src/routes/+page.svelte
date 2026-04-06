<script lang="ts">
  import { onMount } from 'svelte';
  import './landing.css';

  let salesEmail = $state('');
  let submitted = $state(false);

  function handleSalesContact(e: Event) {
    e.preventDefault();
    submitted = true;
    setTimeout(() => { submitted = false; salesEmail = ''; }, 3500);
  }

  onMount(() => {
    // Scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));
  });
</script>

<svelte:head>
<title>EmployPath  AI-Powered Workforce Intelligence</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>


<div class="landing-page-root">
  <!-- HERO -->

  <section class="hero">
    <!-- Abstract animation background layer -->
    <div class="hero-abstract">
      <!-- Blurred floating orbs -->
      <div class="ha-orb ha-orb-1"></div>
      <div class="ha-orb ha-orb-2"></div>
      <div class="ha-orb ha-orb-3"></div>

      <!-- Dot-grid shimmer -->
      <div class="ha-grid"></div>

      <!-- Concentric pulsing rings -->
      <div class="ha-ring"></div>
      <div class="ha-ring ha-ring-2"></div>
      <div class="ha-ring ha-ring-3"></div>

      <!-- Micro-particles drifting up -->
      {#each [
        { left:'12%',  top:'70%', delay:'0s',    dur:'5.5s'  },
        { left:'28%',  top:'85%', delay:'1.2s',  dur:'7s'    },
        { left:'44%',  top:'75%', delay:'2.4s',  dur:'6.2s'  },
        { left:'60%',  top:'80%', delay:'0.6s',  dur:'8s'    },
        { left:'73%',  top:'68%', delay:'3.1s',  dur:'5s'    },
        { left:'85%',  top:'90%', delay:'1.8s',  dur:'6.8s'  },
        { left:'20%',  top:'60%', delay:'4s',    dur:'7.3s'  },
        { left:'90%',  top:'72%', delay:'2s',    dur:'9s'    },
      ] as p}
        <div class="ha-particle"
          style="left:{p.left};top:{p.top};animation-delay:{p.delay};animation-duration:{p.dur};">
        </div>
      {/each}

      <!-- Thin diagonal beam lines (SVG) -->
      <svg style="position:absolute;inset:0;width:100%;height:100%;opacity:.04;" preserveAspectRatio="none">
        <line x1="0%" y1="100%" x2="100%" y2="0%" stroke="#2563eb" stroke-width="1"/>
        <line x1="-20%" y1="100%" x2="80%" y2="0%" stroke="#6366f1" stroke-width=".6"/>
        <line x1="20%" y1="100%" x2="120%" y2="0%" stroke="#2563eb" stroke-width=".6"/>
      </svg>
    </div>

    <!-- Hero content (sits above animation layer) -->
    <div style="position:relative;z-index:1;">
    <div class="hero-badge">
      <div class="hero-badge-dot">
        <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
      </div>
      AI-Powered Workforce Intelligence Platform
    </div>
    <h1 class="hero-title">Hire smarter.<br><em>Retain longer.</em><br>Pay instantly.</h1>
    <p class="hero-sub">The all-in-one HRMS that uses AI to predict attrition, streamline hiring, automate payroll, and surface the insights your team needs to grow.</p>
    <!-- Email capture for Contact Sales -->
    {#if submitted}
      <div style="display:inline-flex; align-items:center; gap:10px; background:var(--accent-soft); border:1px solid rgba(37,99,235,0.2); border-radius:var(--r); padding:14px 24px; font-size:14px; font-weight:500; color:var(--accent); animation:fadeUp 0.4s ease both;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        Thanks! Our team will reach out shortly.
      </div>
    {:else}
      <form class="hero-email-form" onsubmit={handleSalesContact}>
        <div style="position:relative; flex:1;">
          <svg style="position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          <input
            type="email"
            bind:value={salesEmail}
            required
            placeholder="Enter your work email"
            style="width:100%; padding:14px 16px 14px 44px; background:var(--white); border:1.5px solid var(--border); border-radius:var(--r-sm); font-size:14px; font-family:'DM Sans',sans-serif; color:var(--ink); outline:none; box-shadow:var(--shadow-sm); transition:border-color 0.18s, box-shadow 0.18s;"
            onfocus={e => { (e.target as HTMLInputElement).style.borderColor='var(--accent)'; (e.target as HTMLInputElement).style.boxShadow='0 0 0 3px rgba(37,99,235,0.12)'; }}
            onblur={e => { (e.target as HTMLInputElement).style.borderColor='var(--border)'; (e.target as HTMLInputElement).style.boxShadow='var(--shadow-sm)'; }}
          />
        </div>
        <button type="submit" class="btn btn-accent btn-lg" style="white-space:nowrap;">
          Contact Sales
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </form>
    {/if}
    <div style="display:flex; align-items:center; gap:20px; justify-content:center; margin-top:4px;">
      <a href="/login" class="btn btn-ghost" style="font-size:13px;">Start Free Trial</a>
      <span style="width:3px; height:3px; background:var(--border-dark); border-radius:50%; display:inline-block;"></span>
      <span style="font-size:13px; color:var(--ink-muted);">No credit card required</span>
    </div>
    <div class="hero-trust">
      <div class="hero-trust-label">Trusted by forward-thinking teams</div>
      <div class="hero-logos">
        <div class="hero-logo-item">TechNova</div>
        <div class="hero-logo-item">DataStream</div>
        <div class="hero-logo-item">SecureNet</div>
        <div class="hero-logo-item">Acme Corp</div>
        <div class="hero-logo-item">Vertex AI</div>
      </div>
    </div><!-- /hero-trust -->
    </div><!-- /z-index:1 content wrapper -->
  </section>

  <!-- DASHBOARD PREVIEW -->
  <div class="preview-section">
    <div class="preview-wrap">
      <div class="preview-glow"></div>
      <div class="preview-card">
        <div class="preview-topbar">
          <div class="preview-dots">
            <div class="preview-dot"></div>
            <div class="preview-dot"></div>
            <div class="preview-dot"></div>
          </div>
          <div class="preview-url">app.employpath.io/analytics</div>
        </div>
        <div class="preview-body">
          <div class="preview-sidebar">
            <div class="preview-sidebar-logo"><span></span>EmployPath</div>
            <div class="preview-nav-item active">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
              Dashboard
            </div>
            <div class="preview-nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              Find Jobs
            </div>
            <div class="preview-nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              Talent ATS
            </div>
            <div class="preview-nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              Payroll
            </div>
            <div class="preview-nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              Analytics
            </div>
            <div class="preview-nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>
              Integrations
            </div>
          </div>
          <div class="preview-main">
            <div class="preview-main-title">Workforce Analytics</div>
            <div class="preview-main-sub">Hiring metrics, retention analysis, and AI insights</div>
            <div class="stat-grid">
              <div class="stat-card">
                <div class="stat-label">Hiring Efficiency</div>
                <div class="stat-val">18d</div>
                <div class="stat-delta up"> -3d vs last quarter</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">Retention Rate</div>
                <div class="stat-val">94.2%</div>
                <div class="stat-delta up"> +1.4% YoY</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">Avg Cost / Hire</div>
                <div class="stat-val">$4,800</div>
                <div class="stat-delta up"> -$320 vs target</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">AI Attrition Risk</div>
                <div class="stat-val">23</div>
                <div class="stat-delta" style="color:var(--ink-muted)">Employees flagged</div>
              </div>
            </div>
            <div class="preview-row">
              <div class="mini-card">
                <div class="mini-card-title">Hiring Funnel  Q2 2026</div>
                <div class="funnel-bar">
                  <div class="funnel-bar-label"><span>Applications</span><span>1,248</span></div>
                  <div class="funnel-track"><div class="funnel-fill" style="width:100%;background:#e4e7ed"></div></div>
                </div>
                <div class="funnel-bar">
                  <div class="funnel-bar-label"><span>Screened</span><span>624</span></div>
                  <div class="funnel-track"><div class="funnel-fill" style="width:50%;background:#60a5fa"></div></div>
                </div>
                <div class="funnel-bar">
                  <div class="funnel-bar-label"><span>Interviewed</span><span>187</span></div>
                  <div class="funnel-track"><div class="funnel-fill" style="width:15%;background:#818cf8"></div></div>
                </div>
                <div class="funnel-bar">
                  <div class="funnel-bar-label"><span>Offer Sent</span><span>24</span></div>
                  <div class="funnel-track"><div class="funnel-fill" style="width:2%;background:#a855f7"></div></div>
                </div>
                <div class="funnel-bar">
                  <div class="funnel-bar-label"><span>Hired</span><span>9</span></div>
                  <div class="funnel-track"><div class="funnel-fill" style="width:1%;background:#10b981"></div></div>
                </div>
              </div>
              <div class="mini-card">
                <div class="mini-card-title">AI Attrition Risk</div>
                <div class="risk-item">
                  <div><div class="risk-name">Emma Wilson</div><div class="risk-dept">Finance · Low engagement</div></div>
                  <div class="risk-badge risk-high">88% High</div>
                </div>
                <div class="risk-item">
                  <div><div class="risk-name">Tom Bradley</div><div class="risk-dept">Operations · No promotion 3yr</div></div>
                  <div class="risk-badge risk-high">82% High</div>
                </div>
                <div class="risk-item">
                  <div><div class="risk-name">Yuki Tanaka</div><div class="risk-dept">Engineering · Competitor offers</div></div>
                  <div class="risk-badge risk-medium">61% Med</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- STATS BAR -->
  <div class="stats-bar">
    <div class="stat-block">
      <div class="stat-num">18d</div>
      <div class="stat-desc">Average time to hire</div>
    </div>
    <div class="stat-block">
      <div class="stat-num">94%</div>
      <div class="stat-desc">Retention rate achieved</div>
    </div>
    <div class="stat-block">
      <div class="stat-num">82%</div>
      <div class="stat-desc">AI match score accuracy</div>
    </div>
    <div class="stat-block">
      <div class="stat-num">$2.4M</div>
      <div class="stat-desc">Monthly payroll processed</div>
    </div>
  </div>

  <!-- FEATURES -->
  <section class="section" id="features">
    <div class="reveal">
      <span class="section-label">Everything in one place</span>
      <h2 class="section-title">Built for the <em>entire</em> employee lifecycle</h2>
      <p class="section-sub">From the moment a candidate applies to the day they retire  EmployPath handles every HR workflow with intelligence.</p>
    </div>

    <!-- Feature Split 1: Collaboration -->
    <div class="reveal" style="display:flex;align-items:center;gap:60px;margin:80px 0;flex-wrap:wrap;">
      <div style="flex:1;min-width:320px;">
        <h3 style="font-family:'Instrument Serif',serif;font-size:36px;color:var(--ink);line-height:1.1;letter-spacing:-.02em;margin-bottom:16px;">
          Empower your team to do their <em>best work</em>
        </h3>
        <p style="font-size:15px;color:var(--ink-soft);line-height:1.75;margin-bottom:24px;">
          EmployPath removes the friction from daily HR tasks. By automating payroll, attendance, and compliance, your team can focus on what actually matters — growing the business and building culture.
        </p>
        <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px;">
          {#each ['Self-service employee portal', 'Automated approval workflows', 'Real-time collaboration tools'] as item}
            <li style="display:flex;align-items:center;gap:10px;font-size:14px;color:var(--ink);font-weight:500;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
              {item}
            </li>
          {/each}
        </ul>
      </div>
      <div style="flex:1;min-width:320px;position:relative;">
        <div style="position:absolute;top:-20px;right:-20px;bottom:-20px;left:20px;background:radial-gradient(circle,rgba(37,99,235,.15) 0%,transparent 70%);z-index:0;border-radius:24px;"></div>
        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80" alt="Team Collaboration" style="width:100%;border-radius:24px;box-shadow:var(--shadow-xl);position:relative;z-index:1;display:block;" />
      </div>
    </div>

    <!-- Feature Split 2: Abstract Data -->
    <div class="reveal" style="display:flex;align-items:center;gap:60px;margin:120px 0 100px;flex-wrap:wrap-reverse;">
      <div style="flex:1;min-width:320px;position:relative;">
        <div style="position:absolute;top:-20px;left:-20px;bottom:-20px;right:20px;background:radial-gradient(circle,rgba(13,148,136,.15) 0%,transparent 70%);z-index:0;border-radius:24px;"></div>
        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" alt="Data Analytics" style="width:100%;border-radius:24px;box-shadow:var(--shadow-xl);position:relative;z-index:1;display:block;" />
      </div>
      <div style="flex:1;min-width:320px;">
        <h3 style="font-family:'Instrument Serif',serif;font-size:36px;color:var(--ink);line-height:1.1;letter-spacing:-.02em;margin-bottom:16px;">
          See the unseen with<br><em>Predictive AI</em>
        </h3>
        <p style="font-size:15px;color:var(--ink-soft);line-height:1.75;margin-bottom:24px;">
          Don't wait for the exit interview. Our proprietary machine learning models analyze 40+ data points to identify attrition risks before they happen, giving you time to intervene.
        </p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
          <div>
            <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;font-weight:800;color:var(--ink);margin-bottom:4px;">95%</div>
            <div style="font-size:12px;color:var(--ink-muted);line-height:1.5;">Prediction accuracy on flight risks</div>
          </div>
          <div>
            <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;font-weight:800;color:var(--ink);margin-bottom:4px;">3x</div>
            <div style="font-size:12px;color:var(--ink-muted);line-height:1.5;">Faster time-to-hire with AI ranking</div>
          </div>
        </div>
      </div>
    </div>

    <div class="features-grid reveal">
      <div class="feature-cell">
        <div class="feature-icon blue"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></div>
        <div class="feature-title">AI-Powered ATS</div>
        <div class="feature-desc">Automatically rank and match candidates with an AI score up to 95%. Build hiring pipelines that move fast without sacrificing quality.</div>
      </div>
      <div class="feature-cell">
        <div class="feature-icon green"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M7 17v-4"/><path d="M12 17v-8"/><path d="M17 17V7"/></svg></div>
        <div class="feature-title">Workforce Analytics</div>
        <div class="feature-desc">Real-time dashboards for headcount, retention, salary benchmarking, and attrition risk  all in one view.</div>
      </div>
      <div class="feature-cell">
        <div class="feature-icon amber"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
        <div class="feature-title">Payroll Automation</div>
        <div class="feature-desc">Run payroll across USD, EUR, GBP, INR, AED, and SGD. Handle tax deductions, bonuses, and contractor payments automatically.</div>
      </div>
      <div class="feature-cell">
        <div class="feature-icon purple"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/></svg></div>
        <div class="feature-title">Attrition Prediction</div>
        <div class="feature-desc">AI flags flight risks before they happen. Get early warnings based on engagement, tenure, salary, and competitive signals.</div>
      </div>
      <div class="feature-cell">
        <div class="feature-icon rose"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg></div>
        <div class="feature-title">Resume Intelligence</div>
        <div class="feature-desc">AI scans thousands of resumes in seconds, extracts key skills, and ranks applicants against your job requirements instantly.</div>
      </div>
      <div class="feature-cell">
        <div class="feature-icon teal"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></div>
        <div class="feature-title">Integrations</div>
        <div class="feature-desc">Connect with Slack, Google Workspace, LinkedIn, your HRIS, and more. EmployPath sits at the center of your HR tech stack.</div>
      </div>
    </div>
  </section>

  <!-- TALENT PIPELINE -->
  <div class="pipeline-section" id="pipeline">
    <div class="pipeline-inner">
      <div class="reveal">
        <span class="section-label">Talent Acquisition</span>
        <h2 class="section-title">Your entire hiring<br>pipeline, <em>visualized</em></h2>
        <p class="section-sub">Move candidates through stages with a drag-and-drop board. AI match scores update in real time.</p>
      </div>
      <div class="pipeline-stages reveal">
        <div class="pipeline-stage active">
          <div class="pipeline-stage-dot"></div>
          <div class="pipeline-stage-name">Applied</div>
          <div class="pipeline-stage-count">1,248 total</div>
        </div>
        <div class="pipeline-stage">
          <div class="pipeline-stage-dot"></div>
          <div class="pipeline-stage-name">Screening</div>
          <div class="pipeline-stage-count">7 active</div>
        </div>
        <div class="pipeline-stage">
          <div class="pipeline-stage-dot"></div>
          <div class="pipeline-stage-name">Interview</div>
          <div class="pipeline-stage-count">2 scheduled</div>
        </div>
        <div class="pipeline-stage">
          <div class="pipeline-stage-dot"></div>
          <div class="pipeline-stage-name">Offer Sent</div>
          <div class="pipeline-stage-count">1 pending</div>
        </div>
        <div class="pipeline-stage">
          <div class="pipeline-stage-dot"></div>
          <div class="pipeline-stage-name">Hired</div>
          <div class="pipeline-stage-count">9 this month</div>
        </div>
      </div>
      <div class="pipeline-cards reveal">
        <div class="pipeline-card">
          <div class="pipeline-card-header">
            <div class="avatar" style="background:#6366f1">MJ</div>
            <div>
              <div class="pipeline-card-name">Marcus Johnson</div>
              <div class="pipeline-card-role">Data Scientist</div>
            </div>
          </div>
          <div class="ai-match med">AI Match 76%</div>
        </div>
        <div class="pipeline-card">
          <div class="pipeline-card-header">
            <div class="avatar" style="background:#ec4899">PS</div>
            <div>
              <div class="pipeline-card-name">Priya Sharma</div>
              <div class="pipeline-card-role">Product Designer</div>
            </div>
          </div>
          <div class="ai-match high">AI Match 88%</div>
        </div>
        <div class="pipeline-card">
          <div class="pipeline-card-header">
            <div class="avatar" style="background:#0ea5e9">AT</div>
            <div>
              <div class="pipeline-card-name">Alex Torres</div>
              <div class="pipeline-card-role">Sr. Frontend Engineer</div>
            </div>
          </div>
          <div class="ai-match high">AI Match 94%</div>
        </div>
        <div class="pipeline-card">
          <div class="pipeline-card-header">
            <div class="avatar" style="background:#10b981">DO</div>
            <div>
              <div class="pipeline-card-name">Daniel Osei</div>
              <div class="pipeline-card-role">Staff iOS Engineer</div>
            </div>
          </div>
          <div class="ai-match high">AI Match 95%</div>
        </div>
      </div>
    </div>
  </div>

  <!-- PAYROLL -->
  <div class="payroll-section" id="payroll">
    <div class="payroll-visual reveal">
      <div class="payroll-visual-title">March 2026 Payroll</div>
      <div class="payroll-visual-amount">$2.4M</div>
      <div class="payroll-visual-sub"> vs $2.2M last month · 342 employees</div>
      <div class="payroll-bar-row">
        <div class="payroll-bar-top">
          <span class="payroll-bar-label">Base Salaries</span>
          <span class="payroll-bar-val">$1,840,000</span>
        </div>
        <div class="payroll-track"><div class="payroll-fill" style="width:76%;background:#3b82f6"></div></div>
      </div>
      <div class="payroll-bar-row">
        <div class="payroll-bar-top">
          <span class="payroll-bar-label">Bonuses</span>
          <span class="payroll-bar-val">$240,000</span>
        </div>
        <div class="payroll-track"><div class="payroll-fill" style="width:10%;background:#8b5cf6"></div></div>
      </div>
      <div class="payroll-bar-row">
        <div class="payroll-bar-top">
          <span class="payroll-bar-label">Benefits</span>
          <span class="payroll-bar-val">$180,000</span>
        </div>
        <div class="payroll-track"><div class="payroll-fill" style="width:7%;background:#10b981"></div></div>
      </div>
      <div class="payroll-bar-row">
        <div class="payroll-bar-top">
          <span class="payroll-bar-label">Contractors</span>
          <span class="payroll-bar-val">$152,000</span>
        </div>
        <div class="payroll-track"><div class="payroll-fill" style="width:6%;background:#f59e0b"></div></div>
      </div>
      <div class="payroll-employees">
        <div class="payroll-emp">
          <div class="payroll-emp-info">
            <div class="avatar" style="background:#0ea5e9;width:30px;height:30px;font-size:11px">AT</div>
            <div>
              <div class="payroll-emp-name">Alex Torres</div>
              <div class="payroll-emp-dept">Engineering</div>
            </div>
          </div>
          <div class="payroll-emp-amount">$22,500</div>
        </div>
        <div class="payroll-emp">
          <div class="payroll-emp-info">
            <div class="avatar" style="background:#ec4899;width:30px;height:30px;font-size:11px">SR</div>
            <div>
              <div class="payroll-emp-name">Sofia Reyes</div>
              <div class="payroll-emp-dept">Platform</div>
            </div>
          </div>
          <div class="payroll-emp-amount">$18,500</div>
        </div>
        <div class="payroll-emp">
          <div class="payroll-emp-info">
            <div class="avatar" style="background:#10b981;width:30px;height:30px;font-size:11px">JK</div>
            <div>
              <div class="payroll-emp-name">James Kim</div>
              <div class="payroll-emp-dept">DevOps</div>
            </div>
          </div>
          <div class="payroll-emp-amount">$18,500</div>
        </div>
      </div>
    </div>
    <div class="payroll-content reveal">
      <span class="section-label">Payroll Infrastructure</span>
      <h2 class="section-title">Automated payroll. <em>Zero surprises.</em></h2>
      <p class="section-sub" style="margin-bottom:32px">Run global payroll with one click. Tax compliance, multi-currency support, and instant payslips  built in.</p>
      <div class="payroll-feature">
        <div class="payroll-feature-icon"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg></div>
        <div>
          <div class="payroll-feature-title">Multi-Currency Support</div>
          <div class="payroll-feature-desc">Pay in USD, EUR, GBP, INR, AED, and SGD. Exchange rates and compliance handled automatically.</div>
        </div>
      </div>
      <div class="payroll-feature">
        <div class="payroll-feature-icon"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg></div>
        <div>
          <div class="payroll-feature-title">One-Click Payroll Run</div>
          <div class="payroll-feature-desc">Schedule and approve payroll runs in advance. Tax deductions, bonuses, and deductions calculated instantly.</div>
        </div>
      </div>
      <div class="payroll-feature">
        <div class="payroll-feature-icon"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg></div>
        <div>
          <div class="payroll-feature-title">Instant Payslips</div>
          <div class="payroll-feature-desc">Employees get detailed, downloadable payslips the moment payroll is processed. No manual admin required.</div>
        </div>
      </div>
      <div class="payroll-feature">
        <div class="payroll-feature-icon"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
        <div>
          <div class="payroll-feature-title">Compliance Built-In</div>
          <div class="payroll-feature-desc">Stay compliant across jurisdictions. EmployPath monitors tax law changes and updates automatically.</div>
        </div>
      </div>
    </div>
  </div>

  <!-- TESTIMONIALS -->
  <div class="testimonials-section">
    <div class="testimonials-inner">
      <div class="reveal" style="text-align:center">
        <span class="section-label">What teams are saying</span>
        <h2 class="section-title" style="margin:0 auto 12px;text-align:center">Teams love<br><em>EmployPath</em></h2>
      </div>
      <div class="testimonials-grid">
        <div class="testimonial-card reveal">
          <div class="stars"></div>
          <div class="testimonial-quote">"The AI attrition predictions alone have saved us three senior engineers this quarter. We caught flight risks we would have never noticed otherwise."</div>
          <div class="testimonial-author">
            <div class="avatar" style="background:#6366f1;width:40px;height:40px;font-size:14px">SL</div>
            <div>
              <div class="testimonial-author-name">Sarah Lin</div>
              <div class="testimonial-author-role">VP People · TechNova</div>
            </div>
          </div>
        </div>
        <div class="testimonial-card reveal">
          <div class="stars"></div>
          <div class="testimonial-quote">"We went from 32-day average hiring cycles to 18 days. The AI match scoring cuts through resume noise instantly. Our recruiters are finally focused on the right candidates."</div>
          <div class="testimonial-author">
            <div class="avatar" style="background:#0ea5e9;width:40px;height:40px;font-size:14px">MR</div>
            <div>
              <div class="testimonial-author-name">Marcus Reid</div>
              <div class="testimonial-author-role">Head of Talent · DataStream</div>
            </div>
          </div>
        </div>
        <div class="testimonial-card reveal">
          <div class="stars"></div>
          <div class="testimonial-quote">"Running payroll for 300+ employees used to take three days. Now it's a single click on a Friday afternoon. The multi-currency support for our global team is flawless."</div>
          <div class="testimonial-author">
            <div class="avatar" style="background:#10b981;width:40px;height:40px;font-size:14px">AK</div>
            <div>
              <div class="testimonial-author-name">Aisha Kumar</div>
              <div class="testimonial-author-role">CFO · SecureNet</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- CTA -->
  <section class="cta-section">
    <div class="cta-card reveal">
      <h2>Ready to transform<br>your <em>workforce</em>?</h2>
      <p>Join forward-thinking companies using EmployPath to hire better, retain longer, and pay smarter.</p>
      <div class="cta-actions">
        <a href="/login" class="btn btn-white btn-lg">Start Free Trial </a>
        <a href="/login" class="btn btn-ghost-white btn-lg">Talk to Sales</a>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer>
    <div>
      <div class="footer-brand"><span></span>EmployPath</div>
      <div class="footer-copy"> 2026 EmployPath · Built by Darion Group. All rights reserved.</div>
    </div>
    <div class="footer-links">
      <a href="/terms">Privacy</a>
      <a href="/terms">Terms</a>
      <a href="#">Security</a>
      <a href="#">Status</a>
      <a href="#">Contact</a>
    </div>
  </footer>
</div>
