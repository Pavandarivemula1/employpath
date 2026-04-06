<script lang="ts">
  import {
    BookOpen, Award, GraduationCap, Brain,
    Play, CheckCircle, Clock, Star, TrendingUp, Lock
  } from 'lucide-svelte';
  import MetricCard from '$lib/components/MetricCard.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const metrics = [
    { label: 'Courses Available',     value: '248',  trend: '12 new this month', trendUp: true,  icon: BookOpen,      color: 'purple' },
    { label: 'Certs Earned This Mo',  value: '34',   trend: '+8 vs last month',  trendUp: true,  icon: Award,         color: 'amber'  },
    { label: 'Avg Completion Rate',   value: '71%',  trend: '-4% vs target',     trendUp: false, icon: TrendingUp,    color: 'blue'   },
    { label: 'AI Recommendations',   value: '18',   subtitle: 'Pending for you', icon: Brain,    color: 'violet'     },
  ];

  const courses = [
    { id:1, title:'Advanced TypeScript Patterns',    category:'Engineering',  duration:'4h 30m', level:'Advanced',     progress:65, enrolled:89,  rating:4.8, color:'bg-blue-500',    instructor:'Sarah Chen',   locked:false },
    { id:2, title:'Product Strategy for PMs',        category:'Product',      duration:'6h 15m', level:'Intermediate', progress:0,  enrolled:234, rating:4.9, color:'bg-violet-500',  instructor:'Mike Ross',    locked:false },
    { id:3, title:'Data Visualization with D3.js',   category:'Data',         duration:'3h 45m', level:'Intermediate', progress:100,enrolled:156, rating:4.6, color:'bg-cyan-500',    instructor:'Yuki Tanaka',  locked:false },
    { id:4, title:'Leadership Essentials',           category:'Management',   duration:'8h 00m', level:'All Levels',   progress:30, enrolled:312, rating:4.7, color:'bg-orange-500',  instructor:'Aisha Patel',  locked:false },
    { id:5, title:'Machine Learning Fundamentals',   category:'Data',         duration:'10h 30m',level:'Advanced',     progress:0,  enrolled:78,  rating:4.9, color:'bg-emerald-500', instructor:'Marcus J.',    locked:true  },
    { id:6, title:'Financial Modeling in Excel',     category:'Finance',      duration:'5h 00m', level:'Intermediate', progress:0,  enrolled:145, rating:4.5, color:'bg-green-500',   instructor:'Emma Wilson',  locked:false },
  ];

  const levelColors: Record<string,string> = {
    Advanced:     'bg-red-100 text-red-700',
    Intermediate: 'bg-amber-100 text-amber-700',
    'All Levels': 'bg-slate-100 text-slate-600',
  };

  const certifications = [
    { name:'AWS Cloud Practitioner',          earned:'Mar 15, 2026', expires:'Mar 2028',  status:'Active'    },
    { name:'TypeScript Professional (Level 2)',earned:'Feb 1, 2026',  expires:'Feb 2028',  status:'Active'    },
    { name:'Google Analytics Certification',  earned:'Jan 10, 2026', expires:'Jan 2027',  status:'Active'    },
    { name:'PMP  Project Management',        earned:'',            expires:'',         status:'In Progress'},
  ];

  const aiRecs = [
    { title:'System Design for Scale',       reason:'Based on your Senior Engineer role', match: 96, color:'bg-blue-500' },
    { title:'Strategic Negotiation',         reason:'Aligned with promotion goals',       match: 89, color:'bg-violet-500' },
    { title:'Python for Data Engineering',    reason:'Skill gap identified in your profile',match:84, color:'bg-emerald-500'},
  ];

  let activeTab = $state<'catalog'|'progress'|'certs'|'ai'>('catalog');
</script>

