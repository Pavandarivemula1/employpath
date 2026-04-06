<script lang="ts">
  import {
    Plug, CheckCircle, XCircle, RefreshCcw, Key,
    Code2, Webhook, Zap, Settings, Plus, Copy, Eye, EyeOff
  } from 'lucide-svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';

  let integrations = $state([
    { id:'slack',      name:'Slack',           cat:'Communication',  icon:'', connected:true,  events:['Leave approvals','Payroll alerts','New hires'],     status:'Active'  },
    { id:'quickbooks', name:'QuickBooks',      cat:'Accounting',     icon:'', connected:true,  events:['Payroll sync','Expense export','Invoice creation'], status:'Active'  },
    { id:'teams',      name:'Microsoft Teams', cat:'Communication',  icon:'', connected:false, events:['Leave notifications','Onboarding tasks'],          status:'Pending' },
    { id:'sap',        name:'SAP ERP',         cat:'ERP',            icon:'', connected:false, events:['Employee sync','Financial data'],                   status:'Pending' },
    { id:'biometric',  name:'IDEMIA Biometrics',cat:'Attendance',    icon:'', connected:true,  events:['Check-in events','Fingerprint sync'],              status:'Active'  },
    { id:'stripe',     name:'Stripe Payouts',  cat:'Banking',        icon:'', connected:true,  events:['Salary disbursements','Reimbursements'],           status:'Active'  },
    { id:'workday',    name:'Workday',         cat:'HRIS',           icon:'', connected:false, events:['Employee data sync','Compensation sync'],          status:'Pending' },
    { id:'bamboohr',   name:'BambooHR',        cat:'HRIS',           icon:'', connected:false, events:['Profile import','PTO sync'],                       status:'Pending' },
    { id:'github',     name:'GitHub',          cat:'DevTools',       icon:'', connected:true,  events:['Dev activity tracking','Peer metrics'],            status:'Active'  },
  ]);

  function toggle(id: string) {
    const item = integrations.find(i => i.id === id);
    if (item) {
      item.connected = !item.connected;
      item.status = item.connected ? 'Active' : 'Pending';
    }
  }

  const webhooks = $state([
    { name:'Payroll Completed Hook',  url:'https://hooks.company.com/payroll',   status:'Active',  events:8,  last:'2 min ago' },
    { name:'New Hire Trigger',        url:'https://hooks.company.com/onboarding',status:'Active',  events:3,  last:'1 day ago' },
    { name:'Leave Approval Notify',   url:'https://hooks.company.com/leave',     status:'Active',  events:22, last:'5 min ago' },
    { name:'Compliance Alert Webhook',url:'https://hooks.company.com/compliance',status:'Pending', events:0,  last:'Never'     },
  ]);

  let apiKeys = $state([
    { name:'Production API Key',  key:'ep_live_****************************a4f2', scope:'Full Access',   created:'Jan 2026', visible: false },
    { name:'Staging API Key',     key:'ep_test_****************************c8b1', scope:'Read Only',     created:'Feb 2026', visible: false },
    { name:'Webhook Secret',      key:'whsec_****************************7d9e',  scope:'Webhook Only',  created:'Mar 2026', visible: false },
  ]);

  function toggleKeyVisibility(i: number) {
    apiKeys[i].visible = !apiKeys[i].visible;
  }

  const activeCount = $derived(integrations.filter(i => i.connected).length);
</script>

