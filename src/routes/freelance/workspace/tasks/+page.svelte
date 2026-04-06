<script lang="ts">
  let tasks = $state([
    { title:'API route architecture',    status:'todo',    priority:'high'   },
    { title:'Database schema v2',        status:'todo',    priority:'high'   },
    { title:'Frontend auth flow',        status:'todo',    priority:'medium' },
    { title:'Set up project repo',       status:'done',    priority:'low'    },
    { title:'Design system components',  status:'doing',   priority:'medium' },
  ]);
  const pc: Record<string,string> = { high:'#ef4444', medium:'#d97706', low:'#10b981' };
  const cols = ['todo','doing','done'];
</script>
<svelte:head><title>Task Management — Workspace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Workspace</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Task <em style="color:#7c3aed;">Management</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;">
    {#each cols as col}
      <div>
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:12px;letter-spacing:.08em;">{col === 'todo' ? 'To Do' : col === 'doing' ? 'In Progress' : 'Done'} ({tasks.filter(t=>t.status===col).length})</div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          {#each tasks.filter(t=>t.status===col) as task}
            <div class="pipeline-card" style="border-radius:var(--r-lg);padding:14px;">
              <div style="font-size:12.5px;font-weight:600;color:var(--ink);margin-bottom:8px;">{task.title}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:9px;font-weight:700;background:{pc[task.priority]}18;color:{pc[task.priority]};padding:2px 7px;border-radius:100px;text-transform:uppercase;">{task.priority}</span>
              </div>
            </div>
          {/each}
        </div>
      </div>
    {/each}
  </div>
</div>
