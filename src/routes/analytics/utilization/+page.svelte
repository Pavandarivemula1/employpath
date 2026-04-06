<script lang="ts">
  import { Activity, Clock10, AlertTriangle } from 'lucide-svelte';
</script>

<svelte:head><title>Time & Utilization — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Workforce Tracking</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Time & <em style="color:var(--accent);">Utilization</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Monitor overarching fatigue logs, unapproved overtime thresholds, and global availability averages</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:24px;align-items:flex-start;">
    
    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);margin-bottom:20px;">
        <div class="mini-card-title"><Clock10 size={16}/> Total Overtime Logged (Month)</div>
        <div style="display:flex;align-items:baseline;gap:12px;margin-bottom:16px;">
          <span style="font-size:36px;font-family:'Instrument Serif',serif;line-height:1;color:var(--ink);">1,284<span style="font-size:16px;color:var(--ink-muted);"> Hrs</span></span>
          <span style="font-size:12px;font-weight:600;color:#ef4444;">+12% Spike (Q2 Variance)</span>
        </div>
        <div style="height:6px;background:var(--surface);border-radius:10px;border:1px solid var(--border);overflow:hidden;margin-bottom:8px;">
          <div style="height:100%;width:85%;background:#ef4444;"></div>
        </div>
        <div style="font-size:11px;color:var(--ink-soft);font-weight:600;">85% of total organization overtime limit reached</div>
      </div>
    </div>

    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);background:#fffbeb;border-color:#fde68a;">
        <div class="mini-card-title" style="color:#b45309;border-bottom:1px solid #fde68a;"><AlertTriangle size={16}/> Utilization Anomalies</div>
        <div style="display:flex;flex-direction:column;gap:12px;padding-top:16px;">
          <div style="font-size:13px;color:#92400e;font-weight:600;line-height:1.5;">Customer Success Region 2 is averaging <strong style="text-decoration:underline;">54-hour work weeks</strong> consistently across 3 sprints. Burnout probability extremely high.</div>
          <button class="btn btn-outline" style="border-color:#fcd34d;background:white;color:#b45309;font-size:12px;margin-top:8px;">Suggest Headcount Relief Request</button>
        </div>
      </div>
    </div>

  </div>
</div>
