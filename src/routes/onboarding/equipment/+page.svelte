<script lang="ts">
  import '../../landing.css';
  import { Laptop, Mouse, Monitor, PackageCheck, AlertTriangle, Cpu, HardDrive } from 'lucide-svelte';

  const equipments = [
    { name: 'Apple MacBook Pro 16"', type: 'Core Computing', specs: 'M3 Max, 36GB RAM, 1TB SSD', id: 'EP-PC-4912', status: 'Allocated' },
    { name: 'Dell UltraSharp 27" 4K', type: 'Peripherals', specs: 'U2723QE, USB-C Hub Monitor', id: 'EP-MN-1182', status: 'Pending Delivery' },
    { name: 'Logitech MX Master 3S', type: 'Peripherals', specs: 'Wireless Ergonomic Mouse', id: 'EP-PR-401', status: 'Procurement Needed' }
  ];
</script>

<svelte:head>
  <title>Equipment Allocation — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">IT Asset Allocation</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Equipment <em style="color:var(--accent);">Provisioning</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Provision hardware, track corporate asset assignments, and interface with procurement tickets automatically.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Generate Procurement Request</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:24px;overflow-y:auto;flex:1;">

  <div style="display:flex;gap:24px;flex-wrap:wrap;">
    
    <div role="presentation" style="flex:1;min-width:280px;background:var(--white);border-radius:var(--r-lg);border:1px solid var(--border);padding:24px;position:relative;overflow:hidden;box-shadow:var(--shadow-sm);transition:border-color .2s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.borderColor='var(--border)'}>
       <div style="position:absolute;top:-40px;right:-40px;width:120px;height:120px;background:radial-gradient(circle,rgba(37,99,235,.08) 0%,transparent 70%);pointer-events:none;transition:background .2s;"></div>
       <div style="width:40px;height:40px;background:rgba(37,99,235,0.05);border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;margin-bottom:16px;border:1px solid rgba(37,99,235,0.1);position:relative;z-index:1;">
         <PackageCheck size={18} style="color:var(--accent);"/>
       </div>
       <h3 style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;position:relative;z-index:1;">Standard Dev Kit</h3>
       <p style="font-size:28px;font-weight:700;color:var(--ink);margin-top:4px;position:relative;z-index:1;">$3,450</p>
       <p style="font-size:11px;font-weight:500;color:var(--ink-muted);margin-top:8px;position:relative;z-index:1;">Total CapEx for assigned role</p>
    </div>
    
    <div style="flex:2;min-width:320px;background:var(--white);border-radius:var(--r-lg);border:1px solid var(--border);padding:24px;display:flex;flex-direction:column;justify-content:center;box-shadow:var(--shadow-sm);">
       <div style="display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;">
         <div>
           <h3 style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:4px;">Shipping & Logistics</h3>
           <p style="font-size:12px;color:var(--ink-muted);line-height:1.5;max-width:300px;">Equipment is slated for dispatch to remote candidate address 5 days prior to joining date.</p>
         </div>
         <div style="flex-shrink:0;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:16px;display:flex;flex-direction:column;align-items:center;">
           <span style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-muted);margin-bottom:4px;">Dispatch Target</span>
           <span style="font-size:18px;font-weight:700;color:#d97706;">Nov 12</span>
         </div>
       </div>
    </div>
  </div>

  <h3 style="border-bottom:1px solid var(--border);padding-bottom:16px;padding-top:16px;font-size:16px;font-weight:700;color:var(--ink);">Assigned Baseline Inventory</h3>

  <div style="display:flex;flex-direction:column;gap:16px;">
    {#each equipments as item}
      <div role="presentation" style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);padding:20px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;box-shadow:var(--shadow-sm);transition:border-color .15s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.borderColor='var(--border)'}>
         <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:48px;height:48px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;color:var(--ink-muted);flex-shrink:0;">
               {#if item.name.includes('MacBook')} <Cpu size={24} strokeWidth={2}/>
               {:else if item.name.includes('Monitor')} <Monitor size={24} strokeWidth={2}/>
               {:else} <Mouse size={24} strokeWidth={2}/>
               {/if}
            </div>
            <div>
               <h4 style="font-size:14px;font-weight:700;color:var(--ink);">{item.name}</h4>
               <p style="font-size:11px;font-weight:600;color:var(--ink-muted);margin-top:2px;">{item.specs}</p>
               <span style="display:inline-block;margin-top:8px;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;background:var(--surface);color:var(--ink-muted);padding:4px 8px;border-radius:var(--r-sm);border:1px solid var(--border);">
                 {item.type} • {item.id}
               </span>
            </div>
         </div>
         
         <div style="display:flex;flex-direction:column;align-items:flex-end;justify-content:center;flex-shrink:0;">
            {#if item.status === 'Allocated'}
              <span class="risk-badge" style="background:#ecfdf5;color:#10b981;">{item.status}</span>
            {:else if item.status === 'Pending Delivery'}
              <span class="risk-badge" style="background:#eff6ff;color:#2563eb;">{item.status}</span>
            {:else}
               <span class="risk-badge" style="background:#fff1f2;color:#e11d48;display:flex;align-items:center;gap:4px;">
                 <AlertTriangle size={12}/> {item.status}
               </span>
              <button style="margin-top:8px;font-size:11px;font-weight:700;color:#e11d48;background:transparent;border:none;cursor:pointer;text-decoration:underline;">File Procurement IT Ticket</button>
            {/if}
         </div>
      </div>
    {/each}
  </div>

</div>
