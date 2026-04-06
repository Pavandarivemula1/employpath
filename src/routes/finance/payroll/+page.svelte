<script lang="ts">
  import { HandCoins, Receipt, Users, Landmark, Plus } from 'lucide-svelte';

  const submodules = [
    { title: 'Salary Processing', desc: 'Process & verify April payroll — 1,251 employees', href: '/payroll/processing', icon: HandCoins },
    { title: 'Payslip Generation', desc: 'Bulk-generate and email payslips after approval', href: '/payroll/payslips', icon: Receipt },
    { title: 'Bonus Management', desc: '4 Q1 Performance Bonuses Queued for Approval', href: '/payroll/bonuses', icon: Users },
    { title: 'Contractor Payments', desc: '14 Contractor Invoices — 3 Due This Week', href: '/payroll/contractors', icon: Landmark },
  ];
</script>

<svelte:head><title>Payroll Management — Finance</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Compensation Processing</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Payroll <em style="color:var(--accent);">Management</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Process salaries, generate payslips, and manage bonuses and contractor payments</p>
    </div>
    <a href="/payroll/processing" class="btn btn-accent" style="font-size:12px;padding:8px 14px;text-decoration:none;background:#15803d;border:none;">
      <Plus size={14}/> Start Payroll Run
    </a>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each submodules as s}
      <a href={s.href} style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;text-decoration:none;transition:box-shadow .2s;" class="hover-card">
        <div style="width:44px;height:44px;background:rgba(21,128,61,.08);color:var(--accent);border-radius:10px;display:flex;align-items:center;justify-content:center;">
          <s.icon size={22}/>
        </div>
        <div>
          <div style="font-size:15px;font-weight:700;color:var(--ink);">{s.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.4;">{s.desc}</div>
        </div>
        <div style="margin-top:auto;font-size:11.5px;font-weight:700;color:var(--accent);">Open Module →</div>
      </a>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);margin-top:24px;background:#f0fdf4;border-color:#bbf7d0;">
    <div class="mini-card-title" style="color:#15803d;border-bottom:1px solid #bbf7d0;">✓ Access Scope</div>
    <p style="font-size:12.5px;color:#16a34a;line-height:1.5;padding-top:12px;">
      Finance team has full authority over payroll, bonuses, and contractor payments.
      <strong>Hiring pipelines, employee HR records, and organization settings</strong> require HR Manager or Admin access.
    </p>
  </div>
</div>
