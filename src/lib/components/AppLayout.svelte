<script lang="ts">
  import { page, navigating } from '$app/stores';
  import '../../routes/landing.css';

  interface NavItem {
    href: string;
    label: string;
    icon: any;
    badge?: string | number;
    exact?: boolean;
  }

  interface Props {
    moduleName: string;
    moduleSubtitle: string;
    navItems: NavItem[];
    children?: any;
    accentColor?: string;
  }

  let { moduleName, moduleSubtitle, navItems, children, accentColor = 'var(--accent)' }: Props = $props();

  let currentPath = $derived($page.url.pathname);
  let isLoading = $derived(!!$navigating);
  let isSidebarOpen = $state(true);

  function isActive(href: string, exact = false) {
    return exact ? currentPath === href : currentPath.startsWith(href);
  }
</script>

<div style="display:flex; flex:1; height:calc(100vh - 64px); overflow:hidden; font-family:'DM Sans',sans-serif;">

  <!-- Child Sidebar -->
  <aside class="app-sidebar" style="width:{isSidebarOpen ? '200px' : '0px'}; opacity:{isSidebarOpen ? '1' : '0'}; background:#fafbfc; border-right:{isSidebarOpen ? '1px solid var(--border)' : 'none'}; display:flex; flex-direction:column; height:100%; flex-shrink:0; overflow:hidden; transition:all .25s cubic-bezier(0.4, 0, 0.2, 1); pointer-events:{isSidebarOpen ? 'auto' : 'none'};">
    <div style="width:200px; display:flex; flex-direction:column; height:100%;">
      <!-- Section logo / label -->
      <div style="padding:16px 16px 12px;border-bottom:1px solid var(--border);margin-bottom:8px;flex-shrink:0;">
        <div style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--ink);">
          <span style="width:7px;height:7px;background:{accentColor};border-radius:50%;flex-shrink:0;"></span>
          {moduleName}
        </div>
        <div style="font-size:10.5px;color:var(--ink-muted);margin-top:2px;padding-left:13px;">{moduleSubtitle}</div>
      </div>

      <!-- Navigation List -->
      <div class="sidebar-nav-list" style="padding:4px 8px; flex:1; display:flex; flex-direction:column; overflow-y:auto; overflow-x:hidden;">
        {#each navItems as item}
          <a
            href={item.href}
            class="preview-nav-item {isActive(item.href, item.exact ?? false) ? 'active' : ''}"
            style="text-decoration:none; border-radius:var(--r-sm); margin-bottom:1px; justify-content:space-between;"
          >
            <span style="display:flex;align-items:center;gap:8px;">
              <item.icon size={13} />
              {item.label}
            </span>
            {#if item.badge}
              <span style="background:{accentColor};color:var(--ink);font-size:9px;font-weight:700;padding:1px 6px;border-radius:100px;">{item.badge}</span>
            {/if}
          </a>
        {/each}
      </div>

      <!-- Footer links -->
      <div style="padding:12px 16px;border-top:1px solid var(--border);flex-shrink:0;">
        <div style="font-size:10px;color:var(--ink-muted);font-weight:500;margin-bottom:8px;text-transform:uppercase;letter-spacing:.08em;">EmployPath System</div>
        {#each [['/', 'Home'], ['/terms', 'Privacy'], ['/terms', 'Terms']] as [href, label]}
          <a {href} style="display:block;font-size:11px;color:var(--ink-muted);text-decoration:none;padding:3px 0;transition:color .15s;"
             onmouseenter={e => (e.currentTarget as HTMLElement).style.color='var(--ink)'}
             onmouseleave={e => (e.currentTarget as HTMLElement).style.color='var(--ink-muted)'}
          >{label}</a>
        {/each}
      </div>
    </div>
  </aside>

  <!-- Sidebar Toggle Button -->
  <button onclick={() => isSidebarOpen = !isSidebarOpen}
    style="position:absolute; bottom:20px; left:{isSidebarOpen ? '184px' : '16px'}; z-index:20; width:32px; height:32px; border-radius:50%; background:var(--surface); border:1px solid var(--border); box-shadow:0 2px 12px rgba(0,0,0,0.05); display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--ink-soft); transition:all .25s cubic-bezier(0.4, 0, 0.2, 1);"
    onmouseenter={e=>(e.currentTarget as HTMLElement).style.color='var(--ink)'}
    onmouseleave={e=>(e.currentTarget as HTMLElement).style.color='var(--ink-soft)'}
    title={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="transform: {isSidebarOpen ? 'rotate(180deg)' : 'none'}; transition:transform 0.25s;"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </button>

  <!-- Main content -->
  <main style="flex:1; overflow-x:hidden; overflow-y:auto; background:var(--surface); display:flex; flex-direction:column; position:relative;">
    {#if isLoading}
      <div class="structural-loader" style="padding:28px 32px; display:flex; flex-direction:column; gap:24px; position:absolute; inset:0; z-index:10; background:var(--surface);">
        <!-- Hero skeleton -->
        <div style="height:140px; background:rgba(0,0,0,0.03); border-radius:var(--r-lg); width:100%;"></div>
        
        <div style="display:flex; gap:24px; flex-wrap:wrap;">
          <!-- Main pipeline skeleton -->
          <div style="display:flex; flex-direction:column; gap:16px; flex:2; min-width:300px;">
            <div style="height:64px; background:rgba(0,0,0,0.02); border-radius:var(--r-sm); width:100%;"></div>
            <div style="height:64px; background:rgba(0,0,0,0.02); border-radius:var(--r-sm); width:100%;"></div>
            <div style="height:64px; background:rgba(0,0,0,0.02); border-radius:var(--r-sm); width:100%;"></div>
            <div style="height:64px; background:rgba(0,0,0,0.02); border-radius:var(--r-sm); width:100%;"></div>
          </div>
          <!-- Side/playbooks skeleton -->
          <div style="display:flex; flex-direction:column; gap:16px; flex:1; min-width:200px;">
            <div style="height:200px; background:rgba(0,0,0,0.02); border-radius:var(--r-lg); width:100%;"></div>
            <div style="height:100px; background:rgba(0,0,0,0.02); border-radius:var(--r-lg); width:100%;"></div>
          </div>
        </div>
      </div>
    {/if}
    <div style="flex:1; display:flex; flex-direction:column; opacity:{isLoading ? '0' : '1'}; transition:opacity .2s;">
      {@render children?.()}
    </div>
  </main>
</div>

<style>
  @media (max-width: 900px) {
    .app-sidebar { display: none; }
  }
  .structural-loader {
    animation: pulseLoader 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  @keyframes pulseLoader {
    0%, 100% { opacity: 1; }
    50% { opacity: .6; }
  }
</style>
