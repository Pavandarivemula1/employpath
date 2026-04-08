<script lang="ts">
  import '../../landing.css';
  import { 
    Key, Fingerprint, Database, Mail, GitBranch, 
    MessageSquare, MonitorSmartphone, Shield, CheckCircle2, 
    Clock, RefreshCcw, Lock
  } from 'lucide-svelte';

  const accounts = [
    { title: 'Google Workspace', icon: Mail, type: 'Core Communication', email: 'alice.chen@employpath.inc', status: 'Provisioned', color: '#10b981' },
    { title: 'Slack Enterprise Grid', icon: MessageSquare, type: 'Core Communication', email: 'alice.chen@employpath.inc', status: 'Provisioned', color: '#ec4899' },
    { title: 'GitHub Enterprise Copilot', icon: GitBranch, type: 'Engineering Group', handle: '@employpath-alice', status: 'Provisioned', color: '#1e293b' },
    { title: 'AWS IAM Console', icon: Database, type: 'Engineering Group', id: 'IAM-AC-892', status: 'Awaiting Auth', color: '#f59e0b' },
    { title: 'Corporate VPN Access', icon: Shield, type: 'Security & Auth', id: 'EP-VPN-G2', status: 'Processing', color: '#3b82f6' }
  ];
</script>

<svelte:head>
  <title>Identity Access — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Access Configuration</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Okta / SSO <em style="color:var(--accent);">Access setup</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Role-based permission synchronization mapping new hires to designated downstream SaaS environments natively.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Run Sync Check</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:32px;overflow-y:auto;flex:1;">
  
  <div style="background:linear-gradient(135deg, #1e3a8a, #4338ca);border-radius:var(--r-lg);padding:32px;position:relative;overflow:hidden;box-shadow:var(--shadow-md);display:flex;align-items:center;justify-content:space-between;gap:32px;flex-wrap:wrap;">
     <div style="position:absolute;left:-40px;bottom:-40px;width:200px;height:200px;background:rgba(255,255,255,0.1);filter:blur(40px);border-radius:50%;pointer-events:none;"></div>
     <div style="position:absolute;right:0;top:0;width:300px;height:100%;background:linear-gradient(to left, rgba(0,0,0,0.2), transparent);pointer-events:none;"></div>
     
     <div style="display:flex;align-items:center;gap:24px;position:relative;z-index:1;">
        <div style="width:72px;height:72px;background:rgba(255,255,255,0.1);backdrop-filter:blur(8px);border-radius:24px;border:1px solid rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:inset 0 2px 10px rgba(255,255,255,0.1);">
          <Fingerprint size={32} strokeWidth={1.5}/>
        </div>
        <div>
           <div style="display:flex;align-items:center;gap:12px;margin-bottom:4px;">
             <h3 style="font-size:24px;font-weight:700;color:#fff;">Active Directory Link</h3>
             <span style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);color:#e0e7ff;padding:4px 8px;border-radius:4px;">Federated</span>
           </div>
           <p style="font-size:13px;color:#c7d2fe;line-height:1.5;max-width:400px;">SSO Single Sign-On mapping is resolving credentials across 14 platforms.</p>
        </div>
     </div>
     
     <div style="position:relative;z-index:1;display:flex;flex-direction:column;align-items:flex-end;">
        <p style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#a5b4fc;margin-bottom:8px;">Sync Status</p>
        <div style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;color:#e0e7ff;background:rgba(0,0,0,0.2);border:1px solid rgba(255,255,255,0.1);padding:8px 16px;border-radius:var(--r-sm);">
           <RefreshCcw size={16} /> 85% Concluded
        </div>
     </div>
  </div>

  <div>
    <h3 style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:16px;">Provisioned Licenses</h3>

    <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(280px, 1fr));gap:24px;">
      {#each accounts as account}
        {@const Icon = account.icon}
        <div role="presentation" style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;display:flex;flex-direction:column;box-shadow:var(--shadow-sm);opacity:{account.status === 'Provisioned' ? '1' : '0.8'};transition:border-color .2s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.borderColor='var(--border)'}>
           
           <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
              <div style="width:48px;height:48px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;color:{account.color};">
                <Icon size={24}/>
              </div>
              {#if account.status === 'Provisioned'}
                <span class="risk-badge" style="background:#ecfdf5;color:#10b981;display:flex;align-items:center;gap:6px;">
                  <CheckCircle2 size={12}/> Live
                </span>
              {:else if account.status === 'Processing'}
                <span class="risk-badge" style="background:#eff6ff;color:#2563eb;display:flex;align-items:center;gap:6px;">
                  <Clock size={12}/> Linking
                </span>
              {:else}
                <span class="risk-badge" style="background:#fffbeb;color:#d97706;display:flex;align-items:center;gap:6px;">
                  <Lock size={12}/> Auth Req
                </span>
              {/if}
           </div>

           <div style="flex:1;">
              <h4 style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:4px;">{account.title}</h4>
              <p style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:16px;">{account.type}</p>
           </div>

           <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);background:var(--surface);margin:-24px;margin-top:0;padding:16px 24px;border-bottom-left-radius:var(--r-lg);border-bottom-right-radius:var(--r-lg);">
              <p style="font-size:9px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px;">Provisioned Identity</p>
              <p style="font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{account.email || account.handle || account.id}</p>
           </div>

        </div>
      {/each}

      <!-- Add manually -->
      <div role="button" tabindex="0" style="background:var(--surface);border:2px dashed var(--border);border-radius:var(--r-lg);padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:220px;cursor:pointer;transition:all .2s;" onmouseenter={e => { (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'; (e.currentTarget as HTMLElement).style.backgroundColor='rgba(37,99,235,0.02)' }} onmouseleave={e => { (e.currentTarget as HTMLElement).style.borderColor='var(--border)'; (e.currentTarget as HTMLElement).style.backgroundColor='var(--surface)' }}>
         <div style="width:48px;height:48px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;color:var(--ink-muted);margin-bottom:12px;box-shadow:var(--shadow-sm);transition:color .2s;">
           <MonitorSmartphone size={24}/>
         </div>
         <p style="font-size:14px;font-weight:700;color:var(--ink);">Assign Custom SaaS Tool</p>
         <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Bind generic keys</p>
      </div>
    </div>
  </div>

</div>
