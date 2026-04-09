<script lang="ts">
  import { page, navigating } from '$app/stores';
  import { slide } from 'svelte/transition';
  import './layout.css';
  import './landing.css';
  import Logo from '$lib/components/Logo.svelte';
  import { Menu, X, ChevronDown, ChevronRight, LayoutDashboard,
    Users, ClipboardList, DollarSign, Clock, CalendarOff,
    Database, Target, Heart, ShieldCheck, BarChart2,
    GraduationCap, Globe, Wallet, User, Smartphone, Plug,
    Building2, Store, Landmark, Factory, Activity, BookOpen, FileText, Headphones,
    ArrowUp, ArrowDown
  } from 'lucide-svelte';

  let contentShell: HTMLElement | undefined = $state();
  let mobileMenuOpen = $state(false);
  let openMenu = $state<string | null>(null);
  let { children } = $props();
  let isLoading = $derived(!!$navigating);

  let currentPath = $derived($page.url.pathname);
  let isAuthRoute = $derived(currentPath.startsWith('/login') || currentPath.startsWith('/signup'));
  let isPublicPage = $derived(
    currentPath === '/' ||
    currentPath.startsWith('/jobs') ||
    currentPath.startsWith('/blog') ||
    currentPath.startsWith('/about') ||
    currentPath.startsWith('/pricing') ||
    currentPath.startsWith('/contact') ||
    currentPath.startsWith('/terms') ||
    currentPath.startsWith('/small-business') ||
    currentPath.startsWith('/global') ||
    currentPath.startsWith('/mobile') ||
    currentPath.startsWith('/platform')
  );

  function toggle(id: string) { openMenu = openMenu === id ? null : id; }
  function closeAll() { openMenu = null; mobileMenuOpen = false; }

  // ── ADP-inspired nav structure ─────────────────────────────────

  const products = [
    { href:'/dashboard',    label:'Main Overview',      desc:'Central command center',icon: LayoutDashboard,color:'#1e293b' },
    { href:'/ats',          label:'Talent Acquisition', desc:'Hire smarter with AI', icon: Users,        color:'#2563eb' },
    { href:'/onboarding',   label:'Onboarding',         desc:'Automated new-hire flow',icon: ClipboardList,color:'#0d9488' },
    { href:'/payroll',      label:'Payroll',             desc:'Accurate payroll at scale',icon: DollarSign, color:'#059669' },
    { href:'/attendance',   label:'Time & Attendance',   desc:'Real-time tracking',   icon: Clock,         color:'#7c3aed' },
    { href:'/leave',        label:'Leave Management',    desc:'Smart leave workflows', icon: CalendarOff,   color:'#d97706' },
    { href:'/hris',         label:'HRIS',                desc:'Single source of truth', icon: Database,     color:'#4f46e5' },
    { href:'/performance',  label:'Performance',         desc:'360° reviews & OKRs',  icon: Target,        color:'#ea580c' },
    { href:'/benefits',     label:'Benefits',            desc:'End-to-end benefits',   icon: Heart,         color:'#db2777' },
    { href:'/compliance',   label:'Compliance',          desc:'Stay audit-ready',      icon: ShieldCheck,   color:'#dc2626' },
    { href:'/analytics',    label:'Analytics',           desc:'Workforce insights',    icon: BarChart2,     color:'#0891b2' },
    { href:'/learning',     label:'Learning & Dev',      desc:'Upskill your team',     icon: GraduationCap, color:'#9333ea' },
    { href:'/integrations', label:'Integrations',        desc:'Connect your stack',    icon: Plug,          color:'#6366f1' },
  ];

  const solutions = [
    {
      heading: 'By Company Size',
      items: [
        { href:'/small-business', label:'Small Business',     desc:'1–50 employees',    icon: Store     },
        { href:'/dashboard', label:'Midsized Business',  desc:'51–500 employees',  icon: Building2 },
        { href:'/dashboard', label:'Large Enterprise',   desc:'500+ employees',    icon: Landmark  },
        { href:'/global',    label:'Global Workforce',   desc:'Multi-country ops', icon: Globe     },
      ]
    },
    {
      heading: 'By Industry',
      items: [
        { href:'/dashboard', label:'Technology',    desc:'Fast-growing tech teams', icon: Smartphone },
        { href:'/dashboard', label:'Manufacturing', desc:'Shift & plant workers',   icon: Factory   },
        { href:'/finance',   label:'Finance & FS',  desc:'Regulated workforce',      icon: Wallet    },
        { href:'/dashboard', label:'Healthcare',    desc:'Clinical & admin staff',   icon: Activity  },
      ]
    }
  ];

  const resources = [
    { href:'/blog',      label:'Blog & Insights',      icon: BookOpen,   desc:'HR trends & guides'     },
    { href:'/dashboard', label:'Case Studies',          icon: FileText,   desc:'Customer success'       },
    { href:'/dashboard', label:'Payroll Calculator',    icon: DollarSign, desc:'Estimate in seconds'    },
    { href:'/dashboard', label:'Help Center',           icon: Headphones, desc:'Docs & support portal'  },
  ];

  const menus: Record<string, boolean> = {};
