<script lang="ts">
  import '../../landing.css';
  import { 
    LayoutDashboard, Users, Clock, CheckCircle2, Clock3, Activity, Briefcase, 
    ArrowUpRight, ArrowDownRight, UserPlus, Laptop, CheckSquare
  } from 'lucide-svelte';

  const upcomingJoiners = [
    { id: 1, name: 'Alice Chen', role: 'Full Stack Developer', dept: 'Engineering', date: 'Next Monday', avatar: 'AC', color: '#6366f1' },
    { id: 2, name: 'David Smith', role: 'Product Manager', dept: 'Product', date: 'Oct 22', avatar: 'DS', color: '#10b981' },
    { id: 3, name: 'Sarah Jenkins', role: 'UX Designer', dept: 'Design', date: 'Nov 01', avatar: 'SJ', color: '#ec4899' }
  ];
  
  const pendingApprovals = [
    { id: 1, task: 'Provision MacBook Pro 16"', type: 'Equipment', emp: 'Alice Chen', status: 'Pending IT', statusColor: '#d97706', statusBg: '#fffbeb' },
    { id: 2, task: 'Approval for Signing Bonus', type: 'Finance', emp: 'David Smith', status: 'Pending CFO', statusColor: '#d97706', statusBg: '#fffbeb' },
    { id: 3, task: 'Background Check KYC', type: 'Verification', emp: 'Michael Brown', status: 'Processing', statusColor: '#8b5cf6', statusBg: '#f5f3ff' }
  ];

  const kpis = [
    { label: 'Upcoming Joiners', value: '12', delta: '+3 this week',   up: true,  icon: UserPlus },
    { label: 'Pending Actions',  value: '28', delta: '5 Critical',     up: false, icon: Clock3 },
    { label: 'Completed (YTD)',  value: '142', delta: '98% Success',   up: true,  icon: CheckCircle2 },
    { label: 'Equip. Readiness', value: '84%', delta: 'Stock Low',     up: false, icon: Laptop }
  ];
</script>

