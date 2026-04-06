<script lang="ts">
  import { Briefcase, Settings, Target } from 'lucide-svelte';

  const roles = [
    { title: 'Senior Frontend Engineer', band: 'Individual Contributor IV (IC4)', count: 24, salary: '$120k - $160k' },
    { title: 'Engineering Manager', band: 'Management II (M2)', count: 12, salary: '$140k - $190k' },
    { title: 'Product Designer', band: 'Individual Contributor III (IC3)', count: 18, salary: '$95k - $130k' },
    { title: 'Account Executive', band: 'Sales Professional II (S2)', count: 42, salary: '$70k + Comm' },
  ];
</script>

<svelte:head><title>Roles & Positions — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Designations</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Roles & <em style="color:var(--accent);">Positions</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define job titles, leveling bands, and baseline compensation scales</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Active Role Catalog</div>
    <div style="display:flex;flex-direction:column;gap:12px;">
      {#each roles as r}
        <div style="padding:16px 20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;background:var(--surface);border:1px solid var(--border);border-radius:8px;color:var(--ink-soft);display:flex;align-items:center;justify-content:center;"><Target size={20}/></div>
            <div>
              <div style="font-size:14px;font-weight:700;color:var(--ink);">{r.title}</div>
              <div style="font-size:11px;color:var(--ink-muted);font-weight:600;text-transform:uppercase;margin-top:2px;letter-spacing:.05em;">{r.band}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:32px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Assigned</div>
              <div style="font-size:13px;font-weight:600;color:var(--ink);margin-top:2px;">{r.count}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Pay Band</div>
              <div style="font-size:13px;font-weight:600;color:#16a34a;margin-top:2px;">{r.salary}</div>
            </div>
            <button class="btn btn-ghost" style="padding:6px;color:var(--ink-muted);"><Settings size={16}/></button>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
