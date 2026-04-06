<script lang="ts">
  import { FileText, Download, UploadCloud, Receipt, Scale } from 'lucide-svelte';

  const documents = [
    { type: 'Form 16 (Annual)', desc: 'Detailed annual tax summation and TRS', status: 'Ready to Download', link: '#' },
    { type: 'Investment Declaration', desc: 'Proof submissions for FY 2026-27', status: 'Pending Review', link: '#' },
    { type: 'Tax Exemption Certs', desc: 'Medical and HRA rent receipts', status: 'Approved', link: '#' },
  ];
</script>

<svelte:head><title>Tax Management — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Compliance</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Tax <em style="color:var(--accent);">Management</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Tax declarations, withholdings tracking, and annual reporting</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><Download size={14}/> Bulk Form 16</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:24px;">
    <div style="flex:2;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title" style="margin-bottom:20px;">Tax Documents & Reporting</div>
        <div style="display:flex;flex-direction:column;gap:16px;">
          {#each documents as d}
            <div style="display:flex;align-items:center;justify-content:space-between;padding:16px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);">
              <div style="display:flex;align-items:center;gap:16px;">
                <div style="width:40px;height:40px;background:rgba(5,150,105,.1);border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--accent);">
                  <FileText size={20} />
                </div>
                <div>
                  <div style="font-size:14px;font-weight:600;color:var(--ink);">{d.type}</div>
                  <div style="font-size:11.5px;color:var(--ink-soft);margin-top:2px;">{d.desc}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:16px;">
                <span style="font-size:11px;font-weight:600;color:{d.status==='Approved'?'#16a34a':d.status==='Pending Review'?'#d97706':'var(--accent)'};background:{d.status==='Approved'?'#dcfce7':d.status==='Pending Review'?'#fef3c7':'rgba(5,150,105,.1)'};padding:4px 10px;border-radius:100px;">
                  {d.status}
                </span>
                <button class="btn btn-ghost" style="padding:6px;color:var(--ink-muted);"><Download size={16}/></button>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
    
    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title">Tax Exemption Tracking</div>
        <div style="background:var(--surface);border:1px dashed var(--border);border-radius:var(--r-md);padding:24px 20px;text-align:center;">
          <Scale size={24} style="color:var(--ink-soft);margin:0 auto 12px;"/>
          <div style="font-size:13px;font-weight:600;color:var(--ink);">Income Tax Calculator</div>
          <div style="font-size:11.5px;color:var(--ink-muted);margin:6px auto 16px;">Simulate exact tax structures for employees under both old and new regimes.</div>
          <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Launch Simulator</button>
        </div>
      </div>
    </div>
  </div>
</div>
