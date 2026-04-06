<script lang="ts">
  import { GraduationCap, PlayCircle, ShieldAlert, CheckCircle2 } from 'lucide-svelte';

  const assignments = [
    { title: 'Workplace Harassment Prevention (AB-1825)', deadline: 'May 30, 2026', time: '120 Min', status: 'Incomplete', mandatory: true },
    { title: 'SOC-2 Data Security Protocols', deadline: 'Apr 10, 2026', time: '45 Min', status: 'Passed Assessment', mandatory: true },
    { title: 'De-escalation & Physical Safety Basics', deadline: 'No Expiry', time: '90 Min', status: 'Voluntary Open', mandatory: false },
  ];
</script>

<svelte:head><title>Compliance Training — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Mandatory Development</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Compliance <em style="color:var(--accent);">Training</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Stream mandatory internal compliance coursework verifying legal comprehension for specific states</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">My Assigned Coursework</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each assignments as a}
        <div style="padding:20px;border:1px solid {a.mandatory && a.status === 'Incomplete' ? '#fca5a5' : 'var(--border)'};border-radius:var(--r-md);background:{a.mandatory && a.status === 'Incomplete' ? '#fef2f2' : 'var(--white)'};display:flex;align-items:center;justify-content:space-between;opacity:{a.status.includes('Passed')?'.6':'1'};">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);border:1px solid var(--border);color:{a.status === 'Incomplete' ? '#ef4444' : a.status.includes('Passed') ? '#16a34a' : 'var(--ink-soft)'};display:flex;align-items:center;justify-content:center;">
              {#if a.status.includes('Passed')} <CheckCircle2 size={24}/> {:else if a.mandatory} <ShieldAlert size={20}/> {:else} <GraduationCap size={20}/> {/if}
            </div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="font-size:14.5px;font-weight:700;color:var(--ink);">{a.title}</div>
                {#if a.mandatory} <span style="font-size:10px;font-weight:700;color:#ef4444;background:#fee2e2;padding:2px 8px;border-radius:100px;">MANDATORY</span> {/if}
              </div>
              <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:4px;">Estimated Run-time: {a.time}</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:32px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Deadline Status</div>
              <div style="font-size:13px;font-weight:700;color:{a.status === 'Incomplete' ? '#ef4444' : 'var(--ink)'};margin-top:2px;">{a.deadline}</div>
            </div>
            
            {#if !a.status.includes('Passed')}
              <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;background:{a.mandatory ? '#ef4444' : 'var(--ink)'};border:none;"><PlayCircle size={14}/> Execute Course</button>
            {/if}
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
