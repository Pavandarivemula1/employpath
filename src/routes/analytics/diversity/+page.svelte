<script lang="ts">
  import { PieChart, ListChecks, ArrowUpRight } from 'lucide-svelte';
</script>

<svelte:head><title>Diversity Analytics — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Demographic Profiling</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Diversity & <em style="color:var(--accent);">Demographics</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Cross-reference inclusive tracking structures against EEO-1 standard reporting thresholds</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:24px;align-items:flex-start;">
    
    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);margin-bottom:20px;">
        <div class="mini-card-title"><PieChart size={16}/> Group Gender Division Map</div>
        <div style="display:flex;align-items:center;gap:16px;margin:20px 0;">
          <div style="width:120px;height:120px;border-radius:50%;background:conic-gradient(#a21caf 0% 48%, var(--surface) 48% 54%, var(--accent) 54% 100%);"></div>
          <div style="display:flex;flex-direction:column;gap:12px;flex:1;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div style="font-size:13px;font-weight:600;color:var(--ink);display:flex;align-items:center;gap:6px;"><div style="width:10px;height:10px;border-radius:2px;background:var(--accent);"></div>Women</div>
              <div style="font-size:14px;font-weight:700;color:var(--ink);">46%</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div style="font-size:13px;font-weight:600;color:var(--ink);display:flex;align-items:center;gap:6px;"><div style="width:10px;height:10px;border-radius:2px;background:#a21caf;"></div>Men</div>
              <div style="font-size:14px;font-weight:700;color:var(--ink);">48%</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div style="font-size:13px;font-weight:600;color:var(--ink);display:flex;align-items:center;gap:6px;"><div style="width:10px;height:10px;border-radius:2px;background:var(--surface);"></div>Non-Binary</div>
              <div style="font-size:14px;font-weight:700;color:var(--ink);">6%</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title"><ListChecks size={16}/> Leadership Representation</div>
        <div style="display:flex;flex-direction:column;gap:12px;padding-top:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:var(--surface);border-radius:var(--r-md);border:1px solid var(--border);">
            <div style="font-size:12.5px;font-weight:600;color:var(--ink);">BIPOC Leadership (Dir+)</div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);display:flex;align-items:center;gap:6px;">24% <span style="font-size:11px;color:#16a34a;background:#dcfce7;padding:2px 6px;border-radius:4px;"><ArrowUpRight size={12}/> 4%</span></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:var(--surface);border-radius:var(--r-md);border:1px solid var(--border);">
            <div style="font-size:12.5px;font-weight:600;color:var(--ink);">Female C-Suite Executives</div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);display:flex;align-items:center;gap:6px;">33% <span style="font-size:11px;color:var(--ink-muted);background:var(--white);border:1px solid var(--border);padding:2px 6px;border-radius:4px;">Flat</span></div>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
