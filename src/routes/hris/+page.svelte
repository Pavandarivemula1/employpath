<script lang="ts">
  import '../landing.css';
  const kpis = [
    { label:'Total Headcount', value:'1,284', delta:'+18 this month',  up:true  },
    { label:'Departments',     value:'14',    delta:'Across 3 offices', up:null  },
    { label:'Open Roles',      value:'24',    delta:'Hiring active',    up:true  },
    { label:'Retention Rate',  value:'94%',   delta:'+1.4% YoY',       up:true  },
  ];
  const employees = [
    { name:'Sarah Chen',   dept:'Design',      role:'Sr. Product Designer',   status:'Active',  initials:'SC', color:'#6366f1' },
    { name:'Alex Torres',  dept:'Engineering', role:'Sr. Frontend Engineer',  status:'Active',  initials:'AT', color:'#0ea5e9' },
    { name:'Priya Sharma', dept:'Design',      role:'Product Designer',       status:'Leave',   initials:'PS', color:'#ec4899' },
    { name:'Marcus J.',    dept:'Engineering', role:'Full Stack Engineer',     status:'Active',  initials:'MJ', color:'#f59e0b' },
    { name:'Emily Davis',  dept:'Marketing',   role:'Marketing Director',      status:'Active',  initials:'ED', color:'#10b981' },
    { name:'David Kim',    dept:'Engineering', role:'DevOps Architect',        status:'Remote',  initials:'DK', color:'#8b5cf6' },
  ];
  function sStyle(s:string) {
    if(s==='Active') return {bg:'#f0fdf4',color:'#16a34a'};
    if(s==='Leave')  return {bg:'#fffbeb',color:'#d97706'};
    return {bg:'#eff6ff',color:'#2563eb'};
  }
  let search = $state('');
  let filtered = $derived(employees.filter(e => !search || e.name.toLowerCase().includes(search.toLowerCase())));
</script>
<svelte:head><title>HRIS — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;margin-bottom:20px;">
    <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Human Resources</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;">HRIS <em style="color:rgba(96,165,250,1);">Records</em></h1>
  </div>
  <div class="stat-grid" style="grid-template-columns:repeat(4,1fr);">
    {#each kpis as k}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:14px;">
        <div class="stat-label" style="color:var(--ink-muted);">{k.label}</div>
        <div class="stat-val" style="color:var(--ink);font-size:22px;">{k.value}</div>
        <div class="stat-delta {k.up===true?'up':''}" style="{k.up===null?'color:var(--ink-muted);':''}">
          {#if k.up===true}<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>{/if}
          {k.delta}
        </div>
      </div>
    {/each}
  </div>
</div>

<div style="padding:20px 32px 48px;">
  <div style="display:flex;gap:10px;margin-bottom:16px;align-items:center;">
    <div style="position:relative;flex:1;max-width:300px;">
      <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input bind:value={search} placeholder="Search employees..." style="width:100%;padding:8px 12px 8px 30px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);font-family:'DM Sans',sans-serif;outline:none;"/>
    </div>
    <button class="btn btn-primary" style="font-size:12px;padding:8px 14px;">Add Employee</button>
  </div>
  <div class="preview-card" style="border-radius:var(--r-lg);overflow:hidden;">
    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <thead>
        <tr style="background:var(--surface);border-bottom:1px solid var(--border);">
          {#each ['Employee','Department','Role','Status',''] as h}
            <th style="padding:10px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">{h}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each filtered as e}
          <tr style="border-bottom:1px solid var(--border);cursor:pointer;transition:background .15s;"
            onmouseenter={ev=>(ev.currentTarget as HTMLElement).style.background='var(--surface)'}
            onmouseleave={ev=>(ev.currentTarget as HTMLElement).style.background='transparent'}>
            <td style="padding:12px 20px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="avatar" style="background:{e.color};width:32px;height:32px;font-size:11px;">{e.initials}</div>
                <span style="font-weight:600;color:var(--ink);">{e.name}</span>
              </div>
            </td>
            <td style="padding:12px 20px;color:var(--ink-soft);">{e.dept}</td>
            <td style="padding:12px 20px;color:var(--ink-soft);">{e.role}</td>
            <td style="padding:12px 20px;"><span class="risk-badge" style="background:{sStyle(e.status).bg};color:{sStyle(e.status).color};">{e.status}</span></td>
            <td style="padding:12px 20px;text-align:right;"><button class="btn btn-ghost" style="font-size:11px;padding:5px 10px;">View</button></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
