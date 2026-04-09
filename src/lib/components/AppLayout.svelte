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

  <!-- Main content wrapper -->
  <div style="flex:1; display:flex; flex-direction:column; overflow:hidden;">
    <div class="command-bar">
      <div style="display:flex; align-items:center; gap:24px;">
         <div class="search-container s-jZJiUkwef1J0">
           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="search-icon"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
           <input type="text" placeholder="Command K to jump anywhere in {moduleName}..." />
           <div class="kbd-shortcut">⌘K</div>
         </div>
      </div>
      <div class="top-actions">
        <button class="icon-btn tooltip-parent" aria-label="Notifications">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
        </button>
        <button class="icon-btn tooltip-parent" aria-label="Settings">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </div>
    </div>

    <!-- Main content -->
    <main style="flex:1; overflow-x:hidden; overflow-y:auto; background:var(--surface); display:flex; flex-direction:column; position:relative;">
    {#if isLoading}
      <div class="structural-loader universal-skeleton">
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
    <div style="flex:1; display:flex; flex-direction:column; opacity:{isLoading ? '0' : '1'}; transition:opacity .2s;">
      {@render children?.()}
    </div>
  </main>
  </div>
</div>

<style>
  @media (max-width: 900px) {
    .app-sidebar { position: absolute; z-index: 90; top: 0; bottom: 0; box-shadow: 4px 0 24px rgba(0,0,0,0.1); background: var(--white) !important; }
  }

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
    .universal-skeleton { padding: 16px; }
    .skeleton-header { height: 80px; margin-bottom: 16px; }
    .skeleton-bento { display: flex; flex-direction: column; gap:16px; }
    .skel-box { height: 150px; grid-column: span 12; }
    .skel-large { height: 100px; }
  }

  .command-bar { background: var(--white); padding: 16px 32px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; z-index: 50; }
  .search-container { display: flex; align-items: center; background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 8px 16px; width: 440px; transition: box-shadow 0.2s, border-color 0.2s; }
  .search-container:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
  .search-icon { color: var(--ink-muted); margin-right: 12px; }
  .search-container input { flex: 1; border: none; background: transparent; font-family: 'DM Sans', sans-serif; font-size: 14px; outline: none; color: var(--ink); }
  .search-container input::placeholder { color: var(--ink-muted); }
  .kbd-shortcut { font-size: 11px; background: var(--white); border: 1px solid var(--border); padding: 2px 6px; border-radius: 4px; color: var(--ink-muted); font-weight: 600; }
  .top-actions { display: flex; gap: 16px; }
  .icon-btn { background: transparent; border: none; cursor: pointer; color: var(--ink-soft); position: relative; padding: 4px; transition: color 0.2s; }
  .icon-btn:hover { color: var(--ink); }
  @media (max-width: 1024px) {
    .search-container { width: 300px; }
  }
  @media (max-width: 768px) {
    .search-container { width: 100%; }
    .command-bar { padding: 16px; flex-direction: column; align-items: flex-start; gap: 16px; }
    .command-bar > div:first-child { width: 100%; flex-direction: column; align-items: flex-start; gap: 12px; }
  }
</style>
