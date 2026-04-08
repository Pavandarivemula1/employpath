<script lang="ts">
  import '../../landing.css';
  import { 
    Book, ShieldCheck, CheckSquare, Settings, 
    FileText, UserCheck, AlertTriangle, AlertCircle
  } from 'lucide-svelte';

  const policies = [
    { title: 'Code of Conduct & Ethics', id: 'POL-01A', status: 'Acknowledged', date: 'Oct 14, 2024' },
    { title: 'Remote Work & Telecommuting Protocol', id: 'POL-02B', status: 'Pending Reading', date: null },
    { title: 'Data Privacy & HIPAA Compliance', id: 'POL-03C', status: 'Acknowledged', date: 'Oct 14, 2024' },
    { title: 'Leave & Absence Procedures', id: 'POL-04A', status: 'Pending Reading', date: null }
  ];
</script>

<svelte:head>
  <title>Policy Handbooks — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Policy Hub</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Company <em style="color:var(--accent);">Handbooks & Policy</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Mandatory digital review and acknowledgment of organizational statutes governing employment.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Download Master PDF</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:32px;overflow-y:auto;flex:1;">
  
  <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:var(--r-lg);padding:20px;display:flex;align-items:flex-start;gap:16px;box-shadow:var(--shadow-sm);">
     <AlertCircle size={22} style="color:#d97706;flex-shrink:0;margin-top:2px;" />
     <div>
       <h4 style="font-size:14px;font-weight:700;color:#92400e;margin-bottom:4px;">Acknowledgment Deadline Approaching</h4>
       <p style="font-size:13px;font-weight:500;color:#b45309;line-height:1.5;max-width:800px;">Failure to formally acknowledge the core operational policies prior to your joining date may result in a suspension of Day 1 IT systems access. 2 policies remaining.</p>
     </div>
  </div>

  <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);overflow:hidden;box-shadow:var(--shadow-sm);">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:24px;background:var(--surface);border-bottom:1px solid var(--border);">
       <h3 style="font-size:18px;font-weight:700;color:var(--ink);display:flex;align-items:center;gap:8px;"><ShieldCheck size={20} style="color:var(--accent);"/> Digital Sign-Off Queue</h3>
       <span style="background:var(--border);color:var(--ink-muted);padding:4px 12px;border-radius:100px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Version 4.2</span>
    </div>
    
    <div style="display:flex;flex-direction:column;">
       {#each policies as policy}
         <div role="presentation" style="padding:24px;display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:24px;border-bottom:1px solid var(--border);transition:background .2s;cursor:pointer;" onmouseenter={e => (e.currentTarget as HTMLElement).style.backgroundColor='var(--surface)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.backgroundColor='var(--white)'}>
            <div style="display:flex;align-items:flex-start;gap:20px;">
               <div style="width:48px;height:48px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);box-shadow:var(--shadow-sm);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--ink-muted);transition:color .2s;">
                 <FileText size={20} strokeWidth={2}/>
               </div>
               <div>
                  <div style="display:flex;align-items:center;gap:12px;margin-bottom:4px;">
                     <h4 style="font-size:16px;font-weight:700;color:var(--ink);">{policy.title}</h4>
                     {#if policy.status === 'Acknowledged'}
                       <span style="display:flex;align-items:center;gap:4px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#10b981;background:#ecfdf5;border:1px solid #d1fae5;padding:2px 8px;border-radius:4px;">
                         Signed
                       </span>
                     {/if}
                  </div>
                  <p style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;">Policy Doc: {policy.id}</p>
               </div>
            </div>

            <div style="display:flex;flex-direction:column;align-items:flex-end;flex-shrink:0;">
               {#if policy.status === 'Acknowledged'}
                  <div style="font-size:11px;font-weight:700;color:var(--ink-muted);background:var(--surface);padding:8px 12px;border-radius:var(--r-sm);display:flex;align-items:center;gap:8px;border:1px solid var(--border);">
                    <UserCheck size={14} style="color:#10b981;"/>
                    Accepted on {policy.date}
                  </div>
               {:else}
                  <button class="btn" style="background:var(--white);border:2px solid var(--accent);color:var(--accent);padding:10px 20px;border-radius:var(--r-sm);font-size:14px;font-weight:700;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:8px;" onmouseenter={e => (e.currentTarget as HTMLElement).style.backgroundColor='rgba(37,99,235,0.05)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.backgroundColor='var(--white)'}>
                    <Book size={16}/> Read & Agree
                  </button>
               {/if}
            </div>
         </div>
       {/each}
    </div>
  </div>

  <div style="padding-top:32px;display:flex;justify-content:center;text-align:center;max-width:400px;margin:0 auto;">
     <p style="font-size:12px;font-weight:500;color:var(--ink-muted);line-height:1.5;">By acknowledging these documents, you are legally binding your digital identity to the conditions outlined by the EmployPath enterprise infrastructure.</p>
  </div>

</div>
