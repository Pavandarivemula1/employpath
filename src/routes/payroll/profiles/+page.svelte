<script lang="ts">
  import { Search, Filter, Edit2, History, CreditCard, Building2, ChevronRight } from 'lucide-svelte';

  const profiles = [
    { name: 'Alex Torres', role: 'Senior Frontend Engineer', dept: 'Engineering', type: 'Full-time', base: '$140,000', net: '$9,850/mo', tax: 'Category A', status: 'Active' },
    { name: 'Priya Sharma', role: 'Product Designer', dept: 'Design', type: 'Full-time', base: '$115,000', net: '$7,210/mo', tax: 'Category B', status: 'Active' },
    { name: 'Marcus Johnson', role: 'Data Scientist', dept: 'Engineering', type: 'Full-time', base: '$135,000', net: '$8,940/mo', tax: 'Category A', status: 'Revision Pending' },
    { name: 'Lena Fischer', role: 'Growth Marketing', dept: 'Marketing', type: 'Full-time', base: '$95,000', net: '$6,105/mo', tax: 'Category C', status: 'Active' },
    { name: 'David Kim', role: 'DevOps Consultant', dept: 'Engineering', type: 'Contractor', base: '$85/hr', net: 'Variable', tax: 'W-9', status: 'Active' }
  ];
</script>

<svelte:head>
  <title>Employee Salary Profiles — EmployPath</title>
</svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Compensation</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Salary <em style="color:var(--accent);">Profiles</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage specific salary structures, allowances, and methodologies for each employee</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;">Bulk Import</button>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Add Profile</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;gap:10px;margin-bottom:20px;align-items:center;">
    <div style="position:relative;flex:1;max-width:320px;">
      <Search style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" size={14}/>
      <input placeholder="Search by name, role or department..." style="width:100%;padding:9px 12px 9px 32px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:12.5px;color:var(--ink);font-family:'DM Sans',sans-serif;outline:none;"/>
    </div>
    <button class="btn btn-ghost" style="padding:8px;color:var(--ink-soft);"><Filter size={14}/></button>
  </div>

  <div class="preview-card" style="border-radius:var(--r-lg);overflow:hidden;padding:0;">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="background:var(--surface);border-bottom:1px solid var(--border);">
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Employee</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Department</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Base Salary</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Est. Net</th>
          <th style="padding:12px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Tax/Method</th>
          <th style="padding:12px 20px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Actions</th>
        </tr>
      </thead>
      <tbody>
        {#each profiles as p}
          <tr style="border-bottom:1px solid var(--border);transition:background .15s;cursor:pointer;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--surface)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
            <td style="padding:14px 20px;">
              <div style="font-weight:600;color:var(--ink);">{p.name}</div>
              <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px;display:flex;align-items:center;gap:4px;">
                <span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:{p.type==='Contractor'?'#f59e0b':'var(--accent)'};"></span>
                {p.role}
              </div>
            </td>
            <td style="padding:14px 20px;color:var(--ink-soft);">{p.dept}</td>
            <td style="padding:14px 20px;font-weight:600;color:var(--ink);">{p.base}</td>
            <td style="padding:14px 20px;color:var(--ink-soft);">{p.net}</td>
            <td style="padding:14px 20px;">
              <span style="display:inline-flex;align-items:center;gap:4px;background:var(--surface);border:1px solid var(--border);padding:2px 6px;border-radius:4px;font-size:10px;color:var(--ink-muted);font-weight:600;"><CreditCard size={10}/> {p.tax}</span>
            </td>
            <td style="padding:14px 20px;text-align:right;">
              <div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;">
                <button class="btn btn-ghost" style="padding:6px;color:var(--ink-soft);" title="View History"><History size={14}/></button>
                <button class="btn btn-ghost" style="padding:6px;color:var(--ink-soft);" title="Edit Structure"><Edit2 size={14}/></button>
                <button class="btn btn-ghost" style="padding:6px;color:var(--ink-muted);"><ChevronRight size={16}/></button>
              </div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
