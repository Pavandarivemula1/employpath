<script lang="ts">
  import { Settings, Save, ShieldCheck } from 'lucide-svelte';
</script>

<svelte:head><title>Benefits Rules configuration — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Configuration</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Policies & <em style="color:var(--accent);">Settings</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Construct extreme allowance rulesets, eligibility barriers, and workflow authorization gates</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Save size={14}/> Publish Platform Rules</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:20px;max-width:800px;margin:0 auto;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Settings size={14}/> Structural Baseline Rules</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Max Expense Auto-Approval Limit</label>
          <select style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;">
            <option>$50.00</option>
            <option selected>$100.00</option>
            <option>$250.00</option>
            <option>Strict Manual Approval Only</option>
          </select>
          <div style="font-size:10px;color:var(--ink-muted);margin-top:4px;">Claims below this matrix skip the Line Manager step entirely.</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Benefit Eligibility Wall (New Hires)</label>
          <select style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;">
            <option>Immediate (Day 1)</option>
            <option selected>30 Day Window Cliff</option>
            <option>90 Day Restrictive Cliff</option>
          </select>
        </div>
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><ShieldCheck size={14}/> Routing Authorities</div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
          <input type="checkbox" checked style="accent-color:var(--accent);"/>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Force HR Verification on all Direct Deposit Changes</div>
            <div style="font-size:11px;color:var(--ink-soft);">Prevents immediate malicious redirection of funds until standard HR audit clears the data node.</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
          <input type="checkbox" checked style="accent-color:var(--accent);"/>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Enable Manager View inside Base Salary Profile</div>
            <div style="font-size:11px;color:var(--ink-soft);">If disabled, Managers can only observe variable bonus payouts for their specific tree mappings.</div>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