</script>

{#if !isAuthRoute}
<nav style="position:fixed;z-index:200;">
  <a href="/" onclick={closeAll} style="text-decoration:none;display:flex;align-items:center;">
    <Logo size="md" />
  </a>

  <!-- Desktop links -->
  <ul class="nav-links" style="gap:0;">

    <!-- Products -->
    <li style="position:relative;">
      <button onclick={() => toggle('products')}
        style="background:none;border:none;cursor:pointer;font-size:14px;font-weight:500;color:{openMenu==='products'?'var(--ink)':'var(--ink-soft)'};display:flex;align-items:center;gap:3px;padding:6px 10px;border-radius:8px;font-family:'DM Sans',sans-serif;transition:all .15s;"
        onmouseenter={e=>(e.currentTarget as HTMLElement).style.color='var(--ink)'}
        onmouseleave={e=>(e.currentTarget as HTMLElement).style.color=openMenu==='products'?'var(--ink)':'var(--ink-soft)'}
      >
        Products <ChevronDown size={12} style="transition:transform .2s;transform:{openMenu==='products'?'rotate(180deg)':'none'}" />
      </button>
      {#if openMenu === 'products'}
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div transition:slide={{ duration:160 }}
          style="position:absolute;top:calc(100% + 10px);left:50%;transform:translateX(-50%);width:680px;background:var(--white);border:1px solid var(--border);border-radius:20px;box-shadow:0 20px 60px rgba(13,15,18,.12);padding:20px 22px;z-index:300;"
          onmouseleave={() => openMenu=null}
        >
          <p style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--ink-muted);margin-bottom:14px;">All Products</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px;">
            {#each products as p}
              <a href={p.href} onclick={closeAll}
                style="display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;text-decoration:none;transition:background .15s;"
                onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--surface)'}
                onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}
              >
                <span style="width:30px;height:30px;border-radius:8px;background:{p.color}18;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                  <p.icon size={14} style="color:{p.color};" />
                </span>
                <span>
                  <span style="display:block;font-size:12.5px;font-weight:600;color:var(--ink);">{p.label}</span>
                  <span style="display:block;font-size:11px;color:var(--ink-muted);">{p.desc}</span>
                </span>
              </a>
            {/each}
          </div>
        </div>
      {/if}
    </li>

    <!-- Solutions -->
    <li style="position:relative;">
      <button onclick={() => toggle('solutions')}
        style="background:none;border:none;cursor:pointer;font-size:14px;font-weight:500;color:{openMenu==='solutions'?'var(--ink)':'var(--ink-soft)'};display:flex;align-items:center;gap:3px;padding:6px 10px;border-radius:8px;font-family:'DM Sans',sans-serif;transition:all .15s;"
        onmouseenter={e=>(e.currentTarget as HTMLElement).style.color='var(--ink)'}
        onmouseleave={e=>(e.currentTarget as HTMLElement).style.color=openMenu==='solutions'?'var(--ink)':'var(--ink-soft)'}
      >
        Solutions <ChevronDown size={12} style="transition:transform .2s;transform:{openMenu==='solutions'?'rotate(180deg)':'none'}" />
      </button>
      {#if openMenu === 'solutions'}
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div transition:slide={{ duration:160 }}
          style="position:absolute;top:calc(100% + 10px);left:50%;transform:translateX(-50%);width:520px;background:var(--white);border:1px solid var(--border);border-radius:20px;box-shadow:0 20px 60px rgba(13,15,18,.12);padding:20px 22px;z-index:300;"
          onmouseleave={() => openMenu=null}
        >
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
            {#each solutions as section}
              <div>
                <p style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--ink-muted);margin-bottom:10px;">{section.heading}</p>
                {#each section.items as item}
                  <a href={item.href} onclick={closeAll}
                    style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;text-decoration:none;transition:background .15s;"
                    onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--surface)'}
                    onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}
                  >
                    <item.icon size={14} style="color:var(--ink-muted);flex-shrink:0;" />
                    <span>
                      <span style="display:block;font-size:12.5px;font-weight:600;color:var(--ink);">{item.label}</span>
                      <span style="display:block;font-size:11px;color:var(--ink-muted);">{item.desc}</span>
                    </span>
                  </a>
                {/each}
              </div>
            {/each}
          </div>
        </div>
      {/if}
    </li>

    <!-- Find Jobs -->
    <li>
      <a href="/jobs" class="{currentPath.startsWith('/jobs') ? 'active-link' : ''}"
        style="font-size:14px;font-weight:500;color:var(--ink-soft);text-decoration:none;padding:6px 10px;border-radius:8px;display:block;transition:color .15s;"
        onclick={closeAll}
        onmouseenter={e=>(e.currentTarget as HTMLElement).style.color='var(--ink)'}
        onmouseleave={e=>(e.currentTarget as HTMLElement).style.color='var(--ink-soft)'}>
        Find Jobs
      </a>
    </li>

    <!-- Resources -->
    <li style="position:relative;">
      <button onclick={() => toggle('resources')}
        style="background:none;border:none;cursor:pointer;font-size:14px;font-weight:500;color:{openMenu==='resources'?'var(--ink)':'var(--ink-soft)'};display:flex;align-items:center;gap:3px;padding:6px 10px;border-radius:8px;font-family:'DM Sans',sans-serif;transition:all .15s;"
        onmouseenter={e=>(e.currentTarget as HTMLElement).style.color='var(--ink)'}
        onmouseleave={e=>(e.currentTarget as HTMLElement).style.color=openMenu==='resources'?'var(--ink)':'var(--ink-soft)'}
      >
        Resources <ChevronDown size={12} style="transition:transform .2s;transform:{openMenu==='resources'?'rotate(180deg)':'none'}" />
      </button>
      {#if openMenu === 'resources'}
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div transition:slide={{ duration:160 }}
          style="position:absolute;top:calc(100% + 10px);left:50%;transform:translateX(-50%);width:340px;background:var(--white);border:1px solid var(--border);border-radius:20px;box-shadow:0 20px 60px rgba(13,15,18,.12);padding:16px 18px;z-index:300;"
          onmouseleave={() => openMenu=null}
        >
          {#each resources as r}
            <a href={r.href} onclick={closeAll}
              style="display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;text-decoration:none;transition:background .15s;"
              onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--surface)'}
              onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}
            >
              <span style="width:30px;height:30px;border-radius:8px;background:var(--surface);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <r.icon size={14} style="color:var(--accent);" />
              </span>
              <span>
                <span style="display:block;font-size:12.5px;font-weight:600;color:var(--ink);">{r.label}</span>
                <span style="display:block;font-size:11px;color:var(--ink-muted);">{r.desc}</span>
              </span>
            </a>
          {/each}
        </div>
      {/if}
    </li>

    <!-- Pricing -->
    <li>
      <a href="/pricing" class="{currentPath.startsWith('/pricing') ? 'active-link' : ''}"
        style="font-size:14px;font-weight:500;color:var(--ink-soft);text-decoration:none;padding:6px 10px;border-radius:8px;display:block;transition:color .15s;"
        onclick={closeAll}
        onmouseenter={e=>(e.currentTarget as HTMLElement).style.color='var(--ink)'}
        onmouseleave={e=>(e.currentTarget as HTMLElement).style.color='var(--ink-soft)'}>
        Pricing
      </a>
    </li>

    <!-- About Us -->
    <li>
      <a href="/about" class="{currentPath.startsWith('/about') ? 'active-link' : ''}"
        style="font-size:14px;font-weight:500;color:var(--ink-soft);text-decoration:none;padding:6px 10px;border-radius:8px;display:block;transition:color .15s;"
        onclick={closeAll}
        onmouseenter={e=>(e.currentTarget as HTMLElement).style.color='var(--ink)'}
        onmouseleave={e=>(e.currentTarget as HTMLElement).style.color='var(--ink-soft)'}>
        About Us
      </a>
    </li>

    <!-- Contact -->
    <li>
      <a href="/contact" class="{currentPath.startsWith('/contact') ? 'active-link' : ''}"
        style="font-size:14px;font-weight:500;color:var(--ink-soft);text-decoration:none;padding:6px 10px;border-radius:8px;display:block;transition:color .15s;"
        onclick={closeAll}
        onmouseenter={e=>(e.currentTarget as HTMLElement).style.color='var(--ink)'}
        onmouseleave={e=>(e.currentTarget as HTMLElement).style.color='var(--ink-soft)'}>
        Contact
      </a>
    </li>

  </ul>

  <!-- CTA -->
  <div class="nav-actions">
    <a href="/login"  class="btn btn-ghost" style="font-size:13px;">Log in</a>
    <a href="/login"  class="btn btn-outline" style="font-size:13px;">Free Trial</a>
    <a href="/dashboard" class="btn btn-primary" style="font-size:13px;">
      Get Demo <ChevronRight size={12} />
    </a>
    <button onclick={() => mobileMenuOpen = !mobileMenuOpen}
      class="mobile-ham"
      style="display:none;background:none;border:none;cursor:pointer;padding:4px;color:var(--ink-soft);"
      aria-label="Menu">
      {#if mobileMenuOpen}<X size={22} />{:else}<Menu size={22} />{/if}
    </button>
  </div>
</nav>

<!-- Mobile drawer -->
{#if mobileMenuOpen}
  <div transition:slide={{ duration:200 }}
    style="position:fixed;top:64px;left:0;right:0;z-index:199;background:var(--white);border-bottom:1px solid var(--border);padding:16px 24px 24px;overflow-y:auto;max-height:80vh;">
    <p style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--ink-muted);margin-bottom:8px;">Products</p>
    {#each products as p}
      <a href={p.href} onclick={closeAll}
        style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:500;color:var(--ink-soft);text-decoration:none;padding:8px 10px;border-radius:8px;">
        <p.icon size={13} style="color:{p.color};" />{p.label}
      </a>
    {/each}
    <div style="border-top:1px solid var(--border);margin-top:12px;padding-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
      <a href="/login"     class="btn btn-outline" style="font-size:13px;">Log in</a>
      <a href="/login"     class="btn btn-ghost"   style="font-size:13px;">Free Trial</a>
      <a href="/dashboard" class="btn btn-primary"  style="font-size:13px;">Get Demo</a>
    </div>
  </div>
{/if}
{/if}

<!-- Dashboard / Internal App Layout -->
{#if !isAuthRoute && !isPublicPage}
  <div class="desktop-layout-wrapper">
    <!-- 1. The Global Parent Rail -->
    <aside class="global-rail">
      <div class="global-rail-content">
        {#each products as p}
          <a href={p.href} title={p.label} class="global-rail-item {currentPath.startsWith(p.href) ? 'active' : ''}" style="--item-color: {p.color};">
            <p.icon size={20} stroke-width={currentPath.startsWith(p.href) ? "2.5" : "2"} />
          </a>
        {/each}
      </div>
      <div class="global-rail-footer">
        <button class="settings-btn" title="User Settings">SC</button>
      </div>
    </aside>

    <!-- App/Module Shell -->
    <div bind:this={contentShell} class="app-module-shell">
      {#if isLoading}
        <div class="structural-loader universal-skeleton">
          <!-- Responsive Skeleton UI Layout -->
          <div class="skeleton-header"></div>
          <div class="skeleton-bento">
             <div class="skel-box skel-large"></div>
             <div class="skel-box skel-med"></div>
             <div class="skel-box skel-small"></div>
             <div class="skel-box skel-small"></div>
             <div class="skel-box skel-med"></div>
          </div>
        </div>
      {/if}
      <main class="main-content" style="opacity: {isLoading ? '0' : '1'}; transition: opacity 0.2s;">
        {@render children?.()}
      </main>
    </div>
  </div>

<!-- Public Layout (Auth / Landing) -->
{:else}
  <div bind:this={contentShell} style="
    {isAuthRoute ? 'height:100vh;' : 'min-height:calc(100vh - 64px);margin-top:64px;'}
    display:flex;
    flex-direction:column;
    width:100%;
    overflow-y:auto;
    scroll-behavior:smooth;
    background:{currentPath==='/' ? 'var(--white)' : 'var(--surface)'};
  ">
    <main style="flex:1;display:flex;flex-direction:column;width:100%;">
      {@render children?.()}
    </main>
  </div>
{/if}

<style>
  :global(.active-link) {
    color: var(--ink) !important;
    font-weight: 600 !important;
  }
  @media (max-width: 1024px) {
    :global(nav .nav-links)        { display: none !important; }
    :global(nav .nav-actions .btn:not(.mobile-ham)) { display: none !important; }
    :global(nav .mobile-ham)       { display: block !important; }
  }

  /* Responsive App Layout */
  .desktop-layout-wrapper { display:flex; flex:1; height:calc(100vh - 64px); margin-top:64px; width:100%; overflow:hidden; font-family:'DM Sans',sans-serif; background:var(--surface); }
  .global-rail { width:68px; background:var(--white); border-right:1px solid var(--border); display:flex; flex-direction:column; align-items:center; padding:16px 0; z-index:150; flex-shrink:0; transition: width 0.2s; }
  .global-rail-content { display:flex; flex-direction:column; gap:12px; flex:1; overflow-y:auto; overflow-x:auto; width:100%; align-items:center; scrollbar-width: none; }
  .global-rail-content::-webkit-scrollbar { display: none; }
  .global-rail-item { width:40px; height:40px; border-radius:12px; background:transparent; display:flex; align-items:center; justify-content:center; color:var(--ink-muted); transition:all .2s; }
  .global-rail-item:hover:not(.active) { background:var(--surface); color:var(--ink-soft); }
  .global-rail-item.active { background:var(--surface); color:var(--item-color); background: color-mix(in srgb, var(--item-color) 15%, transparent); }
  .global-rail-footer { margin-top:auto; padding-top:16px; border-top:1px solid var(--border); display:flex; flex-direction:column; gap:12px; align-items:center; width:100%; }
  .settings-btn { width:40px; height:40px; border-radius:50%; background:var(--surface); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; color:var(--ink); font-weight:600; font-size:12px; cursor:pointer; }
  .app-module-shell { flex:1; display:flex; flex-direction:column; overflow-y:auto; overflow-x:hidden; position:relative; scroll-behavior:smooth; }
  .main-content { flex:1; display:flex; flex-direction:column; width:100%; }

  /* Universal Premium Skeleton */
  .structural-loader { animation: pulseLoader 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
  @keyframes pulseLoader { 0%, 100% { opacity: 1; } 50% { opacity: .6; } }
  .universal-skeleton { position:absolute; inset:0; z-index:10; background:var(--surface); padding:32px; display:flex; flex-direction:column; gap:24px; pointer-events: none; }
  .skeleton-header { height: 100px; background:rgba(0,0,0,0.03); border-radius:16px; width:100%; margin-bottom:24px; }
  .skeleton-bento { display:grid; grid-template-columns: repeat(12, 1fr); gap: 24px; }
  .skel-box { background:rgba(0,0,0,0.03); border-radius:16px; height: 300px; }
  .skel-large { grid-column: span 12; height: 180px; }
  .skel-med { grid-column: span 8; }
  .skel-small { grid-column: span 4; }

  @media (max-width: 768px) {
    .desktop-layout-wrapper { flex-direction: column; }
    .global-rail { width: 100%; height: 60px; border-right: none; border-top: 1px solid var(--border); flex-direction: row; padding: 0; order: 10; position: fixed; bottom: 0; z-index: 1000; box-shadow: 0 -4px 12px rgba(0,0,0,0.05); }
    .global-rail-content { flex-direction: row; gap: 4px; padding: 0 12px; align-items: center; justify-content: flex-start; }
    .global-rail-item { width: 44px; height: 44px; flex-shrink: 0; }
    .global-rail-footer { display: none; }
    .app-module-shell { padding-bottom: 60px; }
    
    .universal-skeleton { padding: 16px; }
    .skeleton-header { height: 80px; margin-bottom: 16px; }
    .skeleton-bento { display: flex; flex-direction: column; gap:16px; }
    .skel-box { height: 150px; grid-column: span 12; }
    .skel-large { height: 100px; }
  }
</style>
