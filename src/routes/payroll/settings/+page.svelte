<script lang="ts">
  import { Settings, Calendar, Globe, Building2, Save } from 'lucide-svelte';
</script>

<svelte:head><title>Payroll Settings — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Configuration</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Payroll <em style="color:var(--accent);">Settings</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define cycle dates, base currencies, and overarching company policies</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Save size={14}/> Save Configuration</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:20px;max-width:800px;margin:0 auto;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Calendar size={14}/> Payroll Cycle Configuration</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Processing Cycle</label>
          <select style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;">
            <option>Monthly (Standard)</option>
            <option>Bi-Weekly</option>
            <option>Weekly (Contractors)</option>
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Disbursement Date</label>
          <select style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;">
            <option>Last Working Day of Month</option>
            <option>1st of Upcoming Month</option>
            <option>5th of Upcoming Month</option>
          </select>
        </div>
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Globe size={14}/> Locality & Currency</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Base Operating Currency</label>
          <select style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;">
            <option>USD - United States Dollar ($)</option>
            <option>EUR - Euro (€)</option>
            <option>GBP - British Pound (£)</option>
            <option>INR - Indian Rupee (₹)</option>
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Compliance Region</label>
          <select style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;">
            <option>Global Standard</option>
            <option>US Federal & State</option>
            <option>EU & GDPR Bounds</option>
          </select>
        </div>
      </div>
    </div>

  </div>
</div>
