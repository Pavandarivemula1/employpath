<script lang="ts">
  import { ShieldAlert, FileSignature, Landmark, Scale, Info } from 'lucide-svelte';

  const overview = [
    { label: 'System Compliance Index', value: '94%', diff: 'Passing Risk Threshold', icon: Scale },
    { label: 'Required Filings (Q2)', value: '3 / 4', diff: '1 Pending State Tax', icon: Landmark, alert: true },
    { label: 'Policy Acknowledgments', value: '89%', diff: '11% Overdue Signouts', icon: FileSignature },
  ];

  const filings = [
    { title: 'Federal Form 5500 (ERISA)', due: 'Oct 15, 2026', status: 'In Preparation' },
    { title: 'EEO-1 Component Data Return', due: 'Sep 30, 2026', status: 'Pending Data Link' },
    { title: 'OSHA 300A Summary', due: 'Mar 02, 2026', status: 'Submitted & Cleared', complete: true },
  ];
</script>

<svelte:head><title>Compliance Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(71,85,105,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Enterprise Visibility</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Compliance <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Macro perspective of outstanding regulatory liabilities and internal acknowledgement statuses</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:16px;margin-bottom:24px;">
    {#each overview as o}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">{o.label}</span>
          <span style="width:28px;height:28px;border-radius:8px;background:{o.alert?'#fef2f2':'var(--white)'};border:1px solid {o.alert?'#fecaca':'var(--border)'};display:flex;align-items:center;justify-content:center;color:{o.alert?'#ef4444':'var(--ink-muted)'};">
            <o.icon size={14} />
          </span>
        </div>
        <div style="font-size:24px;font-weight:600;color:var(--ink);letter-spacing:-.02em;margin-bottom:6px;">{o.value}</div>
        <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:{o.alert?'#ef4444':'var(--ink-muted)'};font-weight:500;">
          {o.diff}
        </div>
      </div>
    {/each}
  </div>

  <div class="preview-row" style="gap:20px;align-items:flex-start;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1.5;">
      <div class="mini-card-title" style="display:flex;justify-content:space-between;align-items:center;">
        Federal & State Filing Liabilities Output
        <button class="btn btn-ghost" style="padding:4px;"><Info size={14} color="var(--ink-muted)"/></button>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        {#each filings as f}
          <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);opacity:{f.complete?'.6':'1'};">
            <div style="display:flex;align-items:center;gap:12px;">
              <Landmark size={16} color="var(--ink-muted)"/>
              <div style="font-size:13.5px;font-weight:600;color:var(--ink);">{f.title}</div>
            </div>
            <div style="display:flex;align-items:center;gap:16px;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;">{f.due}</div>
              <div style="width:120px;text-align:right;">
                <span style="display:inline-flex;font-size:10px;font-weight:700;color:{f.complete?'#16a34a':'#ea580c'};background:{f.complete?'#dcfce7':'#ffedd5'};padding:4px 8px;border-radius:100px;text-transform:uppercase;">{f.status}</span>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;background:#fef2f2;border-color:#fecaca;">
      <div class="mini-card-title" style="color:#b91c1c;border-bottom:1px solid #fecaca;"><ShieldAlert size={16}/> Warning: Active Risks</div>
      <div style="display:flex;flex-direction:column;gap:12px;padding-top:16px;">
        <div style="font-size:12.5px;color:#991b1b;font-weight:600;">3 Engineers missing mandatory CA Harassment Training (AB-1825). Penalty risk detected.</div>
        <div style="font-size:12.5px;color:#991b1b;font-weight:600;">SOC-2 Recertification Audit looming in 14 days. 12 Access Logs disjointed.</div>
        <button class="btn btn-outline" style="border-color:#fca5a5;color:#b91c1c;font-size:12px;background:white;margin-top:8px;">Trigger Resolution Playbooks</button>
      </div>
    </div>

  </div>
</div>
