<script lang="ts">
  import { Target, MessageSquareMore, TrendingUp, Star } from 'lucide-svelte';

  const submodules = [
    { title: 'Performance Reviews', desc: '8 Overdue Reviews — Q2 Cycle Deadline: April 15', href: '/performance/reviews', icon: Target },
    { title: 'Employee Feedback', desc: '360° Feedback — 34 Pending Peer Responses', href: '/performance/feedback', icon: MessageSquareMore },
    { title: 'Promotions', desc: '5 Employees Nominated for Promotion in Q2', href: '/performance/promotions', icon: TrendingUp },
    { title: 'Goals & OKRs', desc: '74% Avg Progress — 18 Goals Marked At Risk', href: '/performance/goals', icon: Star },
  ];
</script>

<svelte:head><title>Performance Management — HR Manager</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Growth & Evaluation</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Performance <em style="color:var(--accent);">Management</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Run review cycles, collect 360° feedback, and track employee goal progress across the organization</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each submodules as s}
      <a href={s.href} style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;text-decoration:none;transition:box-shadow .2s;" class="hover-card">
        <div style="width:44px;height:44px;background:rgba(8,145,178,.08);color:var(--accent);border-radius:10px;display:flex;align-items:center;justify-content:center;">
          <s.icon size={22}/>
        </div>
        <div>
          <div style="font-size:15px;font-weight:700;color:var(--ink);">{s.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.4;">{s.desc}</div>
        </div>
        <div style="margin-top:auto;font-size:11.5px;font-weight:700;color:var(--accent);">Open Module →</div>
      </a>
    {/each}
  </div>
</div>
