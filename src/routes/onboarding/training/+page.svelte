<script lang="ts">
  import '../../landing.css';
  import { 
    GraduationCap, PlayCircle, CheckCircle2, Clock, 
    BookOpen, AlertCircle, FileText, Lock
  } from 'lucide-svelte';

  const courses = [
    { title: 'Information Security & Data Handling', module: 'Compliance', duration: '45 mins', req: true, status: 'Completed', score: 100, lock: false },
    { title: 'Anti-Harassment & Workplace Culture', module: 'HR Mandatory', duration: '60 mins', req: true, status: 'In Progress', progress: 45, lock: false },
    { title: 'Introduction to Core Architecture', module: 'Engineering', duration: '120 mins', req: true, status: 'Not Started', lock: true },
    { title: 'Using the ATS internal ecosystem', module: 'Engineering', duration: '30 mins', req: false, status: 'Not Started', lock: false }
  ];
</script>

<svelte:head>
  <title>Training Modules — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Learning Management</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Mandatory <em style="color:var(--accent);">Training</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Enforce organizational compliance, structure technical onboarding, and distribute security modules.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Assign New Module</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:32px;overflow-y:auto;flex:1;">
  
  <!-- Video Feature -->
  <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);display:flex;flex-wrap:wrap;min-height:280px;position:relative;overflow:hidden;">
     
     <!-- Left Side Info -->
     <div style="padding:32px 40px;flex:1;min-width:300px;display:flex;flex-direction:column;justify-content:center;position:relative;z-index:1;">
        <span class="risk-badge" style="background:#fffbeb;color:#d97706;width:max-content;margin-bottom:16px;display:flex;align-items:center;gap:6px;">
          <Clock size={12}/> Due in 3 days
        </span>
        <h3 style="font-size:22px;font-weight:700;color:var(--ink);line-height:1.2;margin-bottom:12px;">Active Module: Anti-Harassment in S23</h3>
        <p style="font-size:12px;font-weight:400;color:var(--ink-muted);line-height:1.6;margin-bottom:24px;max-width:400px;">
          Resume your compliance timeline tracking to unlock your HR sign-off dependencies. Modules cannot be fast-forwarded.
        </p>
        <button class="btn btn-accent" style="width:max-content;display:flex;align-items:center;gap:8px;padding:10px 20px;">
          <PlayCircle size={16}/> Resume Playback (45%)
        </button>
     </div>

     <!-- Right Side Media mock -->
     <div style="flex:1;min-width:300px;background:rgba(0,0,0,0.02);border-left:1px solid var(--border);position:relative;display:flex;align-items:center;justify-content:center;">
        <div style="position:absolute;top:0;bottom:0;left:0;width:100px;background:linear-gradient(to right, var(--surface), transparent);pointer-events:none;"></div>
        <div style="width:100%;max-width:240px;display:flex;flex-direction:column;gap:12px;position:relative;z-index:1;">
          <div role="presentation" style="width:100%;height:140px;background:var(--white);border:1px solid var(--border);border-radius:var(--r);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.borderColor='var(--border)'}>
            <PlayCircle size={40} style="color:var(--accent);opacity:0.8;"/>
          </div>
          <div style="width:100%;height:6px;background:var(--border);border-radius:100px;overflow:hidden;">
            <div style="height:100%;background:var(--accent);width:45%;border-radius:100px;"></div>
          </div>
        </div>
     </div>
  </div>

  <div>
    <h3 style="font-size:14px;font-weight:600;color:var(--ink);margin-bottom:16px;">Curriculum Outline</h3>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(350px, 1fr));gap:16px;">
      {#each courses as course}
        <div role="presentation" style="background:{course.lock ? 'rgba(0,0,0,0.01)' : 'var(--white)'};border:1px solid var(--border);border-radius:var(--r);padding:24px;position:relative;overflow:hidden;transition:all .2s;opacity:{course.lock ? '0.7' : '1'};" onmouseenter={e => { if(!course.lock) { (e.currentTarget as HTMLElement).style.transform='translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-md)'; } }} onmouseleave={e => { if(!course.lock) { (e.currentTarget as HTMLElement).style.transform='none'; (e.currentTarget as HTMLElement).style.boxShadow='none'; } }}>
           
           {#if course.req}
             <div style="position:absolute;top:0;right:0;background:#fff1f2;border-bottom:1px solid #ffe4e6;border-left:1px solid #ffe4e6;color:#e11d48;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;padding:4px 10px;border-bottom-left-radius:var(--r-sm);">
               Mandatory
             </div>
           {/if}

           <div style="display:flex;align-items:flex-start;gap:16px;">
              <div class="avatar" style="width:44px;height:44px;border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;flex-shrink:0;background:{course.status === 'Completed' ? '#ecfdf5' : course.status === 'In Progress' ? 'rgba(37,99,235,0.05)' : 'var(--surface)'};border:1px solid {course.status === 'Completed' ? '#d1fae5' : course.status === 'In Progress' ? 'rgba(37,99,235,0.1)' : 'var(--border)'};color:{course.status === 'Completed' ? '#10b981' : course.status === 'In Progress' ? 'var(--accent)' : 'var(--ink-muted)'};">
                {#if course.lock}
                  <Lock size={18} strokeWidth={2.5}/>
                {:else if course.status === 'Completed'}
                  <CheckCircle2 size={20} strokeWidth={2.5}/>
                {:else}
                  <BookOpen size={18} strokeWidth={2}/>
                {/if}
              </div>

              <div style="flex:1;min-width:0;">
                 <h4 style="font-size:13px;font-weight:600;color:var(--ink);margin-bottom:4px;line-height:1.4;">{course.title}</h4>
                 <div style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                   <span>{course.module}</span>
                   <span style="display:flex;align-items:center;gap:4px;"><Clock size={10}/> {course.duration}</span>
                 </div>

                 {#if course.status === 'Completed'}
                   <span class="risk-badge" style="background:#ecfdf5;color:#10b981;">Score: {course.score}%</span>
                 {:else if course.status === 'In Progress'}
                   <div style="display:flex;align-items:center;gap:12px;width:100%;">
                      <div style="flex:1;height:6px;background:var(--border);border-radius:100px;overflow:hidden;">
                         <div style="height:100%;background:var(--accent);border-radius:100px;width:{course.progress}%;"></div>
                      </div>
                      <span style="font-size:11px;font-weight:700;color:var(--ink);">{course.progress}%</span>
                   </div>
                 {:else if course.lock}
                   <span class="risk-badge" style="background:#fffbeb;color:#d97706;display:inline-flex;align-items:center;gap:4px;"><Lock size={10}/> Locked by prerequisite</span>
                 {:else}
                   <button style="font-size:11px;font-weight:600;color:var(--accent);background:var(--surface);border:1px solid var(--border);padding:6px 12px;border-radius:var(--r-sm);cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all .15s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.borderColor='var(--border)'}>
                     <PlayCircle size={12}/> Start Module
                   </button>
                 {/if}
              </div>
           </div>
        </div>
      {/each}
    </div>
  </div>

</div>