<svelte:head>
  <title>Onboarding Dashboard — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Global View</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Onboarding <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Track upcoming joiners, equipment allocations, and completed inductions.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <a href="/onboarding/registration" class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Register New Hire</a>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:24px;overflow-y:auto;flex:1;">
  
  <!-- KPI Metrics Row -->
  <div class="stat-grid" style="grid-template-columns:repeat(4,1fr);">
    {#each kpis as k}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
          <div class="stat-label" style="color:var(--ink-muted);font-weight:600;font-size:11px;">{k.label}</div>
          <k.icon size={14} style="color:{k.up===true ? '#10b981' : (k.up===false ? '#f59e0b' : 'var(--accent)')}" />
        </div>
        <div class="stat-val" style="color:var(--ink);font-size:24px;">{k.value}</div>
        <div class="stat-delta {k.up===true?'up':'down'}" style="{k.up===null?'color:var(--ink-muted);':''}">
          {#if k.up===true}<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>{/if}
          {#if k.up===false}<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="6 9 12 15 18 9"/></svg>{/if}
          {k.delta}
        </div>
      </div>
    {/each}
  </div>

  <div style="display:flex; gap:24px;">
    <!-- Active Joiners List -->
    <div style="flex:1; background:var(--white); border-radius:var(--r-lg); padding:24px; border:1px solid var(--border); display:flex; flex-direction:column; box-shadow:var(--shadow-sm);">
       <div class="mini-card-title" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
         Upcoming Joiners
         <button style="background:transparent;border:1px solid var(--border);border-radius:var(--r-sm);color:var(--accent);font-size:11px;font-weight:600;padding:4px 8px;cursor:pointer;outline:none;transition:var(--surface) .2s;">View Roster</button>
       </div>
       <div style="display:flex;flex-direction:column;gap:8px;flex:1;">
         {#each upcomingJoiners as joiner}
           <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);cursor:pointer;transition:border-color .15s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.borderColor='var(--border)'}>
              <div style="display:flex;align-items:center;gap:12px;">
                 <div class="avatar" style="width:36px;height:36px;font-size:12px;background:{joiner.color};border-radius:var(--r-sm);">
                   {joiner.avatar}
                 </div>
                 <div style="min-width:0;">
                   <div style="font-size:13px;font-weight:600;color:var(--ink);">{joiner.name}</div>
                   <div style="font-size:11px;color:var(--ink-muted);">{joiner.role} · {joiner.dept}</div>
                 </div>
              </div>
              <div style="font-size:10px;font-weight:700;background:var(--border);color:var(--ink-muted);padding:4px 8px;border-radius:100px;text-transform:uppercase;letter-spacing:.05em;display:flex;align-items:center;gap:4px;">
                <Clock size={10} strokeWidth={3}/> {joiner.date}
              </div>
           </div>
         {/each}
       </div>
    </div>

    <!-- Pending Action Items -->
    <div style="flex:1;background:var(--surface);border-radius:var(--r-lg);padding:24px;position:relative;overflow:hidden;border:1px solid var(--border);display:flex;flex-direction:column;">
       <div style="position:absolute;bottom:-80px;right:-80px;width:250px;height:250px;background:radial-gradient(circle,rgba(37,99,235,.06) 0%,transparent 70%);pointer-events:none;"></div>
       <div style="position:relative;z-index:1;display:flex;flex-direction:column;flex:1;">
         <div class="mini-card-title" style="display:flex;justify-content:space-between;align-items:center;color:var(--ink);margin-bottom:16px;">
           Cross-Department Approvals
           <button style="background:transparent;border:1px solid var(--border);border-radius:var(--r-sm);color:var(--accent);font-size:11px;font-weight:600;padding:4px 8px;cursor:pointer;outline:none;">Go to Workflow</button>
         </div>
         <div style="display:flex;flex-direction:column;gap:8px;flex:1;">
           {#each pendingApprovals as approval}
             <div style="display:flex;align-items:flex-start;gap:12px;padding:14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);cursor:pointer;transition:border-color .15s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.borderColor='var(--border)'}>
                <div style="margin-top:2px;width:8px;height:8px;border-radius:50%;background:#f59e0b;box-shadow:0 0 0 3px rgba(245,158,11,0.2);"></div>
                <div style="flex:1;">
                  <div style="font-size:13px;font-weight:600;color:var(--ink);margin-bottom:2px;">{approval.task}</div>
                  <div style="font-size:11px;color:var(--ink-muted);">Assignee: {approval.emp}</div>
                </div>
                <span class="risk-badge" style="background:{approval.statusBg};color:{approval.statusColor};">{approval.status}</span>
             </div>
           {/each}
         </div>
       </div>
    </div>
  </div>

  <!-- Dept Onboarding Status Tracking -->
  <div class="mini-card" style="border-radius:var(--r-lg);padding:24px;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;flex-wrap:wrap;gap:10px;">
      <div>
        <h3 style="font-size:14px;font-weight:600;color:var(--ink);">Department Heatmap</h3>
        <p style="font-size:11px;color:var(--ink-muted);margin-top:2px;">Real-time aggregate progress of active cohorts by vertical.</p>
      </div>
      <div style="display:flex;align-items:center;gap:8px;font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;">
        <span>Legend: </span>
        <span style="display:flex;align-items:center;gap:4px;"><span style="width:10px;height:10px;background:#10b981;border-radius:2px;"></span> Healthy</span>
        <span style="display:flex;align-items:center;gap:4px;"><span style="width:10px;height:10px;background:#f59e0b;border-radius:2px;"></span> Warning</span>
      </div>
    </div>

    <!-- Progress Bars -->
    <div style="display:flex;flex-direction:column;gap:18px;">
      {#each [
        { d: 'Engineering', count: 14, p: 85, color: '#10b981' },
        { d: 'Product & Design', count: 4, p: 92, color: '#10b981' },
        { d: 'Sales & Marketing', count: 8, p: 45, color: '#f59e0b' },
        { d: 'Operations', count: 2, p: 15, color: '#f59e0b' }
      ] as progress}
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:12px;font-weight:600;color:var(--ink);">{progress.d} <span style="font-size:11px;color:var(--ink-muted);margin-left:4px;">({progress.count} Active)</span></span>
            <span style="font-size:12px;font-weight:700;color:var(--ink);">{progress.p}%</span>
          </div>
          <div style="width:100%;height:8px;background:var(--border);border-radius:100px;overflow:hidden;">
            <div style="height:100%;background:{progress.color};border-radius:100px;width:{progress.p}%;transition:width 1s;"></div>
          </div>
        </div>
      {/each}
    </div>
  </div>

</div>

