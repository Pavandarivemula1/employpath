<script lang="ts">
  import { Settings, Plus, Percent, DollarSign, GripVertical, CheckCircle2 } from 'lucide-svelte';

  let components = [
    { id: '1', name: 'Basic Salary', type: 'Fixed', calc: '40% of CTC', tax: 'Taxable', req: true },
    { id: '2', name: 'House Rent Allowance (HRA)', type: 'Percentage', calc: '50% of Basic', tax: 'Partial Exempt', req: true },
    { id: '3', name: 'Travel Allowance', type: 'Fixed', calc: '$150 / month', tax: 'Exempt up to Limit', req: false },
    { id: '4', name: 'Medical Allowance', type: 'Fixed', calc: '$100 / month', tax: 'Exempt against Bills', req: false },
    { id: '5', name: 'Special Allowance', type: 'Variable', calc: 'Remaining CTC', tax: 'Fully Taxable', req: true },
  ];
</script>

<svelte:head><title>Structure Builder — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Template Definition</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Structure <em style="color:var(--accent);">Builder</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define standard salary breakdown rules and customized allowance components</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> New Component</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:20px;align-items:flex-start;">
    
    <div style="flex:2;display:flex;flex-direction:column;gap:12px;">
      <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:4px;">Active Master Grid Structure</div>
      {#each components as c}
        <div style="display:flex;align-items:center;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:14px 16px;gap:16px;box-shadow:var(--shadow-sm);transition:all .2s;" 
             onmouseenter={e=>(e.currentTarget as HTMLElement).style.border='1px solid var(--ink-soft)'} 
             onmouseleave={e=>(e.currentTarget as HTMLElement).style.border='1px solid var(--border)'}>
          <GripVertical size={16} style="color:var(--ink-muted);cursor:grab;"/>
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:2px;">
              <span style="font-weight:600;font-size:13.5px;color:var(--ink);">{c.name}</span>
              {#if c.req}<span style="background:#fef2f2;color:#ef4444;border:1px solid #fecaca;padding:1px 6px;border-radius:10px;font-size:9.5px;font-weight:700;">REQUIRED</span>{/if}
            </div>
            <div style="font-size:11.5px;color:var(--ink-soft);display:flex;align-items:center;gap:8px;">
              <span>{c.type}</span> • <span>{c.tax}</span>
            </div>
          </div>
          <div style="background:var(--surface);border:1px solid var(--border);padding:6px 10px;border-radius:var(--r-sm);font-size:11.5px;font-weight:600;color:var(--ink-soft);min-width:120px;text-align:center;">
            {c.calc}
          </div>
          <button class="btn btn-ghost" style="padding:6px;"><Settings size={14}/></button>
        </div>
      {/each}
    </div>

    <!-- Rules Engine preview -->
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;position:sticky;top:0;">
      <div class="mini-card-title">Compliance Rules Engine</div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:flex-start;gap:8px;">
          <CheckCircle2 size={14} style="color:var(--accent);margin-top:2px;"/>
          <span style="font-size:12px;color:var(--ink-soft);line-height:1.4;">Basic Salary strictly bound >= 40% of CTC complying with Minimum Wage acts.</span>
        </div>
        <div style="display:flex;align-items:flex-start;gap:8px;">
          <CheckCircle2 size={14} style="color:var(--accent);margin-top:2px;"/>
          <span style="font-size:12px;color:var(--ink-soft);line-height:1.4;">HRA locked to 50% of Basic within Metro zones dynamically.</span>
        </div>
        <div style="display:flex;align-items:flex-start;gap:8px;">
          <CheckCircle2 size={14} style="color:var(--accent);margin-top:2px;"/>
          <span style="font-size:12px;color:var(--ink-soft);line-height:1.4;">PF/ESI integrations successfully mapped to Master Grid.</span>
        </div>
      </div>
    </div>
  </div>
</div>
