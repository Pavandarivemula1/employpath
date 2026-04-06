<script lang="ts">
  import { Search, Filter, MoreHorizontal, Mail, Phone } from 'lucide-svelte';

  const employees = [
    { name: 'Alex Torres', role: 'Senior Frontend Engineer', dept: 'Engineering', manager: 'Sarah Jenkins', type: 'Full-time', status: 'Active' },
    { name: 'Priya Sharma', role: 'Product Designer', dept: 'Design', manager: 'David Kim', type: 'Full-time', status: 'Active' },
    { name: 'Marcus Johnson', role: 'DevOps Architect', dept: 'Engineering', manager: 'Sarah Jenkins', type: 'Contractor', status: 'Active' },
    { name: 'Lena Fischer', role: 'Sales Director', dept: 'Sales', manager: 'Erika Hale', type: 'Full-time', status: 'On Leave' },
  ];
</script>

<svelte:head><title>Employee Directory — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Enterprise Roster</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Employee <em style="color:var(--accent);">Directory</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Search, filter, and access details across the entire organizational grid</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;gap:10px;margin-bottom:20px;align-items:center;">
    <div style="position:relative;flex:1;max-width:320px;">
      <Search style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" size={14}/>
      <input placeholder="Search employees, titles, or tags..." style="width:100%;padding:9px 12px 9px 32px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:12.5px;color:var(--ink);font-family:'DM Sans',sans-serif;outline:none;"/>
    </div>
    <select style="padding:9px 12px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:12px;color:var(--ink-soft);font-family:inherit;outline:none;">
      <option value="">All Departments</option>
      <option value="eng">Engineering</option>
    </select>
    <button class="btn btn-outline" style="padding:9px 12px;color:var(--ink-soft);font-size:12px;"><Filter size={14}/> Filter Config</button>
  </div>

  <div class="preview-card" style="border-radius:var(--r-lg);overflow:hidden;padding:0;background:var(--white);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="background:var(--surface);border-bottom:1px solid var(--border);">
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Employee Profile</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Department & Job</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Reporting</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Status</th>
          <th style="padding:12px 20px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Tools</th>
        </tr>
      </thead>
      <tbody>
        {#each employees as e}
          <tr style="border-bottom:1px solid var(--border);transition:background .15s;cursor:pointer;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--surface)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
            <td style="padding:14px 20px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:36px;height:36px;border-radius:10px;background:rgba(6,182,212,.1);color:var(--accent);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;">{e.name.split(' ').map(n=>n[0]).join('')}</div>
                <div>
                  <div style="font-weight:600;color:var(--ink);">{e.name}</div>
                  <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{e.name.split(' ')[0].toLowerCase()}@employpath.com</div>
                </div>
              </div>
            </td>
            <td style="padding:14px 20px;">
              <div style="font-weight:600;color:var(--ink-soft);">{e.role}</div>
              <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">{e.dept} • {e.type}</div>
            </td>
            <td style="padding:14px 20px;color:var(--ink-soft);">
              <div style="font-size:11.5px;">Manager: <span style="font-weight:600;color:var(--ink);">{e.manager}</span></div>
            </td>
            <td style="padding:14px 20px;">
              <span style="font-size:10.5px;font-weight:600;color:{e.status==='Active'?'#16a34a':'#d97706'};background:{e.status==='Active'?'#dcfce7':'#fef3c7'};padding:4px 10px;border-radius:100px;">{e.status}</span>
            </td>
            <td style="padding:14px 20px;text-align:right;">
              <div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;">
                <button class="btn btn-ghost" style="padding:6px;color:var(--ink-soft);"><Mail size={14}/></button>
                <button class="btn btn-ghost" style="padding:6px;color:var(--ink-soft);"><Phone size={14}/></button>
                <button class="btn btn-ghost" style="padding:6px;color:var(--ink-muted);"><MoreHorizontal size={14}/></button>
              </div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
