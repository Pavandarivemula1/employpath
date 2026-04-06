<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { ListTodo, CheckCircle2, CircleDashed, Check, ArrowRight, Clock } from 'lucide-svelte';

  const pipelineSteps = [
    { num: '01', title: 'HR Profile Scaffolding', desc: 'Metadata imported from ATS or manually keyed.', status: 'Done' },
    { num: '02', title: 'Biographical Information', desc: 'Statutory address and banking data acquired.', status: 'Done' },
    { num: '03', title: 'Document Verification', desc: 'Passports, degree certificates securely ingested.', status: 'Done' },
    { num: '04', title: 'Identity Authentication', desc: 'Aadhaar / SSN matched with biometric validation.', status: 'Done' },
    { num: '05', title: 'Digital Signatures', desc: 'NDAs and Employment contracts stamped via PKI.', status: 'Done' },
    { num: '06', title: 'IT Macro Execution', desc: 'Slack, Email, AD configurations resolved.', status: 'Active' },
    { num: '07', title: 'Learning Matrix', desc: 'Compliance handbook reading and course completion.', status: 'Pending' },
    { num: '08', title: 'Welcome Orientation', desc: 'Company culture greeting module consumed.', status: 'Pending' }
  ];
</script>

<svelte:head>
  <title>Progress Tracker  EmployPath</title>
</svelte:head>

<PageHeader 
  title="Onboarding Execution Timeline" 
  subtitle="High-level systemic visualization of the employee's readiness state traversing the integration pipeline."
  icon={ListTodo}
  color="teal"
  breadcrumb={[
    { label: 'Onboarding', href: '/onboarding' },
    { label: 'Progress Tracker', href: '/onboarding/progress' }
  ]}
  primaryAction={{ label: 'Export Timeline Log' }}
/>

<div class="px-6 lg:px-8 py-8 max-w-4xl mx-auto space-y-8 pb-32">
  
  <div class="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8 md:p-12 relative overflow-hidden">
     <!-- Background logic line -->
     <div class="absolute left-[4.5rem] md:left-[5.5rem] top-12 bottom-12 w-1 bg-slate-100 rounded-full z-0"></div>

     <div class="relative z-10 flex flex-col justify-between items-center bg-teal-50 border border-teal-100 rounded-3xl p-6 mb-12 shadow-inner">
        <h3 class="font-extrabold text-teal-900 text-lg">Overall Velocity: 62%</h3>
        <p class="text-sm font-medium text-teal-700 mt-1 text-center">Candidate is progressing 14% faster than the department average.</p>
        <div class="w-full max-w-md h-3 bg-teal-200/50 rounded-full mt-4 overflow-hidden border border-teal-200/50">
          <div class="h-full bg-teal-600 rounded-full w-[62%] transition-all duration-1000 ease-out"></div>
        </div>
     </div>

     <div class="space-y-6 relative z-10">
       {#each pipelineSteps as step, i}
         <div class="flex items-start gap-4 md:gap-6 group">
            
            <div class="shrink-0 pt-1 w-8 md:w-12 text-right">
              <span class="text-xs font-black text-slate-300 group-hover:text-slate-400 transition-colors uppercase tracking-wider">{step.num}</span>
            </div>

            <div class="shrink-0 bg-white z-10">
               {#if step.status === 'Done'}
                 <div class="w-8 h-8 md:w-10 md:h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md border-4 border-white">
                   <Check size={16} strokeWidth={3}/>
                 </div>
               {:else if step.status === 'Active'}
                 <div class="w-8 h-8 md:w-10 md:h-10 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-[0_0_15px_rgba(13,148,136,0.4)] border-4 border-white animate-pulse">
                   <div class="w-2.5 h-2.5 bg-white rounded-full"></div>
                 </div>
               {:else}
                 <div class="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-100 text-slate-300 flex items-center justify-center border-4 border-white group-hover:bg-slate-200 transition-colors">
                   <CircleDashed size={18}/>
                 </div>
               {/if}
            </div>

            <div class="pb-2 md:pb-4 flex-1">
               <h4 class="font-extrabold text-slate-800 text-base md:text-lg mb-1 {step.status === 'Pending' ? 'text-slate-400' : ''}">{step.title}</h4>
               <p class="text-[13px] font-medium text-slate-500 max-w-md {step.status === 'Pending' ? 'text-slate-400/70' : ''}">{step.desc}</p>
               
               {#if step.status === 'Active'}
                 <div class="mt-4 bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <span class="text-xs font-black uppercase tracking-widest text-teal-600 flex items-center gap-2"><Clock size={14}/> Requires Technical Trigger</span>
                    <button class="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-sm">
                      Resolve Step <ArrowRight size={14}/>
                    </button>
                 </div>
               {/if}
            </div>

         </div>
       {/each}
     </div>
  </div>

</div>
