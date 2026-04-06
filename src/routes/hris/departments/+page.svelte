<script lang="ts">
  import { Building2, Plus, Users, LayoutList } from 'lucide-svelte';

  const depts = [
    { name: 'Engineering & Product', head: 'Michael Scott', employees: 480, budget: '$12.4M', color: '#6366f1' },
    { name: 'Sales & Marketing', head: 'Dwight Schrute', employees: 320, budget: '$8.2M', color: '#f59e0b' },
    { name: 'Customer Success', head: 'Pam Beesly', employees: 258, budget: '$5.6M', color: '#10b981' },
    { name: 'Human Resources', head: 'Toby Flenderson', employees: 18, budget: '$1.4M', color: '#ec4899' },
  ];
</script>

<svelte:head><title>Departments — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Organizational Blocks</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Department <em style="color:var(--accent);">Registry</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage company divisions, unit heads, and associated headcount ledgers</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> Define Department</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;">
    {#each depts as d}
      <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;flex-direction:column;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:12px;height:12px;border-radius:3px;background:{d.color};"></div>
            <div style="font-size:15px;font-weight:700;color:var(--ink);">{d.name}</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;background:var(--surface);border-radius:var(--r-sm);padding:16px;margin-bottom:20px;border:1px solid var(--border);">
          <div>
            <div style="font-size:11px;color:var(--ink-soft);font-weight:600;margin-bottom:4px;text-transform:uppercase;">Department Head</div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">{d.head}</div>
          </div>
          <div>
            <div style="font-size:11px;color:var(--ink-soft);font-weight:600;margin-bottom:4px;text-transform:uppercase;">Unit Budget</div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">{d.budget}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--border);padding-top:16px;">
          <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink-muted);font-weight:600;"><Users size={14}/> {d.employees} Active Roll</div>
          <button style="border:none;background:transparent;color:var(--accent);font-size:11.5px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:4px;"><LayoutList size={14}/> View Registry</button>
        </div>
      </div>
    {/each}
  </div>
</div>
