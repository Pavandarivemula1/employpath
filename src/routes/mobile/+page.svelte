<script lang="ts">
  import {
    Smartphone, Wifi, QrCode, Map, Star, Apple, Play,
    Clock, CalendarOff, FileText, CheckCircle, ChevronRight
  } from 'lucide-svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const features = [
    { icon: Clock,       label: 'Attendance via Phone',  desc: 'GPS & selfie check-in for field and remote teams.',             color: 'bg-blue-100 text-blue-700'    },
    { icon: CalendarOff, label: 'Leave Requests',        desc: 'Apply for and track leave status on the go.',                  color: 'bg-amber-100 text-amber-700'  },
    { icon: FileText,    label: 'Payslip Access',        desc: 'Download and share payslips instantly from your phone.',       color: 'bg-emerald-100 text-emerald-700'},
    { icon: CheckCircle, label: 'Manager Approvals',     desc: 'Approve timesheets, expenses, and leaves with one tap.',       color: 'bg-violet-100 text-violet-700' },
    { icon: Map,         label: 'GPS Field Tracking',    desc: 'Live location tracking for field staff and delivery teams.',    color: 'bg-teal-100 text-teal-700'    },
    { icon: QrCode,      label: 'QR Code Check-In',      desc: 'Contactless attendance with office QR codes.',                 color: 'bg-pink-100 text-pink-700'    },
  ];

  const stats = [
    { value: '50,000+', label: 'Downloads',    color: 'text-blue-600'    },
    { value: '4.8',    label: 'App Rating',   color: 'text-amber-500'   },
    { value: '99.9%',   label: 'Uptime SLA',   color: 'text-emerald-600' },
    { value: '120+',    label: 'Countries',    color: 'text-violet-600'  },
  ];
</script>

<svelte:head>
  <title>Mobile Workforce Platform  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Mobile Workforce Platform"
    subtitle="Full HR capabilities on iOS and Android for your entire team"
    icon={Smartphone}
    color="blue"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Mobile', href: '/mobile' }]}
    primaryAction={{ label: 'Download App' }}
    secondaryAction={{ label: 'View Demo' }}
  />

  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

    <!-- Hero block -->
    <div class="bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] rounded-3xl p-8 mb-10 text-white relative overflow-hidden">
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-0 right-0 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl"></div>
        <div class="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>
      <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <div class="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
            <Smartphone size={12} /> Mobile-First HR
          </div>
          <h2 class="text-3xl font-extrabold leading-tight mb-4">HR in your pocket.<br />For every employee.</h2>
          <p class="text-slate-400 text-base leading-relaxed mb-6">The EmployPath mobile app gives every employee and manager a full-featured HR experience  from check-in to payslips to approvals  all from their phone.</p>
          <div class="flex gap-3 flex-wrap">
            <a href="/" class="flex items-center gap-2 bg-white text-slate-900 font-bold px-5 py-3 rounded-2xl hover:bg-slate-100 transition-colors shadow-lg">
              <Apple size={20} /> App Store
            </a>
            <a href="/" class="flex items-center gap-2 bg-white text-slate-900 font-bold px-5 py-3 rounded-2xl hover:bg-slate-100 transition-colors shadow-lg">
              <Play size={20} /> Google Play
            </a>
          </div>
        </div>
        <!-- Phone mockup (CSS) -->
        <div class="hidden lg:flex items-center justify-center">
          <div class="w-52 h-96 bg-slate-800 rounded-[2.5rem] border-4 border-slate-600 shadow-2xl relative overflow-hidden">
            <div class="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-slate-700 rounded-full"></div>
            <div class="absolute inset-0 top-6 bg-gradient-to-b from-blue-600 to-teal-500 flex flex-col items-center justify-center gap-4 p-4">
              <div class="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <Smartphone size={24} class="text-white" />
              </div>
              <p class="text-white font-bold text-center text-sm">Good morning, Jordan! </p>
              <div class="w-full bg-white/10 rounded-xl p-3 space-y-2">
                {#each ['9:02 AM  Checked In','San Francisco Office','Clear  62°F'] as item}
                  <p class="text-white/80 text-xs">{item}</p>
                {/each}
              </div>
              <div class="grid grid-cols-2 gap-2 w-full">
                {#each [['','Leave','4 days'],['','Payslip','Mar 2026'],['','Goals','88%'],['','Metrics','+12%']] as [e,l,v]}
                  <div class="bg-white/10 rounded-xl p-2 text-center">
                    <p class="text-lg">{e}</p>
                    <p class="text-white text-[10px] font-semibold">{l}</p>
                    <p class="text-white/70 text-[9px]">{v}</p>
                  </div>
                {/each}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
      {#each stats as s}
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
          <p class="text-3xl font-extrabold {s.color}">{s.value}</p>
          <p class="text-sm text-slate-500 mt-1">{s.label}</p>
        </div>
      {/each}
    </div>

    <!-- Features Grid -->
    <div>
      <h2 class="text-2xl font-bold text-slate-800 mb-6 text-center">Everything your team needs, on mobile</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {#each features as f}
          <div class="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md transition-all duration-200 p-5 flex items-start gap-4">
            <div class="w-11 h-11 rounded-xl {f.color} flex items-center justify-center flex-shrink-0">
              <f.icon size={20} />
            </div>
            <div>
              <h3 class="font-bold text-slate-800 mb-1">{f.label}</h3>
              <p class="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
