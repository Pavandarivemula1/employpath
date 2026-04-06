<script lang="ts">
  let available = $state(true);
  let hoursPerWeek = $state(40);
  let startDate = $state('Immediate');
</script>
<svelte:head><title>Availability Status — My Profile</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">My Profile</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Availability <em style="color:#7c3aed;">Status</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Set your availability so clients know when you can take on new projects</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:560px;">
  <div class="mini-card" style="border-radius:var(--r-lg);display:flex;flex-direction:column;gap:20px;">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:16px;background:{available?'#f0fdf4':'#fef2f2'};border:1px solid {available?'#bbf7d0':'#fecaca'};border-radius:var(--r-lg);">
      <div><div style="font-size:14px;font-weight:700;color:{available?'#15803d':'#b91c1c'};">{available?'Currently Available':'Currently Unavailable'}</div><div style="font-size:12px;color:{available?'#16a34a':'#ef4444'};margin-top:3px;">Clients {available?'CAN':'CANNOT'} invite you to projects</div></div>
      <button onclick={() => available = !available} style="width:44px;height:24px;border-radius:100px;background:{available?'#10b981':'#e4e7ed'};border:none;cursor:pointer;position:relative;transition:background .2s;">
        <div style="width:18px;height:18px;border-radius:50%;background:white;position:absolute;top:3px;left:{available?'23px':'3px'};transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.2);"></div>
      </button>
    </div>
    <div>
      <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:8px;">Hours Available per Week</label>
      <div style="display:flex;align-items:center;gap:12px;">
        <input type="range" min="5" max="60" step="5" bind:value={hoursPerWeek} style="flex:1;accent-color:#7c3aed;height:4px;cursor:pointer;"/>
        <span style="font-size:16px;font-weight:800;color:#7c3aed;min-width:40px;">{hoursPerWeek}h</span>
      </div>
    </div>
    <div>
      <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Earliest Start Date</label>
      <select bind:value={startDate} style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);background:var(--surface);">
        {#each ['Immediate','Within 1 week','Within 2 weeks','Next month'] as d}<option>{d}</option>{/each}
      </select>
    </div>
    <button class="btn btn-accent" style="background:#7c3aed;border:none;justify-content:center;">Save Availability</button>
  </div>
</div>
