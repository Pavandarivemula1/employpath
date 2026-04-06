<script lang="ts">
  import { CandlestickChart, Activity, DollarSign, CalendarCheck } from 'lucide-svelte';
</script>

<svelte:head><title>Stock Options & Equity — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Ownership Tracking</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Stock Options <em style="color:var(--accent);">& Equity</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Monitor your RSU vesting cliffs, strike arrays, and overall Cap Table positioning</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:24px;align-items:flex-start;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
      <div class="mini-card-title"><CandlestickChart size={16}/> Total RSU Grant (Initial Seed)</div>
      
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="font-size:42px;font-family:'Instrument Serif',serif;line-height:1;margin-bottom:8px;">10,000<span style="font-size:20px;color:var(--ink-muted);"> Options</span></div>
        <div style="display:flex;align-items:center;justify-content:space-between;background:var(--surface);padding:16px;border-radius:var(--r-md);border:1px solid var(--border);">
          <div style="font-size:12px;font-weight:600;color:var(--ink-soft);">Vested Status</div>
          <div style="font-size:14px;font-weight:700;color:var(--accent);">2,500 Vested (25%)</div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;background:var(--surface);padding:16px;border-radius:var(--r-md);border:1px solid var(--border);">
          <div style="font-size:12px;font-weight:600;color:var(--ink-soft);">Strike Price Matrix</div>
          <div style="font-size:14px;font-weight:700;color:var(--ink);">$0.101 FMV / Share</div>
        </div>
        <button class="btn btn-accent" style="width:100%;justify-content:center;font-size:12px;"><Activity size={14}/> Execute Options Mapping</button>
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);flex:1.5;">
      <div class="mini-card-title"><CalendarCheck size={16}/> Vesting Cliff Trajectory</div>
      <div style="display:flex;align-items:flex-end;height:140px;gap:8px;padding-top:20px;border-bottom:1px solid var(--border);margin-bottom:16px;">
        <div style="flex:1;background:#10b981;border-radius:4px 4px 0 0;height:25%;display:flex;justify-content:center;color:white;font-size:10px;font-weight:700;padding-top:4px;">1 Yr Cliff</div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:40%;border:1px dashed var(--border);border-bottom:none;"></div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:55%;border:1px dashed var(--border);border-bottom:none;"></div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:70%;border:1px dashed var(--border);border-bottom:none;"></div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:85%;border:1px dashed var(--border);border-bottom:none;"></div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:100%;border:1px dashed var(--border);border-bottom:none;"></div>
      </div>
      <div style="font-size:11.5px;color:var(--ink-soft);line-height:1.6;">
        Standard <strong style="color:var(--ink);">4-Year Vesting Schedule</strong> with a 1-year precipitous cliff. You hit your initial cliff on <strong style="color:var(--ink);">Jan 01, 2026</strong>. Additional shares vest evenly across the remaining 36 months dynamically.
      </div>
    </div>

  </div>
</div>
