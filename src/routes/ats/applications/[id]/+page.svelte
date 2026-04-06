<script lang="ts">
  import { onMount } from 'svelte';
  import { ChevronLeft, BrainCircuit, Mail, Calendar, MapPin, Briefcase, FileText, CheckCircle } from 'lucide-svelte';

  let loading = $state(true);
  
  onMount(() => {
    setTimeout(() => { loading = false; }, 800);
  });

  const candidate = {
    name: 'Alex Torres',
    role: 'Senior Frontend Engineer',
    location: 'San Francisco, CA (Remote)',
    email: 'alex.torres@gmail.com',
    phone: '+1 (555) 019-8432',
    match: 94,
    stage: 'Interview',
    applied: '2 days ago',
    experience: [
      { role: 'Frontend Engineer', company: 'Vercel', duration: '2021 - Present', desc: 'Core contributor to Next.js dashboard UI. Improved initial load metrics by 40%. Built highly interactive design system components using React and Radix UI.' },
      { role: 'UI Developer', company: 'Stripe', duration: '2019 - 2021', desc: 'Developed checkout flows converting at 99.9% reliability. Migrated legacy CSS to localized styled-components architecture.' }
    ],
    skills: ['Svelte 5', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Framer Motion', 'WebSockets', 'Vitest'],
    aiNotes: [
      'Exceptional structural knowledge of modern JavaScript frameworks.',
      'Strongly demonstrates product engineering mindset and ownership.',
      'Minor gap in backend system architecture, but acceptable for this req.'
    ]
  };

  const stages = [
    { label: 'Applied', status: 'completed' },
    { label: 'Screening', status: 'completed' },
    { label: 'Interview', status: 'current' },
    { label: 'Offer', status: 'upcoming' },
    { label: 'Hired', status: 'upcoming' }
  ];
</script>

<svelte:head>
  <title>{candidate.name} Profile  EmployPath ATS</title>
</svelte:head>

<div class="flex flex-col h-full bg-surface overflow-hidden">
  
  <!-- Premium, Fixed Header -->
  <div class="bg-white border-b border-border px-6 lg:px-10 py-6 shrink-0 relative z-10 shadow-sm">
    <div class="max-w-7xl mx-auto">
      <a href="/ats/applications" class="inline-flex items-center gap-1.5 text-[11px] font-bold text-ink-muted hover:text-ink transition-colors mb-4 uppercase tracking-widest">
        <ChevronLeft size={14} strokeWidth={3} /> Back to Directory
      </a>
      
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        <div class="flex items-center gap-5">
          <div class="w-16 h-16 rounded-[20px] bg-accent text-white flex items-center justify-center font-bold text-2xl shadow-md shrink-0">
            AT
          </div>
          <div>
            <h1 class="text-2xl lg:text-3xl font-bold text-ink tracking-tight leading-none mb-2">{candidate.name}</h1>
            <div class="flex flex-wrap items-center gap-3 text-sm font-medium text-ink-muted">
              <span class="flex items-center gap-1.5"><Briefcase size={16} class="text-ink-muted"/> {candidate.role}</span>
              <span class="text-border hidden sm:inline">|</span> 
              <span class="flex items-center gap-1.5"><MapPin size={16} class="text-ink-muted"/> {candidate.location}</span>
            </div>
          </div>
        </div>
        
        <div class="flex items-center gap-3 w-full lg:w-auto shrink-0 border-t lg:border-t-0 border-border pt-5 lg:pt-0">
          <button class="flex-1 lg:flex-auto bg-white border border-border hover:bg-surface text-ink-soft px-5 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm flex items-center justify-center gap-2">
            <Mail size={16} /> Email
          </button>
          <button class="flex-1 lg:flex-auto bg-white border border-border hover:bg-surface text-ink-soft px-5 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm flex items-center justify-center gap-2">
            <Calendar size={16} /> Schedule
          </button>
          <button class="w-full sm:w-auto bg-ink hover:bg-[#1a1f2e] text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-all shadow-md active:-translate-y-px text-center">
            Next Stage
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Scrollable Body Content -->
  <div class="flex-1 overflow-y-auto px-4 lg:px-8 py-6 lg:py-10">
    {#if loading}
       <!-- Loading Skeleton -->
       <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto w-full animate-pulse">
         <div class="lg:col-span-2 space-y-4">
            <div class="bg-white p-6 rounded-lg border border-border h-72 w-full"></div>
            <div class="bg-white p-6 rounded-lg border border-border h-64 w-full"></div>
         </div>
         <div class="space-y-4">
            <div class="bg-white p-6 rounded-lg border border-border h-56 w-full"></div>
            <div class="bg-white p-6 rounded-lg border border-border h-72 w-full"></div>
         </div>
       </div>
    {:else}
      <!-- Actual Content Data -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto items-start w-full">
        
        <!-- Deep Profile Data Column -->
        <div class="lg:col-span-2 space-y-6 w-full">
          
          <div class="bg-white rounded-lg border border-border shadow-sm p-6 w-full">
            <div class="flex items-center justify-between mb-8">
              <h2 class="text-lg font-semibold text-ink flex items-center gap-2"><Briefcase size={18} class="text-accent"/> Work Experience</h2>
              <button class="text-[13px] font-semibold text-accent bg-accent-soft px-3 py-1.5 rounded-md hover:bg-accent-glow hover:text-white transition-colors flex items-center gap-1.5">
                <FileText size={14} /> <span class="hidden sm:inline">View Resume</span>
              </button>
            </div>
            
            <div class="space-y-8">
              {#each candidate.experience as exp}
                <div class="relative pl-8 before:absolute before:left-1 before:top-2 before:bottom-[-2rem] before:w-[2px] before:bg-border last:before:hidden">
                  <div class="absolute left-[-3px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-white shadow-sm"></div>
                  <h3 class="text-base font-semibold text-ink leading-tight">{exp.role} <span class="text-ink-muted font-normal mx-2"></span> <span class="text-ink-soft">{exp.company}</span></h3>
                  <p class="text-[10px] font-bold text-ink-muted uppercase tracking-widest mt-1 mb-2">{exp.duration}</p>
                  <p class="text-[13px] font-normal text-ink-soft leading-relaxed max-w-3xl">{exp.desc}</p>
                </div>
              {/each}
            </div>
          </div>
          
          <div class="bg-white rounded-lg border border-border shadow-sm p-6 w-full">
            <h2 class="text-lg font-semibold text-ink flex items-center gap-2 mb-6"><BrainCircuit size={18} class="text-accent"/> Technical Stack</h2>
            <div class="flex flex-wrap gap-2">
              {#each candidate.skills as skill}
                <span class="px-2.5 py-1 bg-surface text-ink-soft rounded-md text-[13px] font-medium border border-border hover:border-accent hover:text-accent transition-colors shadow-sm">
                  {skill}
                </span>
              {/each}
            </div>
          </div>
        </div>
        
        <!-- Intelligence Column -->
        <div class="space-y-6 w-full">
          
          <div class="bg-ink text-white rounded-lg p-6 shadow-md relative overflow-hidden group">
            <div class="absolute top-0 right-0 w-32 h-32 bg-green/10 blur-[40px] rounded-full transition-colors"></div>
            <div class="relative z-10 w-full">
              <h2 class="text-sm font-semibold flex items-center gap-2 mb-4">
                <BrainCircuit size={16} class="text-green" /> AI Scorecard
              </h2>
              
              <div class="flex items-center gap-4 mb-5">
                 <div class="w-14 h-14 rounded-xl bg-green/20 border border-green/30 flex items-center justify-center text-green font-bold text-2xl shrink-0 shadow-inner">
                   {candidate.match}<span class="text-sm">%</span>
                 </div>
                 <div>
                   <p class="text-sm font-semibold text-white">Strong Match</p>
                   <p class="text-[11px] text-green/80 mt-0.5">Top 5% of applicant pool</p>
                 </div>
              </div>
              
              <ul class="space-y-3">
                {#each candidate.aiNotes as note}
                  <li class="flex items-start gap-2.5 text-[12px] text-[#e4e7ed]">
                    <CheckCircle size={14} class="text-green shrink-0 mt-0.5" />
                    <span class="leading-snug">{note}</span>
                  </li>
                {/each}
              </ul>
            </div>
          </div>
          
          <div class="bg-white rounded-lg border border-border shadow-sm p-6 w-full">
            <h2 class="text-sm font-semibold text-ink mb-5 flex items-center gap-2">Pipeline Status</h2>
            <div class="space-y-0 text-[12px] font-medium pb-2">
              {#each stages as st, i}
                <div class="flex list-none p-0 m-0 w-full items-center justify-start gap-3">
                  <div class="flex flex-col items-center">
                    {#if st.status === 'completed'}
                       <div class="w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center shrink-0 shadow-sm align-middle">
                         <CheckCircle size={12} strokeWidth={3}/>
                       </div>
                    {:else if st.status === 'current'}
                       <div class="w-5 h-5 rounded-full bg-white border-[3px] border-accent flex items-center justify-center shrink-0"></div>
                    {:else}
                       <div class="w-5 h-5 rounded-full bg-surface border-2 border-border shrink-0"></div>
                    {/if}
                    <!-- Connecting Track -->
                    {#if i !== stages.length - 1}
                       <div class="w-0.5 h-6 {st.status === 'completed' ? 'bg-accent' : 'bg-border'} my-1"></div>
                    {/if}
                  </div>
                  <div class="{i !== stages.length - 1 ? 'pb-7' : ''} {st.status === 'completed' ? 'text-ink font-semibold' : st.status === 'current' ? 'text-accent font-semibold' : 'text-ink-muted'} flex-1">
                     {st.label}
                  </div>
                </div>
              {/each}
            </div>
          </div>
          
        </div>
      </div>
    {/if}
  </div>
</div>
