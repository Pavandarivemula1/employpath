<script lang="ts">
  import { Landmark, ArrowUpRight, ShieldAlert } from 'lucide-svelte';
</script>

<svelte:head><title>Payroll & Banking — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">ACH & SWIFT Routing</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Payroll & <em style="color:var(--accent);">Banking</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Secure end-to-end NACHA file pipelines transmitting real financial payloads directly to corporate treasuries</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Landmark size={16}/> Treasury Settlement Pipeline</div>
      <div style="border:1px solid #14b8a6;border-radius:var(--r-md);background:#f0fdfa;padding:24px;display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:16px;">
          <div style="width:48px;height:48px;border-radius:12px;background:white;border:1px solid #99f6e4;display:flex;align-items:center;justify-content:center;color:#14b8a6;">
            <Landmark size={24}/>
          </div>
          <div>
            <div style="font-size:18px;font-weight:700;color:#0f766e;">J.P. Morgan Secure Connect</div>
            <div style="font-size:12px;font-weight:600;color:#14b8a6;display:flex;align-items:center;gap:6px;margin-top:4px;"><div style="width:8px;height:8px;border-radius:50%;background:#10b981;"></div> Direct NACHA SFTP Active</div>
          </div>
        </div>
      </div>
    </div>

    <div class="preview-row" style="gap:20px;align-items:flex-start;">
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;background:#fef2f2;border-color:#fecaca;">
        <div class="mini-card-title" style="color:#b91c1c;border-bottom:1px solid #fca5a5;"><ShieldAlert size={16}/> Financial Transfer Limits</div>
        <div style="display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1px solid #fca5a5;border-radius:var(--r-md);padding:14px;margin-top:16px;">
           <div>
             <div style="font-size:13px;font-weight:600;color:#991b1b;">Max Transfer (Per Node)</div>
             <div style="font-size:11px;color:#b91c1c;margin-top:2px;">Hard ceiling on ACH pull limit.</div>
           </div>
           <div style="font-size:14px;font-weight:700;color:#991b1b;">$2,000,000</div>
        </div>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><ArrowUpRight size={16}/> Global Vendor Payouts</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Map explicit international SWIFT nodes if wiring contractor compensation entirely outside standard local borders.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Map International Matrix</button>
      </div>
    </div>

  </div>
</div>
