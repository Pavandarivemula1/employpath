<script lang="ts">
  import { Send, Calendar, Paperclip, AlertCircle, Clock } from 'lucide-svelte';
</script>

<svelte:head><title>Apply Leave — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Self Service</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Apply for <em style="color:var(--accent);">Leave</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Draft and submit multi-day time off requests to your reporting manager</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:600px;margin:0 auto;display:flex;flex-direction:column;gap:24px;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div style="display:flex;flex-direction:column;gap:20px;">
        
        <div>
          <label style="display:block;font-size:12px;font-weight:600;color:var(--ink);margin-bottom:8px;">Leave Policy / Type</label>
          <select style="width:100%;padding:10px 12px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;">
            <option>Casual / Paid Leave (12 Bal.)</option>
            <option>Sick Leave (6 Bal.)</option>
            <option>Unpaid Leave</option>
          </select>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:600;color:var(--ink);margin-bottom:8px;">Start Date</label>
            <input type="date" style="width:100%;padding:10px 12px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;"/>
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:600;color:var(--ink);margin-bottom:8px;">End Date</label>
            <input type="date" style="width:100%;padding:10px 12px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;"/>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:12px;background:#f8fafc;padding:12px;border-radius:var(--r-sm);border:1px solid var(--border);">
          <Clock size={16} style="color:var(--ink-muted);"/>
          <label style="font-size:13px;color:var(--ink);display:flex;align-items:center;gap:8px;">
            <input type="checkbox" /> Request Half-Day Only
          </label>
        </div>

        <div>
          <label style="display:block;font-size:12px;font-weight:600;color:var(--ink);margin-bottom:8px;">Reason / Comments</label>
          <textarea placeholder="Please brief your manager about your request..." rows="3" style="width:100%;padding:10px 12px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;resize:none;"></textarea>
        </div>

        <div>
          <label style="display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:var(--ink);margin-bottom:8px;"><Paperclip size={14}/> Attachments (Optional)</label>
          <div style="border:1px dashed var(--border);border-radius:var(--r-sm);padding:24px;text-align:center;background:var(--surface);font-size:12px;color:var(--ink-soft);cursor:pointer;">
            Drag & Drop Medical Certificates, Tickets, etc.<br/>
            <span style="color:var(--accent);font-weight:600;">Browse Files</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Preview & Submit -->
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:20px;display:flex;align-items:center;justify-content:space-between;">
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:40px;height:40px;border-radius:50%;background:#e0e7ff;color:#4338ca;display:flex;align-items:center;justify-content:center;"><AlertCircle size={20}/></div>
        <div>
          <div style="font-size:13px;font-weight:600;color:var(--ink);">Preview calculation: 0 Days Used</div>
          <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">Select start and end dates to calculate exact duration</div>
        </div>
      </div>
      <div>
        <button class="btn btn-accent"><Send size={16}/> Submit Request</button>
      </div>
    </div>

  </div>
</div>
