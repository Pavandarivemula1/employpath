<script lang="ts">
  import { Settings, Save, Calculator, Clock, Star } from 'lucide-svelte';
</script>

<svelte:head><title>Performance Configuration — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Configuration</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Talent <em style="color:var(--accent);">Settings</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define quantitative review boundaries, rubric criteria algorithms, and anonymity logic</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Save size={14}/> Persist Global Settings</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:20px;max-width:800px;margin:0 auto;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Calculator size={14}/> Scorecard Calibration Algorithm</div>
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="font-size:12.5px;color:var(--ink-soft);line-height:1.5;">Define the exact weighting percentage for the ultimate cumulative scorecard matrix that dictates raise parameters.</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;background:var(--surface);padding:16px;border-radius:var(--r-md);border:1px solid var(--border);">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="font-size:11px;font-weight:700;color:var(--ink);text-transform:uppercase;">OKR Mastery</label>
            <input type="text" value="30%" style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--white);color:var(--ink);font-family:inherit;font-size:13px;outline:none;font-weight:600;"/>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="font-size:11px;font-weight:700;color:var(--ink);text-transform:uppercase;">Manager Scoring</label>
            <input type="text" value="50%" style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--white);color:var(--ink);font-family:inherit;font-size:13px;outline:none;font-weight:600;"/>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="font-size:11px;font-weight:700;color:var(--ink);text-transform:uppercase;">Peer Consensus</label>
            <input type="text" value="20%" style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--white);color:var(--ink);font-family:inherit;font-size:13px;outline:none;font-weight:600;"/>
          </div>
        </div>
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Star size={14}/> Quantitative Baseline</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Rating Scale Method</label>
          <select style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;">
            <option selected>5-Point Scale (1-5)</option>
            <option>10-Point Scale (1-10)</option>
            <option>Qualitative Only (No Scores)</option>
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Continuous Survey Anonymous Bounds</label>
          <select style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;">
            <option>Strictly Disclosed</option>
            <option selected>Optional Anonymity Toggle</option>
            <option>Forced Anonymous Only</option>
          </select>
        </div>
      </div>
    </div>

  </div>
</div>
