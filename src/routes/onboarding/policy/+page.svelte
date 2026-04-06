<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { 
    Book, ShieldCheck, CheckSquare, Settings, 
    FileText, UserCheck, AlertTriangle, AlertCircle
  } from 'lucide-svelte';

  const policies = [
    { title: 'Code of Conduct & Ethics', id: 'POL-01A', status: 'Acknowledged', date: 'Oct 14, 2024' },
    { title: 'Remote Work & Telecommuting Protocol', id: 'POL-02B', status: 'Pending Reading', date: null },
    { title: 'Data Privacy & HIPAA Compliance', id: 'POL-03C', status: 'Acknowledged', date: 'Oct 14, 2024' },
    { title: 'Leave & Absence Procedures', id: 'POL-04A', status: 'Pending Reading', date: null }
  ];
</script>

<svelte:head>
  <title>Policy Handbooks  EmployPath</title>
</svelte:head>

<PageHeader 
  title="Company Handbooks & Policy" 
  subtitle="Mandatory digital review and acknowledgment of organizational statutes governing employment."
  icon={Book}
  color="teal"
  breadcrumb={[
    { label: 'Onboarding', href: '/onboarding' },
    { label: 'Policy Hub', href: '/onboarding/policy' }
  ]}
  primaryAction={{ label: 'Download Master PDF' }}
/>

<div class="px-6 lg:px-8 py-8 max-w-5xl mx-auto space-y-8 pb-32">
  
  <div class="bg-amber-50 border border-amber-200 rounded-3xl p-5 flex items-start gap-4 mb-4 shadow-sm">
     <AlertCircle size={22} class="text-amber-600 shrink-0 mt-0.5" />
     <div>
       <h4 class="text-sm font-extrabold text-amber-900 mb-1">Acknowledgment Deadline Approaching</h4>
       <p class="text-[13px] font-medium text-amber-800 leading-relaxed max-w-3xl">Failure to formally acknowledge the core operational policies prior to your joining date may result in a suspension of Day 1 IT systems access. 2 policies remaining.</p>
     </div>
  </div>

  <div class="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
    <div class="flex items-center justify-between p-6 bg-slate-50 border-b border-slate-100">
       <h3 class="font-extrabold text-slate-800 text-lg flex items-center gap-2"><ShieldCheck size={20} class="text-teal-600"/> Digital Sign-Off Queue</h3>
       <span class="bg-slate-200 text-slate-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Version 4.2</span>
    </div>
    
    <div class="divide-y divide-slate-100">
       {#each policies as policy}
         <div class="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-slate-50 transition-colors group">
            <div class="flex items-start gap-5">
               <div class="w-12 h-12 bg-white border border-slate-200 rounded-xl shadow-sm flex items-center justify-center shrink-0 text-slate-400 group-hover:text-teal-600 transition-colors">
                 <FileText size={20} strokeWidth={2}/>
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-1">
                     <h4 class="font-extrabold text-slate-900 text-base">{policy.title}</h4>
                     {#if policy.status === 'Acknowledged'}
                       <span class="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded text-left">
                         Signed
                       </span>
                     {/if}
                  </div>
                  <p class="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Policy Doc: {policy.id}</p>
               </div>
            </div>

            <div class="flex flex-col items-end md:items-end w-full md:w-auto shrink-0 justify-end mt-2 md:mt-0">
               {#if policy.status === 'Acknowledged'}
                  <div class="text-[11px] font-bold text-slate-500 bg-slate-100 px-3 py-2 rounded-xl flex items-center gap-2 border border-slate-200">
                    <UserCheck size={14} class="text-emerald-500"/>
                    Accepted on {policy.date}
                  </div>
               {:else}
                  <button class="w-full md:w-auto bg-white border-2 border-teal-600 text-teal-700 hover:bg-teal-50 px-5 py-2.5 rounded-xl text-sm font-bold transition-colors active:scale-95 flex items-center justify-center gap-2">
                    <Book size={16}/> Read & Agree
                  </button>
               {/if}
            </div>
         </div>
       {/each}
    </div>
  </div>

  <div class="pt-8 flex justify-center text-center max-w-sm mx-auto">
     <p class="text-xs font-medium text-slate-400">By acknowledging these documents, you are legally binding your digital identity to the conditions outlined by the EmployPath enterprise infrastructure.</p>
  </div>

</div>
