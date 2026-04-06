<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { 
    Key, Fingerprint, Database, Mail, GitBranch, 
    MessageSquare, MonitorSmartphone, Shield, CheckCircle2, 
    Clock, RefreshCcw, Lock
  } from 'lucide-svelte';

  const accounts = [
    { title: 'Google Workspace', icon: Mail, type: 'Core Communication', email: 'alice.chen@employpath.inc', status: 'Provisioned', color: 'text-amber-500' },
    { title: 'Slack Enterprise Grid', icon: MessageSquare, type: 'Core Communication', email: 'alice.chen@employpath.inc', status: 'Provisioned', color: 'text-rose-500' },
    { title: 'GitHub Enterprise Copilot', icon: GitBranch, type: 'Engineering Group', handle: '@employpath-alice', status: 'Provisioned', color: 'text-slate-800' },
    { title: 'AWS IAM Console', icon: Database, type: 'Engineering Group', id: 'IAM-AC-892', status: 'Awaiting Auth', color: 'text-orange-500' },
    { title: 'Corporate VPN Access', icon: Shield, type: 'Security & Auth', id: 'EP-VPN-G2', status: 'Processing', color: 'text-blue-500' }
  ];
</script>

<svelte:head>
  <title>Identity Access  EmployPath</title>
</svelte:head>

<PageHeader 
  title="Okta / SSO Access Configuration" 
  subtitle="Role-based permission synchronization mapping new hires to designated downstream SaaS environments natively."
  icon={Key}
  color="teal"
  breadcrumb={[
    { label: 'Onboarding', href: '/onboarding' },
    { label: 'Access Setup', href: '/onboarding/access' }
  ]}
  primaryAction={{ label: 'Run Sync Check' }}
/>

<div class="px-6 lg:px-8 py-8 max-w-5xl mx-auto space-y-8 pb-32">
  
  <div class="bg-indigo-600 rounded-3xl p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 mb-6">
     <div class="absolute -left-20 -bottom-20 w-64 h-64 bg-indigo-500/50 rounded-full blur-[80px]"></div>
     <div class="absolute right-0 top-0 w-80 h-full bg-gradient-to-l from-indigo-800/40 to-transparent"></div>
     
     <div class="relative z-10 flex items-center gap-6">
        <div class="w-20 h-20 bg-white/10 rounded-[1.5rem] flex items-center justify-center border border-white/20 backdrop-blur-md shadow-inner text-white">
          <Fingerprint size={36} strokeWidth={1.5}/>
        </div>
        <div>
           <div class="flex items-center gap-3 mb-1">
             <h3 class="font-extrabold text-white text-2xl tracking-tight">Active Directory Link</h3>
             <span class="bg-indigo-500/50 text-indigo-100 border border-indigo-400/50 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-widest">Federated</span>
           </div>
           <p class="text-indigo-200 text-sm font-medium">SSO Single Sign-On mapping is resolving credentials across 14 platforms.</p>
        </div>
     </div>
     
     <div class="relative z-10 flex flex-col items-center md:items-end">
        <p class="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-2">Sync Status</p>
        <div class="flex items-center gap-2 text-indigo-100 font-bold bg-indigo-700/50 border border-indigo-500 px-4 py-2 rounded-xl">
           <RefreshCcw size={16} class="animate-spin-slow"/> 85% Concluded
        </div>
     </div>
  </div>

  <h3 class="text-lg font-extrabold text-slate-800 border-b border-slate-100 pb-4">Provisioned Licenses</h3>

  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each accounts as account}
      {@const Icon = account.icon}
      <div class="bg-white border rounded-3xl p-6 shadow-sm flex flex-col h-full {account.status === 'Provisioned' ? 'border-slate-200' : 'border-slate-200 opacity-90'}">
         
         <div class="flex items-center justify-between mb-6">
            <div class="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center shadow-sm shrink-0 {account.color}">
              <Icon size={24}/>
            </div>
            {#if account.status === 'Provisioned'}
              <span class="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-700 px-2.5 py-1.5 rounded-lg border border-emerald-100">
                <CheckCircle2 size={12}/> Live
              </span>
            {:else if account.status === 'Processing'}
              <span class="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-blue-50 text-blue-700 px-2.5 py-1.5 rounded-lg border border-blue-100">
                <Clock size={12}/> Linking
              </span>
            {:else}
              <span class="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-amber-50 text-amber-700 px-2.5 py-1.5 rounded-lg border border-amber-100">
                <Lock size={12}/> Auth Req
              </span>
            {/if}
         </div>

         <div class="flex-1">
            <h4 class="font-extrabold text-slate-900 text-base mb-1 leading-tight">{account.title}</h4>
            <p class="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4">{account.type}</p>
         </div>

         <div class="pt-4 border-t border-slate-100 mt-2 bg-slate-50 -mx-6 -mb-6 px-6 py-4 rounded-b-3xl">
            <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Provisioned Identity</p>
            <p class="text-xs font-bold text-slate-800 truncate select-all">{account.email || account.handle || account.id}</p>
         </div>

      </div>
    {/each}

    <!-- Add manually -->
    <div class="border-2 border-dashed border-slate-300 rounded-3xl p-6 flex flex-col items-center justify-center h-full min-h-[220px] bg-slate-50/50 hover:bg-slate-50 hover:border-teal-300 transition-all cursor-pointer group">
       <div class="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400 mb-3 shadow-sm group-hover:bg-teal-50 group-hover:text-teal-600 group-hover:border-teal-100 transition-colors">
         <MonitorSmartphone size={24}/>
       </div>
       <p class="font-bold text-slate-600 text-sm">Assign Custom SaaS Tool</p>
       <p class="text-xs font-medium text-slate-400 mt-1">Bind generic keys</p>
    </div>
  </div>

</div>
