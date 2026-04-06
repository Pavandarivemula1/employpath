<script lang="ts">
  import { HandCoins, Clock, Send, Plus, CheckCircle2 } from 'lucide-svelte';

  const stats = [
    { label: 'Outstanding Invoices', value: '₹1,84,000', sub: '3 Awaiting Approval', icon: HandCoins, warn: true },
    { label: 'Paid This Month', value: '₹2,40,000', sub: 'Last: April 1, 2026', icon: CheckCircle2 },
    { label: 'Total YTD Earnings', value: '₹9,60,000', sub: 'FY 2025–26', icon: HandCoins },
  ];

  const invoices = [
    { ref: 'INV-2026-042', desc: 'UI Component Library — Sprint 8', amount: '₹84,000', submitted: 'Apr 2', status: 'Under Review' },
    { ref: 'INV-2026-041', desc: 'API Integration Consulting — March', amount: '₹60,000', submitted: 'Mar 31', status: 'Approved', paid: 'Apr 1' },
    { ref: 'INV-2026-040', desc: 'System Architecture Review', amount: '₹40,000', submitted: 'Mar 15', status: 'Paid', paid: 'Mar 18' },
  ];
</script>

<svelte:head><title>Invoices & Payments — Contractor Portal</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(126,34,206,.06) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div style="display:flex;align-items:center;gap:16px;">
      <div style="width:52px;height:52px;border-radius:50%;background:var(--accent);color:white;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;flex-shrink:0;">R</div>
      <div>
        <span style="color:var(--accent);display:block;margin-bottom:4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Contractor Portal</span>
        <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(18px,2.5vw,26px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
          Welcome, <em style="color:var(--accent);">Rohan Mehta</em>
        </h1>
        <p style="font-size:12px;color:var(--ink-muted);margin-top:2px;">Freelance UI/UX Consultant · Contract ends: June 30, 2026</p>
      </div>
    </div>
    <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;background:#7e22ce;border:none;">
      <Plus size={14}/> Submit Invoice
    </button>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:14px;margin-bottom:24px;">
    {#each stats as s}
      <div style="background:var(--surface);border:1px solid {s.warn?'#fde68a':'var(--border)'};border-radius:var(--r-md);padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <span style="font-size:11px;font-weight:600;color:var(--ink-soft);">{s.label}</span>
          <div style="color:{s.warn?'#d97706':'var(--accent)'}"><s.icon size={15}/></div>
        </div>
        <div style="font-size:22px;font-weight:700;color:{s.warn?'#92400e':'var(--ink)'};font-family:'Instrument Serif',serif;">{s.value}</div>
        <div style="font-size:11px;color:{s.warn?'#d97706':'var(--ink-muted)'};margin-top:4px;font-weight:600;">{s.sub}</div>
      </div>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Send size={16}/> Invoice History</div>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Reference</th>
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Description</th>
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Amount</th>
          <th style="padding:10px;text-align:right;">Status</th>
        </tr>
      </thead>
      <tbody>
        {#each invoices as inv}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:14px 10px;">
              <div style="font-weight:700;color:var(--ink);font-family:monospace;font-size:12px;">{inv.ref}</div>
              <div style="font-size:10.5px;color:var(--ink-muted);margin-top:2px;">Submitted {inv.submitted}</div>
            </td>
            <td style="padding:14px 10px;font-size:12px;color:var(--ink-soft);max-width:240px;">{inv.desc}</td>
            <td style="padding:14px 10px;font-weight:700;color:var(--ink);font-family:'Instrument Serif',serif;font-size:15px;">{inv.amount}</td>
            <td style="padding:14px 10px;text-align:right;">
              <span style="font-size:11px;font-weight:700;padding:3px 8px;border-radius:4px;
                background:{inv.status==='Paid'?'#dcfce7':inv.status==='Approved'?'#dbeafe':'#fef3c7'};
                color:{inv.status==='Paid'?'#16a34a':inv.status==='Approved'?'#1d4ed8':'#a16207'};">
                {inv.status}
              </span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
