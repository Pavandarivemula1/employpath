<script lang="ts">
  import '../../landing.css';
  import { ListTodo, CheckCircle2, CircleDashed, Check, ArrowRight, Clock } from 'lucide-svelte';

  const pipelineSteps = [
    { num: '01', title: 'HR Profile Scaffolding', desc: 'Metadata imported from ATS or manually keyed.', status: 'Done' },
    { num: '02', title: 'Biographical Information', desc: 'Statutory address and banking data acquired.', status: 'Done' },
    { num: '03', title: 'Document Verification', desc: 'Passports, degree certificates securely ingested.', status: 'Done' },
    { num: '04', title: 'Identity Authentication', desc: 'Aadhaar / SSN matched with biometric validation.', status: 'Done' },
    { num: '05', title: 'Digital Signatures', desc: 'NDAs and Employment contracts stamped via PKI.', status: 'Done' },
    { num: '06', title: 'IT Macro Execution', desc: 'Slack, Email, AD configurations resolved.', status: 'Active' },
    { num: '07', title: 'Learning Matrix', desc: 'Compliance handbook reading and course completion.', status: 'Pending' },
    { num: '08', title: 'Welcome Orientation', desc: 'Company culture greeting module consumed.', status: 'Pending' }
  ];
</script>

<svelte:head>
  <title>Progress Tracker — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Progress Tracker</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Execution <em style="color:var(--accent);">Timeline</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">High-level systemic visualization of the employee's readiness state traversing the integration pipeline.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Export Timeline Log</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:32px;overflow-y:auto;flex:1;align-items:center;">
  
  <div style="background:var(--white);border-radius:var(--r-lg);border:1px solid var(--border);padding:40px;box-shadow:var(--shadow-sm);width:100%;max-width:800px;position:relative;overflow:hidden;">
     
     <div style="position:absolute;left:88px;top:40px;bottom:40px;width:2px;background:var(--border);z-index:0;"></div>

     <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;margin-bottom:40px;box-shadow:inset 0 1px 4px rgba(0,0,0,0.02);display:flex;flex-direction:column;align-items:center;text-align:center;position:relative;z-index:1;">
        <h3 style="font-size:18px;font-weight:700;color:var(--ink);">Overall Velocity: 62%</h3>
        <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Candidate is progressing 14% faster than the department average.</p>
        <div style="width:100%;max-width:400px;height:8px;background:var(--border);border-radius:100px;margin-top:16px;overflow:hidden;">
          <div style="height:100%;background:var(--accent);width:62%;border-radius:100px;transition:all 1s ease-out;"></div>
        </div>
     </div>

     <div style="display:flex;flex-direction:column;gap:32px;position:relative;z-index:1;">
       {#each pipelineSteps as step, i}
         <div style="display:flex;align-items:flex-start;gap:24px;">
            
            <div style="width:40px;text-align:right;padding-top:8px;">
              <span style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;">{step.num}</span>
            </div>

            <div style="background:var(--white);border-radius:50%;z-index:10;">
               {#if step.status === 'Done'}
                 <div style="width:36px;height:36px;border-radius:50%;background:#10b981;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px var(--white), var(--shadow-sm);">
                   <Check size={16} strokeWidth={3}/>
                 </div>
               {:else if step.status === 'Active'}
                 <div style="width:36px;height:36px;border-radius:50%;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px var(--white), 0 0 16px rgba(37,99,235,0.4);animation:pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;">
                   <div style="width:10px;height:10px;background:#fff;border-radius:50%;"></div>
                 </div>
               {:else}
                 <div style="width:36px;height:36px;border-radius:50%;background:var(--surface);color:var(--ink-muted);display:flex;align-items:center;justify-content:center;border:2px solid var(--border);box-shadow:0 0 0 4px var(--white);">
                   <CircleDashed size={16}/>
                 </div>
               {/if}
            </div>

            <div style="flex:1;padding-bottom:16px;">
               <h4 style="font-size:16px;font-weight:700;color:{step.status === 'Pending' ? 'var(--ink-muted)' : 'var(--ink)'};margin-bottom:4px;">{step.title}</h4>
               <p style="font-size:13px;color:{step.status === 'Pending' ? 'rgba(0,0,0,0.3)' : 'var(--ink-muted)'};line-height:1.5;max-width:500px;">{step.desc}</p>
               
               {#if step.status === 'Active'}
                 <div style="margin-top:16px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
                    <span style="font-size:11px;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:.05em;display:flex;align-items:center;gap:8px;">
                      <Clock size={14}/> Requires Technical Trigger
                    </span>
                    <button class="btn btn-accent" style="font-size:11px;padding:8px 16px;display:flex;align-items:center;gap:6px;">
                      Resolve Step <ArrowRight size={12}/>
                    </button>
                 </div>
               {/if}
            </div>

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
