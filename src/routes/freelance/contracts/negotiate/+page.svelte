<script lang="ts">
  let messages = $state([
    { from:'Client', text:'We need a 15% penalty clause if milestones are missed by more than 3 days.', time:'Apr 5, 2:00 PM' },
    { from:'Vikram Patel', text:'I can agree to 5% penalty after 5 days grace period, not 3 days.', time:'Apr 5, 2:30 PM' },
    { from:'Client', text:'Agreed on 5%, but 3-day grace. Final counter?', time:'Apr 5, 3:00 PM' },
  ]);
  let input = $state('');
  function send() { if (!input.trim()) return; messages=[...messages,{from:'Client',text:input,time:'Now'}]; input=''; }
</script>
<svelte:head><title>Contract Negotiation — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Contracts</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Contract <em style="color:#7c3aed;">Negotiation</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Negotiating terms for EP-C-881 · Cloud Migration Strategy · Vikram Patel</p>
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
    <input bind:value={input} placeholder="Respond to terms…" onkeydown={e=>e.key==='Enter'&&send()} style="flex:1;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r);font-size:13px;background:white;"/>
    <button onclick={send} class="btn btn-accent" style="background:#7c3aed;border:none;">Send</button>
  </div>
</div>
