<script lang="ts">
  import { Settings, Plus, Text, Hash, Calendar, BoxSelect } from 'lucide-svelte';

  const fields = [
    { name: 'Internal Employee ID', type: 'Alphanumeric Format', target: 'Core Profile', required: true, icon: Hash },
    { name: 'Dietary Restrictions', type: 'Dropdown Selection', target: 'Personal Details', required: false, icon: BoxSelect },
    { name: 'First Aid Certified Status', type: 'Boolean Checkbox', target: 'Certifications', required: false, icon: Settings },
    { name: 'Shirt Size', type: 'Short Text', target: 'Equipment/Swag', required: true, icon: Text },
  ];
</script>

<svelte:head><title>Custom Data Fields — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Platform Extensibility</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Custom <em style="color:var(--accent);">Fields</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Inject highly-specific data tracking inputs into employee profiles and workflows</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> Define New Field</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Live Field Injections</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 0;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Field Label</th>
          <th style="padding:12px 0;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Data Input Type</th>
          <th style="padding:12px 0;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Profile Destination Area</th>
          <th style="padding:12px 0;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">State</th>
        </tr>
      </thead>
      <tbody>
        {#each fields as f}
          <tr style="border-bottom:1px solid var(--border);">
            <td style="padding:16px 0;font-weight:600;color:var(--ink);">{f.name}</td>
            <td style="padding:16px 0;">
              <span style="display:inline-flex;align-items:center;gap:6px;padding:4px 8px;background:var(--surface);border:1px solid var(--border);border-radius:6px;font-size:11px;font-weight:600;color:var(--ink-soft);"><f.icon size={12}/> {f.type}</span>
            </td>
            <td style="padding:16px 0;color:var(--ink-soft);">{f.target}</td>
            <td style="padding:16px 0;">
              <span style="font-size:11px;font-weight:700;color:{f.required?'#ef4444':'var(--ink-muted)'};text-transform:uppercase;">{f.required ? 'Mandatory' : 'Optional'}</span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
