<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { 
    ShieldCheck, Fingerprint, ScanFace, CreditCard, Lock, 
    CheckCircle2, AlertCircle, ScanLine, Activity
  } from 'lucide-svelte';

  const kycMethods = [
    { title: 'Aadhaar / National ID', icon: Fingerprint, status: 'Verified', date: 'Oct 14, 2:45 PM', badge: 'bg-emerald-500 text-white', color: 'bg-emerald-50 text-emerald-600 border-emerald-100', progress: 100 },
    { title: 'PAN / Taxation ID', icon: CreditCard, status: 'Processing', date: 'Initiated 5 mins ago', badge: 'bg-amber-400 text-amber-900', color: 'bg-amber-50 text-amber-600 border-amber-100', progress: 65 },
    { title: 'Facial Liveness Scan', icon: ScanFace, status: 'Pending', date: 'Action Required', badge: 'bg-blue-600 text-white', color: 'bg-slate-50 text-slate-400 border-slate-200', progress: 0 },
    { title: 'Global Sanctions / Watchlist', icon: ShieldCheck, status: 'Automated Pass', date: 'Oct 12, 9:00 AM', badge: 'bg-emerald-500 text-white', color: 'bg-emerald-50 text-emerald-600 border-emerald-100', progress: 100 }
  ];
</script>

<svelte:head>
  <title>Identity Verification (KYC)  EmployPath</title>
</svelte:head>

<PageHeader 
  title="Identity Verification & KYC" 
  subtitle="Automated background aggregation and biometric fraud detection checkpoints."
  icon={ShieldCheck}
  color="teal"
  breadcrumb={[
    { label: 'Onboarding', href: '/onboarding' },
    { label: 'KYC Verification', href: '/onboarding/verification' }
  ]}
  primaryAction={{ label: 'Generate Compliance Report' }}
/>

<div class="px-6 lg:px-8 py-8 max-w-5xl mx-auto space-y-8 pb-32">
  
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
     
     <!-- Status Overview -->
      <div class="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden flex flex-col justify-between h-[300px]">
         <div class="absolute -right-20 -top-20 w-64 h-64 bg-teal-50 rounded-full blur-[80px] pointer-events-none"></div>
         
         <div class="relative z-10 flex items-center justify-between">
            <div class="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center border border-teal-100">
              <Lock size={20} class="text-teal-600"/>
            </div>
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-amber-50 text-amber-600 border border-amber-200">
              <Activity size={14}/> Processing
            </span>
         </div>

         <div class="relative z-10">
            <h3 class="font-black text-2xl text-slate-900 mb-2">KYC Profile: 50%</h3>
            <p class="text-sm font-medium text-slate-500 max-w-sm leading-relaxed mb-6">
              The biometric scan must be completed via the mobile linkage application to unblock payroll onboarding.
            </p>
            
            <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-teal-500 rounded-full animate-pulse" style="width: 50%"></div>
            </div>
         </div>
      </div>

     <!-- Fraud Detection Console -->
     <div class="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col">
        <h3 class="font-extrabold text-slate-800 text-lg flex items-center gap-2 mb-6">
          <ScanLine size={18} class="text-slate-400"/> Fraud Vectors
        </h3>
        
        <div class="flex-1 space-y-5">
           <div class="flex items-center justify-between">
             <div>
               <p class="text-sm font-bold text-slate-700">Document Authenticity (OCR)</p>
               <p class="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Hologram & Microprint Validated</p>
             </div>
             <CheckCircle2 size={20} class="text-emerald-500"/>
           </div>
           
           <div class="flex items-center justify-between">
             <div>
               <p class="text-sm font-bold text-slate-700">Deepfake / Liveness Analysis</p>
               <p class="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Awaiting Video Vector Input</p>
             </div>
             <AlertCircle size={20} class="text-amber-500"/>
           </div>

           <div class="flex items-center justify-between">
             <div>
               <p class="text-sm font-bold text-slate-700">Identity Graph Corroboration</p>
               <p class="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">No anomalies detected</p>
             </div>
             <CheckCircle2 size={20} class="text-emerald-500"/>
           </div>
        </div>

        <div class="border-t border-slate-100 pt-5 mt-auto flex justify-end">
           <button class="text-teal-600 text-xs font-bold hover:underline underline-offset-4">View Confidence Score Breakdown</button>
        </div>
     </div>
  </div>

  <h3 class="text-lg font-extrabold text-slate-800 pt-4">Verification Pathways</h3>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    {#each kycMethods as method}
      {@const Icon = method.icon}
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex items-center gap-5">
         
         {#if method.progress > 0 && method.progress < 100}
           <div class="absolute bottom-0 left-0 h-1 bg-amber-400" style="width: {method.progress}%"></div>
         {:else if method.progress === 100}
           <div class="absolute bottom-0 left-0 h-1 bg-emerald-500 w-full"></div>
         {/if}

         <div class="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border {method.color}">
           <Icon size={24} strokeWidth={2}/>
         </div>
         
         <div class="flex-1 min-w-0">
           <div class="flex items-center justify-between mb-1">
             <h4 class="font-extrabold text-slate-900 text-[15px] truncate pr-2">{method.title}</h4>
           </div>
           <p class="text-[12px] font-bold text-slate-500 mb-2 truncate">{method.date}</p>
           <span class="inline-flex mt-1 {method.badge} px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest">
             {method.status}
           </span>
         </div>
         
         {#if method.status === 'Pending'}
           <button class="shrink-0 text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 text-xs font-bold rounded-xl shadow-md transition-all active:scale-95 text-center">
             Send Link
           </button>
         {/if}
      </div>
    {/each}
  </div>

</div>
