<script lang="ts">
  import { Briefcase, FileText, CheckCircle2, Globe, FileIcon } from 'lucide-svelte';

  const invoices = [
    { id: 'INV-2026-042', contractor: 'David Kim (DevOps)', amount: '$6,450.00', status: 'Pending Approval', date: 'Apr 28, 2026', type: 'Domestic' },
    { id: 'INV-2026-041', contractor: 'Elena Rostova (Design)', amount: '€4,200.00', status: 'Payment Initiated', date: 'Apr 25, 2026', type: 'International' },
    { id: 'INV-2026-039', contractor: 'Acme Agency (Staffing)', amount: '$12,000.00', status: 'Paid', date: 'Apr 15, 2026', type: 'Domestic' },
  ];
</script>

<svelte:head><title>Contractor Payments — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancers & Agencies</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Contractor <em style="color:var(--accent);">Payments</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Invoice management, W-9 integrations, and international swift payments</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;">Upload Invoice</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Recent Invoices</div>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 16px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Invoice</th>
          <th style="padding:12px 16px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Contractor</th>
          <th style="padding:12px 16px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Amount</th>
          <th style="padding:12px 16px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Gateway</th>
          <th style="padding:12px 16px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Status</th>
        </tr>
      </thead>
      <tbody>
        {#each invoices as i}
          <tr style="border-bottom:1px solid var(--border);transition:background .15s;cursor:pointer;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--surface)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
            <td style="padding:14px 16px;">
              <div style="display:flex;align-items:center;gap:8px;font-weight:600;color:var(--ink);"><FileIcon size={14} style="color:var(--ink-muted);"/> {i.id}</div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{i.date}</div>
            </td>
            <td style="padding:14px 16px;color:var(--ink-soft);">{i.contractor}</td>
            <td style="padding:14px 16px;font-weight:600;color:var(--ink);">{i.amount}</td>
            <td style="padding:14px 16px;color:var(--ink-soft);">
              {#if i.type==='International'}<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;background:#e0e7ff;color:#4338ca;padding:2px 6px;border-radius:4px;"><Globe size={12}/> SWIFT/Wire</span>
              {:else}<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;background:var(--surface);border:1px solid var(--border);color:var(--ink-muted);padding:2px 6px;border-radius:4px;">ACH Domestic</span>{/if}
            </td>
            <td style="padding:14px 16px;">
              <span style="font-size:11px;font-weight:600;color:{i.status==='Paid'?'#16a34a':i.status==='Pending Approval'?'#d97706':'#0284c7'};background:{i.status==='Paid'?'#dcfce7':i.status==='Pending Approval'?'#fef3c7':'#e0f2fe'};padding:4px 10px;border-radius:100px;">
                {i.status}
              </span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
