<script lang="ts">
  let messages = $state([
    { from:'Client',      text:'We like your proposal but the budget is a bit high. Can you reduce to ₹3,80,000?',        time:'Apr 5, 11:30 AM' },
    { from:'Vikram Patel',text:'I can reduce to ₹3,95,000 if we cut the optimisation phase to 1 week instead of 2.',      time:'Apr 5, 12:15 PM' },
    { from:'Client',      text:'That works. Can we also confirm a 10-week delivery?',                                        time:'Apr 5, 12:45 PM' },
    { from:'Vikram Patel',text:'Yes — 10 weeks is achievable. I can start May 1st.',                                        time:'Apr 5, 1:00 PM' },
  ]);
  let input = $state('');
  function send() { if (!input.trim()) return; messages = [...messages, { from:'Client', text:input, time:'Now' }]; input=''; }
</script>
<svelte:head><title>Proposal Negotiation — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Proposals</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Proposal <em style="color:#7c3aed;">Negotiation</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Vikram Patel · Cloud Migration Strategy · Negotiating bid and timeline</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:680px;display:flex;flex-direction:column;">
  <div style="flex:1;display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
    {#each messages as m}
      <div style="display:flex;justify-content:{m.from==='Client'?'flex-end':'flex-start'};">
        <div style="max-width:75%;padding:12px 14px;border-radius:var(--r-lg);background:{m.from==='Client'?'#7c3aed':'var(--white)'};color:{m.from==='Client'?'white':'var(--ink)'};border:1px solid {m.from==='Client'?'#7c3aed':'var(--border)'};">
          <div style="font-size:9px;font-weight:700;opacity:.7;margin-bottom:4px;">{m.from} · {m.time}</div>
          <div style="font-size:13px;line-height:1.5;">{m.text}</div>
        </div>
      </div>
    {/each}
  </div>
  <div style="display:flex;gap:10px;">
    <input bind:value={input} placeholder="Type your message…" onkeydown={e => e.key==='Enter' && send()} style="flex:1;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r);font-size:13px;background:white;"/>
    <button onclick={send} class="btn btn-accent" style="background:#7c3aed;border:none;padding:10px 18px;">Send</button>
  </div>
</div>
