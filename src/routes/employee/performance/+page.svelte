<script lang="ts">
  import { Target, Star, TrendingUp, MessageCircle } from 'lucide-svelte';

  const goals = [
    { title: 'Launch API v2 Upgrade', progress: 80, due: 'Apr 30' },
    { title: 'Complete System Design Certification', progress: 45, due: 'May 15' },
    { title: 'Code Review Coverage > 90%', progress: 92, due: 'Ongoing' },
  ];

  const feedback = [
    { from: 'Rajesh Kumar', role: 'Manager', note: 'Strong technical ownership on the API migration. Push for clearer documentation on v2 endpoints.', date: 'Mar 2026' },
  ];
</script>

<svelte:head><title>My Performance — Employee</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Growth Tracking</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      My <em style="color:var(--accent);">Performance</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Your Q2 review score, personal goals, and the latest feedback from your manager</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 320px;gap:20px;">

    <div style="display:flex;flex-direction:column;gap:20px;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title"><Target size={16}/> Personal Goals & OKRs</div>
        <div style="display:flex;flex-direction:column;gap:16px;padding-top:8px;">
          {#each goals as g}
            <div>
              <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                <span style="font-size:13px;font-weight:600;color:var(--ink);">{g.title}</span>
                <span style="font-size:11px;font-weight:700;color:{g.progress>=80?'#16a34a':g.progress>=50?'var(--accent)':'#d97706'};">{g.progress}%</span>
              </div>
              <div style="height:6px;background:var(--surface);border-radius:4px;overflow:hidden;">
                <div style="height:100%;width:{g.progress}%;background:{g.progress>=80?'#22c55e':'var(--accent)'};border-radius:4px;"></div>
              </div>
              <div style="font-size:10px;color:var(--ink-muted);margin-top:4px;">Due: {g.due}</div>
            </div>
          {/each}
        </div>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title"><MessageCircle size={16}/> Manager Feedback</div>
        {#each feedback as f}
          <div style="padding:16px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:var(--r-md);margin-top:12px;">
            <div style="font-size:12.5px;color:#0e7490;line-height:1.5;font-style:italic;">"{f.note}"</div>
            <div style="font-size:11px;font-weight:700;color:#0284c7;margin-top:8px;">{f.from} · {f.role} · {f.date}</div>
          </div>
        {/each}
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:16px;">
      <div class="mini-card" style="border-radius:var(--r-lg);text-align:center;">
        <div class="mini-card-title"><Star size={16}/> Q2 Review Score</div>
        <div style="padding:24px 0;">
          <div style="font-size:56px;font-weight:700;color:var(--accent);font-family:'Instrument Serif',serif;line-height:1;">88</div>
          <div style="font-size:13px;color:var(--ink-soft);margin-top:4px;">out of 100</div>
          <div style="margin-top:16px;display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#16a34a;background:#dcfce7;padding:4px 10px;border-radius:100px;">
            <TrendingUp size={12}/> +6 from Q1
          </div>
        </div>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title">Promotion Status</div>
        <div style="padding:12px 0;font-size:13px;color:var(--ink);font-weight:600;">
          Under Manager Review
        </div>
        <div style="font-size:12px;color:var(--ink-soft);line-height:1.4;">
          Your promotion case for Senior II has been submitted and is currently awaiting HR evaluation.
        </div>
      </div>
    </div>
  </div>
</div>
