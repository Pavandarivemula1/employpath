<script lang="ts">
  let messages = $state([
    { from:'Priya Nair', text:'I have completed the API routes for auth. Pushing to staging branch now.', time:'Apr 8, 10:00 AM' },
    { from:'Client',     text:'Great! I will review by EOD. Are we on track for the milestone on Apr 14?', time:'Apr 8, 10:30 AM' },
    { from:'Priya Nair', text:'Yes, on track. Only the database schema remains, which should take 2 days.', time:'Apr 8, 11:00 AM' },
  ]);
  let input = $state('');
  function send() { if (!input.trim()) return; messages=[...messages,{from:'Client',text:input,time:'Now'}]; input=''; }
</script>
<svelte:head><title>Messaging — Workspace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Workspace</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Project <em style="color:#7c3aed;">Messaging</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">E-Commerce Platform Revamp · Priya Nair</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:680px;display:flex;flex-direction:column;">
  <div style="flex:1;display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
    {#each messages as m}
      <div style="display:flex;justify-content:{m.from==='Client'?'flex-end':'flex-start'};">
        <div style="max-width:75%;padding:12px 14px;border-radius:var(--r-lg);background:{m.from==='Client'?'#7c3aed':'white'};color:{m.from==='Client'?'white':'var(--ink)'};border:1px solid {m.from==='Client'?'#7c3aed':'var(--border)'};">
          <div style="font-size:9px;font-weight:700;opacity:.7;margin-bottom:4px;">{m.from} · {m.time}</div>
          <div style="font-size:13px;line-height:1.5;">{m.text}</div>
        </div>
      </div>
    {/each}
  </div>
  <div style="display:flex;gap:10px;">
    <input bind:value={input} placeholder="Type a message…" onkeydown={e=>e.key==='Enter'&&send()} style="flex:1;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r);font-size:13px;background:white;"/>
    <button onclick={send} class="btn btn-accent" style="background:#7c3aed;border:none;">Send</button>
  </div>
</div>
