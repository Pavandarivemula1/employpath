<script lang="ts">
  import { ShieldCheck, UserPlus, FileText, HeartPulse } from 'lucide-svelte';

  const dependents = [
    { name: 'Diana Torres', relation: 'Spouse', dob: 'Oct 14, 1990', id: 'D-9038281' },
    { name: 'Lucas Torres', relation: 'Child', dob: 'Jan 02, 2018', id: 'D-9038282' },
  ];
</script>

<svelte:head><title>Health Insurance — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Health</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Medical <em style="color:var(--accent);">Coverage</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage specific insurance ID cards and dependent family member registration logic</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:24px;align-items:flex-start;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;background:linear-gradient(135deg, #0f172a, #1e293b);color:white;border:none;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:32px;">
        <div>
          <div style="color:#10b981;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.1em;margin-bottom:4px;">Active Policy</div>
          <div style="font-size:20px;font-weight:700;">BlueCross Shield PPO</div>
        </div>
        <HeartPulse size={24} color="#10b981"/>
      </div>
      <div>
        <div style="font-size:11px;color:#94a3b8;text-transform:uppercase;margin-bottom:4px;">Member Name</div>
        <div style="font-size:16px;font-weight:600;margin-bottom:16px;letter-spacing:.05em;">ALEXANDER TORRES</div>
        <div style="display:flex;gap:24px;">
          <div>
            <div style="font-size:10px;color:#94a3b8;text-transform:uppercase;">Group Number</div>
            <div style="font-size:13px;font-weight:500;">BCS-8921-X3</div>
          </div>
          <div>
            <div style="font-size:10px;color:#94a3b8;text-transform:uppercase;">Member ID</div>
            <div style="font-size:13px;font-weight:500;">998-123-4451</div>
          </div>
        </div>
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);flex:1.5;">
      <div class="mini-card-title" style="display:flex;justify-content:space-between;align-items:center;">
        Registered Dependents
        <button class="btn btn-outline" style="font-size:11px;padding:4px 8px;"><UserPlus size={12}/> Request Addition</button>
      </div>
      
      <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
        <thead>
          <tr style="border-bottom:1px solid var(--border);">
            <th style="padding:12px 0;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Dependent Name</th>
            <th style="padding:12px 0;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Relation</th>
            <th style="padding:12px 0;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Assigned ID</th>
            <th style="padding:12px 0;text-align:right;"></th>
          </tr>
        </thead>
        <tbody>
          {#each dependents as d}
            <tr style="border-bottom:1px solid var(--border);">
              <td style="padding:16px 0;font-weight:600;color:var(--ink);">{d.name}</td>
              <td style="padding:16px 0;color:var(--ink-soft);">{d.relation}</td>
              <td style="padding:16px 0;font-family:monospace;color:var(--ink);">{d.id}</td>
              <td style="padding:16px 0;text-align:right;">
                <button class="btn btn-ghost" style="padding:6px;color:var(--ink-muted);"><FileText size={14}/></button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

  </div>
</div>
