<script lang="ts">
  import '../../landing.css';
  const talent = [
    { name:'Aisha Patel',    role:'Machine Learning Engineer', match:96, initials:'AP', color:'#6366f1', tags:['Python','PyTorch','MLOps'] },
    { name:'Ben Okafor',     role:'Staff Backend Engineer',    match:91, initials:'BO', color:'#10b981', tags:['Go','Kafka','Kubernetes']  },
    { name:'Clara Wong',     role:'Senior Product Designer',   match:88, initials:'CW', color:'#ec4899', tags:['Figma','DesignSystems']    },
    { name:'Dmitri Volkov',  role:'Site Reliability Engineer', match:85, initials:'DV', color:'#0ea5e9', tags:['Terraform','AWS','GCP']    },
    { name:'Elena Garcia',   role:'Growth Marketing Manager',  match:82, initials:'EG', color:'#f59e0b', tags:['SEO','Growth','Paid']      },
    { name:'Frank Nguyen',   role:'iOS Platform Engineer',     match:94, initials:'FN', color:'#8b5cf6', tags:['Swift','SwiftUI','Xcode']  },
  ];
  let search = $state('');
  let filtered = $derived(talent.filter(t => !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.role.toLowerCase().includes(search.toLowerCase())));
</script>
<svelte:head><title>Talent Pool — EmployPath ATS</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Talent Pipeline Database</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">Talent <em style="color:rgba(96,165,250,1);">Pool</em></h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">{talent.length} profiles · AI-ranked</p>
    </div>
    <div style="position:relative;">
      <svg style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-soft);;" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input bind:value={search} placeholder="Search talent..." style="padding:9px 14px 9px 34px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);font-family:'DM Sans',sans-serif;outline:none;width:240px;" />
    </div>
  </div>
</div>
<div style="padding:20px 32px 48px;">
  <div class="pipeline-cards" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr));">
    {#each filtered as t}
      <div class="pipeline-card" style="padding:18px 20px;border-radius:var(--r);cursor:pointer;"
        onmouseenter={e=>{ (e.currentTarget as HTMLElement).style.transform='translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-md)'; }}
        onmouseleave={e=>{ (e.currentTarget as HTMLElement).style.transform='none'; (e.currentTarget as HTMLElement).style.boxShadow='none'; }}>
        <div class="pipeline-card-header">
          <div class="avatar" style="background:{t.color};">{t.initials}</div>
          <div>
            <div class="pipeline-card-name">{t.name}</div>
            <div class="pipeline-card-role">{t.role}</div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin:10px 0;">
          {#each t.tags as tag}
            <span style="font-size:10px;font-weight:500;padding:2px 8px;background:var(--surface);border:1px solid var(--border);border-radius:100px;color:var(--ink-soft);">{tag}</span>
          {/each}
        </div>
        <span class="ai-match {t.match>=90?'high':'med'}" style="font-size:11px;">AI {t.match}%</span>
      </div>
    {/each}
  </div>
</div>
