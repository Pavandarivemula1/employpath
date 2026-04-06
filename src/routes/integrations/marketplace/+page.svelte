<script lang="ts">
  import { Store, DownloadCloud, CheckCircle } from 'lucide-svelte';

  const apps = [
    { title: 'Slack Enterprise Grid', category: 'Communication', users: '1.2M Installs', status: 'Installed' },
    { title: 'Google Workspace', category: 'Identity & Email', users: '4M Installs', status: 'Installed' },
    { title: 'Intuit QuickBooks', category: 'Accounting ERP', users: '800K Installs', status: 'Available' },
    { title: 'Okta Identity SSO', category: 'Identity & Access', users: '650K Installs', status: 'Available' },
  ];
</script>

<svelte:head><title>Integration Marketplace — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Global Catalog</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Integration <em style="color:var(--accent);">Marketplace</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Securely provision authorized third-party applications connecting securely to the core graph</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Store size={16}/> Authorized Application Store</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;">
      {#each apps as a}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;flex-direction:column;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px;">
             <div>
               <div style="font-size:16px;font-weight:700;color:var(--ink);">{a.title}</div>
               <div style="font-size:11.5px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:4px;">{a.category}</div>
             </div>
             {#if a.status === 'Installed'}
               <div style="width:24px;height:24px;color:#16a34a;background:#dcfce7;display:flex;align-items:center;justify-content:center;border-radius:50%;"><CheckCircle size={14}/></div>
             {/if}
          </div>
          
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;">
             <div style="font-size:11px;font-weight:600;color:var(--ink-muted);">{a.users}</div>
             <button class="btn btn-{a.status === 'Installed'?'ghost':'accent'}" style="font-size:11px;padding:6px 12px;{a.status === 'Installed'?'':'background:var(--accent);color:var(--white);border:none;'}">
               {#if a.status === 'Installed'} Configure App {:else} <DownloadCloud size={14}/> Install Adapter {/if}
             </button>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
