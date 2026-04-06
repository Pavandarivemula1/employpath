<script lang="ts">
  import { Layers, ListChecks, CheckCircle2 } from 'lucide-svelte';

  const programs = [
    { title: 'Global New Hire Onboarding', courses: 6, duration: '14 Days', active: 142 },
    { title: 'Senior Leadership Transition', courses: 14, duration: '90 Days', active: 28 },
  ];
</script>

<svelte:head><title>Training Programs — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Curriculum Matrix</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Training <em style="color:var(--accent);">Programs</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Combine independent courses into massive multi-month training curricula</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Layers size={16}/> Active Global Programs</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;">
      {#each programs as p}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);">
          <div style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:12px;">{p.title}</div>
          <div style="display:flex;gap:12px;margin-bottom:16px;">
            <span style="font-size:11px;color:var(--ink-soft);background:var(--surface);padding:4px 8px;border-radius:4px;border:1px solid var(--border);"><strong>{p.courses}</strong> Attached Courses</span>
            <span style="font-size:11px;color:var(--ink-soft);background:var(--surface);padding:4px 8px;border-radius:4px;border:1px solid var(--border);"><strong>{p.duration}</strong> Expected Completion</span>
          </div>
          
          <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:var(--r-sm);padding:12px;display:flex;justify-content:space-between;align-items:center;">
             <div>
               <div style="font-size:10px;font-weight:700;color:#d97706;text-transform:uppercase;">Currently Enrolled</div>
               <div style="font-size:14px;font-weight:700;color:var(--ink);margin-top:2px;">{p.active} Employees Enrolled</div>
             </div>
             <button class="btn btn-outline" style="border-color:#fcd34d;color:#d97706;background:white;font-size:11px;"><ListChecks size={14}/> View Ladder</button>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
