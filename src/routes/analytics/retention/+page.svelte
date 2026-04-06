<script lang="ts">
  import { UserMinus, TrendingDown, TriangleAlert, Eye } from 'lucide-svelte';
</script>

<svelte:head><title>Retention & Attrition — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Vulnerability Analysis</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Retention & <em style="color:var(--accent);">Attrition</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Identify turnover pipelines, parse specific exit reasons, and catch flight risks</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:24px;align-items:flex-start;">
    
    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);margin-bottom:20px;background:#fef2f2;border-color:#fecaca;">
        <div class="mini-card-title" style="color:#b91c1c;border-bottom:1px solid #fca5a5;"><TriangleAlert size={16}/> High-Risk Flight Prediction</div>
        <div style="font-size:13px;color:#991b1b;line-height:1.5;margin-bottom:16px;">System AI flags <strong style="text-decoration:underline;">12 Engineers</strong> as critically high flight risks due to stalled compensation cycles matched with exceptional OKR performance.</div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;background:white;color:#b91c1c;border-color:#fca5a5;"><Eye size={14}/> Access Confidential List</button>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title"><UserMinus size={16}/> Exit Reasoning (YTD)</div>
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:var(--surface);border-radius:var(--r-md);border:1px solid var(--border);">
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Better Compensation</div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);">42%</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:var(--surface);border-radius:var(--r-md);border:1px solid var(--border);">
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Career Advancement Limit</div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);">28%</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:var(--surface);border-radius:var(--r-md);border:1px solid var(--border);">
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Managerial Friction</div>
            <div style="font-size:14px;font-weight:700;color:#ef4444;">18% (Spiking)</div>
          </div>
        </div>
      </div>
    </div>

    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title"><TrendingDown size={16}/> Attrition vs Retention Timeline</div>
        <div style="height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px dashed var(--border);border-radius:var(--r-md);background:var(--surface);">
          <div style="font-size:13px;color:var(--ink-muted);font-weight:600;">[Chart Rendering Canvas]</div>
          <div style="font-size:11px;color:var(--ink-soft);max-width:200px;text-align:center;margin-top:8px;">Line graph depicting voluntary vs involuntary drops over 24 months.</div>
        </div>
      </div>
    </div>

  </div>
</div>
