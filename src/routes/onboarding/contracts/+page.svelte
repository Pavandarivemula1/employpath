<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { 
    PenTool, FileSignature, FileText, CheckCircle2, 
    Download, ExternalLink, CalendarClock, ShieldCheck
  } from 'lucide-svelte';

  const agreements = [
    { title: 'Master Employment Contract', status: 'Cryptographically Signed', date: 'Oct 14, 10:20 AM', icon: FileSignature, req: true },
    { title: 'Non-Disclosure Agreement (NDA)', status: 'Cryptographically Signed', date: 'Oct 14, 10:22 AM', icon: ShieldCheck, req: true },
    { title: 'Intellectual Property Assignment', status: 'Pending Applicant Signature', date: null, icon: FileText, req: true },
    { title: 'Stock Options Addendum', status: 'Pending Countersign', date: 'Countersign via CFO', icon: PenTool, req: false }
  ];
</script>

<svelte:head>
  <title>Digital Contracts  EmployPath</title>
</svelte:head>

<PageHeader 
  title="Digital Contract Signing" 
  subtitle="Cryptographically sealed, timestamped employment documents integrated with standard digital signature providers."
  icon={PenTool}
  color="teal"
  breadcrumb={[
    { label: 'Onboarding', href: '/onboarding' },
    { label: 'Contracts', href: '/onboarding/contracts' }
  ]}
  primaryAction={{ label: 'Generate Ad-Hoc Document' }}
/>

<div class="px-6 lg:px-8 py-8 max-w-5xl mx-auto space-y-8 pb-32">
  
  <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
     <!-- Left: Doc List -->
     <div class="md:col-span-5 space-y-4">
        <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm relative overflow-hidden flex flex-col mb-6">
           <div class="absolute -right-16 -top-16 w-48 h-48 bg-teal-50 rounded-full blur-[60px] pointer-events-none"></div>
           <h3 class="text-slate-900 font-extrabold text-lg mb-1 relative z-10 tracking-tight">Active Packet</h3>
           <p class="text-teal-600 text-[11px] font-black uppercase tracking-widest relative z-10 mb-4">Packet ID: EP-9982X</p>
           
           <div class="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl p-4 mt-auto relative z-10">
              <div>
                 <p class="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Completion</p>
                 <p class="text-2xl font-black text-slate-900 tabular-nums tracking-tight">2 / 4</p>
              </div>
              <div class="w-12 h-12 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center">
                 <PenTool size={20} class="text-teal-600"/>
              </div>
           </div>
        </div>

        {#each agreements as doc}
           {@const DocIcon = doc.icon}
           <div class="bg-white border rounded-2xl p-4 transition-all hover:border-slate-300 shadow-sm {doc.status.includes('Signed') ? 'border-emerald-100 bg-emerald-50/20' : 'border-slate-200 cursor-pointer'}">
              <div class="flex items-start gap-4">
                 <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border {doc.status.includes('Signed') ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-100'}">
                   <DocIcon size={18} strokeWidth={2.5}/>
                 </div>
                 <div class="min-w-0 flex-1">
                   <h4 class="font-extrabold text-slate-900 text-sm mb-1 leading-tight">{doc.title}</h4>
                   {#if doc.status.includes('Signed')}
                     <span class="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 mb-1">
                       <CheckCircle2 size={12}/> {doc.status}
                     </span>
                     <p class="text-[11px] font-bold text-slate-400 flex items-center gap-1"><CalendarClock size={12}/> {doc.date}</p>
                   {:else}
                     <span class="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-100 mb-1">
                       {doc.status}
                     </span>
                   {/if}
                 </div>
                 {#if doc.status.includes('Signed')}
                   <button class="text-slate-400 hover:text-blue-600 transition-colors p-1.5"><Download size={16}/></button>
                 {/if}
              </div>
           </div>
        {/each}
     </div>

     <!-- Right: Document Viewer Sandbox -->
     <div class="md:col-span-7 bg-slate-100 border border-slate-200 rounded-3xl p-2 h-[750px] shadow-sm flex flex-col">
        <div class="bg-slate-200 h-12 rounded-t-[1.25rem] flex items-center px-4 justify-between shrink-0">
           <div class="flex gap-1.5">
              <div class="w-3 h-3 rounded-full bg-rose-400"></div>
              <div class="w-3 h-3 rounded-full bg-amber-400"></div>
              <div class="w-3 h-3 rounded-full bg-emerald-400"></div>
           </div>
           <div class="bg-white/60 px-4 py-1 text-xs font-bold text-slate-500 rounded-md">Intell. Property Assignment.pdf</div>
           <button class="text-slate-500 hover:text-slate-800"><ExternalLink size={14}/></button>
        </div>
        <div class="bg-white flex-1 rounded-b-[1.25rem] border-t border-slate-200 shadow-sm flex items-center justify-center p-8 relative">
           
           <!-- Mock Document Content -->
           <div class="max-w-md w-full h-full flex flex-col">
             <div class="w-24 h-4 bg-slate-200 rounded mb-8"></div>
             <div class="w-full h-10 bg-slate-100 rounded mb-4"></div>
             <div class="space-y-3 mb-10">
               <div class="w-full h-2 bg-slate-100 rounded"></div>
               <div class="w-full h-2 bg-slate-100 rounded"></div>
               <div class="w-5/6 h-2 bg-slate-100 rounded"></div>
               <div class="w-full h-2 bg-slate-100 rounded"></div>
               <div class="w-4/6 h-2 bg-slate-100 rounded"></div>
             </div>

             <div class="space-y-3 mb-auto">
               <div class="w-full h-2 bg-slate-100 rounded"></div>
               <div class="w-full h-2 bg-slate-100 rounded"></div>
               <div class="w-5/6 h-2 bg-slate-100 rounded"></div>
             </div>

             <div class="mt-8 border-t border-dashed border-slate-200 pt-6">
                <p class="text-[10px] font-black uppercase tracking-widest text-amber-500 mb-2">Needs Action</p>
                <div class="border-2 border-amber-300 bg-amber-50 h-20 rounded-xl flex items-center justify-center border-dashed cursor-pointer hover:bg-amber-100 transition-colors group">
                   <p class="text-xs font-bold text-amber-700 group-hover:scale-105 transition-transform flex items-center gap-2"><PenTool size={14}/> Click to digitally sign</p>
                </div>
             </div>
           </div>

        </div>
     </div>
  </div>

</div>
