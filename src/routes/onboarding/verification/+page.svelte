<script lang="ts">
  import '../../landing.css';
  import { 
    ShieldCheck, Fingerprint, ScanFace, CreditCard, Lock, 
    CheckCircle2, AlertCircle, ScanLine, Activity
  } from 'lucide-svelte';

  const kycMethods = [
    { title: 'Aadhaar / National ID', icon: Fingerprint, status: 'Verified', date: 'Oct 14, 2:45 PM', badgeBg: 'var(--green)', badgeText: 'white', iconBg: 'var(--surface)', iconColor: 'var(--green)', progress: 100 },
    { title: 'PAN / Taxation ID', icon: CreditCard, status: 'Processing', date: 'Initiated 5 mins ago', badgeBg: 'var(--amber)', badgeText: 'white', iconBg: 'var(--surface)', iconColor: 'var(--amber)', progress: 65 },
    { title: 'Facial Liveness Scan', icon: ScanFace, status: 'Pending', date: 'Action Required', badgeBg: 'var(--accent)', badgeText: 'white', iconBg: 'var(--surface)', iconColor: 'var(--ink-muted)', progress: 0 },
    { title: 'Global Sanctions / Watchlist', icon: ShieldCheck, status: 'Automated Pass', date: 'Oct 12, 9:00 AM', badgeBg: 'var(--green)', badgeText: 'white', iconBg: 'var(--surface)', iconColor: 'var(--green)', progress: 100 }
  ];
</script>

