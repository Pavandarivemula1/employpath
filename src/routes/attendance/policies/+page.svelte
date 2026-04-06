<script lang="ts">
  import { Settings, Save, Clock, AlertTriangle } from 'lucide-svelte';
</script>

<svelte:head><title>Attendance Policies — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Configuration</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Attendance <em style="color:var(--accent);">Policies</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define strict global rules surrounding work hours, grace limits, and disciplinary triggers</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Save size={14}/> Deploy Policies</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:20px;max-width:800px;margin:0 auto;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Clock size={14}/> Standard Shift Configuration</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Official Work Start Time</label>
          <input type="time" value="09:00" style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;"/>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Official Work End Time</label>
          <input type="time" value="18:00" style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;"/>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:16px;margin-top:20px;">
        <div style="flex:1;">
          <div style="font-size:12.5px;font-weight:600;color:var(--ink);">Daily Break Duration Allowance</div>
          <div style="font-size:11px;color:var(--ink-muted);">Time allocated for lunch/recreation that is automatically excluded from core hours calculations.</div>
        </div>
        <select style="width:140px;padding:8px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:12px;outline:none;">
          <option>30 Minutes</option>
          <option selected>1 Hour</option>
          <option>1 Hour 30 Minutes</option>
        </select>
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><AlertTriangle size={14}/> Late Arrival & Grace Periods</div>
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);padding-bottom:16px;">
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Morning Grace Period</div>
            <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px;">Buffer time before automatically registering employee as Late.</div>
          </div>
          <select style="width:140px;padding:8px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--white);color:var(--ink);font-family:inherit;font-size:12px;outline:none;">
            <option>0 Minutes (Strict)</option>
            <option>10 Minutes</option>
            <option selected>15 Minutes</option>
            <option>30 Minutes</option>
          </select>
        </div>
        
        <div>
          <div style="font-size:13px;font-weight:600;color:var(--ink);margin-bottom:2px;">Late Penalty Action Trigger</div>
          <div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:12px;">Trigger workflow logic when limits are persistently violated.</div>
          <div style="display:flex;gap:12px;">
            <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink-soft);"><input type="radio" name="penalty" checked/> Alert Line Manager</label>
            <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink-soft);"><input type="radio" name="penalty"/> Deduct 0.5 Leave Day</label>
            <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink-soft);"><input type="radio" name="penalty"/> Push Warning to Payroll</label>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
