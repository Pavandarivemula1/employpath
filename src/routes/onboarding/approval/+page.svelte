<script lang="ts">
  import '../../landing.css';
  import { 
    CheckCircle2, ShieldCheck, DatabaseBackup, Send, 
    Signature, FileKey, AlertTriangle, Fingerprint
  } from 'lucide-svelte';

  const approvalGates = [
    { label: 'KYC & Biometric Checks', status: 'Passed', icon: Fingerprint },
    { label: 'Work Environment Readiness', status: 'Passed', icon: ShieldCheck },
    { label: 'Legal & Contract Executed', status: 'Passed', icon: Signature },
    { label: 'Active Directory Setup', status: 'Pending', icon: FileKey }
  ];
</script>

<svelte:head>
  <title>HR Approval — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Final Approval</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Final HR <em style="color:var(--accent);">Transition Lock</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Authorize the irreversible migration bridging the ATS pipeline tracking record into the live HRIS database.</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:32px;overflow-y:auto;flex:1;">
  
  <div style="background:#fff1f2;border:1px solid #fecdd3;border-radius:var(--r-lg);padding:24px;display:flex;align-items:flex-start;gap:16px;box-shadow:var(--shadow-sm);">
     <AlertTriangle size={24} style="color:#e11d48;flex-shrink:0;margin-top:2px;" />
     <div>
       <h4 style="font-size:16px;font-weight:700;color:#be123c;margin-bottom:8px;">Irreversible Database Commit</h4>
       <p style="font-size:13px;font-weight:500;color:#9f1239;line-height:1.5;max-width:800px;">Enacting this final approval triggers the destruction of the staging onboarding artifact and permanently burns the employee identity into the immutable HRIS payroll tracking ledger.</p>
     </div>
  </div>

  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:32px;">
     
     <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:32px;box-shadow:var(--shadow-sm);">
        <h3 style="font-size:18px;font-weight:700;color:var(--ink);margin-bottom:24px;">Pre-Flight Checklist</h3>
        <div style="display:flex;flex-direction:column;gap:16px;">
           {#each approvalGates as gate}
             {@const Icon = gate.icon}
             <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:16px;border-bottom:1px solid var(--border);">
                <div style="display:flex;align-items:center;gap:12px;">
                   <div style="width:32px;height:32px;background:var(--surface);border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--ink-muted);">
                     <Icon size={16} />
                   </div>
                   <span style="font-size:14px;font-weight:700;color:var(--ink);">{gate.label}</span>
                </div>
                {#if gate.status === 'Passed'}
                  <CheckCircle2 size={20} style="color:#10b981;"/>
                {:else}
                  <div style="width:16px;height:16px;border-radius:50%;border:2px solid var(--border);"></div>
                {/if}
             </div>
           {/each}
        </div>
     </div>

     <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:32px;text-align:center;box-shadow:var(--shadow-sm);position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:center;align-items:center;">
        <div style="position:absolute;inset:0;background:rgba(37,99,235,0.03);pointer-events:none;"></div>
        <div style="width:64px;height:64px;background:rgba(37,99,235,0.05);border:1px solid rgba(37,99,235,0.1);border-radius:24px;display:flex;align-items:center;justify-content:center;color:var(--accent);margin-bottom:16px;position:relative;z-index:1;">
           <DatabaseBackup size={32} strokeWidth={1.5} />
        </div>
        <h3 style="font-size:24px;font-weight:700;color:var(--ink);margin-bottom:8px;position:relative;z-index:1;">Commit Profile to HRIS</h3>
        <p style="font-size:14px;color:var(--ink-muted);margin-bottom:32px;position:relative;z-index:1;line-height:1.5;max-width:300px;">Generate localized EMP-ID credentials and transition user to active payroll status.</p>
        
        <button class="btn btn-accent" style="width:100%;max-width:300px;font-size:14px;padding:12px;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;position:relative;z-index:1;">
          Initialize Sync <Send size={16}/>
        </button>
        <p style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;position:relative;z-index:1;">Cannot be undone</p>
     </div>
     
  </div>

  <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;text-align:center;margin-top:-8px;">
     <p style="font-size:12px;font-weight:600;color:var(--ink-muted);">Audit logging is strictly enabled. HR user executing this command will be traced into the metadata block.</p>
  </div>

</div>
