<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { 
    CheckCircle2, ShieldCheck, DatabaseBackup, Send, 
    Signature, FileKey, AlertTriangle, Fingerprint
  } from 'lucide-svelte';

  const approvalGates = [
    { label: 'KYC & Biometric Checks', status: 'Passed', icon: Fingerprint },
    { label: 'Work Environment Readiness', status: 'Passed', icon: ShieldCheck },
    { label: 'Legal & Contract Executed', status: 'Passed', icon: Signature },
    { label: 'Active Directory Setup', status: 'Pending', icon: FileKey }
  ];
</script>

<svelte:head>
  <title>HR Approval  EmployPath</title>
</svelte:head>

<PageHeader 
  title="Final HR Transition Lock" 
  subtitle="Authorize the irreversible migration bridging the ATS pipeline tracking record into the live HRIS database."
  icon={DatabaseBackup}
  color="teal"
  breadcrumb={[
    { label: 'Onboarding', href: '/onboarding' },
    { label: 'Final Approval', href: '/onboarding/approval' }
  ]}
/>

<div class="px-6 lg:px-8 py-8 max-w-4xl mx-auto space-y-8 pb-32">
  
  <div class="bg-rose-50 border border-rose-200 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm mb-8">
     <div class="flex items-start gap-4">
        <AlertTriangle size={24} class="text-rose-600 shrink-0 mt-0.5" />
        <div>
          <h4 class="text-base font-extrabold text-rose-900 mb-1 tracking-tight">Irreversible Database Commit</h4>
          <p class="text-[13px] font-medium text-rose-800 leading-relaxed max-w-xl">Enacting this final approval triggers the destruction of the staging onboarding artifact and permanently burns the employee identity into the immutable HRIS payroll tracking ledger.</p>
        </div>
     </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
     
     <div class="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
        <h3 class="font-extrabold text-slate-800 text-lg mb-6 tracking-tight">Pre-Flight Checklist</h3>
        <div class="space-y-4 max-w-sm">
           {#each approvalGates as gate}
             {@const Icon = gate.icon}
             <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                   <Icon size={16} class="text-slate-400" />
                   <span class="text-sm font-bold text-slate-700">{gate.label}</span>
                </div>
                {#if gate.status === 'Passed'}
                  <CheckCircle2 size={18} class="text-emerald-500"/>
                {:else}
                  <div class="w-4 h-4 rounded-full border-2 border-slate-200"></div>
                {/if}
             </div>
           {/each}
        </div>
     </div>

     <div class="bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-sm relative overflow-hidden flex flex-col justify-center">
        <div class="absolute inset-0 bg-blue-50/50 pointer-events-none"></div>
        <div class="w-16 h-16 bg-blue-50 border border-blue-100 rounded-2xl mx-auto flex items-center justify-center text-blue-600 mb-4 relative z-10">
           <DatabaseBackup size={32} strokeWidth={1.5} />
        </div>
        <h3 class="text-xl font-extrabold text-slate-900 mb-2 relative z-10">Commit Profile to HRIS</h3>
        <p class="text-sm font-medium text-slate-500 mb-8 relative z-10 leading-relaxed px-4">Generate localized EMP-ID credentials and transition user to active payroll status.</p>
        
        <button class="bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-sm px-6 py-3.5 rounded-xl transition-all shadow-md shadow-blue-600/20 active:scale-95 flex items-center justify-center gap-2 relative z-10 w-full mb-2">
          Initialize Sync <Send size={16}/>
        </button>
        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest relative z-10">Cannot be undone</p>
     </div>
     
  </div>

  <div class="bg-white border border-slate-200 rounded-2xl p-6 text-center text-slate-500 text-sm font-medium">
     <p>Audit logging is strictly enabled. HR user executing this command will be traced into the metadata block.</p>
  </div>

</div>
