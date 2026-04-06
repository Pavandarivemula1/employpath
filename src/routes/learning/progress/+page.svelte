<script lang="ts">
  import { TrendingUp, FileText, PlaySquare, CheckSquare, Clock } from 'lucide-svelte';

  const progress = [
    { name: 'Introduction to GraphQL APIs', type: 'Video Module', done: 45, total: 60, status: 'In Progress', icon: PlaySquare },
    { name: 'Senior Staff Empathy Manual', type: 'PDF Document', done: 0, total: 100, status: 'Not Started', icon: FileText },
    { name: 'Q3 Financial Ethics Validation', type: 'Assessment', done: 100, total: 100, status: 'Passed', icon: CheckSquare },
  ];
</script>

<svelte:head><title>My Progress — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Individual Pipeline</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Learning <em style="color:var(--accent);">Progress</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Observe individual personal completion rates mapped across all distinct assigned modules</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><TrendingUp size={16}/> My Academic Feed</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;">
      {#each progress as p}
        <div style="padding:20px;border:1px solid {p.status==='Passed'?'#16a34a':'var(--border)'};border-radius:var(--r-md);background:{p.status==='Passed'?'#f0fdf4':'var(--white)'};opacity:{p.status==='Passed'?'.7':'1'};">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:36px;height:36px;border-radius:8px;background:var(--surface);color:var(--ink-soft);display:flex;align-items:center;justify-content:center;border:1px solid var(--border);"><p.icon size={18}/></div>
              <div>
                <div style="font-size:14px;font-weight:700;color:var(--ink);">{p.name}</div>
                <div style="font-size:11.5px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:2px;">{p.type}</div>
              </div>
            </div>
          </div>

          <div style="margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--ink-soft);margin-bottom:6px;text-transform:uppercase;">
              <span>{p.status}</span>
              <span>{p.done}% / 100%</span>
            </div>
            <div style="height:6px;background:var(--surface);border:1px solid var(--border);border-radius:10px;overflow:hidden;">
              <div style="height:100%;width:{p.done}%;background:{p.status==='Passed'?'#16a34a':'var(--accent)'};"></div>
            </div>
          </div>

          <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:11.5px;background:var(--white);"><Clock size={14}/> Resume Context</button>
        </div>
      {/each}
    </div>
  </div>
</div>
