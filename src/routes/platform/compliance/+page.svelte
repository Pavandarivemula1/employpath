<script lang="ts">
  import { Scale, Globe, Binary } from 'lucide-svelte';

  const certs = [
    { title: 'SOC 2 Type II Auditing', status: 'Passed', date: 'Valid thru: Nov 2026' },
    { title: 'GDPR Corporate Processor Base', status: 'Passed', date: 'Valid EU Jurisdiction' },
    { title: 'HIPAA Medical Payload Shielding', status: 'Pending Remediation', date: 'BETA Phase' },
  ];
</script>

<svelte:head><title>Platform Compliance — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Certification</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Compliance <em style="color:var(--accent);">Monitoring</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Ensure the EmployPath overarching software architecture meets extreme global enterprise legal frameworks</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Scale size={16}/> Global Authority Frameworks</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:20px;">
      {#each certs as c}
        <div style="padding:20px;border:1px solid {c.status.includes('Pending')?'#fde68a':'var(--border)'};border-radius:var(--r-md);background:{c.status.includes('Pending')?'#fffbeb':'var(--white)'};display:flex;flex-direction:column;">
          <div style="font-size:14px;font-weight:700;color:var(--ink);">{c.title}</div>
          <div style="margin-top:24px;display:flex;align-items:center;justify-content:space-between;">
             <span style="font-size:11px;font-weight:700;color:{c.status.includes('Passed')?'#16a34a':'#d97706'};">{c.status}</span>
             <span style="font-size:11px;font-weight:600;color:var(--ink-soft);">{c.date}</span>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);margin-top:24px;">
    <div class="mini-card-title"><Globe size={16}/> Data Sovereignty Configuration</div>
    <div style="font-size:13px;color:var(--ink-soft);line-height:1.6;">
       Verify explicitly that any Tenant marked as <strong>EU Entity</strong> has zero bytes of PII exiting the Frankfurt storage clusters. This protects the master system against gross negligence violations during external SOC audits.
    </div>
  </div>
</div>
