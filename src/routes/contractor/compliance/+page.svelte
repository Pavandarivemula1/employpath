<script lang="ts">
  import { ShieldCheck, Upload, FileText, CheckCircle2, AlertTriangle } from 'lucide-svelte';

  const docs = [
    { name: 'PAN Card — Rohan Mehta', type: 'Identity', status: 'Verified', date: 'Jan 5, 2026' },
    { name: 'GST Registration Certificate', type: 'Tax', status: 'Verified', date: 'Jan 5, 2026' },
    { name: 'Form 16A (Q3 TDS)', type: 'Tax Form', status: 'Under Review', date: 'Apr 1, 2026' },
  ];

  const taxForms = [
    { form: 'Form 16A — Q4 (Jan–Mar 2026)', due: 'April 30, 2026', status: 'Pending Upload' },
    { form: 'Annual GST Return (GSTR-9)', due: 'June 30, 2026', status: 'On Track' },
  ];
</script>

<svelte:head><title>Compliance & Tax — Contractor Portal</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Legal & Regulatory</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Compliance & <em style="color:var(--accent);">Tax</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Upload identity proofs, manage tax forms, and maintain audit-ready compliance records</p>
    </div>
    <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;background:#7e22ce;border:none;">
      <Upload size={14}/> Upload Document
    </button>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><ShieldCheck size={16}/> Compliance Documents</div>
      <div style="display:flex;flex-direction:column;gap:10px;padding-top:8px;">
        {#each docs as d}
          <div style="display:flex;align-items:center;gap:12px;padding:14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);">
            <div style="width:36px;height:36px;border-radius:8px;background:{d.status==='Verified'?'#f0fdf4':'#fffbeb'};color:{d.status==='Verified'?'#16a34a':'#d97706'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <FileText size={16}/>
            </div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:12.5px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{d.name}</div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{d.type} · {d.date}</div>
            </div>
            {#if d.status === 'Verified'}
              <span style="font-size:11px;font-weight:700;color:#16a34a;display:flex;align-items:center;gap:3px;flex-shrink:0;"><CheckCircle2 size={13}/> Verified</span>
            {:else}
              <span style="font-size:11px;font-weight:700;color:#d97706;flex-shrink:0;">Under Review</span>
            {/if}
          </div>
        {/each}
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><FileText size={16}/> Tax Form Deadlines</div>
      <div style="display:flex;flex-direction:column;gap:12px;padding-top:8px;">
        {#each taxForms as t}
          <div style="padding:14px;border-radius:var(--r-md);border:1px solid {t.status==='Pending Upload'?'#fde68a':'var(--border)'};background:{t.status==='Pending Upload'?'#fffbeb':'var(--white)'};">
            <div style="font-size:13px;font-weight:700;color:var(--ink);">{t.form}</div>
            <div style="font-size:11px;color:var(--ink-soft);margin-top:4px;">Due: {t.due}</div>
            <div style="margin-top:10px;display:flex;align-items:center;justify-content:space-between;">
              <span style="font-size:11px;font-weight:700;
                color:{t.status==='Pending Upload'?'#a16207':'#16a34a'};
                background:{t.status==='Pending Upload'?'#fef3c7':'#dcfce7'};
                padding:3px 8px;border-radius:4px;display:flex;align-items:center;gap:4px;">
                {#if t.status==='Pending Upload'} <AlertTriangle size={11}/> {:else} <CheckCircle2 size={11}/> {/if}
                {t.status}
              </span>
              {#if t.status === 'Pending Upload'}
                <button class="btn btn-outline" style="font-size:11px;padding:5px 10px;background:white;"><Upload size={12}/> Upload</button>
              {/if}
            </div>
          </div>
        {/each}
      </div>

      <div style="padding:14px;background:#faf5ff;border:1px solid #e9d5ff;border-radius:var(--r-md);margin-top:12px;font-size:12px;color:#6d28d9;line-height:1.5;">
        <strong>Note:</strong> As an independent contractor, you are responsible for your own TDS filings. EmployPath deducts TDS at source per applicable rates.
      </div>
    </div>

  </div>
</div>
