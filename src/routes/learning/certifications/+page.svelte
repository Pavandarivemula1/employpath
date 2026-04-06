<script lang="ts">
  import { Award, CheckCircle, Clock } from 'lucide-svelte';

  const certs = [
    { title: 'AWS Certified Solutions Architect (Associate)', issued: 'Jan 15, 2025', expires: 'Jan 15, 2028', status: 'Valid', issuer: 'Amazon Web Services' },
    { title: 'Information Security Protocols (ISO-27001)', issued: 'Mar 10, 2024', expires: 'Mar 10, 2026', status: 'Expiring Soon', issuer: 'EmployPath Internal Sec' },
  ];
</script>

<svelte:head><title>Certifications — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Official Endorsements</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Registered <em style="color:var(--accent);">Certifications</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Vault tracking natively issued internal accreditations alongside 3rd-party organizational credentials</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Award size={16}/> Internal & External Endorsements</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each certs as c}
        <div style="padding:20px;border:1px solid {c.status.includes('Expiring')?'#fcd34d':'var(--border)'};border-radius:var(--r-md);background:{c.status.includes('Expiring')?'#fffbeb':'var(--white)'};display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);color:{c.status.includes('Expiring')?'#f59e0b':'#16a34a'};border:1px solid var(--border);display:flex;align-items:center;justify-content:center;">
              <Award size={20}/>
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:var(--ink);">{c.title}</div>
              <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:4px;">Authority: {c.issuer}</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:32px;">
            <div style="text-align:right;">
               <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Issuance</div>
               <div style="font-size:13px;font-weight:700;color:var(--ink);margin-top:2px;">{c.issued}</div>
            </div>
            <div style="text-align:right;">
               <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Decay Barrier</div>
               <div style="font-size:13px;font-weight:700;color:{c.status.includes('Expiring')?'#d97706':'var(--ink)'};margin-top:2px;">{c.expires}</div>
            </div>
            <div style="width:120px;text-align:right;">
              <div style="font-size:11px;font-weight:700;color:{c.status.includes('Expiring')?'#b45309':'#16a34a'};text-transform:uppercase;margin-top:2px;display:inline-flex;background:white;border:1px solid var(--border);padding:4px 8px;border-radius:100px;">
                {c.status}
              </div>
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
