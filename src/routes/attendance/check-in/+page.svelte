<script lang="ts">
  import { Clock, Play, Square, Coffee, Smartphone, Fingerprint, QrCode } from 'lucide-svelte';

  const methods = [
    { name: 'Web Gateway', icon: Clock, desc: 'Current active module' },
    { name: 'Mobile App', icon: Smartphone, desc: 'Geofenced sign-in' },
    { name: 'Biometric Kiosk', icon: Fingerprint, desc: 'Hardware linked' },
    { name: 'QR Badge Scanner', icon: QrCode, desc: 'Office lobby tablet' }
  ];
</script>

<svelte:head><title>Check-in / Check-out — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Web Portal Access</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Time <em style="color:var(--accent);">Clock</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Mark your daily attendance and manage break sessions</p>
    </div>
  </div>
</div>

<div style="padding:40px 32px;overflow-y:auto;flex:1;display:flex;flex-direction:column;align-items:center;">
  
  <!-- Clock Interface -->
  <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-xl);box-shadow:var(--shadow-sm);width:100%;max-width:440px;padding:32px;text-align:center;margin-bottom:24px;">
    <div style="font-size:13px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px;">Current Shift Time</div>
    <div style="font-family:'Instrument Serif',serif;font-size:64px;color:var(--ink);line-height:1;margin-bottom:8px;">03:42<span style="font-size:24px;color:var(--ink-muted);margin-left:4px;font-family:'DM Sans',sans-serif;">hrs</span></div>
    <div style="font-size:12px;color:#16a34a;font-weight:600;background:#dcfce7;display:inline-flex;padding:4px 12px;border-radius:100px;margin-bottom:32px;">Punched In at 9:05 AM</div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <button class="btn" style="background:#fef2f2;color:#ef4444;border:1px solid #fecaca;justify-content:center;padding:12px;font-size:13px;"><Square size={16}/> Punch Out</button>
      <button class="btn btn-outline" style="justify-content:center;padding:12px;font-size:13px;"><Coffee size={16}/> Start Break</button>
    </div>
  </div>

  <div style="width:100%;max-width:440px;">
    <div style="font-size:12px;font-weight:600;color:var(--ink);margin-bottom:12px;text-transform:uppercase;letter-spacing:.05em;">Supported Hardware & Gateways</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      {#each methods as m}
        <div style="background:var(--surface);border:1px solid var(--border);padding:12px;border-radius:var(--r-md);display:flex;align-items:center;gap:10px;">
          <div style="color:var(--ink-muted);"><m.icon size={16}/></div>
          <div>
            <div style="font-size:12px;font-weight:600;color:var(--ink);">{m.name}</div>
            <div style="font-size:10px;color:var(--ink-soft);">{m.desc}</div>
          </div>
        </div>
      {/each}
    </div>
  </div>

</div>
