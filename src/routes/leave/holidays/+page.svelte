<script lang="ts">
  import { Palmtree, MapPin, CalendarPlus, Bell } from 'lucide-svelte';

  const holidays = [
    { name: 'New Year’s Day', date: 'Jan 1, 2026', type: 'Global Public Holiday', regions: 'All Regions' },
    { name: 'Thanksgiving Day', date: 'Nov 26, 2026', type: 'Public Holiday', regions: 'United States' },
    { name: 'Diwali', date: 'Nov 8, 2026', type: 'Optional / Restricted', regions: 'India' },
    { name: 'Company Retreat', date: 'Aug 14, 2026', type: 'Custom Org Holiday', regions: 'All Regions' },
  ];
</script>

<svelte:head><title>Holiday Calendar — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Workforce</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Holiday <em style="color:var(--accent);">Calendar</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage universal office closures, statutory regional holidays, and announcements</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><CalendarPlus size={14}/> Add Custom Holiday</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Fiscal 2026 Schedule Designations</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:16px;">
      
      {#each holidays as h}
        <div style="padding:16px 20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:10px;background:rgba(99,102,241,.1);color:var(--accent);display:flex;align-items:center;justify-content:center;"><Palmtree size={20}/></div>
              <div>
                <div style="font-size:14px;font-weight:600;color:var(--ink);">{h.name}</div>
                <div style="font-size:11.5px;color:var(--ink-soft);margin-top:2px;font-weight:600;">{h.date}</div>
              </div>
            </div>
          </div>
          <div style="display:flex;gap:8px;margin-bottom:16px;">
            <span style="font-size:10px;font-weight:700;color:var(--ink-muted);background:var(--surface);border:1px solid var(--border);padding:4px 8px;border-radius:6px;text-transform:uppercase;">{h.type}</span>
          </div>
          <div style="margin-top:auto;display:flex;align-items:center;justify-content:space-between;border-top:1px dashed var(--border);padding-top:12px;">
            <div style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--ink-soft);"><MapPin size={12}/> Applied to: <span style="font-weight:600;">{h.regions}</span></div>
            <button class="btn btn-ghost" style="padding:4px 8px;font-size:11px;"><Bell size={12}/> Notify Staff</button>
          </div>
        </div>
      {/each}

    </div>
  </div>
</div>
