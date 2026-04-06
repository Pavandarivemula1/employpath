<script lang="ts">
  import { CheckSquare, ListChecks, Edit3, Calculator } from 'lucide-svelte';

  const evals = [
    { title: 'Introductory Go-To-Market Knowledge', attempts: 'Unlimited', passing: '80%', status: 'Active Evaluation', qs: 15 },
    { title: 'Information Security Protocols (Hard)', attempts: '3 Max', passing: '100%', status: 'Strict Lock', qs: 40 },
  ];
</script>

<svelte:head><title>Learning Assessments — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Testing Protocols</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Learning <em style="color:var(--accent);">Assessments</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define objective true/false grading arrays and minimum passing score requirements</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><CheckSquare size={16}/> Configured Test Modules</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each evals as e}
        <div style="padding:20px;border:1px solid {e.status.includes('Strict')?'#fca5a5':'var(--border)'};border-radius:var(--r-md);background:{e.status.includes('Strict')?'#fef2f2':'var(--white)'};display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);color:{e.status.includes('Strict')?'#ef4444':'var(--accent)'};border:1px solid var(--border);display:flex;align-items:center;justify-content:center;">
              <ListChecks size={20}/>
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:var(--ink);">{e.title}</div>
              <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:4px;">{e.qs} Isolated Questions</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:32px;">
            <div style="text-align:right;">
               <div style="font-size:10px;color:var(--ink-muted);font-weight:700;text-transform:uppercase;">Score Wall</div>
               <div style="font-size:13px;font-weight:700;color:var(--ink);margin-top:2px;">{e.passing} Minimum</div>
            </div>
            <div style="text-align:right;">
               <div style="font-size:10px;color:var(--ink-muted);font-weight:700;text-transform:uppercase;">Allowance</div>
               <div style="font-size:13px;font-weight:700;color:{e.status.includes('Strict')?'#b91c1c':'var(--ink)'};margin-top:2px;">{e.attempts}</div>
            </div>
            <div style="display:flex;gap:8px;">
               <button class="btn btn-outline" style="padding:8px;font-size:11px;background:white;"><Edit3 size={14}/></button>
               <button class="btn btn-outline" style="padding:8px;font-size:11px;background:white;"><Calculator size={14}/></button>
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
