<script lang="ts">
  let messages = $state([
    { from:'Mediator', text:'Welcome to mediation for Case EP-D-2241. Both parties please state your positions clearly.', time:'Apr 3' },
    { from:'Client', text:'The milestone was delayed 5 days with no communication. We request the SLA penalty of ₹35,000.', time:'Apr 3' },
    { from:'Priya Nair', text:'The delay was due to an unclear requirement change from the client on Apr 25. I have email evidence.', time:'Apr 4' },
    { from:'Mediator', text:'Evidence reviewed. We are evaluating the scope change emails. Decision expected within 2 days.', time:'Apr 5' },
  ]);
  let input = $state('');
  function send() { if (!input.trim()) return; messages=[...messages,{from:'Client',text:input,time:'Now'}]; input=''; }
</script>
<svelte:head><title>Mediation — Dispute Management</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Disputes</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Dispute <em style="color:#7c3aed;">Mediation</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Case EP-D-2241 · Mediator: Arun Thomas · EmployPath Resolution Team</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:680px;display:flex;flex-direction:column;">
  <div style="flex:1;display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
    {#each messages as m}
      <div style="display:flex;justify-content:{m.from==='Client'?'flex-end':'flex-start'};">
        <div style="max-width:80%;padding:12px 14px;border-radius:var(--r-lg);background:{m.from==='Mediator'?'#fffbeb':m.from==='Client'?'#7c3aed':'white'};color:{m.from==='Client'?'white':'var(--ink)'};border:1px solid {m.from==='Mediator'?'#fde68a':m.from==='Client'?'#7c3aed':'var(--border)'};">
          <div style="font-size:9px;font-weight:700;opacity:.7;margin-bottom:4px;">{m.from} · {m.time}</div>
          <div style="font-size:13px;line-height:1.5;">{m.text}</div>
        </div>
      </div>
    {/each}
  </div>
  <div style="display:flex;gap:10px;">
    <input bind:value={input} placeholder="Respond in mediation…" onkeydown={e=>e.key==='Enter'&&send()} style="flex:1;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r);font-size:13px;background:white;"/>
    <button onclick={send} class="btn btn-accent" style="background:#7c3aed;border:none;">Send</button>
  </div>
</div>
