<script lang="ts">
  import { Network, FileWarning, Eye, Download, PieChart } from 'lucide-svelte';

  const reports = [
    { title: 'Active Liability & Legal Risk Profiling', desc: 'Predictive analytics mapping upcoming filing failures and non-actioned audits', icon: FileWarning },
    { title: 'Global SOC-2 Readiness Assessment', desc: 'Internal penetration logic tracking system-wide user constraints and access limits', icon: Network },
    { title: 'Policy Acknowledgment Deficits', desc: 'Quantitative breakdown isolating specific employee strata rejecting signatures', icon: PieChart },
  ];
</script>

<svelte:head><title>Compliance Analytics — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Analytics & Exports</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Compliance <em style="color:var(--accent);">Reports</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Generate intense scrutiny logic mapping the exact health of the organization against State/Fed parameters</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each reports as r}
      <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;">
        <div style="width:48px;height:48px;background:rgba(71,85,105,.1);color:var(--accent);border-radius:12px;display:flex;align-items:center;justify-content:center;">
          <r.icon size={24}/>
        </div>
        <div>
          <div style="font-size:15px;font-weight:600;color:var(--ink);">{r.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.4;">{r.desc}</div>
        </div>
        <div style="display:flex;gap:8px;margin-top:auto;">
          <button class="btn btn-outline" style="flex:1;justify-content:center;font-size:12px;"><Eye size={14}/> Preview Live</button>
          <button class="btn btn-accent" style="flex:1;justify-content:center;font-size:12px;"><Download size={14}/> Dump PDF</button>
        </div>
      </div>
    {/each}
  </div>
</div>
