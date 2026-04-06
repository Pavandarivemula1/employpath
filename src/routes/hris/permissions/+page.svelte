<script lang="ts">
  import { ShieldCheck, UserCog, User, KeyRound } from 'lucide-svelte';

  const roles = [
    { title: 'Super Administrator', desc: 'Unrestricted access to all HR functions, billing, API hooks, and Global configuration.', count: 2, icon: ShieldCheck, color: '#ef4444' },
    { title: 'HR Manager', desc: 'Can process payroll, edit all profiles, and adjudicate leave. Cannot access platform billing.', count: 4, icon: UserCog, color: '#f59e0b' },
    { title: 'Line Manager', desc: 'Can approve leave and view compensation only for their direct reports in the org chart.', count: 42, icon: KeyRound, color: '#06b6d4' },
    { title: 'Standard Employee', desc: 'Can request leave, view personal slips, and see global directory names/titles only.', count: 1200, icon: User, color: '#64748b' },
  ];
</script>

<svelte:head><title>Access & Permissions — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Platform Integrity</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Access & <em style="color:var(--accent);">Permissions</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define strict Role-Based Access Control (RBAC) preventing unauthorized data execution</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Security Governance Tiering</div>
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each roles as r}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:flex-start;justify-content:space-between;">
          <div style="display:flex;align-items:flex-start;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);color:{r.color};display:flex;align-items:center;justify-content:center;border:1px solid var(--border);"><r.icon size={20}/></div>
            <div style="max-width:500px;">
              <div style="font-size:15px;font-weight:700;color:var(--ink);">{r.title}</div>
              <div style="font-size:12px;color:var(--ink-soft);line-height:1.4;margin-top:4px;">{r.desc}</div>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:11px;font-weight:600;color:var(--ink-muted);text-transform:uppercase;">Entities Covered</div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);margin-top:2px;">{r.count} Assigned</div>
            <button class="btn btn-outline" style="padding:4px 10px;font-size:11px;margin-top:12px;">Edit Logic</button>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
