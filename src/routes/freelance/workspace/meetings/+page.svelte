<script lang="ts">
  let booked = $state(false);
  const slots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'];
  let selected = $state('');
</script>
<svelte:head><title>Meeting Scheduling — Workspace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Workspace</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Meeting <em style="color:#7c3aed;">Scheduling</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Schedule a video call with Priya Nair · E-Commerce Project</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:560px;">
  {#if booked}
    <div style="text-align:center;padding:36px;background:#f5f3ff;border:1px solid #e9d5ff;border-radius:var(--r-lg);">
      <div style="font-size:36px;margin-bottom:12px;">📅</div>
      <div style="font-size:16px;font-weight:700;color:#7c3aed;">Meeting Scheduled!</div>
      <div style="font-size:13px;color:var(--ink-muted);margin-top:6px;">Apr 9, 2026 at {selected} IST with Priya Nair</div>
    </div>
  {:else}
    <div class="mini-card" style="border-radius:var(--r-lg);display:flex;flex-direction:column;gap:16px;">
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Date</label><input type="date" value="2026-04-09" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"/></div>
      <div>
        <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:10px;">Available Time Slots</label>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          {#each slots as s}
            <button onclick={() => selected = s} style="padding:10px;border-radius:var(--r-sm);border:1.5px solid {selected===s?'#7c3aed':'var(--border)'};background:{selected===s?'#f5f3ff':'white'};color:{selected===s?'#7c3aed':'var(--ink-muted)'};font-size:12px;font-weight:600;cursor:pointer;">{s}</button>
          {/each}
        </div>
      </div>
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Agenda</label><textarea rows={3} placeholder="What would you like to discuss?" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);resize:vertical;"></textarea></div>
      <button onclick={() => booked = true} disabled={!selected} class="btn btn-accent" style="background:#7c3aed;border:none;justify-content:center;">Schedule Meeting</button>
    </div>
  {/if}
</div>
