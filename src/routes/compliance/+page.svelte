<script lang="ts">
  import {
    ShieldCheck, AlertCircle, FileText, Clock,
    CheckCircle, XCircle, AlertTriangle, Download, RefreshCcw
  } from 'lucide-svelte';
  import MetricCard from '$lib/components/MetricCard.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const metrics = [
    { label: 'Compliance Score',    value: '94%', trend: '+2% this quarter', trendUp: true,  icon: ShieldCheck,    color: 'red'     },
    { label: 'Open Issues',         value: '3',   subtitle: '2 critical, 1 low',             icon: AlertCircle,    color: 'amber'   },
    { label: 'Filings Due (30d)',   value: '7',   subtitle: 'Upcoming deadlines',            icon: FileText,       color: 'blue'    },
    { label: 'Audit Logs Today',    value: '1,482',subtitle: 'Events recorded',             icon: Clock,          color: 'violet'  },
  ];

  const checklistItems = $state([
    { id:1,  category:'Labor Law',    item:'Minimum wage compliance verified',   status:'Completed', priority:'High',   due:'Mar 31, 2026' },
    { id:2,  category:'Tax',          item:'Q1 2026 payroll tax filing',          status:'Completed', priority:'High',   due:'Apr 15, 2026' },
    { id:3,  category:'Labor Law',    item:'I-9 verification for new hires',      status:'Pending',   priority:'High',   due:'Apr 7, 2026'  },
    { id:4,  category:'GDPR',         item:'Annual data processing audit',        status:'Pending',   priority:'Medium', due:'Apr 30, 2026' },
    { id:5,  category:'Tax',          item:'W-2 amendments  3 employees',        status:'Pending',   priority:'Medium', due:'Apr 20, 2026' },
    { id:6,  category:'OSHA',         item:'Workplace safety training renewal',   status:'Overdue',   priority:'High',   due:'Mar 15, 2026' },
    { id:7,  category:'Contract',     item:'NDAs for 5 new contractors',          status:'In Progress',priority:'High',  due:'Apr 10, 2026' },
    { id:8,  category:'Benefits',     item:'ACA reporting to IRS',                status:'Completed', priority:'High',   due:'Mar 31, 2026' },
  ]);

  const priorityColors: Record<string, string> = {
    High:   'bg-red-100 text-red-700',
    Medium: 'bg-amber-100 text-amber-700',
    Low:    'bg-slate-100 text-slate-600',
  };
  const catColors: Record<string, string> = {
    'Labor Law': 'bg-blue-100 text-blue-700',
    'Tax':       'bg-emerald-100 text-emerald-700',
    'GDPR':      'bg-violet-100 text-violet-700',
    'OSHA':      'bg-orange-100 text-orange-700',
    'Contract':  'bg-indigo-100 text-indigo-700',
    'Benefits':  'bg-pink-100 text-pink-700',
  };

  const auditLogs = [
    { action:'Payroll run approved',          user:'Aisha Patel',  timestamp:'2026-04-03 19:42:01', category:'Payroll',  severity:'Info'    },
    { action:'Employee record modified',      user:'Mike Ross',    timestamp:'2026-04-03 18:30:15', category:'HRIS',     severity:'Info'    },
    { action:'Contract signed by contractor', user:'System',       timestamp:'2026-04-03 16:22:44', category:'Contract', severity:'Info'    },
    { action:'Unauthorized access attempt',   user:'Unknown',      timestamp:'2026-04-03 14:05:09', category:'Security', severity:'Critical'},
    { action:'Tax filing submitted',          user:'Aisha Patel',  timestamp:'2026-04-03 11:30:00', category:'Tax',      severity:'Info'    },
    { action:'Leave policy updated',          user:'Mike Ross',    timestamp:'2026-04-02 17:00:00', category:'HR',       severity:'Warning' },
  ];

  const severityColors: Record<string, string> = {
    Info:     'bg-blue-100 text-blue-700',
    Warning:  'bg-amber-100 text-amber-700',
    Critical: 'bg-red-100 text-red-700',
  };

  const upcomingFilings = [
    { filing:'Q2 Estimated Tax',       due:'Jun 15, 2026', agency:'IRS',     status:'Pending'   },
    { filing:'FUTA Deposit',           due:'Apr 30, 2026', agency:'IRS',     status:'Pending'   },
    { filing:'EEO-1 Report',           due:'Jun 1, 2026',  agency:'EEOC',    status:'Pending'   },
    { filing:'State W-2 Amendments',   due:'Apr 20, 2026', agency:'State',   status:'In Progress'},
    { filing:'I-9 New Hire Filing',    due:'Apr 7, 2026',  agency:'USCIS',   status:'Pending'   },
  ];
