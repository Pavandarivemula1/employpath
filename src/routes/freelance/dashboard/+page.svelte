<script lang="ts">
  import { TrendingUp, Briefcase, Users, DollarSign, Clock, Star, Activity } from 'lucide-svelte';

  const stats = [
    { label: 'Active Projects',     val: '24',      delta: '+3 this week',   up: true,  icon: Briefcase,   color: '#7c3aed' },
    { label: 'Active Freelancers',  val: '61',      delta: '+8 new hires',   up: true,  icon: Users,       color: '#0d9488' },
    { label: 'Total Spend (Apr)',   val: '₹18.4L',  delta: '+12% vs Mar',    up: true,  icon: DollarSign,  color: '#2563eb' },
    { label: 'Avg. Delivery Time',  val: '6.2 days',delta: '-0.4 days',      up: true,  icon: Clock,       color: '#d97706' },
    { label: 'Marketplace Rating',  val: '4.7★',    delta: '+0.1 vs last q', up: true,  icon: Star,        color: '#f59e0b' },
    { label: 'Project Success Rate',val: '94%',     delta: '+2% vs Mar',     up: true,  icon: TrendingUp,  color: '#10b981' },
  ];

  const recentProjects = [
    { name: 'E-Commerce Platform Revamp',    freelancer: 'Priya Nair',       budget: '₹2,40,000', status: 'In Progress',  due: 'Apr 18' },
    { name: 'Mobile App UI/UX Design',       freelancer: 'Arjun Mehta',      budget: '₹95,000',   status: 'Review',       due: 'Apr 10' },
    { name: 'AI Chatbot Integration',        freelancer: 'Sarah Kim',         budget: '₹3,80,000', status: 'In Progress',  due: 'Apr 25' },
    { name: 'Data Pipeline Architecture',    freelancer: 'Rohan Sharma',      budget: '₹1,60,000', status: 'Milestone Due',due: 'Apr 8'  },
    { name: 'Brand Identity Design System',  freelancer: 'Lucía García',      budget: '₹72,000',   status: 'Completed',    due: 'Apr 4'  },
  ];

  const statusColor: Record<string, string> = {
    'In Progress':   '#2563eb',
    'Review':        '#d97706',
    'Milestone Due': '#ef4444',
    'Completed':     '#10b981',
  };

  const activity = [
    { text: 'Priya Nair submitted milestone 3 — "Backend API"', time: '2h ago' },
    { text: 'New proposal received for "Cloud Migration"', time: '4h ago' },
    { text: 'Payment of ₹80,000 released to Arjun Mehta', time: 'Yesterday' },
    { text: 'Contract signed with Sarah Kim for AI Chatbot', time: 'Yesterday' },
    { text: 'Dispute resolved for Project #EP-2241', time: '2 days ago' },
  ];
</script>

<svelte:head><title>Marketplace Hub — EmployPath Freelance</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(124,58,237,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;">
    <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancing Marketplace</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Marketplace <em style="color:#7c3aed;">Overview</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Real-time snapshot of your freelance operations — projects, spend, and talent performance</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <!-- Stats grid -->
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:20px;">
    {#each stats as s}
      <div class="mini-card" style="border-radius:var(--r-lg);display:flex;align-items:center;gap:14px;">
        <div style="width:42px;height:42px;border-radius:10px;background:{s.color}18;display:flex;align-items:center;justify-content:center;color:{s.color};flex-shrink:0;">
          <s.icon size={18}/>
        </div>
        <div>
          <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">{s.label}</div>
          <div style="font-size:20px;font-weight:800;color:var(--ink);line-height:1.2;">{s.val}</div>
          <div style="font-size:10px;color:{s.up?'#10b981':'#ef4444'};font-weight:600;">{s.delta}</div>
        </div>
      </div>
    {/each}
  </div>

  <div style="display:grid;grid-template-columns:1fr 320px;gap:20px;">
    <!-- Projects table -->
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title" style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;display:flex;align-items:center;gap:8px;">
        <Briefcase size={15} style="color:#7c3aed;"/> Active Projects
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
        <thead>
          <tr style="border-bottom:1px solid var(--border);">
            {#each ['Project','Freelancer','Budget','Status','Due'] as h}
              <th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>
            {/each}
          </tr>
        </thead>
        <tbody>
          {#each recentProjects as p}
            <tr style="border-bottom:1px solid var(--border);" class="hover-row">
              <td style="padding:12px 10px;font-weight:600;color:var(--ink);">{p.name}</td>
              <td style="padding:12px 10px;color:var(--ink-soft);">{p.freelancer}</td>
              <td style="padding:12px 10px;font-weight:700;color:var(--ink);">{p.budget}</td>
              <td style="padding:12px 10px;">
                <span style="background:{statusColor[p.status]}18;color:{statusColor[p.status]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{p.status}</span>
              </td>
              <td style="padding:12px 10px;color:var(--ink-muted);font-size:11px;">{p.due}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <!-- Recent activity -->
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title" style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;display:flex;align-items:center;gap:8px;">
        <Activity size={15} style="color:#7c3aed;"/> Recent Activity
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        {#each activity as a}
          <div style="padding:10px 12px;background:var(--surface);border-radius:var(--r-sm);border:1px solid var(--border);">
            <div style="font-size:12px;color:var(--ink);line-height:1.4;">{a.text}</div>
            <div style="font-size:10px;color:var(--ink-muted);margin-top:4px;">{a.time}</div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
