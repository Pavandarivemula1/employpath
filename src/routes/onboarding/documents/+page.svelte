<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { 
    FolderUp, CheckCircle2, Clock, UploadCloud, FileText, 
    ShieldAlert, RotateCcw, X, Info
  } from 'lucide-svelte';

  const documents = [
    { id: 'gov-id', category: 'Legal Verification', name: 'Goverment Photo ID', req: true, status: 'Verified', date: 'Oct 14, 2:30 PM', size: '2.4 MB' },
    { id: 'passport', category: 'Legal Verification', name: 'Passport / Work Visa', req: false, status: 'Pending', date: null, size: null },
    { id: 'degree', category: 'Employment Reference', name: 'Highest Degree Certificate', req: true, status: 'Reviewing', date: 'Oct 15, 9:20 AM', size: '1.1 MB' },
    { id: 'offer', category: 'Employment Reference', name: 'Previous Exiting Letter', req: false, status: 'Pending', date: null, size: null },
    { id: 'bank', category: 'Finance & Payroll', name: 'Bank Proof / Cancelled Cheque', req: true, status: 'Rejected', reason: 'Image blurry. Re-upload.', date: 'Oct 15, 1:40 PM', size: '840 KB' },
    { id: 'address', category: 'Finance & Payroll', name: 'Current Address Proof', req: true, status: 'Pending', date: null, size: null }
  ];
</script>

<svelte:head>
  <title>Document Submission  EmployPath</title>
</svelte:head>

<PageHeader 
  title="Document Portal" 
  subtitle="Secure drag-and-drop ingestion zone for cryptographically verified statutory and employment documentation."
  icon={FolderUp}
  color="teal"
  breadcrumb={[
    { label: 'Onboarding', href: '/onboarding' },
    { label: 'Documents', href: '/onboarding/documents' }
  ]}
  primaryAction={{ label: 'Upload Batch ZIP' }}
/>

<div class="px-6 lg:px-8 py-8 max-w-6xl mx-auto space-y-8 pb-32">
  
  <!-- Active Dropzone -->
  <div class="border-2 border-dashed border-teal-300 bg-teal-50/50 rounded-3xl p-10 flex flex-col items-center justify-center text-center transition-all hover:bg-teal-50 cursor-pointer shadow-sm relative overflow-hidden group">
     <div class="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md shadow-teal-900/5 mb-5 group-hover:scale-110 group-hover:-translate-y-1 transition-all">
       <UploadCloud size={28} class="text-teal-600"/>
     </div>
     <h3 class="text-lg font-black text-slate-800 mb-2">Drag and drop documents here</h3>
     <p class="text-sm font-medium text-slate-500 max-w-md mx-auto leading-relaxed">
       Supported formats: PDF, JPG, PNG, DOCX. Max file size: 25MB per document. We utilize end-to-end encryption for all sensitive uploads.
     </p>
     <div class="mt-6 flex items-center justify-center gap-4">
       <div class="h-px w-12 bg-teal-200"></div>
       <span class="text-xs font-bold text-teal-600 uppercase tracking-widest">Or Click to Browse</span>
       <div class="h-px w-12 bg-teal-200"></div>
     </div>
  </div>

  <div class="flex items-center justify-between border-b border-slate-200 pb-4">
     <h3 class="text-lg font-extrabold text-slate-800 tracking-tight">Required Artifacts</h3>
     <div class="flex items-center gap-4 text-[11px] font-bold uppercase tracking-widest">
       <span class="flex items-center gap-1.5 text-slate-500"><CheckCircle2 size={14} class="text-emerald-500"/> Verified</span>
       <span class="flex items-center gap-1.5 text-slate-500"><Clock size={14} class="text-amber-500"/> Reviewing</span>
       <span class="flex items-center gap-1.5 text-slate-500"><ShieldAlert size={14} class="text-rose-500"/> Rejected</span>
     </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each documents as doc}
      <div class="bg-white border transition-shadow hover:shadow-md rounded-3xl overflow-hidden flex flex-col {doc.status === 'Rejected' ? 'border-rose-200 ring-4 ring-rose-50' : 'border-slate-200'}">
         
         <div class="p-6 flex-1 flex flex-col items-center text-center relative">
            {#if doc.status === 'Verified'}
              <div class="absolute top-4 right-4 text-emerald-500 bg-emerald-50 p-1.5 rounded-lg"><CheckCircle2 size={16} strokeWidth={3}/></div>
            {/if}
            {#if doc.status === 'Reviewing'}
              <div class="absolute top-4 right-4 text-amber-500 bg-amber-50 p-1.5 rounded-lg"><Clock size={16} strokeWidth={3}/></div>
            {/if}
            {#if doc.req}
              <div class="absolute top-4 left-4 text-[10px] font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">Required</div>
            {/if}

            <div class="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-4 border border-slate-100 {doc.status==='Rejected'?'bg-rose-50 text-rose-500 border-rose-100':''}">
              <FileText size={24} strokeWidth={2}/>
            </div>
            
            <h4 class="font-extrabold text-slate-900 text-sm mb-1">{doc.name}</h4>
            <p class="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">{doc.category}</p>

            {#if doc.status === 'Rejected'}
               <p class="text-[13px] font-bold text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg w-full mb-2 flex items-center justify-center gap-1.5 inline-flex">
                 <ShieldAlert size={14}/> {doc.reason}
               </p>
            {:else if doc.status === 'Pending'}
               <button class="w-full mt-auto py-2.5 rounded-xl border border-slate-200 text-slate-600 text-[13px] font-bold hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 transition-colors flex items-center justify-center gap-2">
                 <UploadCloud size={14}/> Quick Upload
               </button>
            {:else}
               <div class="flex items-center gap-2 text-slate-400 text-xs font-semibold mt-auto bg-slate-50 px-3 py-1.5 rounded-lg w-full justify-center border border-slate-100">
                 {doc.size}  Uploaded {doc.date?.split(',')[0]}
               </div>
            {/if}
         </div>

         {#if doc.status !== 'Pending'}
           <div class="border-t border-slate-100 bg-slate-50/50 p-3 flex items-center justify-between {doc.status==='Rejected'?'bg-rose-50/50 border-rose-100':''}">
              {#if doc.status === 'Verified'}
                <span class="text-xs font-bold text-emerald-600 flex items-center gap-1.5 px-2"><ShieldAlert size={14} class="opacity-0"/> Approved & Locked</span>
              {:else if doc.status === 'Rejected'}
                <button class="text-xs font-bold text-rose-700 bg-white border border-rose-200 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 w-full justify-center shadow-sm">
                  <RotateCcw size={14}/> Re-Upload File
                </button>
              {:else}
                <span class="text-xs font-bold text-amber-600 flex items-center gap-1.5 px-2"><Clock size={14}/> Awaiting AI Pass</span>
              {/if}
           </div>
         {/if}

      </div>
    {/each}
  </div>

</div>
