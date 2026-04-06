<script lang="ts">
  import { Network, Server, Router } from 'lucide-svelte';
</script>

<svelte:head><title>Platform Settings — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Root Environment Details</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Platform Base <em style="color:var(--accent);">Settings</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define structural macro directives controlling raw cloud networking subnets and core domains</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Server size={16}/> Root Production Configuration</div>
      <div style="display:flex;flex-direction:column;gap:12px;padding-top:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
           <div>
             <div style="font-size:13px;font-weight:600;color:var(--ink);">Enforce HTTPS Strict Transport Security (HSTS)</div>
             <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">Lock down entire DNS to prevent SSL stripping at edge proxies globally.</div>
           </div>
           <input type="checkbox" checked style="accent-color:var(--accent);"/>
        </div>
      </div>
    </div>

    <div class="preview-row" style="gap:20px;align-items:flex-start;">
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><Network size={16}/> Load Balancer Routing</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Architect explicit geographic DNS steering to force EU customers to hit specific Frankfurt servers bypassing US Nodes.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Map Geo-Steering</button>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><Router size={16}/> Multi-Tenant Segregation</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Adjust the absolute maximum Row Level Security (RLS) query restrictions enforced by Postgres to prevent data bleed.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Review RLS DB Policies</button>
      </div>
    </div>

  </div>
</div>
