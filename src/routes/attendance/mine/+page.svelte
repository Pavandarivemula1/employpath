<script lang="ts">
  import { Filter, CalendarSync, ArrowUpRight, Clock8 } from 'lucide-svelte';

  const logs = [
    { date: 'Apr 28, 2026', checkin: '09:05 AM', checkout: '--', break: '45m', hours: 'Active', status: 'Working' },
    { date: 'Apr 27, 2026', checkin: '08:58 AM', checkout: '05:15 PM', break: '1h', hours: '7h 17m', status: 'Present' },
    { date: 'Apr 26, 2026', checkin: '09:30 AM', checkout: '05:40 PM', break: '1h', hours: '7h 10m', status: 'Late' },
    { date: 'Apr 25, 2026', checkin: '--', checkout: '--', break: '--', hours: '--', status: 'Absent' },
    { date: 'Apr 24, 2026', checkin: '08:55 AM', checkout: '05:00 PM', break: '1h', hours: '7h 5m', status: 'Present' },
  ];
</script>

<svelte:head><title>My Attendance — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Personal Log</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        My <em style="color:var(--accent);">Attendance</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Historical timesheets, break tracking, and daily availability overviews</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><ArrowUpRight size={14}/> Request Correction</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;gap:10px;margin-bottom:20px;align-items:center;">
    <div style="display:flex;gap:4px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:4px;">
      <button class="btn btn-ghost" style="padding:4px 12px;font-size:11.5px;background:var(--white);box-shadow:var(--shadow-sm);color:var(--ink);">Daily</button>
      <button class="btn btn-ghost" style="padding:4px 12px;font-size:11.5px;color:var(--ink-soft);">Weekly</button>
      <button class="btn btn-ghost" style="padding:4px 12px;font-size:11.5px;color:var(--ink-soft);">Monthly</button>
    </div>
    <div style="flex:1;"></div>
    <button class="btn btn-outline" style="padding:8px 12px;color:var(--ink-soft);font-size:12px;"><CalendarSync size={14}/> Date Range</button>
  </div>

  <div class="preview-card" style="border-radius:var(--r-lg);overflow:hidden;padding:0;">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="background:var(--surface);border-bottom:1px solid var(--border);">
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Date</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Check-in</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Check-out</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Break</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Net Hours</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Status</th>
        </tr>
      </thead>
      <tbody>
        {#each logs as l}
          <tr style="border-bottom:1px solid var(--border);transition:background .15s;cursor:pointer;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--surface)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
            <td style="padding:14px 20px;font-weight:600;color:var(--ink);">{l.date}</td>
            <td style="padding:14px 20px;color:var(--ink-soft);">{l.checkin}</td>
            <td style="padding:14px 20px;color:var(--ink-soft);">{l.checkout}</td>
            <td style="padding:14px 20px;color:var(--ink-soft);">{l.break}</td>
            <td style="padding:14px 20px;color:var(--ink);font-weight:600;display:flex;align-items:center;gap:6px;">{#if l.hours==='Active'}<Clock8 size={12} style="color:#d97706;animation:spin 2s linear infinite;"/>{/if}{l.hours}</td>
            <td style="padding:14px 20px;">
              <span style="display:inline-flex;padding:4px 10px;border-radius:100px;font-size:10.5px;font-weight:600;background:{l.status==='Present'?'#dcfce7':l.status==='Working'?'#fffbeb':l.status==='Late'?'#fee2e2':'var(--surface)'};color:{l.status==='Present'?'#16a34a':l.status==='Working'?'#d97706':l.status==='Late'?'#ef4444':'var(--ink-muted)'};border:1px solid {l.status==='Late'?'#fecaca':'transparent'};">{l.status}</span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
<style>@keyframes spin{to{transform:rotate(360deg)}}</style>
