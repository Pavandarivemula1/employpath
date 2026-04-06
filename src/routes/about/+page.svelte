<script lang="ts">
  import '../landing.css';

  const stats = [
    { value: '10,000+', label: 'Companies trust EmployPath' },
    { value: '1.2M+',   label: 'Employees managed monthly'  },
    { value: '40+',     label: 'Countries supported'        },
    { value: '99.9%',   label: 'Platform uptime SLA'        },
  ];

  const values = [
    { title: 'People First',         desc: 'We believe great workplaces are built by people who feel valued, seen, and empowered. Every feature we ship puts employees at the centre.', color:'#2563eb' },
    { title: 'Radical Transparency',  desc: 'No hidden fees, no vendor lock-in, no black-box AI. We tell you exactly how decisions are made — in your payroll, your compliance, your data.', color:'#0d9488' },
    { title: 'Relentless Innovation',  desc: 'HR is changing faster than ever. We ship weekly, listen obsessively to customers, and stay 3 steps ahead of workforce trends.', color:'#7c3aed' },
    { title: 'Trust & Security',      desc: 'SOC 2 Type II, ISO 27001, GDPR and India PDPA compliant. Your data never leaves your jurisdiction without your consent.', color:'#ea580c' },
  ];

  const team = [
    { name:'Arjun Mehta',    role:'CEO & Co-founder',       initials:'AM', color:'#2563eb', bio:'Ex-Razorpay, IIT Bombay. 12 years in fintech & HRTech.' },
    { name:'Priya Nair',     role:'CTO & Co-founder',       initials:'PN', color:'#0d9488', bio:'Ex-Google, Stanford CS. Built ML infra for 500M+ users.' },
    { name:'Rohan Kapoor',   role:'VP Product',             initials:'RK', color:'#7c3aed', bio:'Ex-Workday, BITS Pilani. 8 years in enterprise SaaS.' },
    { name:'Sara Thomas',    role:'Head of People',         initials:'ST', color:'#db2777', bio:'Ex-PhonePe. Scaled teams from 50 to 2,000 in 3 years.' },
    { name:'Ahmed Siddiqui', role:'Head of Engineering',    initials:'AS', color:'#ea580c', bio:'Ex-Flipkart. Distributed systems expert, 200+ engineers led.' },
    { name:'Meena Rao',      role:'Head of Customer Success',initials:'MR', color:'#059669', bio:'Ex-Freshworks. NPS champion with 97% retention record.' },
  ];

  const investors = ['Sequoia India', 'Accel', 'Matrix Partners', 'Peak XV'];
</script>

<svelte:head>
  <title>About Us — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">
</svelte:head>

<div style="min-height:100vh;background:var(--surface);font-family:'DM Sans',sans-serif;">

<!-- Hero -->
<div style="background:var(--surface);padding:60px 32px 80px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;top:-100px;left:50%;transform:translateX(-50%);width:700px;height:700px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:absolute;bottom:-80px;right:-80px;width:400px;height:400px;background:radial-gradient(circle,rgba(13,148,136,.15) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;max-width:680px;margin:0 auto;">
    <span class="section-label" style="color:rgba(96,165,250,.9);display:inline-block;margin-bottom:16px;">Our Story</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(32px,5vw,54px);color:var(--ink);line-height:1.05;letter-spacing:-.03em;margin-bottom:16px;">
      We're building the future<br>of <em style="color:rgba(96,165,250,1);">work.</em>
    </h1>
    <p style="font-size:15px;color:var(--ink-soft);;line-height:1.8;max-width:520px;margin:0 auto;">
      EmployPath was founded in 2022 with one belief: HR software should empower people, not bury them in spreadsheets. We're an AI-native workforce platform built for India's fastest-growing companies.
    </p>
  </div>
</div>

