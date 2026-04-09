<script lang="ts">
  import { onMount } from 'svelte';
  import { slide, fade } from 'svelte/transition';
  import '../landing.css';
  import { 
    Search, Users, ClipboardList, DollarSign, Clock, CalendarOff, Database, 
    Target, Heart, ShieldCheck, BarChart2, GraduationCap, Plug,
    Plus, Settings, Bell, ChevronRight, ChevronDown, Activity, Calendar, FileText, CheckCircle2,
    Briefcase, AlertTriangle, ArrowUpRight, Award, Zap, TrendingUp, PieChart,
    Server, MessageSquare, Megaphone, MapPin, MonitorPlay, Wifi, Banknote, Globe, Link, BriefcaseBusiness,
    BarChart, LineChart
  } from 'lucide-svelte';

  let searchQuery = $state('');
  let activeTab = $state('action-hub');
  let openAccordion = $state<number | null>(0);

  function toggleAccordion(index: number) {
    if (openAccordion === index) openAccordion = null;
    else openAccordion = index;
  }

  // Data arrays
  const modules = [
    { name: 'Recruiting', path: '/ats', icon: Users, color: '#2563eb', desc: 'ATS Pipeline' },
    { name: 'Onboarding', path: '/onboarding', icon: ClipboardList, color: '#0d9488', desc: 'New Hires' },
    { name: 'Payroll', path: '/payroll', icon: DollarSign, color: '#059669', desc: 'Compensation' },
    { name: 'Attendance', path: '/attendance', icon: Clock, color: '#7c3aed', desc: 'Time & Punch' },
    { name: 'Time Off', path: '/leave', icon: CalendarOff, color: '#d97706', desc: 'Leave Requests' },
    { name: 'Core HR', path: '/hris', icon: Database, color: '#4f46e5', desc: 'Employee Data' },
    { name: 'Performance', path: '/performance', icon: Target, color: '#ea580c', desc: 'Reviews' },
    { name: 'Benefits', path: '/benefits', icon: Heart, color: '#db2777', desc: 'Health & Perks' },
    { name: 'Compliance', path: '/compliance', icon: ShieldCheck, color: '#dc2626', desc: 'Audits' },
    { name: 'Learning', path: '/learning', icon: GraduationCap, color: '#9333ea', desc: 'Training Hub' },
    { name: 'Analytics', path: '/analytics', icon: BarChart2, color: '#0891b2', desc: 'Insights' },
    { name: 'Integrations', path: '/integrations', icon: Plug, color: '#6366f1', desc: 'Apps & APIs' },
    { name: 'Internal Comms', path: '/communications', icon: MessageSquare, color: '#14b8a6', desc: 'Forums' },
    { name: 'Global Ops', path: '/global', icon: Globe, color: '#0f766e', desc: 'Multi-Country' },
  ];

  const quickActions = [
    { label: 'Add Employee', icon: Plus, bg: '#2563eb' },
    { label: 'Run Payroll', icon: DollarSign, bg: '#059669' },
    { label: 'New Job Post', icon: Briefcase, bg: '#7c3aed' },
    { label: 'Approve Time', icon: CheckCircle2, bg: '#ea580c' },
    { label: 'Add Policy', icon: ShieldCheck, bg: '#dc2626' },
    { label: 'Process Expenses', icon: Banknote, bg: '#0891b2' },
  ];

  const inboxPersonal = [
    { title: 'Approve Timesheet: John Doe', context: 'Attendance · 40 hours', time: '10m ago', urgent: true, icon: Clock },
    { title: 'Candidate Review: Sarah Smith', context: 'ATS · Senior Frontend Role', time: '2h ago', urgent: false, icon: Users },
    { title: 'Sign Policy: IT Security 2026', context: 'Compliance · Mandatory', time: '1d ago', urgent: true, icon: ShieldCheck },
  ];

  const inboxTeam = [
    { title: 'Engineering: Blocked on Hiring approvals', context: 'ATS · 3 Reqs Pending', time: '1h ago', urgent: true, icon: BriefcaseBusiness },
    { title: 'Design: Team OOO Next Week', context: 'Leave · Capacity Warning', time: '4h ago', urgent: false, icon: CalendarOff },
    { title: 'Marketing: Over Budget Alert', context: 'Finance · Event Spending', time: 'Yesterday', urgent: false, icon: AlertTriangle },
  ];

  const hrMetrics = [
    { label: 'Global Headcount', value: '1,248', desc: '+12 this month', icon: Users, color: '#2563eb' },
    { label: 'Open Requisitions', value: '34', desc: '8 in offer stage', icon: Briefcase, color: '#7c3aed' },
    { label: 'On Leave Today', value: '14', desc: '3% of workforce', icon: CalendarOff, color: '#f59e0b' },
    { label: 'Compliance Score', value: '98%', desc: '2 alerts active', icon: ShieldCheck, color: '#10b981' },
    { label: 'Training Completion', value: '82%', desc: 'Target: 95%', icon: GraduationCap, color: '#9333ea' },
    { label: 'Org Health', value: '91%', desc: 'eNPS Score', icon: Heart, color: '#db2777' },
  ];

  const deepInsights = [
    { 
      title: 'Enterprise OKRs & Progress', 
      icon: Target, 
      color: '#2563eb',
      content: [
        { label: 'Launch EU Operations Hub', progress: 78, status: 'On Track', barColor: '#10b981' },
        { label: 'Reduce Time-to-Hire by 15%', progress: 42, status: 'At Risk', barColor: '#f59e0b' },
        { label: 'Q3 Enterprise Sales Target', progress: 91, status: 'Ahead', barColor: '#3b82f6' },
        { label: 'Zero Compliance Breaches', progress: 100, status: 'Achieved', barColor: '#8b5cf6' }
      ]
    },
    { 
      title: 'Department Expense Breakdown', 
      icon: PieChart, 
      color: '#059669',
      content: [
        { label: 'Payroll Liability ($4.2M)', progress: 85, status: 'Within Budget', barColor: '#ec4899' },
        { label: 'Software Subscriptions ($124K)', progress: 60, status: 'Optimized', barColor: '#0ea5e9' },
        { label: 'Office Rent & Utilities ($85K)', progress: 90, status: 'Warning', barColor: '#eab308' },
        { label: 'Travel & Expenses ($32K)', progress: 30, status: 'Under Budget', barColor: '#14b8a6' }
      ]
    },
    { 
      title: 'System Health & Integrations', 
      icon: Server, 
      color: '#dc2626',
      content: [
        { label: 'Active Directory Sync', progress: 100, status: 'Operational', barColor: '#10b981' },
        { label: 'Payroll Gateway Latency', progress: 85, status: 'High Load', barColor: '#f59e0b' },
        { label: 'ATS External Portal', progress: 100, status: 'Operational', barColor: '#10b981' }
      ]
    }
  ];

  const teamPulse = [
    { name: 'Sarah Chen', role: 'Engineering Lead', status: 'Online', icon: Wifi, color: '#10b981' },
    { name: 'Alex Rivera', role: 'Product Manager', status: 'In a Meeting', icon: MonitorPlay, color: '#f59e0b' },
    { name: 'Michael Chang', role: 'UX Designer', status: 'Out of Office', icon: CalendarOff, color: '#94a3b8' }
  ];

  // Visual Chart Data
  const chartBars = [
    { label: 'Jan', ht: 35, ht2: 15, x: 25 },
    { label: 'Feb', ht: 45, ht2: 25, x: 66 },
    { label: 'Mar', ht: 40, ht2: 25, x: 108 },
    { label: 'Apr', ht: 60, ht2: 30, x: 150 },
    { label: 'May', ht: 55, ht2: 35, x: 191 },
    { label: 'Jun', ht: 80, ht2: 45, x: 233 },
    { label: 'Jul', ht: 90, ht2: 55, x: 275 },
  ];