<svelte:head>
  <title>API & Integrations  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="API & Integrations Platform"
    subtitle="Connect EmployPath with your tech stack  accounting, ERP, communication, and more"
    icon={Plug}
    color="indigo"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Integrations', href: '/integrations' }]}
    primaryAction={{ label: '+ Add Integration' }}
    secondaryAction={{ label: 'API Docs' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- Summary Bar -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each [
        { label:'Connected Apps',  value: `${activeCount}`,     icon: Plug,    color:'bg-indigo-100 text-indigo-600' },
        { label:'API Calls (MTD)', value: '2.4M',               icon: Code2,   color:'bg-blue-100 text-blue-600'    },
        { label:'Active Webhooks', value: `${webhooks.filter(w => w.status === 'Active').length}`, icon: Webhook, color:'bg-teal-100 text-teal-600' },
        { label:'Avg Latency',     value: '48ms',               icon: Zap,     color:'bg-amber-100 text-amber-600'  },
      ] as s}
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl {s.color} flex items-center justify-center flex-shrink-0">
            <s.icon size={18} />
          </div>
          <div>
            <p class="text-xl font-bold text-slate-800">{s.value}</p>
            <p class="text-xs text-slate-500">{s.label}</p>
          </div>
        </div>
      {/each}
    </div>

    <!-- Integration Cards -->
    <div class="mb-6">
      <h2 class="font-semibold text-slate-800 mb-4">Available Integrations</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {#each integrations as itg}
          <div class="bg-white rounded-2xl border {itg.connected ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-200'} shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-all duration-200">
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-3">
                <span class="text-2xl leading-none">{itg.icon}</span>
                <div>
                  <p class="font-bold text-slate-800">{itg.name}</p>
                  <span class="text-[11px] font-semibold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">{itg.cat}</span>
                </div>
              </div>
              <button
                onclick={() => toggle(itg.id)}
                aria-label="{itg.connected ? 'Disconnect' : 'Connect'} {itg.name}"
                class="relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0
                  {itg.connected ? 'bg-indigo-600' : 'bg-slate-200'}"
              >
                <span class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200
                  {itg.connected ? 'translate-x-5' : 'translate-x-0'}"></span>
              </button>
            </div>
            <div class="flex flex-wrap gap-1">
              {#each itg.events as ev}
                <span class="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{ev}</span>
              {/each}
            </div>
            <div class="flex items-center justify-between pt-1 border-t border-slate-100">
              <StatusBadge status={itg.status} />
              <button class="text-xs text-indigo-600 hover:text-indigo-500 font-medium transition-colors flex items-center gap-1">
                <Settings size={12} /> Configure
              </button>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Webhooks -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-semibold text-slate-800 flex items-center gap-2"><Webhook size={16} class="text-indigo-600" /> Webhooks</h2>
          <button class="flex items-center gap-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-xl transition-colors shadow-sm">
            <Plus size={12} /> Add Webhook
          </button>
        </div>
        <div class="flex flex-col gap-2.5">
          {#each webhooks as wh}
            <div class="p-3.5 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/20 transition-all">
              <div class="flex items-center justify-between mb-1">
                <p class="text-sm font-semibold text-slate-800">{wh.name}</p>
                <StatusBadge status={wh.status} />
              </div>
              <p class="text-[11px] text-slate-400 font-mono truncate mb-1.5">{wh.url}</p>
              <div class="flex items-center gap-3 text-[11px] text-slate-400">
                <span>{wh.events} dispatches</span>
                <span>Last: {wh.last}</span>
                <button class="ml-auto text-indigo-600 hover:text-indigo-500 font-semibold transition-colors">Test</button>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- API Keys -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-semibold text-slate-800 flex items-center gap-2"><Key size={16} class="text-indigo-600" /> API Keys</h2>
          <button class="flex items-center gap-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-xl transition-colors shadow-sm">
            <Plus size={12} /> Generate Key
          </button>
        </div>
        <div class="flex flex-col gap-3">
          {#each apiKeys as key, i}
            <div class="p-4 rounded-xl border border-slate-100 bg-slate-50">
              <div class="flex items-center justify-between mb-1">
                <p class="text-sm font-semibold text-slate-800">{key.name}</p>
                <span class="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">{key.scope}</span>
              </div>
              <div class="flex items-center gap-2 mt-2">
                <code class="flex-1 text-xs font-mono text-slate-600 bg-slate-200 rounded px-2.5 py-1.5 truncate">
                  {key.visible ? key.key.replace(/\*+/, 'sk_live_' + '1234567890abcdef') : key.key}
                </code>
                <button onclick={() => toggleKeyVisibility(i)} class="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                  {#if key.visible}<EyeOff size={14} />{:else}<Eye size={14} />{/if}
                </button>
                <button class="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all" title="Copy">
                  <Copy size={14} />
                </button>
              </div>
              <p class="text-[10px] text-slate-400 mt-1.5">Created {key.created}</p>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</div>
