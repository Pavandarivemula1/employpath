<script lang="ts">
  import { Search, Download, Filter } from 'lucide-svelte';

  const logs = [
    { name: 'Alex Torres', dept: 'Engineering', date: 'Apr 28, 2026', checkin: '09:05 AM', checkout: '05:45 PM', hours: '8h 40m', status: 'Present' },
    { name: 'Priya Sharma', dept: 'Design', date: 'Apr 28, 2026', checkin: '09:15 AM', checkout: '06:00 PM', hours: '8h 45m', status: 'Late' },
    { name: 'Marcus Johnson', dept: 'Engineering', date: 'Apr 28, 2026', checkin: '--', checkout: '--', hours: '--', status: 'Absent' },
  ];
</script>

<svelte:head><title>Global Records — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Enterprise Ledger</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Attendance <em style="color:var(--accent);">Records</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Global daily tracking log for all integrated organizational check-ins</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><Download size={14}/> Export CSV / Excel</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;gap:10px;margin-bottom:20px;align-items:center;">
    <div style="position:relative;flex:1;max-width:320px;">
      <Search style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" size={14}/>
      <input placeholder="Filter by employee name..." style="width:100%;padding:9px 12px 9px 32px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:12.5px;color:var(--ink);font-family:'DM Sans',sans-serif;outline:none;"/>
    </div>
    <select style="padding:9px 12px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:12px;color:var(--ink-soft);font-family:inherit;outline:none;">
      <option value="">All Departments</option>
      <option value="eng">Engineering</option>
    </select>
    <button class="btn btn-outline" style="padding:9px 12px;color:var(--ink-soft);font-size:12px;"><Filter size={14}/> More Filters</button>
  </div>

  <div class="preview-card" style="border-radius:var(--r-lg);overflow:hidden;padding:0;">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="background:var(--surface);border-bottom:1px solid var(--border);">
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Employee</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Date</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">In / Out</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Total Hours</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Status</th>
        </tr>
      </thead>
      <tbody>
        {#each logs as l}
          <tr style="border-bottom:1px solid var(--border);transition:background .15s;cursor:pointer;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--surface)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
            <td style="padding:14px 20px;font-weight:600;color:var(--ink);">
              {l.name}
              <div style="font-size:11px;color:var(--ink-soft);font-weight:400;margin-top:2px;">{l.dept}</div>
            </td>
            <td style="padding:14px 20px;color:var(--ink-soft);">{l.date}</td>
            <td style="padding:14px 20px;color:var(--ink-soft);">{l.checkin} — {l.checkout}</td>
            <td style="padding:14px 20px;font-weight:600;color:var(--ink);">{l.hours}</td>
            <td style="padding:14px 20px;">
              <span style="font-size:11px;font-weight:600;color:{l.status==='Present'?'#16a34a':l.status==='Late'?'#d97706':'#ef4444'};">{l.status}</span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
