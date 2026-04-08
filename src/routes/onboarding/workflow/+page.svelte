<script lang="ts">
  import '../../landing.css';
  import { 
    Workflow, CheckCircle2, Clock, Play, Users, GitBranch, ShieldAlert, Key, Laptop, FileText, CheckSquare, Activity
  } from 'lucide-svelte';

  const automations = [
    { title: 'Provision IT Hardware', owner: 'IT Dept', time: 'T-minus 7 Days', status: 'Triggered', icon: Laptop, color: 'var(--accent)' },
    { title: 'Generate SaaS Accounts', owner: 'Okta Automator', time: 'T-minus 3 Days', status: 'Waiting', icon: Key, color: '#8b5cf6' },
    { title: 'Trigger Background Check', owner: 'Checkr API', time: 'On Offer Acceptance', status: 'Completed', icon: ShieldAlert, color: '#10b981' },
    { title: 'Manager Pre-Arrival Sync', owner: 'Line Manager', time: 'T-minus 1 Day', status: 'Waiting', icon: Users, color: '#f59e0b' }
  ];
</script>

<svelte:head>
  <title>Workflow Automation — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Process Engine</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Workflow <em style="color:var(--accent);">Automations</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Drag-and-drop logical rule pathways triggering asynchronous tasks across internal departments.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">New Logic Branch</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:32px;overflow-y:auto;flex:1;">
  
  <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;display:flex;flex-direction:column;gap:16px;box-shadow:var(--shadow-sm);flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;">
     <div style="display:flex;align-items:center;gap:16px;">
        <div style="width:48px;height:48px;background:var(--surface);border-radius:var(--r-sm);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--ink-muted);">
          <GitBranch size={20}/>
        </div>
        <div>
           <h3 style="font-size:16px;font-weight:700;color:var(--ink);">Standard Engineering Flow</h3>
           <p style="font-size:12px;color:var(--ink-muted);margin-top:2px;">Base template for all R&D software hires.</p>
        </div>
     </div>
     <div style="display:flex;align-items:center;gap:12px;">
        <span class="risk-badge" style="background:#ecfdf5;color:#10b981;display:flex;align-items:center;gap:6px;">
          <Activity size={14}/> Active & Live
        </span>
        <button class="btn" style="background:var(--surface);border:1px solid var(--border);font-size:12px;font-weight:600;padding:8px 16px;color:var(--ink);">Edit Triggers</button>
     </div>
  </div>

  <div style="overflow-x:auto;">
     <div style="display:flex;align-items:center;min-width:max-content;padding-top:24px;">
       {#each automations as step, i}
         {@const StepIcon = step.icon}
         <div style="display:flex;align-items:center;position:relative;">
            <div role="presentation" style="width:240px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:20px;position:relative;box-shadow:var(--shadow-sm);transition:border-color .2s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.borderColor='var(--border)'}>
               {#if step.status === 'Completed'}
                 <div style="position:absolute;top:-10px;right:-10px;color:#fff;background:#10b981;border-radius:50%;padding:4px;border:3px solid var(--white);box-shadow:var(--shadow-sm);"><CheckCircle2 size={14} strokeWidth={3}/></div>
               {:else if step.status === 'Triggered'}
                 <div style="position:absolute;top:-10px;right:-10px;color:#fff;background:var(--accent);border-radius:50%;padding:4px;border:3px solid var(--white);box-shadow:var(--shadow-sm);"><Play size={14} strokeWidth={3}/></div>
               {:else}
                 <div style="position:absolute;top:-10px;right:-10px;color:var(--ink-muted);background:var(--surface);border-radius:50%;padding:4px;border:3px solid var(--white);box-shadow:var(--shadow-sm);"><Clock size={14} strokeWidth={3}/></div>
               {/if}
               
               <div style="width:40px;height:40px;border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;color:#fff;margin-bottom:16px;box-shadow:0 2px 8px rgba(0,0,0,0.1);" style:background={step.color}>
                 <StepIcon size={18} strokeWidth={2.5}/>
               </div>
               
               <h4 style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:4px;line-height:1.2;">{step.title}</h4>
               <p style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:16px;">{step.owner}</p>

               <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;">
                 <span style="font-size:10px;font-weight:700;color:var(--ink-muted);background:var(--surface);padding:4px 8px;border-radius:4px;border:1px solid var(--border);">{step.time}</span>
               </div>
            </div>

            <!-- Connection lines -->
            {#if i !== automations.length - 1}
              <div style="width:64px;display:flex;align-items:center;">
                 <div style="width:100%;height:3px;background:var(--border);border-radius:100px;"></div>
                 <div style="width:8px;height:8px;border-top:2px solid var(--ink-muted);border-right:2px solid var(--ink-muted);transform:rotate(45deg);margin-left:-6px;"></div>
              </div>
            {/if}
         </div>
       {/each}
     </div>
  </div>

  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:24px;margin-top:16px;">
     <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;box-shadow:var(--shadow-sm);">
        <h3 style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:12px;display:flex;align-items:center;gap:8px;"><Users size={16} style="color:var(--ink-muted);"/> Role-Based Assignment Overrides</h3>
        <p style="font-size:12px;color:var(--ink-muted);line-height:1.5;margin-bottom:24px;">Create exception handling logic if the standard workflow meets specific edge cases (e.g., Executive Hires, Hardware Customizations).</p>
        <button style="width:100%;border:2px dashed var(--border);color:var(--ink-muted);background:var(--surface);padding:12px;border-radius:var(--r-sm);font-size:12px;font-weight:700;cursor:pointer;transition:all .2s;" onmouseenter={e => { (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'; (e.currentTarget as HTMLElement).style.color='var(--accent)'; }} onmouseleave={e => { (e.currentTarget as HTMLElement).style.borderColor='var(--border)'; (e.currentTarget as HTMLElement).style.color='var(--ink-muted)'; }}>
          + Add Override Rule
        </button>
     </div>
     <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;box-shadow:var(--shadow-sm);">
        <h3 style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:12px;display:flex;align-items:center;gap:8px;"><CheckSquare size={16} style="color:var(--ink-muted);"/> Cross-Department Webhooks</h3>
        <p style="font-size:12px;color:var(--ink-muted);line-height:1.5;margin-bottom:24px;">Bind external REST APIs to specific triggers in the Kanban pipeline to automate facility ticket generation.</p>
        <button style="width:100%;border:2px dashed var(--border);color:var(--ink-muted);background:var(--surface);padding:12px;border-radius:var(--r-sm);font-size:12px;font-weight:700;cursor:pointer;transition:all .2s;" onmouseenter={e => { (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'; (e.currentTarget as HTMLElement).style.color='var(--accent)'; }} onmouseleave={e => { (e.currentTarget as HTMLElement).style.borderColor='var(--border)'; (e.currentTarget as HTMLElement).style.color='var(--ink-muted)'; }}>
          + Bind Endpoint Payload
        </button>
     </div>
  </div>

</div>