<svelte:head>
  <title>Identity Verification (KYC) — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--accent);">Compliance Portal</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Identity <em style="color:var(--accent);">Verification & KYC</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Automated background aggregation and biometric fraud detection checkpoints.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Generate Compliance Report</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:32px;overflow-y:auto;flex:1;">
  
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(350px, 1fr));gap:32px;">
     
     <!-- Status Overview -->
      <div style="background:var(--white);border-radius:var(--r-lg);padding:32px;border:1px solid var(--border);box-shadow:var(--shadow-sm);position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;min-height:300px;">
         <div style="position:absolute;right:-80px;top:-80px;width:256px;height:256px;background:var(--accent-soft);border-radius:50%;filter:blur(80px);pointer-events:none;"></div>
         
         <div style="position:relative;z-index:10;display:flex;align-items:center;justify-content:space-between;">
            <div style="width:48px;height:48px;background:var(--surface);border-radius:16px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);">
              <Lock size={20} color="var(--ink-soft)"/>
            </div>
            <span style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:100px;font-size:12px;font-weight:900;text-transform:uppercase;letter-spacing:0.1em;background:var(--surface);color:var(--amber);border:1px solid var(--border);">
              <Activity size={14}/> Processing
            </span>
         </div>

         <div style="position:relative;z-index:10;margin-top:40px;">
            <h3 style="font-weight:900;font-size:24px;color:var(--ink);margin-bottom:8px;">KYC Profile: 50%</h3>
            <p style="font-size:14px;font-weight:500;color:var(--ink-soft);max-width:320px;line-height:1.6;margin-bottom:24px;">
              The biometric scan must be completed via the mobile linkage application to unblock payroll onboarding.
            </p>
            
            <div style="width:100%;height:8px;background:var(--surface);border-radius:100px;overflow:hidden;">
              <div style="height:100%;background:var(--accent);border-radius:100px;width:50%;transition:width 1s cubic-bezier(0.4, 0, 0.2, 1);animation:pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;"></div>
            </div>
         </div>
      </div>

     <!-- Fraud Detection Console -->
     <div style="background:var(--white);border-radius:var(--r-lg);padding:32px;border:1px solid var(--border);box-shadow:var(--shadow-sm);display:flex;flex-direction:column;min-height:300px;">
        <h3 style="font-weight:800;color:var(--ink);font-size:18px;display:flex;align-items:center;gap:8px;margin-bottom:24px;">
          <ScanLine size={18} color="var(--ink-muted)"/> Fraud Vectors
        </h3>
        
        <div style="flex:1;display:flex;flex-direction:column;gap:20px;">
           <div style="display:flex;align-items:center;justify-content:space-between;">
             <div>
               <p style="font-size:14px;font-weight:700;color:var(--ink);">Document Authenticity (OCR)</p>
               <p style="font-size:11px;font-weight:700;color:var(--ink-muted);margin-top:4px;text-transform:uppercase;letter-spacing:0.1em;">Hologram & Microprint Validated</p>
             </div>
             <CheckCircle2 size={20} color="var(--green)"/>
           </div>
           
           <div style="display:flex;align-items:center;justify-content:space-between;">
             <div>
               <p style="font-size:14px;font-weight:700;color:var(--ink);">Deepfake / Liveness Analysis</p>
               <p style="font-size:11px;font-weight:700;color:var(--ink-muted);margin-top:4px;text-transform:uppercase;letter-spacing:0.1em;">Awaiting Video Vector Input</p>
             </div>
             <AlertCircle size={20} color="var(--amber)"/>
           </div>

           <div style="display:flex;align-items:center;justify-content:space-between;">
             <div>
               <p style="font-size:14px;font-weight:700;color:var(--ink);">Identity Graph Corroboration</p>
               <p style="font-size:11px;font-weight:700;color:var(--ink-muted);margin-top:4px;text-transform:uppercase;letter-spacing:0.1em;">No anomalies detected</p>
             </div>
             <CheckCircle2 size={20} color="var(--green)"/>
           </div>
        </div>

        <div style="border-top:1px solid var(--border);padding-top:20px;margin-top:auto;display:flex;justify-content:flex-end;">
           <button style="color:var(--accent);font-size:12px;font-weight:700;background:transparent;border:none;cursor:pointer;text-decoration:underline;text-underline-offset:4px;">View Confidence Score Breakdown</button>
        </div>
     </div>
  </div>

  <div>
    <h3 style="font-size:18px;font-weight:800;color:var(--ink);margin-bottom:16px;">Verification Pathways</h3>

    <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(300px, 1fr));gap:16px;">
      {#each kycMethods as method}
        {@const Icon = method.icon}
        <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:20px;box-shadow:var(--shadow-sm);position:relative;overflow:hidden;display:flex;align-items:center;gap:20px;transition:box-shadow .2s;">
           
           {#if method.progress > 0 && method.progress < 100}
             <div style="position:absolute;bottom:0;left:0;height:4px;background:var(--amber);width:{method.progress}%"></div>
           {:else if method.progress === 100}
             <div style="position:absolute;bottom:0;left:0;height:4px;background:var(--green);width:100%"></div>
           {/if}

           <div style="width:56px;height:56px;border-radius:16px;display:flex;align-items:center;justify-content:center;flex-shrink:0;border:1px solid var(--border);background:{method.iconBg};color:{method.iconColor};">
             <Icon size={24} strokeWidth={2}/>
           </div>
           
           <div style="flex:1;min-width:0;">
             <h4 style="font-weight:800;color:var(--ink);font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px;">{method.title}</h4>
             <p style="font-size:12px;font-weight:700;color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:8px;">{method.date}</p>
             <span style="display:inline-flex;background:{method.badgeBg};color:{method.badgeText};padding:2px 8px;border-radius:4px;font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:0.1em;">
               {method.status}
             </span>
           </div>
           
           {#if method.status === 'Pending'}
             <button style="flex-shrink:0;color:white;background:var(--accent);padding:8px 16px;font-size:12px;font-weight:700;border-radius:12px;border:none;box-shadow:var(--shadow-md);cursor:pointer;transition:all .15s;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--accent-glow)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='var(--accent)'}>
               Send Link
             </button>
           {/if}
        </div>
      {/each}
    </div>
  </div>

</div>

<style>
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: .7; }
  }
</style>

