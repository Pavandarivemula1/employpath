<script lang="ts">
  import { Network, ZoomIn, ZoomOut, UserSquare2 } from 'lucide-svelte';
</script>

<svelte:head><title>Org Chart — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Visual Hierarchy</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Organizational <em style="color:var(--accent);">Chart</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Interactive canvas mapping managerial relationships across EmployPath</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px;color:var(--ink-soft);"><ZoomOut size={16}/></button>
      <button class="btn btn-outline" style="font-size:12px;padding:8px;color:var(--ink-soft);"><ZoomIn size={16}/></button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;background:url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiNlNWU3ZWIiLz48L3N2Zz4=');">
  
  <div style="display:flex;flex-direction:column;align-items:center;padding-top:40px;gap:32px;">
    
    <!-- CEO/Founders -->
    <div style="background:var(--white);border:1px solid var(--border);border-top:4px solid var(--accent);border-radius:var(--r-md);padding:16px 24px;text-align:center;box-shadow:var(--shadow-sm);width:220px;position:relative;">
      <div style="position:absolute;bottom:-32px;left:50%;width:2px;height:32px;background:var(--border);"></div>
      <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--ink);">E</div>
      <div style="font-size:14px;font-weight:700;color:var(--ink);">Elena Vance</div>
      <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">Chief Executive Officer</div>
    </div>

    <!-- Tier 2 -->
    <div style="display:flex;gap:48px;position:relative;">
      <div style="position:absolute;top:-32px;left:110px;right:110px;height:2px;background:var(--border);"></div>
      
      <div style="background:var(--white);border:1px solid var(--border);border-top:3px solid #6366f1;border-radius:var(--r-md);padding:16px 20px;text-align:center;width:180px;position:relative;">
        <div style="position:absolute;top:-32px;left:50%;width:2px;height:32px;background:var(--border);"></div>
        <div style="position:absolute;bottom:-32px;left:50%;width:2px;height:32px;background:var(--border);"></div>
        <div style="font-size:13px;font-weight:600;color:var(--ink);">Michael Scott</div>
        <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">VP of Engineering</div>
      </div>
      
      <div style="background:var(--white);border:1px solid var(--border);border-top:3px solid #f59e0b;border-radius:var(--r-md);padding:16px 20px;text-align:center;width:180px;position:relative;">
        <div style="position:absolute;top:-32px;left:50%;width:2px;height:32px;background:var(--border);"></div>
        <div style="font-size:13px;font-weight:600;color:var(--ink);">Dwight Schrute</div>
        <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">VP of Sales</div>
      </div>
    </div>

    <!-- Tier 3 (Under VP Eng) -->
    <div style="display:flex;gap:32px;margin-right:228px;position:relative;">
      <div style="position:absolute;top:-32px;left:75px;right:75px;height:2px;background:var(--border);"></div>
      
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:12px;text-align:center;width:150px;position:relative;">
        <div style="position:absolute;top:-32px;left:50%;width:2px;height:32px;background:var(--border);"></div>
        <div style="font-size:12px;font-weight:600;color:var(--ink);">Sarah Jenkins</div>
        <div style="font-size:10px;color:var(--ink-muted);margin-top:2px;">Engineering Dir.</div>
      </div>
      
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:12px;text-align:center;width:150px;position:relative;">
        <div style="position:absolute;top:-32px;left:50%;width:2px;height:32px;background:var(--border);"></div>
        <div style="font-size:12px;font-weight:600;color:var(--ink);">David Kim</div>
        <div style="font-size:10px;color:var(--ink-muted);margin-top:2px;">Infrastructure Lead</div>
      </div>
    </div>

  </div>

</div>
