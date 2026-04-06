<script lang="ts">
  import { BookOpen, Award, CheckCircle2, MonitorPlay } from 'lucide-svelte';

  const overview = [
    { label: 'Active Course Enrollment', value: '842', diff: '12% Higher than Q1', icon: BookOpen },
    { label: 'Firmwide Completion Rate', value: '92%', diff: 'On Track', icon: CheckCircle2 },
    { label: 'Issued Certifications (YTD)', value: '3,109', diff: 'Requires Renewal Audit', icon: Award, alert: true },
  ];
</script>

<svelte:head><title>Learning Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(245, 158, 11,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Academic Operations</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Learning <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Macro perspective of global training adoption, skill tracking, and credential validation</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:16px;margin-bottom:24px;">
    {#each overview as o}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">{o.label}</span>
          <span style="width:28px;height:28px;border-radius:8px;background:{o.alert?'#fffbeb':'var(--white)'};border:1px solid {o.alert?'#fde68a':'var(--border)'};display:flex;align-items:center;justify-content:center;color:{o.alert?'#d97706':'var(--ink-muted)'};">
            <o.icon size={14} />
          </span>
        </div>
        <div style="font-size:24px;font-weight:600;color:var(--ink);letter-spacing:-.02em;margin-bottom:6px;">{o.value}</div>
        <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:{o.alert?'#d97706':'var(--ink-muted)'};font-weight:600;">
          {o.diff}
        </div>
      </div>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><MonitorPlay size={16}/> Top Firmwide Training Programs</div>
    
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
        <div style="font-size:13px;font-weight:600;color:var(--ink);width:200px;">Information Security Basics</div>
        <div style="flex:1;background:var(--surface);height:6px;border-radius:4px;overflow:hidden;border:1px solid var(--border);"><div style="width:98%;height:100%;background:var(--accent);"></div></div>
        <div style="width:120px;text-align:right;font-size:13px;font-weight:700;color:var(--ink);">98% Compliant</div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
        <div style="font-size:13px;font-weight:600;color:var(--ink);width:200px;">Managerial Empathy Training</div>
        <div style="flex:1;background:var(--surface);height:6px;border-radius:4px;overflow:hidden;border:1px solid var(--border);"><div style="width:45%;height:100%;background:var(--accent);"></div></div>
        <div style="width:120px;text-align:right;font-size:13px;font-weight:700;color:var(--ink);">45% Compliant</div>
      </div>
    </div>
  </div>
</div>
