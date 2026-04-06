<script lang="ts">
  import { Users, EyeOff, ShieldCheck, MailPlus } from 'lucide-svelte';

  const feedbacks = [
    { target: 'Alex Torres', type: 'Peer Review', relation: 'Colleague', status: 'Pending Your Input', due: 'May 12' },
    { target: 'Sarah Jenkins', type: 'Upward Feedback', relation: 'Direct Manager', status: 'Submitted (Anonymous)', due: 'May 10' },
    { target: 'Priya Sharma', type: 'Cross-functional', relation: 'Design Collaborator', status: 'Pending Your Input', due: 'May 15' },
  ];
</script>

<svelte:head><title>360° Feedback — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Culture & Growth</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        360° <em style="color:var(--accent);">Feedback</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Action multi-directional anonymous surveys surveying peers, managers, and subordinates</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><MailPlus size={14}/> Request Feedback on Yourself</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Survey Assignments Inbox</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each feedbacks as f}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;background:rgba(139,92,246,.1);color:var(--accent);border-radius:10px;display:flex;align-items:center;justify-content:center;"><Users size={20}/></div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="font-size:14px;font-weight:700;color:var(--ink);">{f.target}</div>
                <span style="font-size:10px;font-weight:700;color:var(--ink-muted);border:1px solid var(--border);padding:2px 8px;border-radius:100px;">{f.relation}</span>
              </div>
              <div style="font-size:11px;font-weight:600;color:{f.type==='Upward Feedback'?'#f59e0b':f.type==='Peer Review'?'#06b6d4':'var(--accent)'};text-transform:uppercase;margin-top:6px;letter-spacing:.05em;">{f.type}</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:24px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Deadline</div>
              <div style="font-size:13px;font-weight:600;color:var(--ink);margin-top:2px;">{f.due}</div>
            </div>
            {#if f.status.includes('Pending')}
              <button class="btn btn-accent" style="padding:8px 14px;font-size:12px;"><EyeOff size={14}/> Execute Survey (Anonymous)</button>
            {:else}
              <button class="btn btn-outline" style="padding:8px 14px;font-size:12px;color:#16a34a;border-color:#bbf7d0;"><ShieldCheck size={14}/> {f.status}</button>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
