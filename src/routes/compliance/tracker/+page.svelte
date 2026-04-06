<script lang="ts">
  import { Scale, FileCheck, Anchor, MapPip } from 'lucide-svelte';

  const rules = [
    { title: 'Fair Labor Standards Act (FLSA)', type: 'Federal Labor Law', progress: 100, lastCheck: '2 days ago', strict: true },
    { title: 'California Consumer Privacy Act (CCPA)', type: 'Data Regulation (CA)', progress: 92, lastCheck: '1 week ago', strict: true },
    { title: 'OSHA Workplace Safety Protocols', type: 'Federal Safety', progress: 60, lastCheck: '4 months ago', strict: false },
  ];
</script>

<svelte:head><title>Regulatory Compliance Tracker — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Legislative Matrix</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Regulatory <em style="color:var(--accent);">Tracker</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Map internal policies against external governmental and jurisdictional requirements</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><MapPip size={14}/> Define Custom Jurisdiction</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Live Assessment Feed</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each rules as r}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;background:var(--surface);border:1px solid var(--border);border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--accent);"><Scale size={20}/></div>
              <div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <div style="font-size:14.5px;font-weight:600;color:var(--ink);">{r.title}</div>
                  {#if r.strict}
                    <span style="font-size:9px;font-weight:700;color:#b91c1c;background:#fef2f2;border:1px solid #fecaca;padding:2px 6px;border-radius:4px;text-transform:uppercase;">Strict Auditing</span>
                  {/if}
                </div>
                <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:4px;">{r.type}</div>
              </div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="flex:1;">
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;font-weight:600;">
                <span style="color:var(--ink-soft);">Internal Adherence Calculation</span>
                <span style="color:{r.progress===100?'#16a34a':r.progress>80?'#eab308':'#ef4444'};">{r.progress}% Secure</span>
              </div>
              <div style="height:6px;background:var(--surface);border-radius:10px;border:1px solid var(--border);overflow:hidden;">
                <div style="height:100%;background:{r.progress===100?'#22c55e':r.progress>80?'#facc15':'#ef4444'};width:{r.progress}%;"></div>
              </div>
            </div>
            <div style="font-size:11px;color:var(--ink-muted);background:var(--surface);padding:6px 12px;border-radius:var(--r-sm);border:1px solid var(--border);">
              Tested: <span style="font-weight:600;color:var(--ink);">{r.lastCheck}</span>
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
