<script lang="ts">
  import { HardDriveUpload, DatabaseZap, Clock } from 'lucide-svelte';

  const backups = [
    { db: 'Postgres Core Relational Cluster', frequency: 'Continuous WAL Streaming', size: '14.2 TB', status: 'Healthy' },
    { db: 'S3 Document File Storage', frequency: 'Daily Midnight Snapshot', size: '284 TB', status: 'Pending Transfer' },
  ];
</script>

<svelte:head><title>Data Backup & Sync — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Redundancy Infrastructure</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Data Backup & <em style="color:var(--accent);">Recovery</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage point-in-time automated snapshots capturing the complete global database state</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><HardDriveUpload size={16}/> Disaster Recovery Targets</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Target System Array</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Configured Schedule</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Global Size</th>
          <th style="padding:12px 10px;text-align:right;">State</th>
        </tr>
      </thead>
      <tbody>
        {#each backups as b}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;">
              <div style="font-weight:700;color:var(--ink);font-size:13px;">{b.db}</div>
            </td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink-soft);">{b.frequency}</td>
            <td style="padding:16px 10px;">
              <span style="font-size:11px;font-family:monospace;font-weight:700;color:#0ea5e9;background:#f0f9ff;border:1px solid #bae6fd;padding:4px 8px;border-radius:4px;">
                 {b.size}
              </span>
            </td>
            <td style="padding:16px 10px;text-align:right;">
             {#if b.status === 'Healthy'}
               <span style="font-size:11px;font-weight:700;color:#16a34a;"><DatabaseZap size={14} style="vertical-align:bottom;margin-right:4px;"/> {b.status}</span>
             {:else}
               <span style="font-size:11px;font-weight:700;color:#d97706;"><Clock size={14} style="vertical-align:bottom;margin-right:4px;"/> {b.status}</span>
             {/if}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