</script>

<svelte:head>
  <title>Omni Interactive Dashboard — EmployPath</title>
</svelte:head>

<div class="mega-wrapper">
  
  <div class="command-bar">
    <div class="command-bar-brand">
       <div style="font-weight:700; font-family:'Instrument Serif',serif; font-size:24px; color:var(--accent);">EP.</div>
       <div class="search-container">
         <Search class="search-icon" size={18} />
         <input type="text" bind:value={searchQuery} placeholder="Command K to jump anywhere: employees, reports, actions..." />
         <div class="kbd-shortcut">⌘K</div>
       </div>
    </div>
    <div class="top-actions">
      <button class="icon-btn tooltip-parent" aria-label="Announcements"><Megaphone size={20} /><span class="tooltip">Company News</span></button>
      <button class="icon-btn tooltip-parent" aria-label="Notifications"><Bell size={20} /><span class="badge"></span><span class="tooltip">Alerts!</span></button>
      <button class="icon-btn tooltip-parent" aria-label="Settings"><Settings size={20} /><span class="tooltip">User Settings</span></button>
    </div>
  </div>

  <div class="ticker">
    <div class="ticker-content">
      <span class="ticker-pill">UPDATE</span>
      <span>Mid-Year Performance Review Cycle kicks off next week. Please complete your self-evaluations.</span>
      <a href="/performance">View Details <ChevronRight size={14} /></a>
    </div>
  </div>

  <div class="bento-container">
    
    <div class="bento-panel col-span-12">
       <div class="panel-header">
         <h2 style="display:flex; align-items:center; gap:8px;"><Zap size={18} color="var(--accent)" /> All Platform Modules</h2>
       </div>
       <div class="launchpad-grid">
         {#each modules as mod}
           <a href={mod.path} class="launchpad-card interactive-hover">
              <div class="launch-icon" style="background:{mod.color}15; color:{mod.color};"><mod.icon size={22} /></div>
              <div class="launch-text"><h3>{mod.name}</h3><p>{mod.desc}</p></div>
           </a>
         {/each}
       </div>
    </div>

    <!-- 2. Visual Reporting Dashboards Row (ULTRA PREMIUM SVGs) -->
    <div class="col-span-12 visual-grid">
      
      <!-- Premium Line Graph -->
      <div class="bento-panel premium-chart-card">
        <div class="chart-header">
          <div style="flex:1;">
            <h2><LineChart size={16} /> Headcount Growth vs Target</h2>
            <div class="chart-kpi">
               <span class="val">1,248</span>
               <span class="trend pos">+14% YTD</span>
            </div>
          </div>
          <button class="icon-btn"><ArrowUpRight size={18}/></button>
        </div>
        <div class="chart-body">
          <svg viewBox="0 0 400 120" class="premium-svg-chart">
            <!-- Grid Lines & Y Axis -->
            <text x="0" y="14" class="axis-label">1.5K</text>
            <line x1="24" y1="10" x2="400" y2="10" class="grid-line" />
            <text x="0" y="54" class="axis-label">1.2K</text>
            <line x1="24" y1="50" x2="400" y2="50" class="grid-line" />
            <text x="0" y="94" class="axis-label">0.9K</text>
            <line x1="24" y1="90" x2="400" y2="90" class="grid-line" />
            
            <!-- X Axis -->
            <text x="35" y="115" class="axis-label">Jan</text>
            <text x="96" y="115" class="axis-label">Feb</text>
            <text x="156" y="115" class="axis-label">Mar</text>
            <text x="216" y="115" class="axis-label">Apr</text>
            <text x="276" y="115" class="axis-label">May</text>
            <text x="336" y="115" class="axis-label">Jun</text>
            <text x="396" y="115" class="axis-label">Jul</text>

            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.3"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.0"/>
              </linearGradient>
            </defs>

            <!-- Target Curve (Dashed) -->
            <path d="M 35,90 C 80,85 150,70 216,60 C 280,50 350,30 396,20" class="target-line" stroke-dasharray="4,4"/>

            <!-- Smooth Main Curve -->
            <path d="M 35,80 C 60,75 75,55 96,50 C 130,42 140,48 156,40 C 180,28 190,15 216,15 C 240,15 250,25 276,10 C 300,-5 320,12 336,5 C 360,-5 380,2 396,-2" class="data-curve" />
            
            <path d="M 35,80 C 60,75 75,55 96,50 C 130,42 140,48 156,40 C 180,28 190,15 216,15 C 240,15 250,25 276,10 C 300,-5 320,12 336,5 C 360,-5 380,2 396,-2 L 396,90 L 35,90 Z" fill="url(#lineGrad)" />

            <!-- Interactive Nodes -->
            <circle cx="35" cy="80" r="4.5" class="data-node" />
            <circle cx="96" cy="50" r="4.5" class="data-node" />
            <circle cx="156" cy="40" r="4.5" class="data-node" />
            <circle cx="216" cy="15" r="4.5" class="data-node" />
            <circle cx="276" cy="10" r="4.5" class="data-node" />
            <circle cx="336" cy="5" r="4.5" class="data-node" />
            <circle cx="396" cy="-2" r="4.5" class="data-node-active" />
          </svg>
        </div>
      </div>

      <!-- Premium Double Bar Chart -->
      <div class="bento-panel premium-chart-card">
        <div class="chart-header">
          <div style="flex:1;">
            <h2><BarChart size={16} /> Monthly Hires vs Departures</h2>
            <div class="chart-kpi">
               <span class="legend-item"><span class="pip" style="background:var(--accent);"></span> Hires</span>
               <span class="legend-item"><span class="pip" style="background:#f43f5e;"></span> Departures</span>
            </div>
          </div>
        </div>
        <div class="chart-body">
          <svg viewBox="0 0 300 120" class="premium-svg-chart">
            <!-- Y Axis -->
            <text x="0" y="14" class="axis-label">60</text>
            <line x1="18" y1="10" x2="300" y2="10" class="grid-line" />
            <text x="0" y="54" class="axis-label">30</text>
            <line x1="18" y1="50" x2="300" y2="50" class="grid-line" />
            <text x="0" y="94" class="axis-label">0</text>
            <line x1="18" y1="90" x2="300" y2="90" class="grid-line-solid" />
            
            {#each chartBars as bar}
              <g class="bar-group">
                <!-- Hover track area -->
                <rect x="{bar.x - 6}" y="0" width="24" height="90" fill="transparent" class="bar-hover-track" rx="4"/>
                
                <rect x="{bar.x}" y="{90 - bar.ht}" width="6" height="{bar.ht}" rx="3" fill="var(--accent)" class="svg-bar" />
                <rect x="{bar.x + 8}" y="{90 - bar.ht2}" width="6" height="{bar.ht2}" rx="3" fill="#f43f5e" class="svg-bar anim-delay" />
                
                <text x="{bar.x + 4}" y="110" class="axis-label" text-anchor="middle">{bar.label}</text>
              </g>
            {/each}
          </svg>
        </div>
      </div>

      <!-- Premium SVG Donut Dasharray Chart -->
      <div class="bento-panel premium-chart-card">
        <div class="chart-header">
          <div style="flex:1;">
            <h2><PieChart size={16} /> Global Workforce Distribution</h2>
          </div>
        </div>
        <div class="chart-body donut-wrapper">
           <div class="donut-svg-cont">
              <!-- Pure SVG Donut -->
              <svg viewBox="0 0 36 36" class="premium-svg-donut">
                <!-- Background ring -->
                <circle cx="18" cy="18" r="15.9155" fill="none" class="donut-bg" stroke-width="3" />
                
                <!-- Segments -->
                <!-- 0-43% Engineering (+2% gap) -->
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="41 59" stroke-dashoffset="25" class="donut-segment"/>
                
                <!-- 45-70% Sales (25% size, offset is 100 - start = 100 - 45 = 55 But starting offset for 0 is 25, so +25) -->
                <!-- Math for stroke-dashoffset matching real degrees is tricky without JS, using precalculated offsets for perfection: 
                     Start at 45. Length 25. Offset = 25 - 45 = -20 -->
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#10b981" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="23 77" stroke-dashoffset="-18" class="donut-segment"/>
                
                <!-- 70-88% Marketing (18% size. Offset = 25 - 70 = -45) -->
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="16 84" stroke-dashoffset="-43" class="donut-segment"/>
                
                <!-- 88-100% G&A (12% size. Offset = 25 - 88 = -63) -->
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#8b5cf6" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="10 90" stroke-dashoffset="-61" class="donut-segment"/>
              </svg>
              <!-- Center Metric -->
              <div class="donut-center">
                <span class="donut-lbl">Total</span>
                <span class="donut-val">1.2K</span>
              </div>
           </div>
           
           <!-- Hoverable Legend -->
           <div class="donut-legend">
             {#each [{l:'Engineering', p:'43%', c:'#2563eb'},{l:'Sales & Ops', p:'25%', c:'#10b981'},{l:'Marketing', p:'18%', c:'#f59e0b'},{l:'G&A', p:'12%', c:'#8b5cf6'}] as leg}
               <div class="legend-row interactive-row">
                 <div style="display:flex; align-items:center; gap:8px;">
                   <span class="pip" style="background:{leg.c};"></span><span class="leg-lbl">{leg.l}</span>
                 </div>
                 <span class="leg-val">{leg.p}</span>
               </div>
             {/each}
           </div>
        </div>
      </div>

    </div>

    <!-- MAIN GRID SPLIT -->
    
    <div class="bento-col span-8 gap-y">
      
      <div class="bento-panel" style="overflow:visible;">
         <div class="panel-header tabs-header">
           <div class="tabs">
             <button class="tab {activeTab === 'action-hub' ? 'active' : ''}" onclick={() => activeTab = 'action-hub'}><Activity size={16} /> My Action Hub</button>
             <button class="tab {activeTab === 'team-insights' ? 'active' : ''}" onclick={() => activeTab = 'team-insights'}><Users size={16} /> Team Insights</button>
           </div>
           {#if activeTab === 'action-hub'}
             <span class="pill-badge warning">2 Urgent</span>
           {/if}
         </div>
         
         <div class="tab-content" style="position:relative; min-height: 250px;">
           {#if activeTab === 'action-hub'}
             <div class="inbox-list" in:fade={{duration: 200}}>
               {#each inboxPersonal as task}
                 <div class="inbox-item interactive-row">
                   <div style="display:flex; gap:16px; align-items:center;">
                     <div class="inbox-icon {task.urgent ? 'urgent-bg' : ''}"><task.icon size={18} /></div>
                     <div><h4 class="inbox-title">{task.title}</h4><p class="inbox-desc">{task.context}</p></div>
                   </div>
                   <div class="inbox-meta"><span>{task.time}</span><button class="btn btn-outline" style="font-size:12px; padding:4px 12px; min-width:70px;">Action</button></div>
                 </div>
               {/each}
             </div>
           {/if}

           {#if activeTab === 'team-insights'}
             <div class="inbox-list" in:fade={{duration: 200}}>
               {#each inboxTeam as pt}
                 <div class="inbox-item interactive-row">
                   <div style="display:flex; gap:16px; align-items:center;">
                     <div class="inbox-icon {pt.urgent ? 'urgent-bg' : ''}"><pt.icon size={18} /></div>
                     <div><h4 class="inbox-title">{pt.title}</h4><p class="inbox-desc">{pt.context}</p></div>
                   </div>
                   <div class="inbox-meta"><span>{pt.time}</span><button class="btn btn-ghost" style="font-size:12px; padding:4px 12px;">Review Escalation</button></div>
                 </div>
               {/each}
             </div>
           {/if}
         </div>
         <div class="panel-footer"><a href="/hris">Explore All Tickets <ChevronRight size={14} /></a></div>
      </div>

      <div class="metrics-grid">
         {#each hrMetrics as metric}
           <div class="bento-panel metric-card interactive-hover-up">
              <div class="metric-top"><div class="metric-icon" style="color:{metric.color}; background:{metric.color}15;"><metric.icon size={18} /></div></div>
              <div class="metric-val">{metric.value}</div>
              <div class="metric-label">{metric.label}</div>
              <div class="metric-desc">{metric.desc}</div>
              <div class="metric-hidden-info"><button class="btn btn-primary" style="font-size:11px; padding:4px 10px; width:100%; border-radius:6px; margin-top:8px;">View Detailed Report</button></div>
           </div>
         {/each}
      </div>

      <div class="bento-panel">
         <div class="panel-header" style="background:#f8fafc;">
           <h2 style="display:flex; align-items:center; gap:8px;"><PieChart size={18} color="var(--accent)" /> Deep Enterprise Data</h2>
         </div>
         <div class="accordion-container">
           {#each deepInsights as acc, index}
             <div class="accordion-item {openAccordion === index ? 'is-open' : ''}">
               <button class="accordion-header" onclick={() => toggleAccordion(index)}>
                 <div style="display:flex; align-items:center; gap:12px;"><acc.icon size={18} color={acc.color} /><span style="font-weight:600; font-size:14px; color:var(--ink);">{acc.title}</span></div>
                 <ChevronDown size={18} color="var(--ink-muted)" style="transition: transform 0.3s; transform: rotate({openAccordion === index ? 180 : 0}deg);" />
               </button>
               {#if openAccordion === index}
                 <div transition:slide={{ duration: 250 }} class="accordion-body">
                   <div style="padding: 0 24px 24px 24px; display:flex; flex-direction:column; gap:20px;">
                     {#each acc.content as row}
                       <div>
                         <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                           <span style="font-size:13px; font-weight:600; color:var(--ink);">{row.label}</span><span style="font-size:12px; font-weight:600; color:{row.barColor};">{row.status}</span>
                         </div>
                         <div style="height:6px; background:var(--surface); border:1px solid var(--border); border-radius:3px; overflow:hidden;">
                           <div style="height:100%; width:{row.progress}%; background:{row.barColor}; border-radius: 0 3px 3px 0; transition: width 0.6s;"></div>
                         </div>
                       </div>
                     {/each}
                   </div>
                 </div>
               {/if}
             </div>
           {/each}
         </div>
      </div>
    </div>

    <!-- RIGHT SIDE: 4 cols -->
    <div class="bento-col span-4 gap-y">
      
      <div class="bento-panel">
         <div class="panel-header"><h2 style="display:flex; align-items:center; gap:8px;"><Plus size={18} color="var(--accent)" /> Admin Quick Actions</h2></div>
         <div class="quick-actions-grid">
           {#each quickActions as action}
             <button class="quick-btn interactive-scale" style="--btn-color: {action.bg}"><action.icon size={18} /><span>{action.label}</span></button>
           {/each}
         </div>
      </div>

      <div class="bento-panel bg-dark alert-card">
         <div style="display:flex; gap:16px; align-items:flex-start;">
           <AlertTriangle size={24} color="#f59e0b" class="pulse-anim" />
           <div>
             <h3 style="color:white; font-size:14px; margin-bottom:4px;">Audit Required</h3>
             <p style="color:rgba(255,255,255,0.7); font-size:12px; line-height:1.5; margin-bottom:16px;">3 I-9 verifications and 1 Compliance Policy missing signatures.</p>
             <button class="btn interactive-highlight" style="font-size:12px; padding:6px 14px; border:none; background:var(--white); color:var(--ink); border-radius:6px; font-weight:600;">Resolve Audits Now</button>
           </div>
         </div>
      </div>

      <div class="bento-panel">
         <div class="panel-header"><h2 style="display:flex; align-items:center; gap:8px;"><MonitorPlay size={18} color="var(--accent)" /> Organization Pulse</h2></div>
         <div style="padding:16px 24px;">
           <p style="font-size:11px; font-weight:600; color:var(--ink-muted); text-transform:uppercase; margin-bottom:16px; letter-spacing:0.05em;">Key Personnel Live Setup</p>
           {#each teamPulse as person}
             <div class="interactive-row" style="display:flex; gap:12px; align-items:center; margin-bottom:16px; border-bottom:1px solid var(--border); padding-bottom:16px;">
                <div style="width:36px; height:36px; border-radius:10px; background:{person.color}15; color:{person.color}; display:flex; align-items:center; justify-content:center;"><person.icon size={16} /></div>
                <div style="flex:1;"><div style="font-size:13px; font-weight:600; color:var(--ink);">{person.name}</div><div style="font-size:11px; color:var(--ink-soft);">{person.role}</div></div>
                <span class="status-pill" style="color:{person.color}; background:{person.color}10;">{person.status}</span>
             </div>
           {/each}
         </div>
      </div>

    </div>
  </div>
</div>

<style>
  /* Base Architecture */
  .mega-wrapper { min-height: 100vh; background: #f4f5f7; font-family: 'DM Sans', sans-serif; padding-bottom: 80px; }
  .bento-container { max-width: 1540px; margin: 0 auto; padding: 32px; display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px; }
  .bento-panel { background: var(--white); border: 1px solid var(--border); border-radius: 16px; box-shadow: 0 2px 6px rgba(0,0,0,0.02); display: flex; flex-direction: column; overflow: hidden;}
  .bg-dark { background: var(--ink); border: none; padding: 24px; }
  .col-span-12 { grid-column: span 12; }
  .bento-col.span-8 { grid-column: span 8; }
  .bento-col.span-4 { grid-column: span 4; }
  .gap-y { display: flex; flex-direction: column; gap: 24px; }
  .panel-header { padding: 20px 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
  .panel-header h2 { font-size: 15px; font-weight: 600; color: var(--ink); margin: 0; color:var(--ink); }

  /* Premium SVG Charts Components */
  .premium-chart-card { transition: box-shadow 0.3s; }
  .premium-chart-card:hover { box-shadow: 0 8px 24px rgba(0,0,0,0.06); }
  .chart-header { padding: 24px 24px 12px; display: flex; justify-content: space-between; align-items: flex-start; }
  .chart-header h2 { font-size: 14px; font-weight: 600; color: var(--ink-soft); display: flex; align-items: center; gap: 8px; margin: 0 0 16px 0; }
  .chart-kpi { display: flex; align-items: center; gap: 16px; }
  .chart-kpi .val { font-size: 32px; font-weight: 700; color: var(--ink); font-family: 'Instrument Serif', serif; line-height: 1; }
  .chart-kpi .trend { font-size: 13px; font-weight: 600; padding: 4px 8px; border-radius: 6px; }
  .chart-kpi .trend.pos { background: #ecfdf5; color: #10b981; }
  .chart-body { padding: 0 24px 24px; }
  
  .premium-svg-chart { width: 100%; height: 160px; overflow: visible; }
  .axis-label { font-size: 10px; fill: var(--ink-muted); font-weight: 600; font-family: 'DM Sans', sans-serif; }
  .grid-line { stroke: var(--border); stroke-width: 1; stroke-dasharray: 4,4; }
  .grid-line-solid { stroke: var(--border); stroke-width: 1; }
  
  .data-curve { fill: none; stroke: var(--accent); stroke-width: 2.5; stroke-linecap: round; filter: drop-shadow(0 4px 6px rgba(37,99,235,0.2)); }
  .target-line { fill: none; stroke: #94a3b8; stroke-width: 1.5; }
  .data-node { fill: var(--white); stroke: var(--accent); stroke-width: 2; transition: r 0.2s, stroke-width 0.2s; cursor: pointer; }
  .data-node:hover { r: 6; stroke-width: 3; }
  .data-node-active { fill: var(--accent); stroke: var(--white); stroke-width: 2; r: 5; box-shadow: 0 0 0 4px rgba(37,99,235,0.2); }
  
  .bar-group { cursor: pointer; }
  .bar-hover-track { transition: fill 0.2s; }
  .bar-group:hover .bar-hover-track { fill: #f8fafc; }
  .svg-bar { transition: y 0.5s cubic-bezier(0.4, 0, 0.2, 1), height 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
  
  .premium-svg-donut { transform: rotate(-90deg); filter: drop-shadow(0 4px 8px rgba(0,0,0,0.06)); width: 100%; height: 100%; }
  .donut-bg { stroke: #f1f5f9; }
  .donut-segment { transition: stroke-width 0.2s, filter 0.2s; cursor: pointer; }
  .donut-segment:hover { stroke-width: 4.5; filter: drop-shadow(0 0 4px rgba(0,0,0,0.2)); }
  .donut-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .donut-lbl { font-size: 11px; font-weight: 600; color: var(--ink-muted); text-transform: uppercase; letter-spacing: 0.05em; }
  .donut-val { font-size: 24px; font-weight: 700; color: var(--ink); font-family: 'Instrument Serif', serif; line-height: 1.1; }
  
  .donut-legend { flex: 1; display: flex; flex-direction: column; gap: 12px; }
  .legend-item { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; color: var(--ink-soft); }
  .pip { width: 8px; height: 8px; border-radius: 2px; }
  .leg-lbl { font-size: 12px; font-weight: 500; color: var(--ink-soft); }
  .leg-val { font-size: 12px; font-weight: 700; color: var(--ink); margin-left: auto; }

  /* Misc Standard UI */
  .command-bar { background: var(--white); padding: 16px 32px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 50; }
  .search-container { display: flex; align-items: center; background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 8px 16px; width: 540px; transition: box-shadow 0.2s, border-color 0.2s; }
  .search-container:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
  .search-icon { color: var(--ink-muted); margin-right: 12px; }
  .search-container input { flex: 1; border: none; background: transparent; font-family: 'DM Sans', sans-serif; font-size: 14px; outline: none; color: var(--ink); }
  .kbd-shortcut { font-size: 11px; background: var(--white); border: 1px solid var(--border); padding: 2px 6px; border-radius: 4px; color: var(--ink-muted); font-weight: 600; }
  .top-actions { display: flex; gap: 16px; }
  .icon-btn { background: transparent; border: none; cursor: pointer; color: var(--ink-soft); position: relative; padding: 4px; transition: color 0.2s; }
  .icon-btn:hover { color: var(--ink); }
  .badge { position: absolute; top: 4px; right: 4px; width: 8px; height: 8px; background: #ef4444; border-radius: 50%; border: 2px solid var(--white); }
  
  .ticker { background: var(--white); padding: 12px 32px; border-bottom: 1px solid var(--border); font-size: 13px; color: var(--ink-soft); display: flex; box-shadow: 0 1px 2px rgba(0,0,0,0.01); }
  .ticker-content { display: flex; align-items: center; gap: 12px; }
  .ticker-pill { font-size: 10px; font-weight: 700; background: var(--accent); color: white; padding: 2px 6px; border-radius: 4px; letter-spacing: 0.05em; animation: flash 3s infinite; }
  @keyframes flash { 0% { opacity: 1; } 50% { opacity: 0.6; } 100% { opacity: 1; } }
  .pulse-anim { animation: flash 2s infinite; }

  /* Tooltips */
  .tooltip-parent { position: relative; }
  .tooltip { position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%) translateY(5px); background: var(--ink); color: white; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: 500; opacity: 0; visibility: hidden; transition: all 0.2s; white-space: nowrap; z-index: 100; }
  .tooltip-parent:hover .tooltip { opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0); }

  /* Tabs & Accordions & Lists */
  .tabs-header { padding: 0 !important; border-bottom: 1px solid var(--border); align-items: flex-end !important; }
  .tabs { display: flex; gap: 0; }
  .tab { background: transparent; border: none; padding: 20px 24px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600; color: var(--ink-muted); cursor: pointer; border-bottom: 2px solid transparent; display: flex; align-items: center; gap: 8px; transition: all 0.2s; outline: none; margin-bottom: -1px; }
  .tab:hover { color: var(--ink-soft); background: #f8fafc; }
  .tab.active { color: var(--accent); border-bottom-color: var(--accent); background: var(--white); }
  .accordion-container { display: flex; flex-direction: column; }
  .accordion-item { border-bottom: 1px solid var(--border); transition: background 0.3s; }
  .accordion-item:last-child { border-bottom: none; }
  .accordion-item.is-open { background: #fafafa; }
  .accordion-header { width: 100%; border: none; background: transparent; padding: 24px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-family: 'DM Sans', sans-serif; outline: none; transition: background 0.2s; }
  .accordion-header:hover { background: #f8fafc; }
  
  .interactive-hover { transition: background 0.2s, transform 0.2s; }
  .interactive-hover:hover { background: #f8fafc; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.04); }
  .interactive-row { transition: background 0.15s, padding-left 0.2s; border-radius: 8px; margin:0 8px; padding: 16px; }
  .interactive-row:hover { background: #f8fafc; padding-left: 20px; }
  .interactive-scale { transition: transform 0.15s, box-shadow 0.15s, border-color 0.15s; }
  .interactive-scale:hover { transform: scale(1.02); box-shadow: 0 8px 16px rgba(0,0,0,0.06); border-color: var(--btn-color); background: var(--white); }
  .interactive-hover-up { transition: transform 0.3s, box-shadow 0.3s; position: relative; overflow: hidden; }
  .interactive-hover-up:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.08); z-index: 2; }
  .metric-hidden-info { height: 0; opacity: 0; overflow: hidden; transition: all 0.3s; }
  .interactive-hover-up:hover .metric-hidden-info { height: 35px; opacity: 1; margin-top: 12px; border-top: 1px solid var(--border); padding-top: 8px; }

  /* Grid details */
  .launchpad-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 16px; padding: 24px; }
  .launchpad-card { display: flex; align-items: center; gap: 12px; text-decoration: none; padding: 12px 16px; border: 1px solid transparent; }
  .launch-icon { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .launch-text h3 { font-size: 13px; font-weight: 600; color: var(--ink); margin: 0 0 2px 0; }
  .launch-text p { font-size: 11px; color: var(--ink-muted); margin: 0; }
  
  .inbox-list { display: flex; flex-direction: column; padding:8px 0; }
  .inbox-item { border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
  .inbox-item:last-child { border-bottom: none; }
  .inbox-icon { width: 36px; height: 36px; border-radius: 10px; background: var(--surface); color: var(--ink-muted); display: flex; align-items: center; justify-content: center; }
  .inbox-icon.urgent-bg { background: #fee2e2; color: #ef4444; }
  .inbox-title { font-size: 14px; font-weight: 600; color: var(--ink); margin: 0 0 4px 0; }
  .inbox-desc { font-size: 12px; color: var(--ink-soft); margin: 0; }
  .inbox-meta { text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
  .inbox-meta span { font-size: 11px; color: var(--ink-muted); }
  .panel-footer { padding: 16px 24px; border-top: 1px solid var(--border); background: #f8fafc; text-align: center; }
  .panel-footer a { color: var(--ink-soft); font-size: 13px; font-weight: 500; text-decoration: none; display: flex; align-items: center; justify-content: center; gap: 6px; transition: color 0.15s; }
  
  .metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .metric-card { padding: 24px; }
  .metric-top { margin-bottom: 16px; }
  .metric-icon { width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
  .metric-val { font-size: 32px; font-weight: 600; color: var(--ink); line-height: 1; margin-bottom: 8px; font-family: 'Instrument Serif', serif; }
  .metric-label { font-size: 13px; font-weight: 600; color: var(--ink-soft); margin-bottom: 4px; }
  .metric-desc { font-size: 12px; color: var(--ink-muted); }
  
  .visual-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .command-bar-brand { display: flex; align-items: center; gap: 24px; width: 100%; flex: 1; }
  .donut-wrapper { display:flex; align-items:center; gap:32px; padding: 8px 24px 24px; }
  .donut-svg-cont { position:relative; width:130px; height:130px; flex-shrink:0; }

  .quick-actions-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; padding: 24px; }
  .quick-btn { background: var(--surface); border: 1px solid var(--border); padding: 16px; border-radius: 12px; font-family: "DM Sans", sans-serif; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; cursor: pointer; color: var(--ink); }
  .quick-btn svg { color: var(--btn-color); }
  .quick-btn span { font-size: 13px; font-weight: 600; }
  .status-pill { font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 6px; }

  @media (max-width: 1400px) { .launchpad-grid { grid-template-columns: repeat(5, 1fr); } }
  @media (max-width: 1200px) { 
    .metrics-grid { grid-template-columns: repeat(2, 1fr); } 
    .visual-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 1024px) { 
    .bento-container { grid-template-columns: 1fr; } 
    .bento-col.span-8, .bento-col.span-4 { grid-column: span 1; } 
    .visual-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 768px) {
    .launchpad-grid { grid-template-columns: repeat(2, 1fr); }
    .metrics-grid { grid-template-columns: 1fr; }
    .command-bar { flex-direction: column; gap: 16px; padding: 16px; align-items: flex-start; }
    .command-bar-brand { flex-direction: column; align-items: flex-start; gap: 12px; }
    .search-container { width: 100%; }
    .ticker-content { flex-direction: column; align-items: flex-start; gap: 8px; }
    .quick-actions-grid { grid-template-columns: 1fr; }
    .donut-wrapper { flex-direction: column; align-items: flex-start; gap: 16px; }
  }
</style>
