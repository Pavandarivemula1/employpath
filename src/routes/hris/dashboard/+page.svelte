<script lang="ts">
  import { Users, UserPlus, Building2, Activity, MapPin, Briefcase } from 'lucide-svelte';

  const kpis = [
    { label: 'Total Headcount', value: '1,248', delta: 'Active Employees', up: null, icon: Users },
    { label: 'New Hires (May)', value: '42', delta: '+12% M-o-M', up: true, icon: UserPlus },
    { label: 'Contractors', value: '184', delta: 'Active Retainers', up: null, icon: Briefcase },
    { label: 'On Leave / Absent', value: '86', delta: 'Today', up: null, icon: Activity },
  ];

  const breakdown = [
    { name: 'Engineering & Product', count: 480, perc: 38 },
    { name: 'Sales & Marketing', count: 320, perc: 25 },
    { name: 'Customer Success', count: 258, perc: 20 },
    { name: 'Operations & G&A', count: 190, perc: 17 },
  ];
</script>

<svelte:head><title>HRIS Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(6, 182, 212,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Core Master Data</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        HRIS <em style="color:var(--accent);">Overview</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Global headcount and organizational structure insights</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;">Import Data Sync</button>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><UserPlus size={14}/> Add Employee</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:16px;margin-bottom:24px;">
    {#each kpis as k}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">{k.label}</span>
          <span style="width:28px;height:28px;border-radius:8px;background:var(--surface);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--ink-muted);">
            <k.icon size={14} />
          </span>
        </div>
        <div style="font-size:24px;font-weight:600;color:var(--ink);letter-spacing:-.02em;margin-bottom:6px;">{k.value}</div>
        <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:var(--ink-muted);font-weight:500;">
          {k.delta}
        </div>
      </div>
    {/each}
  </div>

  <div class="preview-row" style="gap:20px;align-items:flex-start;">
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
      <div class="mini-card-title"><Building2 size={14}/> Organizational Distribution</div>
      <div style="display:flex;flex-direction:column;gap:16px;">
        {#each breakdown as b}
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:6px;">
              <span style="font-weight:600;color:var(--ink);">{b.name}</span>
              <span style="font-size:11px;color:var(--ink-soft);">{b.count} Employees ({b.perc}%)</span>
            </div>
            <div style="height:6px;background:var(--surface);border:1px solid var(--border);border-radius:10px;overflow:hidden;">
              <div style="height:100%;width:{b.perc}%;background:var(--accent);"></div>
            </div>
          </div>
        {/each}
      </div>
    </div>
    
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
      <div class="mini-card-title"><MapPin size={14}/> Demographics & Location Matrix</div>
      <div style="display:flex;gap:12px;margin-bottom:16px;">
        <div style="flex:1;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:16px;text-align:center;">
          <div style="font-size:20px;font-weight:700;color:var(--ink);">52%</div>
          <div style="font-size:10.5px;text-transform:uppercase;font-weight:600;color:var(--ink-muted);margin-top:2px;">Remote Staff</div>
        </div>
        <div style="flex:1;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:16px;text-align:center;">
          <div style="font-size:20px;font-weight:700;color:var(--ink);">3.8 Yrs</div>
          <div style="font-size:10.5px;text-transform:uppercase;font-weight:600;color:var(--ink-muted);margin-top:2px;">Avg Tenure</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <button class="btn btn-outline" style="justify-content:center;font-size:12px;padding:10px;">North America (640)</button>
        <button class="btn btn-outline" style="justify-content:center;font-size:12px;padding:10px;">EMEA (320)</button>
        <button class="btn btn-outline" style="justify-content:center;font-size:12px;padding:10px;">APAC (210)</button>
        <button class="btn btn-ghost" style="justify-content:center;font-size:12px;padding:10px;">View Full Matrix</button>
      </div>
    </div>
  </div>
</div>
