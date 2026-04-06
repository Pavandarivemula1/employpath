<script lang="ts">
  import { CalendarDays, Network, ListChecks } from 'lucide-svelte';
</script>

<svelte:head><title>Calendar Integrations — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Scheduling Logic</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Calendar <em style="color:var(--accent);">Integrations</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Inject meeting parameters directly into Outlook or GCal for ATS interviews and Onboarding reviews</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><CalendarDays size={16}/> Service Account Binding</div>
      <div style="border:1px solid var(--border);border-radius:var(--r-md);background:var(--surface);padding:24px;display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:16px;">
          <div style="width:48px;height:48px;border-radius:12px;background:var(--white);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--ink-muted);">
            <CalendarDays size={24}/>
          </div>
          <div>
            <div style="font-size:18px;font-weight:700;color:var(--ink);">Google Calendar API</div>
            <div style="font-size:12px;font-weight:600;color:var(--ink-soft);display:flex;align-items:center;gap:6px;margin-top:4px;"><div style="width:8px;height:8px;border-radius:50%;background:#16a34a;"></div> Domain-Wide Delegation Active</div>
          </div>
        </div>
        <button class="btn btn-outline" style="border-color:var(--border);color:var(--ink);background:white;">Test Appointment Generation</button>
      </div>
    </div>

    <div class="preview-row" style="gap:20px;align-items:flex-start;">
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><Network size={16}/> Free/Busy ATS Scraper</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Enable ATS to scan explicit recruiter Outlook/Gcal availability to inject automated booking links for external candidates.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Enable Availability Parsing</button>
      </div>
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><ListChecks size={16}/> Meeting Artifacts Storage</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Bind specific calendar links to internally tracked Zoom or Meet APIs to securely warehouse recruitment recordings.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Bind External Video Arrays</button>
      </div>
    </div>

  </div>
</div>