</script>

<svelte:head>
  <title>Compliance & Legal  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Compliance & Legal Automation"
    subtitle="Labor law, tax filings, audit logs, and contract compliance"
    icon={ShieldCheck}
    color="red"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Compliance', href: '/compliance' }]}
    primaryAction={{ label: 'Run Compliance Check' }}
    secondaryAction={{ label: 'Download Audit Report' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each metrics as m}
        <MetricCard label={m.label} value={m.value} trend={m.trend} trendUp={m.trendUp} icon={m.icon} color={m.color} subtitle={m.subtitle} />
      {/each}
    </div>

    <!-- Critical Alert -->
    <div class="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
      <AlertTriangle size={20} class="text-red-500 flex-shrink-0 mt-0.5" />
      <div class="flex-1">
        <p class="font-semibold text-red-700 text-sm"> Critical: OSHA workplace safety training is overdue by 19 days</p>
        <p class="text-xs text-red-500 mt-0.5">Affects 342 employees. This may expose the company to regulatory risk. Immediate action required.</p>
      </div>
      <button class="text-xs font-semibold text-red-700 bg-red-100 hover:bg-red-200 px-3 py-1.5 rounded-lg transition-colors flex-shrink-0">
        Resolve Now
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- Compliance Checklist -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-semibold text-slate-800">Compliance Checklist</h2>
          <button class="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 border border-slate-200 px-2.5 py-1.5 rounded-lg transition-colors">
            <RefreshCcw size={12} /> Refresh
          </button>
        </div>
        <div class="flex flex-col gap-2.5">
          {#each checklistItems as item}
            <div class="flex items-start gap-3 p-3 rounded-xl border {item.status === 'Overdue' ? 'border-red-200 bg-red-50' : item.status === 'Completed' ? 'border-emerald-100 bg-emerald-50/50' : 'border-slate-100 bg-slate-50'} transition-all">
              <div class="mt-0.5 flex-shrink-0">
                {#if item.status === 'Completed'}
                  <CheckCircle size={16} class="text-emerald-500" />
                {:else if item.status === 'Overdue'}
                  <XCircle size={16} class="text-red-500" />
                {:else}
                  <Clock size={16} class="text-amber-500" />
                {/if}
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium {item.status === 'Completed' ? 'text-slate-400 line-through' : 'text-slate-800'}">{item.item}</p>
                <div class="flex items-center gap-2 mt-1 flex-wrap">
                  <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded {catColors[item.category] ?? 'bg-slate-100 text-slate-600'}">{item.category}</span>
                  <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded {priorityColors[item.priority]}">{item.priority}</span>
                  <span class="text-[10px] text-slate-400">Due: {item.due}</span>
                </div>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Upcoming Filings -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 class="font-semibold text-slate-800 mb-4">Upcoming Government Filings</h2>
        <div class="flex flex-col gap-2.5">
          {#each upcomingFilings as f}
            <div class="flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all">
              <div class="w-9 h-9 rounded-xl bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                <FileText size={16} />
              </div>
              <div class="flex-1">
                <p class="text-sm font-semibold text-slate-800">{f.filing}</p>
                <p class="text-xs text-slate-400">Due {f.due} · {f.agency}</p>
              </div>
              <StatusBadge status={f.status} />
            </div>
          {/each}
        </div>
      </div>
    </div>

    <!-- Audit Log -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-semibold text-slate-800">Audit Log</h2>
        <button class="flex items-center gap-1.5 text-sm text-red-600 font-medium hover:text-red-500 transition-colors">
          <Download size={14} /> Export
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
              {#each ['Action','User','Timestamp','Category','Severity'] as h}
                <th class="text-left px-4 py-3 whitespace-nowrap">{h}</th>
              {/each}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            {#each auditLogs as log}
              <tr class="hover:bg-slate-50 transition-colors {log.severity === 'Critical' ? 'bg-red-50/50' : ''}">
                <td class="px-4 py-3.5 font-medium text-slate-800">{log.action}</td>
                <td class="px-4 py-3.5 text-slate-600">{log.user}</td>
                <td class="px-4 py-3.5 text-slate-400 font-mono text-xs">{log.timestamp}</td>
                <td class="px-4 py-3.5">
                  <span class="text-xs font-semibold px-2 py-0.5 rounded {catColors[log.category] ?? 'bg-slate-100'}">{log.category}</span>
                </td>
                <td class="px-4 py-3.5">
                  <span class="text-xs font-bold px-2.5 py-0.5 rounded-full {severityColors[log.severity]}">{log.severity}</span>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
