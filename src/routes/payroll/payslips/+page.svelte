<script lang="ts">
  import { Download, Mail, Send, FileCheck, Search } from 'lucide-svelte';

  const slips = [
    { month: 'April 2026', total: 142, sent: 0, status: 'Draft Ready' },
    { month: 'March 2026', total: 140, sent: 140, status: 'Disbursed' },
    { month: 'February 2026', total: 138, sent: 138, status: 'Disbursed' },
  ];
</script>

<svelte:head><title>Payslip Distribution — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Document Generation</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Payslips & <em style="color:var(--accent);">Stubs</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Bulk generate, distribute, and manage highly secure PDF employee compensation records</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><Download size={14}/> Export Bulk PDF</button>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Send size={14}/> Distribute Latest</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:24px;">
    
    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title">Generation & Rollouts</div>
        <div style="display:flex;flex-direction:column;gap:12px;">
          {#each slips as s}
            <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 0;border-bottom:1px solid var(--border);">
              <div>
                <div style="font-size:14px;font-weight:600;color:var(--ink);">{s.month}</div>
                <div style="font-size:11.5px;color:var(--ink-soft);margin-top:2px;display:flex;align-items:center;gap:6px;">
                  <FileCheck size={12}/> {s.total} Stubs • <Mail size={12}/> {s.sent} Emailed
                </div>
              </div>
              <div>
                {#if s.status === 'Draft Ready'}
                  <button class="btn btn-outline" style="font-size:11px;padding:6px 12px;border-color:var(--accent);color:var(--accent);">Review PDF</button>
                {:else}
                  <span style="font-size:11px;font-weight:600;color:#16a34a;background:#dcfce7;padding:4px 8px;border-radius:4px;">Archived</span>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>

    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title">Employee Portal Access</div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
          <Search size={14} style="color:var(--ink-muted);"/>
          <input type="text" placeholder="Lookup specific employee payslip..." style="flex:1;border:none;outline:none;font-size:12px;font-family:inherit;background:transparent;"/>
        </div>
        <div style="background:#f8fafc;border:1px dashed var(--border);border-radius:var(--r-md);padding:32px 20px;text-align:center;">
          <FileCheck size={24} style="color:var(--ink-muted);margin:0 auto 12px;"/>
          <div style="font-size:13px;font-weight:600;color:var(--ink);">Self-Service is Active</div>
          <div style="font-size:11.5px;color:var(--ink-soft);max-width:240px;margin:4px auto 0;">Employees can securely access historical payslips directly from their Employee Profile dashboard.</div>
        </div>
      </div>
    </div>

  </div>
</div>
