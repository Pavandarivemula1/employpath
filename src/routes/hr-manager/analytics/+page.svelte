<script lang="ts">
  import { BarChart3, UserMinus, Megaphone, FileText } from 'lucide-svelte';

  const submodules = [
    { title: 'Hiring Metrics', desc: 'Time-to-Hire: 24 Days — 14 Roles Filled This Quarter', href: '/analytics/hiring', icon: Megaphone },
    { title: 'Retention Metrics', desc: 'Attrition Rate: 8.2% — 4 High-Risk Employees Flagged', href: '/analytics/retention', icon: UserMinus },
    { title: 'Workforce Reports', desc: 'Pre-built Headcount, Diversity, and Performance Reports', href: '/analytics/dashboard', icon: FileText },
  ];
</script>

<svelte:head><title>HR Analytics — HR Manager</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Workforce Intelligence</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      HR <em style="color:var(--accent);">Analytics</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Hiring performance, retention tracking, and workforce trend dashboards for HR decision-making</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;margin-bottom:24px;">
    {#each submodules as s}
      <a href={s.href} style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;text-decoration:none;transition:box-shadow .2s;" class="hover-card">
        <div style="width:44px;height:44px;background:rgba(8,145,178,.08);color:var(--accent);border-radius:10px;display:flex;align-items:center;justify-content:center;">
          <s.icon size={22}/>
        </div>
        <div>
          <div style="font-size:15px;font-weight:700;color:var(--ink);">{s.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.4;">{s.desc}</div>
        </div>
        <div style="margin-top:auto;font-size:11.5px;font-weight:700;color:var(--accent);">Open Analytics →</div>
      </a>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><BarChart3 size={16}/> Department Snapshot</div>
    <div style="display:flex;flex-direction:column;gap:10px;padding-top:4px;">
      {#each [['Engineering', 82, '#0891b2'], ['Sales', 71, '#f59e0b'], ['Marketing', 90, '#10b981']] as [dept, score, color]}
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:100px;font-size:12px;font-weight:600;color:var(--ink-soft);">{dept}</div>
          <div style="flex:1;height:8px;background:var(--surface);border-radius:4px;overflow:hidden;">
            <div style="height:100%;width:{score}%;background:{color};border-radius:4px;"></div>
          </div>
          <div style="width:36px;font-size:12px;font-weight:700;color:var(--ink);text-align:right;">{score}%</div>
        </div>
      {/each}
    </div>
  </div>
</div>