<!-- Stats -->
<div style="background:var(--white);border-bottom:1px solid var(--border);">
  <div style="max-width:960px;margin:0 auto;padding:40px 32px;display:grid;grid-template-columns:repeat(4,1fr);gap:0;">
    {#each stats as s, i}
      <div style="padding:24px;text-align:center;{i < stats.length-1 ? 'border-right:1px solid var(--border);' : ''}">
        <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:30px;font-weight:800;color:var(--ink);letter-spacing:-.02em;">{s.value}</div>
        <div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">{s.label}</div>
      </div>
    {/each}
  </div>
</div>

<!-- Mission -->
<div style="max-width:800px;margin:0 auto;padding:64px 32px;text-align:center;">
  <span class="section-label" style="display:inline-block;margin-bottom:12px;">Our Mission</span>
  <h2 style="font-family:'Instrument Serif',serif;font-size:clamp(24px,3.5vw,38px);color:var(--ink);line-height:1.2;letter-spacing:-.02em;margin-bottom:16px;">
    Make every workplace feel<br><em>human again.</em>
  </h2>
  <p style="font-size:14.5px;color:var(--ink-soft);line-height:1.85;max-width:560px;margin:0 auto;">
    Payroll errors cost trust. Retention problems cost money. Manual HR processes cost time. We built EmployPath to solve all three — with AI that predicts problems before they happen, automation that handles the repetitive work, and insights that help leaders make better decisions.
  </p>
</div>

<!-- Values -->
<div style="background:var(--surface);padding:48px 32px 64px;">
  <div style="max-width:960px;margin:0 auto;">
    <span class="section-label" style="display:block;text-align:center;margin-bottom:12px;">Our Values</span>
    <h2 style="font-family:'Instrument Serif',serif;font-size:28px;color:var(--ink);text-align:center;margin-bottom:36px;letter-spacing:-.02em;">
      What drives us every day
    </h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;">
      {#each values as v}
        <div class="mini-card" style="border-radius:var(--r-lg);padding:22px 24px;">
          <div style="width:32px;height:4px;border-radius:2px;background:{v.color};margin-bottom:14px;"></div>
          <div style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:8px;">{v.title}</div>
          <div style="font-size:12.5px;color:var(--ink-soft);line-height:1.75;">{v.desc}</div>
        </div>
      {/each}
    </div>
  </div>
</div>

<!-- Team -->
<div style="max-width:960px;margin:0 auto;padding:56px 32px;">
  <span class="section-label" style="display:block;text-align:center;margin-bottom:12px;">The Team</span>
  <h2 style="font-family:'Instrument Serif',serif;font-size:28px;color:var(--ink);text-align:center;margin-bottom:36px;letter-spacing:-.02em;">
    Built by <em>world-class people</em>
  </h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;">
    {#each team as member}
      <div class="pipeline-card" style="border-radius:var(--r-lg);padding:20px 22px;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <div class="avatar" style="background:{member.color};width:42px;height:42px;font-size:13px;flex-shrink:0;">{member.initials}</div>
          <div>
            <div style="font-size:13.5px;font-weight:700;color:var(--ink);">{member.name}</div>
            <div style="font-size:11px;color:var(--accent);font-weight:500;margin-top:1px;">{member.role}</div>
          </div>
        </div>
        <p style="font-size:12px;color:var(--ink-muted);line-height:1.7;">{member.bio}</p>
      </div>
    {/each}
  </div>
</div>

<!-- Investors -->
<div style="background:var(--surface);padding:48px 32px;text-align:center;">
  <div style="position:relative;z-index:1;">
    <p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--ink-muted);margin-bottom:20px;">Backed by the best</p>
    <div style="display:flex;justify-content:center;align-items:center;gap:32px;flex-wrap:wrap;">
      {#each investors as inv}
        <span style="font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;font-weight:700;color:var(--ink-soft);letter-spacing:-.01em;">{inv}</span>
      {/each}
    </div>
    <div style="margin-top:36px;padding-top:36px;border-top:1px solid var(--border);">
      <h3 style="font-family:'Instrument Serif',serif;font-size:22px;color:var(--ink);margin-bottom:12px;">Want to join the team?</h3>
      <a href="/jobs" class="btn btn-accent" style="font-size:14px;">View Open Roles</a>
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
