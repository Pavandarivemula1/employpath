<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { 
    HeartHandshake, PlayCircle, Star, MessageCircle, MapPin, 
    Video, Gift, LayoutGrid, Quote, Book
  } from 'lucide-svelte';
</script>

<svelte:head>
  <title>Welcome to EmployPath</title>
</svelte:head>

<PageHeader 
  title="Welcome to EmployPath Center" 
  subtitle="Onboard into our corporate culture with leadership greetings, departmental orientations, and the core company vision."
  icon={HeartHandshake}
  color="teal"
  breadcrumb={[
    { label: 'Onboarding', href: '/onboarding' },
    { label: 'Welcome Portal', href: '/onboarding/welcome' }
  ]}
  primaryAction={{ label: 'Explore Interactive HQ Map' }}
/>

<div class="px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-7xl mx-auto space-y-6 lg:space-y-8 min-h-[calc(100vh-10rem)]">
  
  <!-- Hero Welcome Media -->
  <div class="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm relative min-h-[350px] sm:min-h-[450px] flex items-center justify-center group w-full">
     <div class="absolute inset-0 bg-cover bg-center opacity-10 transition-transform duration-1000 group-hover:scale-105" style="background-image: url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80')"></div>
     <div class="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
     
     <div class="relative z-10 flex flex-col items-center justify-center p-6 text-center w-full max-w-4xl">
        <button class="w-16 h-16 sm:w-20 sm:h-20 bg-white backdrop-blur-md border border-slate-200 rounded-full flex items-center justify-center text-teal-600 mb-6 sm:mb-8 hover:bg-teal-50 hover:border-teal-300 hover:scale-110 transition-all shadow-md">
          <PlayCircle size={32} strokeWidth={1.5} class="ml-1 sm:w-10 sm:h-10"/>
        </button>
        <span class="text-teal-600 text-xs font-black uppercase tracking-[0.2em] mb-4 drop-shadow-sm">A Message from our CEO</span>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4 max-w-3xl leading-tight">Welcome to the future of global work.</h2>
        <p class="text-slate-500 font-medium max-w-xl text-sm sm:text-base leading-relaxed">EmployPath is more than an infrastructure platform; it's a movement aimed at democratizing talent access anywhere on earth.</p>
     </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
     
     <!-- SWAG Status -->
     <div class="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 sm:p-8 shadow-lg text-white relative overflow-hidden group hover:-translate-y-1 transition-transform w-full">
        <div class="absolute -right-10 -bottom-10 opacity-20 transition-transform group-hover:scale-110"><Gift size={120}/></div>
        <div class="relative z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30 mb-6">
          <Gift size={24}/>
        </div>
        <h3 class="font-extrabold text-xl mb-1 relative z-10">Welcome Swag Kit</h3>
        <p class="text-indigo-100 text-[13px] font-medium mb-6 relative z-10 pr-4 leading-relaxed">Your premium Day 1 kit (Hoodie, Yeti Tumbler, Moleskine) is in transit.</p>
        <span class="inline-flex items-center gap-1.5 bg-white text-indigo-700 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg relative z-10 shadow-sm">
          <MapPin size={14}/> Due Oct 18
        </span>
     </div>

     <!-- Culture Book -->
     <div class="col-span-1 lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8 shadow-sm w-full">
        <div class="flex-1 w-full text-center sm:text-left">
           <div class="flex items-center justify-center sm:justify-start gap-3 text-teal-600 mb-4">
              <Quote size={24} class="opacity-50"/>
           </div>
           <h3 class="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight leading-tight mb-3">Our Core Velocity Principles</h3>
           <p class="text-slate-500 text-sm font-medium leading-relaxed mb-6 max-w-md mx-auto sm:mx-0">Read the Engineering Manifesto detailing async-first communication, our deployment cadences, and radical architectural ownership.</p>
           <button class="w-full sm:w-auto bg-teal-600 text-white hover:bg-teal-700 text-sm font-bold px-6 py-3 rounded-xl transition-colors shadow-md shadow-teal-600/20 flex items-center justify-center gap-2 active:scale-95">
             <Book size={16}/> Open Manifesto
           </button>
        </div>
        <div class="w-full sm:w-64 h-32 sm:h-48 bg-slate-100 rounded-2xl border border-slate-200 shrink-0 relative overflow-hidden flex items-center justify-center group cursor-pointer shadow-inner">
           <div class="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-100 transition-opacity" style="background-image: url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')"></div>
           <div class="w-10 h-10 sm:w-12 sm:h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg relative z-10 group-hover:scale-110 transition-transform">
             <LayoutGrid size={20} class="text-slate-800"/>
           </div>
        </div>
     </div>

  </div>

  <!-- Peer Networking -->
  <div class="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm text-center w-full">
     <div class="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-100">
       <MessageCircle size={28} strokeWidth={2}/>
     </div>
     <h3 class="font-extrabold text-xl text-slate-900 mb-2">Engage your Team</h3>
     <p class="text-sm font-medium text-slate-500 max-w-lg mx-auto mb-6 leading-relaxed">Your Slack channels have been auto-populated with your core engineering pod. Drop a "hello world" in #eng-frontend-squad.</p>
     
     <div class="flex justify-center -space-x-3 mb-6 relative hover:scale-105 transition-transform isolate">
       {#each ['A', 'B', 'C', 'D', 'E'] as l, i}
         <div class="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-sm"
              style="background-color: hsl({(i * 50) + 200}, 70%, 60%); z-index: {5-i}">
           {l}
         </div>
       {/each}
       <div class="w-10 h-10 rounded-full border-2 border-white bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold shadow-sm z-0 relative">
         +12
       </div>
     </div>

     <button class="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-8 py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all active:scale-95">
       Launch Slack Web App
     </button>
  </div>

</div>
