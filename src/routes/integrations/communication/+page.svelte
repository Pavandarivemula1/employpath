<script lang="ts">
  import { MessageSquare, BellRing, Settings2 } from 'lucide-svelte';
</script>

<svelte:head><title>Communication Hubs — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Enterprise Notification Routing</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Communication <em style="color:var(--accent);">Hubs</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define specifically which internal events trigger messages within Slack, Teams, or Email infrastructure</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><MessageSquare size={16}/> Assigned Global Comms Provider</div>
      <div style="border:1px solid #0ea5e9;border-radius:var(--r-md);background:#f0f9ff;padding:24px;display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:16px;">
          <div style="width:48px;height:48px;border-radius:12px;background:white;border:1px solid #bae6fd;display:flex;align-items:center;justify-content:center;color:#0ea5e9;">
            <MessageSquare size={24}/>
          </div>
          <div>
            <div style="font-size:18px;font-weight:700;color:#0369a1;">Slack Enterprise</div>
            <div style="font-size:12px;font-weight:600;color:#0ea5e9;display:flex;align-items:center;gap:6px;margin-top:4px;"><div style="width:8px;height:8px;border-radius:50%;background:#38bdf8;"></div> Emitting Webhooks Live</div>
          </div>
        </div>
        <button class="btn btn-outline" style="border-color:#bae6fd;color:#0369a1;background:white;">Rotate Keys</button>
      </div>
    </div>

    <div class="preview-row" style="gap:20px;align-items:flex-start;">
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><BellRing size={16}/> Executive Alert Triggers</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Target a specific #leadership channel to fire JSON payloads whenever critical Compliance or Payroll errors trigger.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;"><Settings2 size={14}/> Edit Alert Scope</button>
      </div>
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><MessageSquare size={16}/> General Employee Channel</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Target an #announcements channel to post automated "Welcome New Hire" and "Anniversary" bot notifications.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;"><Settings2 size={14}/> Edit Greeting Logic</button>
      </div>
    </div>

  </div>
</div>
