<script lang="ts">
  import { Play, CheckCircle2, AlertTriangle, Users, Lock } from 'lucide-svelte';

  const steps = [
    { name: 'Import Time & Attendance', desc: 'Sync hours from leave module', stat: '142 staff verified', status: 'done' },
    { name: 'Apply Variables & Deductions', desc: 'Bonuses, overtime, shift-diffs', stat: '$14,200 added', status: 'done' },
    { name: 'Tax Computation Engine', desc: 'State and Federal witholdings', stat: 'Processing...', status: 'active' },
    { name: 'Lock & Approval', desc: 'Route to Finance Controller', stat: 'Pending', status: 'wait' }
  ];
</script>

<svelte:head><title>Payroll Processing — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Monthly Execution</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Payroll <em style="color:var(--accent);">Processing</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Draft, verify, and lock the central multi-department payroll sequence</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;">Abort Run</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);max-width:700px;margin:0 auto;">
    
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:32px;">
      <div>
        <h2 style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:4px;">April 2026 Regular Cycle</h2>
        <div style="font-size:12px;color:var(--ink-muted);">Run ID: PR-2026-04-A</div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;background:#e0e7ff;color:#4338ca;padding:4px 10px;border-radius:100px;font-size:11px;font-weight:700;">
        <Play size={10}/> Execution Active
      </div>
    </div>

    <!-- Stepper -->
    <div style="display:flex;flex-direction:column;gap:0;">
      {#each steps as s, i}
        <div style="display:flex;gap:16px;position:relative;">
          <!-- Track -->
          <div style="display:flex;flex-direction:column;align-items:center;min-width:32px;">
            <div style="width:32px;height:32px;border-radius:50%;background:{s.status==='done'?'#dcfce7':s.status==='active'?'var(--accent)':'var(--surface)'};border:2px solid {s.status==='done'?'#16a34a':s.status==='active'?'var(--accent)':'var(--border)'};display:flex;align-items:center;justify-content:center;color:{s.status==='done'?'#16a34a':s.status==='active'?'#fff':'var(--ink-muted)'};position:relative;z-index:2;box-shadow:{s.status==='active'?'0 0 0 4px rgba(5,150,105,.15)':'none'};">
              {#if s.status==='done'}<CheckCircle2 size={16}/>{:else if s.status==='active'}<span style="font-size:12px;font-weight:700;">{i+1}</span>{:else}<Lock size={14}/>{/if}
            </div>
            {#if i !== steps.length -1}
              <div style="width:2px;flex:1;background:{s.status==='done'?'#16a34a':'var(--border)'};min-height:30px;margin:4px 0;"></div>
            {/if}
          </div>
          <!-- Content -->
          <div style="flex:1;padding-bottom:30px;padding-top:4px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;">
              <div>
                <div style="font-size:14px;font-weight:600;color:{s.status==='wait'?'var(--ink-muted)':'var(--ink)'};">{s.name}</div>
                <div style="font-size:12px;color:var(--ink-soft);margin-top:2px;">{s.desc}</div>
              </div>
              <div style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">{s.stat}</div>
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
