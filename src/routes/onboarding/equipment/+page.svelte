<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { Laptop, Mouse, Monitor, PackageCheck, AlertTriangle, Cpu, HardDrive } from 'lucide-svelte';

  const equipments = [
    { name: 'Apple MacBook Pro 16"', type: 'Core Computing', specs: 'M3 Max, 36GB RAM, 1TB SSD', id: 'EP-PC-4912', status: 'Allocated' },
    { name: 'Dell UltraSharp 27" 4K', type: 'Peripherals', specs: 'U2723QE, USB-C Hub Monitor', id: 'EP-MN-1182', status: 'Pending Delivery' },
    { name: 'Logitech MX Master 3S', type: 'Peripherals', specs: 'Wireless Ergonomic Mouse', id: 'EP-PR-401', status: 'Procurement Needed' }
  ];
</script>

<svelte:head>
  <title>Equipment Allocation  EmployPath</title>
</svelte:head>

<PageHeader 
  title="IT Asset Allocation" 
  subtitle="Provision hardware, track corporate asset assignments, and interface with procurement tickets automatically."
  icon={Laptop}
  color="teal"
  breadcrumb={[
    { label: 'Onboarding', href: '/onboarding' },
    { label: 'Equipment', href: '/onboarding/equipment' }
  ]}
  primaryAction={{ label: 'Generate Procurement Request' }}
/>

<div class="px-6 lg:px-8 py-8 max-w-5xl mx-auto space-y-8 pb-32">
  
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm relative overflow-hidden group hover:border-blue-200 transition-colors">
       <div class="absolute -right-12 -top-12 w-32 h-32 bg-blue-50 rounded-full blur-[40px] group-hover:bg-blue-100 transition-colors pointer-events-none"></div>
       <div class="relative z-10 w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-4 border border-blue-100">
         <PackageCheck size={18} class="text-blue-600"/>
       </div>
       <h3 class="text-sm font-black text-slate-500 uppercase tracking-widest relative z-10">Standard Dev Kit</h3>
       <p class="text-3xl font-black text-slate-900 mt-1 relative z-10">$3,450</p>
       <p class="text-xs font-medium text-slate-500 mt-2 relative z-10">Total CapEx for assigned role</p>
    </div>
    
    <div class="md:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-center sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
       <div>
         <h3 class="text-base font-extrabold text-slate-900 mb-1">Shipping & Logistics</h3>
         <p class="text-sm font-medium text-slate-500">Equipment is slated for dispatch to remote candidate address 5 days prior to joining date.</p>
       </div>
       <div class="shrink-0 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center">
         <span class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Dispatch Target</span>
         <span class="text-lg font-black text-amber-600">Nov 12</span>
       </div>
    </div>
  </div>

  <h3 class="text-lg font-extrabold text-slate-800 border-b border-slate-100 pb-4 pt-4">Assigned Baseline Inventory</h3>

  <div class="space-y-4">
    {#each equipments as item}
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:border-slate-300">
         <div class="flex items-center gap-4">
            <div class="w-14 h-14 bg-slate-50 border border-slate-100 rounded-xl shadow-inner flex items-center justify-center text-slate-400 shrink-0">
               {#if item.name.includes('MacBook')} <Cpu size={24} strokeWidth={2}/>
               {:else if item.name.includes('Monitor')} <Monitor size={24} strokeWidth={2}/>
               {:else} <Mouse size={24} strokeWidth={2}/>
               {/if}
            </div>
            <div>
               <h4 class="font-extrabold text-slate-900 text-[15px]">{item.name}</h4>
               <p class="text-xs font-bold text-slate-500 mt-0.5">{item.specs}</p>
               <span class="inline-flex mt-2 text-[10px] font-black uppercase tracking-widest bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md border border-slate-200">
                 {item.type}  {item.id}
               </span>
            </div>
         </div>
         
         <div class="flex md:flex-col items-center md:items-end justify-between md:justify-center shrink-0">
            {#if item.status === 'Allocated'}
              <span class="inline-flex text-[11px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg border border-emerald-100">
                {item.status}
              </span>
            {:else if item.status === 'Pending Delivery'}
              <span class="inline-flex text-[11px] font-black uppercase tracking-widest bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg border border-blue-100">
                {item.status}
              </span>
            {:else}
              <span class="inline-flex text-[11px] font-black uppercase tracking-widest bg-rose-50 text-rose-700 px-3 py-1.5 rounded-lg border border-rose-100 flex items-center gap-1.5">
                <AlertTriangle size={12}/> {item.status}
              </span>
              <button class="md:mt-2 text-xs font-bold text-rose-600 hover:underline">File Procurement IT Ticket</button>
            {/if}
         </div>
      </div>
    {/each}
  </div>

</div>