<svelte:head>
  <title>Learning & Development  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Learning & Development"
    subtitle="Corporate training, certifications, and AI career recommendations"
    icon={BookOpen}
    color="purple"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Learning', href: '/learning' }]}
    primaryAction={{ label: 'Browse All Courses' }}
    secondaryAction={{ label: 'My Learning Path' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each metrics as m}
        <MetricCard label={m.label} value={m.value} trend={m.trend} trendUp={m.trendUp} icon={m.icon} color={m.color} subtitle={m.subtitle} />
      {/each}
    </div>

    <!-- Tabs -->
    <div class="flex gap-1 bg-white border border-slate-200 rounded-2xl p-1.5 shadow-sm mb-6 w-fit">
      {#each [['catalog','Course Catalog'],['progress','My Progress'],['certs','Certifications'],['ai','AI Picks']] as [id, label]}
        <button
          onclick={() => activeTab = id as typeof activeTab}
          class="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150
            {activeTab === id ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}"
        >{label}</button>
      {/each}
    </div>

    <!-- Course Catalog -->
    {#if activeTab === 'catalog'}
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {#each courses as c}
          <div class="bg-white rounded-2xl border border-slate-200 hover:border-purple-300 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group">
            <!-- Color banner -->
            <div class="{c.color} h-2"></div>
            <div class="p-5">
              <div class="flex items-start justify-between mb-3">
                <div>
                  <span class="text-[11px] font-semibold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{c.category}</span>
                  <h3 class="font-bold text-slate-800 mt-2 text-sm leading-snug group-hover:text-purple-700 transition-colors">{c.title}</h3>
                  <p class="text-xs text-slate-400 mt-0.5">by {c.instructor}</p>
                </div>
                {#if c.locked}
                  <Lock size={16} class="text-slate-300 flex-shrink-0" />
                {/if}
              </div>
              <div class="flex items-center gap-3 text-xs text-slate-400 mb-3">
                <span class="flex items-center gap-1"><Clock size={12} />{c.duration}</span>
                <span class="{levelColors[c.level]} font-semibold px-1.5 py-0.5 rounded text-[10px]">{c.level}</span>
                <span class="flex items-center gap-0.5 ml-auto"><Star size={11} class="text-amber-400 fill-amber-400" />{c.rating}</span>
              </div>
              {#if c.progress > 0}
                <div class="mb-3">
                  <div class="flex justify-between text-xs mb-1">
                    <span class="text-slate-500">{c.progress === 100 ? 'Completed!' : `${c.progress}% complete`}</span>
                  </div>
                  <div class="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="{c.progress === 100 ? 'bg-emerald-500' : 'bg-purple-500'} h-full rounded-full" style="width: {c.progress}%"></div>
                  </div>
                </div>
              {/if}
              <button class="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold transition-all duration-150
                {c.locked ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : c.progress === 100 ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' : c.progress > 0 ? 'bg-purple-100 text-purple-700 hover:bg-purple-200' : 'bg-purple-600 text-white hover:bg-purple-500'}">
                {#if c.locked}<Lock size={14} /> Locked
                {:else if c.progress === 100}<CheckCircle size={14} /> Review Again
                {:else if c.progress > 0}<Play size={14} /> Continue
                {:else}<Play size={14} /> Start Course{/if}
              </button>
            </div>
          </div>
        {/each}
      </div>

    <!-- My Progress -->
    {:else if activeTab === 'progress'}
      <div class="grid grid-cols-1 gap-4">
        {#each courses.filter(c => c.progress > 0) as c}
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl {c.color} text-white flex items-center justify-center flex-shrink-0">
              {#if c.progress === 100}<CheckCircle size={22} />{:else}<Play size={22} />{/if}
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="font-semibold text-slate-800">{c.title}</h3>
              <p class="text-xs text-slate-400">{c.category} · {c.duration}</p>
              <div class="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div class="{c.progress === 100 ? 'bg-emerald-500' : 'bg-purple-500'} h-full rounded-full transition-all" style="width: {c.progress}%"></div>
              </div>
            </div>
            <span class="text-lg font-bold {c.progress === 100 ? 'text-emerald-600' : 'text-purple-600'} flex-shrink-0">{c.progress}%</span>
          </div>
        {/each}
      </div>

    <!-- Certifications -->
    {:else if activeTab === 'certs'}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        {#each certifications as cert}
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-start gap-4">
            <div class="w-12 h-12 rounded-xl {cert.status === 'Active' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400'} flex items-center justify-center flex-shrink-0">
              <Award size={22} />
            </div>
            <div>
              <h3 class="font-bold text-slate-800">{cert.name}</h3>
              {#if cert.earned !== ''}
                <p class="text-xs text-slate-400 mt-0.5">Earned: {cert.earned} · Expires: {cert.expires}</p>
              {:else}
                <p class="text-xs text-slate-400 mt-0.5">In progress</p>
              {/if}
              <span class="mt-2 inline-flex text-xs font-semibold px-2 py-0.5 rounded-full {cert.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">{cert.status}</span>
            </div>
          </div>
        {/each}
      </div>

    <!-- AI Recommendations -->
    {:else}
      <div class="flex flex-col gap-4">
        {#each aiRecs as rec}
          <div class="bg-white rounded-2xl border border-slate-200 hover:border-violet-300 shadow-sm p-5 flex items-center gap-5 group hover:shadow-md transition-all">
            <div class="w-12 h-12 rounded-xl {rec.color} text-white flex items-center justify-center flex-shrink-0">
              <Brain size={22} />
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-slate-800 group-hover:text-violet-700 transition-colors">{rec.title}</h3>
              <p class="text-xs text-slate-400 mt-0.5">{rec.reason}</p>
            </div>
            <div class="text-right flex-shrink-0">
              <p class="text-sm font-bold text-violet-700">{rec.match}% match</p>
              <button class="mt-1 text-xs font-semibold text-violet-700 bg-violet-100 hover:bg-violet-200 px-3 py-1.5 rounded-lg transition-colors">
                Enroll 
              </button>
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </div>
</div>
