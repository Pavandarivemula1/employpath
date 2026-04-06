<script lang="ts">
  import { PenTool, Table, Eye, DownloadCloud, Plus } from 'lucide-svelte';

  const queries = [
    { name: 'Engineering Turnover mapped to Q1 OKR scores', author: 'Alex Torres', type: 'Cross-Correlation', lines: '42,010' },
    { name: 'C-Suite Stock Compensation Trajectory Matrix', author: 'HR Auto-Bot', type: 'Financial Model', lines: '1,280' },
  ];
</script>

<svelte:head><title>Custom Reports — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Data Architecture</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Custom Report <em style="color:var(--accent);">Builder</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Construct powerful, isolated query sequences directly hitting the primary encrypted database</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> Execute Custom Query</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><PenTool size={16}/> Saved Custom Extractions</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Data View</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Origin Author</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Row Output</th>
          <th style="padding:12px 10px;text-align:right;"></th>
        </tr>
      </thead>
      <tbody>
        {#each queries as q}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:36px;height:36px;border-radius:8px;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--accent);"><Table size={16}/></div>
                <div>
                  <div style="font-weight:700;color:var(--ink);font-size:13px;">{q.name}</div>
                  <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">Type: <span style="font-family:monospace;">{q.type}</span></div>
                </div>
              </div>
            </td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink);">{q.author}</td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink-soft);">{q.lines} Results</td>
            <td style="padding:16px 10px;text-align:right;display:flex;justify-content:flex-end;gap:8px;">
              <button class="btn btn-ghost" style="padding:6px 10px;font-size:11.5px;"><Eye size={14}/></button>
              <button class="btn btn-outline" style="padding:6px 12px;font-size:11px;"><DownloadCloud size={14}/> CSV</button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
