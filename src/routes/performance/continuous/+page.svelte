<script lang="ts">
  import { Quote, Send, PartyPopper, Zap, MessageSquareHeart } from 'lucide-svelte';

  const notes = [
    { sender: 'Sarah Jenkins', type: 'Public Praise', msg: 'Incredible work refactoring the global sidebar layouts for the ATS module. You shaved 40ms off the render!', time: '2 hours ago', icon: PartyPopper, color: '#f59e0b' },
    { sender: 'David Kim', type: 'Private Constructive Note', msg: 'Make sure to run the test suite on the auth edge-cases next time before merging.', time: 'Yesterday', icon: Zap, color: '#6366f1' },
  ];
</script>

<svelte:head><title>Continuous Feedback — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Instant Communication</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Continuous <em style="color:var(--accent);">Feedback</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Drop instantaneous praise, recognition, and improvement suggestions year-round</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><MessageSquareHeart size={14}/> Send Recognition</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">My Real-Time Drop Box</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each notes as n}
        <div style="padding:24px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);position:relative;overflow:hidden;">
          <div style="position:absolute;top:0;left:0;bottom:0;width:4px;background:{n.color};"></div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <n.icon size={16} color={n.color}/>
              <div style="font-size:11.5px;font-weight:700;color:{n.color};text-transform:uppercase;letter-spacing:.05em;">{n.type}</div>
            </div>
            <div style="font-size:11px;color:var(--ink-muted);">{n.time}</div>
          </div>
          <div style="display:flex;gap:16px;">
            <Quote size={20} color="var(--border)" style="flex-shrink:0;margin-top:2px;"/>
            <div>
              <div style="font-size:14.5px;color:var(--ink);line-height:1.6;font-weight:500;">{n.msg}</div>
              <div style="font-size:12px;color:var(--ink-soft);margin-top:8px;font-weight:600;">— {n.sender}</div>
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
