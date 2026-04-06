<script lang="ts">
  import { WalletCards, Landmark, Plus, ArrowUpRight } from 'lucide-svelte';

  const expenses = [
    { employee: 'Alex Torres', department: 'Sales', amount: '$4,250.00', category: 'Client T&E', status: 'Pending Approval' },
    { employee: 'Sarah Chen', department: 'Engineering', amount: '$1,299.00', category: 'Hardware Allocation', status: 'Approved' },
  ];
</script>

<svelte:head><title>Finance & Expense — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Corporate Treasury</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Finance & <em style="color:var(--accent);">Expense Management</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Oversee global budgets, process isolated out-of-pocket claims, and authorize reimbursement logic</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><Landmark size={14}/> Push to GL</button>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> Submit Expense Proxy</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><WalletCards size={16}/> Active Reimbursement Queue</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Employee Origin</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Expense Category</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Requested Liability</th>
          <th style="padding:12px 10px;text-align:right;">Status</th>
        </tr>
      </thead>
      <tbody>
        {#each expenses as e}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;">
              <div style="font-weight:700;color:var(--ink);font-size:13px;">{e.employee}</div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{e.department} Node</div>
            </td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink-soft);">{e.category}</td>
            <td style="padding:16px 10px;font-weight:700;color:var(--ink);font-family:'Instrument Serif',serif;font-size:16px;">{e.amount}</td>
            <td style="padding:16px 10px;text-align:right;">
             {#if e.status === 'Approved'}
               <span style="font-size:11px;font-weight:700;color:#16a34a;background:#dcfce7;padding:4px 8px;border-radius:4px;">{e.status}</span>
             {:else}
               <button class="btn btn-outline" style="font-size:11.5px;padding:6px 12px;background:var(--white);">Review Requisition</button>
             {/if}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
