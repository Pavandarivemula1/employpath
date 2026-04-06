<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { 
    Workflow, CheckCircle2, Clock, Play, Users, GitBranch, ShieldAlert, Key, Laptop, FileText, CheckSquare, Activity
  } from 'lucide-svelte';

  const automations = [
    { title: 'Provision IT Hardware', owner: 'IT Dept', time: 'T-minus 7 Days', status: 'Triggered', icon: Laptop, color: 'bg-blue-500' },
    { title: 'Generate SaaS Accounts', owner: 'Okta Automator', time: 'T-minus 3 Days', status: 'Waiting', icon: Key, color: 'bg-violet-500' },
    { title: 'Trigger Background Check', owner: 'Checkr API', time: 'On Offer Acceptance', status: 'Completed', icon: ShieldAlert, color: 'bg-emerald-500' },
    { title: 'Manager Pre-Arrival Sync', owner: 'Line Manager', time: 'T-minus 1 Day', status: 'Waiting', icon: Users, color: 'bg-amber-500' }
  ];
</script>

<svelte:head>
  <title>Workflow Automation  EmployPath</title>
</svelte:head>

<PageHeader 
  title="Onboarding Workflow Engine" 
  subtitle="Drag-and-drop logical rule pathways triggering asynchronous tasks across internal departments."
  icon={Workflow}
  color="teal"
  breadcrumb={[
    { label: 'Onboarding', href: '/onboarding' },
    { label: 'Workflows', href: '/onboarding/workflow' }
  ]}
  primaryAction={{ label: 'New Logic Branch' }}
/>

<div class="px-6 lg:px-8 py-8 max-w-6xl mx-auto pb-32">
  
  <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
     <div class="flex items-center gap-4">
        <div class="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 shadow-sm"><GitBranch size={20}/></div>
        <div>
           <h3 class="font-extrabold text-slate-900 text-lg">Standard Engineering Flow</h3>
           <p class="text-sm font-medium text-slate-500 mt-0.5">Base template for all R&D software hires.</p>
        </div>
     </div>
     <div class="flex items-center gap-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest bg-emerald-50 text-emerald-700 border border-emerald-100">
          <Activity size={14}/> Active & Live
        </span>
        <button class="bg-slate-100 text-slate-600 hover:bg-slate-200 px-4 py-2 rounded-xl text-sm font-bold transition-colors">Edit Triggers</button>
     </div>
  </div>

  <div class="overflow-x-auto pb-8">
     <div class="flex items-center min-w-[max-content] pt-8 px-4">
       {#each automations as step, i}
         {@const StepIcon = step.icon}
         <div class="flex items-center relative">
            <div class="w-64 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm relative group hover:border-slate-300 transition-colors">
               {#if step.status === 'Completed'}
                 <div class="absolute -top-3 -right-3 text-white bg-emerald-500 rounded-full p-1 border-2 border-white shadow-sm"><CheckCircle2 size={16} strokeWidth={3}/></div>
               {:else if step.status === 'Triggered'}
                 <div class="absolute -top-3 -right-3 text-white bg-blue-500 rounded-full p-1 border-2 border-white shadow-sm"><Play size={16} strokeWidth={3}/></div>
               {:else}
                 <div class="absolute -top-3 -right-3 text-slate-400 bg-slate-100 rounded-full p-1 border-2 border-white shadow-sm"><Clock size={16} strokeWidth={3}/></div>
               {/if}
               
               <div class="w-10 h-10 rounded-xl flex items-center justify-center text-white mb-4 {step.color} shadow-sm drop-shadow-sm">
                 <StepIcon size={18} strokeWidth={2.5}/>
               </div>
               
               <h4 class="font-bold text-slate-900 text-sm mb-1 leading-tight">{step.title}</h4>
               <p class="text-[11px] font-black text-slate-400 uppercase tracking-widest leading-none mb-3">{step.owner}</p>

               <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                 <span class="text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">{step.time}</span>
               </div>
            </div>

            <!-- Connection lines -->
            {#if i !== automations.length - 1}
              <div class="w-16 flex items-center">
                 <div class="w-full h-1 bg-slate-200 rounded-full"></div>
                 <div class="w-2 h-2 bg-slate-300 transform rotate-45 border-t border-r border-slate-400 -ml-2"></div>
              </div>
            {/if}
         </div>
       {/each}
     </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
     <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <h3 class="font-extrabold text-slate-800 text-base mb-4 flex items-center gap-2"><Users size={18} class="text-slate-400"/> Role-Based Assignment Overrides</h3>
        <p class="text-sm font-medium text-slate-500 leading-relaxed mb-6">Create exception handling logic if the standard workflow meets specific edge cases (e.g., Executive Hires, Hardware Customizations).</p>
        <button class="w-full border-2 border-dashed border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-600 font-bold bg-slate-50 hover:bg-blue-50 py-3 rounded-xl transition-all text-sm">
          + Add Override Rule
        </button>
     </div>
     <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <h3 class="font-extrabold text-slate-800 text-base mb-4 flex items-center gap-2"><CheckSquare size={18} class="text-slate-400"/> Cross-Department Webhooks</h3>
        <p class="text-sm font-medium text-slate-500 leading-relaxed mb-6">Bind external REST APIs to specific triggers in the Kanban pipeline to automate facility ticket generation.</p>
        <button class="w-full border-2 border-dashed border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-600 font-bold bg-slate-50 hover:bg-blue-50 py-3 rounded-xl transition-all text-sm">
          + Bind Endpoint Payload
        </button>
     </div>
  </div>

</div>
