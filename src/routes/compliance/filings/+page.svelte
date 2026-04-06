<script lang="ts">
  import { Landmark, ArrowRightCircle, DownloadCloud, AlertOctagon } from 'lucide-svelte';

  const filings = [
    { title: 'OSHA Workplace Safety Log 300', jurisdiction: 'Federal Labor Board', deadline: 'Mar 02, 2026', penalty: '$15,625 / violation', status: 'Drafting Data' },
    { title: 'COBRA Continuation Notice Form', jurisdiction: 'Dept of Labor (DOL)', deadline: 'On Trigger', penalty: '$110 / day / qualified beneficiary', status: 'Monitoring Automation' },
  ];
</script>

<svelte:head><title>Government Filings — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Operations</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Government <em style="color:var(--accent);">Filings</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage critical export submissions to State and Federal organizational entities</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Required Filings Radar</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(350px, 1fr));gap:20px;">
      {#each filings as f}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);position:relative;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:36px;height:36px;border-radius:8px;background:var(--surface);color:var(--ink-soft);display:flex;align-items:center;justify-content:center;border:1px solid var(--border);"><Landmark size={18}/></div>
              <div>
                <div style="font-size:14.5px;font-weight:700;color:var(--ink);">{f.title}</div>
                <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:2px;">{f.jurisdiction}</div>
              </div>
            </div>
          </div>

          <div style="background:#f8fafc;border:1px dotted var(--border);border-radius:var(--r-sm);padding:16px;margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <div>
                <div style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">Deadline Logic</div>
                <div style="font-size:13px;font-weight:700;color:var(--ink);margin-top:2px;">{f.deadline}</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">Current Queue Status</div>
                <div style="font-size:12px;font-weight:700;color:var(--accent);margin-top:2px;">{f.status}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:#ef4444;background:#fef2f2;padding:6px 12px;border-radius:4px;border:1px solid #fecaca;">
              <AlertOctagon size={14}/> {f.penalty}
            </div>
          </div>

          <div style="display:flex;gap:8px;">
            <button class="btn btn-outline" style="flex:1;justify-content:center;font-size:11.5px;"><DownloadCloud size={14}/> Extract Data Blob</button>
            <button class="btn btn-accent" style="flex:1;justify-content:center;font-size:11.5px;">Force Submission <ArrowRightCircle size={14}/></button>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
