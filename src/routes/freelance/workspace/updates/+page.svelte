<script lang="ts">
  const updates = [
    { date:'Apr 8, 2026', by:'Priya Nair', title:'API Routes Complete',       body:'All 24 REST endpoints are live on staging. Auth, CRUD, and file-upload routes all tested.',  pct:65 },
    { date:'Apr 6, 2026', by:'Priya Nair', title:'Frontend Components Done',  body:'All 38 UI components built and documented in Storybook. Design token integration complete.',  pct:45 },
    { date:'Apr 4, 2026', by:'Priya Nair', title:'Architecture Review Ready', body:'Database ERD and microservice diagram finalised. Awaiting client sign-off before next phase.', pct:20 },
  ];
</script>
<svelte:head><title>Progress Updates — Workspace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Workspace</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Progress <em style="color:#7c3aed;">Updates</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:720px;">
  <div style="display:flex;flex-direction:column;gap:14px;">
    {#each updates as u}
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;flex-wrap:wrap;gap:6px;">
          <div><div style="font-size:14px;font-weight:700;color:var(--ink);">{u.title}</div><div style="font-size:11px;color:var(--ink-muted);">{u.by} · {u.date}</div></div>
          <span style="font-size:12px;font-weight:700;color:#7c3aed;">{u.pct}% complete</span>
        </div>
        <p style="font-size:12.5px;color:var(--ink-soft);line-height:1.6;margin-bottom:12px;">{u.body}</p>
        <div style="height:5px;background:var(--surface);border-radius:3px;overflow:hidden;border:1px solid var(--border);">
          <div style="height:100%;width:{u.pct}%;background:linear-gradient(90deg,#7c3aed,#a78bfa);border-radius:3px;"></div>
        </div>
      </div>
    {/each}
  </div>
</div>
