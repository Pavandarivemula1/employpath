<script lang="ts">
  import '../../landing.css';
  const integrations = [
    { name:'LinkedIn Recruiter',  cat:'Sourcing',   connected:true,  logo:'#0077b5', desc:'Auto-import profiles from LinkedIn' },
    { name:'Greenhouse ATS',      cat:'ATS Sync',   connected:true,  logo:'#24a86b', desc:'Bi-directional pipeline sync'       },
    { name:'Google Calendar',     cat:'Scheduling', connected:true,  logo:'#4285f4', desc:'Auto-schedule interview slots'      },
    { name:'Slack',               cat:'Comms',      connected:false, logo:'#4a154b', desc:'Hiring notifications & alerts'     },
    { name:'Workday HRIS',        cat:'HR System',  connected:false, logo:'#f5821f', desc:'Employee data sync on hire'        },
    { name:'DocuSign',            cat:'Contracts',  connected:false, logo:'#ffae00', desc:'Digital offer letter signing'      },
  ];
  function sStyle(c:boolean) { return c ? {bg:'#f0fdf4',color:'#16a34a'} : {bg:'var(--surface)',color:'var(--ink-muted)'}; }
</script>
<svelte:head><title>Integrations — EmployPath ATS</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Platform Integrations</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">ATS <em style="color:rgba(96,165,250,1);">Integrations</em></h1>
    </div>
  </div>
</div>
<div style="padding:20px 32px 48px;">
  <div class="pipeline-cards" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr));">
    {#each integrations as int}
      <div class="pipeline-card" style="padding:18px 20px;border-radius:var(--r);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <div style="width:38px;height:38px;border-radius:10px;background:{int.logo};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <span style="font-size:14px;font-weight:700;color:var(--ink);">{int.name.charAt(0)}</span>
          </div>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">{int.name}</div>
            <div style="font-size:10.5px;color:var(--ink-muted);">{int.cat}</div>
          </div>
        </div>
        <p style="font-size:12px;color:var(--ink-soft);line-height:1.6;margin-bottom:12px;">{int.desc}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span class="risk-badge" style="background:{sStyle(int.connected).bg};color:{sStyle(int.connected).color};">{int.connected ? 'Connected' : 'Not Connected'}</span>
          <button class="btn {int.connected ? 'btn-ghost' : 'btn-outline'}" style="font-size:11px;padding:5px 12px;">{int.connected ? 'Manage' : 'Connect'}</button>
        </div>
      </div>
    {/each}
  </div>
</div>
