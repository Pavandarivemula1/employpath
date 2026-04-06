<script lang="ts">
  import '../../landing.css';
  import { 
    FileArchive, MapPin, PhoneCall, GraduationCap, Briefcase, 
    Landmark, CheckCircle2, AlertCircle, Save
  } from 'lucide-svelte';

  const sections = [
    { id: 'personal', title: 'Personal Details', icon: FileArchive, completed: true },
    { id: 'address', title: 'Address & Domicile', icon: MapPin, completed: true },
    { id: 'emergency', title: 'Emergency Contacts', icon: PhoneCall, completed: false },
    { id: 'education', title: 'Education & Qualifications', icon: GraduationCap, completed: false },
    { id: 'experience', title: 'Previous Work Experience', icon: Briefcase, completed: false },
    { id: 'banking', title: 'Bank Account Details', icon: Landmark, completed: false }
  ];

  let expandedSection = $state('emergency');
</script>

<svelte:head>
  <title>Employee Information — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Data Intake</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Employee <em style="color:var(--accent);">Information</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Comprehensive intake of personal, emergency, and statutory biographical data for new joiners.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;border-color:var(--ink-muted);color:var(--ink);">Autofill Data</button>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Save Draft</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:24px;overflow-y:auto;flex:1;">
  
  <div style="background:#fffbeb;border:1px solid #fcd34d;border-radius:var(--r-lg);padding:16px 20px;display:flex;align-items:flex-start;gap:16px;">
     <AlertCircle size={22} style="color:#d97706;flex-shrink:0;margin-top:2px;" />
     <div style="flex:1;">
       <h4 style="font-size:13px;font-weight:700;color:#92400e;margin-bottom:4px;">Incomplete Profile Record</h4>
       <p style="font-size:12px;font-weight:500;color:#b45309;line-height:1.5;max-width:600px;">Please complete all statutory and financial details below to trigger the backend HRIS sync. You have 4 unverified sections remaining.</p>
     </div>
     <div style="flex-shrink:0;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--white);border:5px solid #fef3c7;border-top-color:#d97706;">
       <span style="font-size:11px;font-weight:700;color:#92400e;">33%</span>
     </div>
  </div>

  <div style="display:flex;flex-direction:column;gap:16px;">
    {#each sections as section}
      {@const Icon = section.icon}
      <div style="background:var(--surface);border:1px solid {expandedSection === section.id ? 'var(--accent)' : 'var(--border)'};border-radius:var(--r-lg);overflow:hidden;transition:all .2s;box-shadow:{expandedSection === section.id ? 'var(--shadow-md)' : 'none'};">
        
        <!-- Section Header -->
        <div 
          style="padding:16px 24px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;background:{expandedSection === section.id ? 'rgba(0,0,0,0.01)' : 'transparent'};border-bottom:{expandedSection === section.id ? '1px solid var(--border)' : 'none'};transition:background .15s;"
          onclick={() => expandedSection = expandedSection === section.id ? '' : section.id}
          onmouseenter={e => { if(expandedSection !== section.id) (e.currentTarget as HTMLElement).style.background='rgba(0,0,0,0.01)' }}
          onmouseleave={e => { if(expandedSection !== section.id) (e.currentTarget as HTMLElement).style.background='transparent' }}
          role="button"
          tabindex="0"
          onkeydown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); expandedSection = expandedSection === section.id ? '' : section.id; } }}
          aria-expanded={expandedSection === section.id}
        >
          <div style="display:flex;align-items:center;gap:16px;">
            <div class="avatar" style="width:36px;height:36px;border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;background:{section.completed ? '#ecfdf5' : 'var(--border)'};color:{section.completed ? '#10b981' : 'var(--ink-muted)'};transition:all .2s;">
              <Icon size={16} strokeWidth={2.5}/>
            </div>
            <h3 style="font-weight:600;color:var(--ink);font-size:14px;margin:0;">{section.title}</h3>
          </div>
          
          <div style="display:flex;align-items:center;gap:12px;">
            {#if section.completed}
              <span class="risk-badge" style="background:#ecfdf5;color:#10b981;display:flex;align-items:center;gap:4px;"><CheckCircle2 size={12} strokeWidth={3}/> Verified</span>
            {/if}
          </div>
        </div>

        <!-- Progressive Form Body Expanded -->
        {#if expandedSection === section.id}
          <div style="padding:24px 32px;background:var(--white);animation:fadeIn .3s ease-out;">
             
             {#if section.id === 'emergency'}
                <div style="display:flex;flex-direction:column;gap:20px;">
                  <!-- Two Column Form -->
                  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:20px;">
                     <div style="display:flex;flex-direction:column;gap:6px;">
                       <label for={`name-${section.id}`} style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;">Primary Contact Name *</label>
                       <input id={`name-${section.id}`} type="text" style="width:100%;padding:10px 14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);outline:none;transition:border-color .15s;" placeholder="Full legal name" onfocus={e=>(e.target as HTMLElement).style.borderColor='var(--accent)'} onblur={e=>(e.target as HTMLElement).style.borderColor='var(--border)'}/>
                     </div>
                     <div style="display:flex;flex-direction:column;gap:6px;">
                       <label for={`rel-${section.id}`} style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;">Relationship *</label>
                       <select id={`rel-${section.id}`} style="width:100%;padding:10px 14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);outline:none;transition:border-color .15s;" onfocus={e=>(e.target as HTMLElement).style.borderColor='var(--accent)'} onblur={e=>(e.target as HTMLElement).style.borderColor='var(--border)'}>
                         <option>Spouse / Partner</option>
                         <option>Parent</option>
                         <option>Sibling</option>
                       </select>
                     </div>
                     <div style="grid-column:1/-1;border-top:1px solid var(--border);padding-top:20px;margin-top:8px;display:flex;flex-direction:column;gap:6px;">
                       <label for={`phone-${section.id}`} style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;">Contact Number *</label>
                       <input id={`phone-${section.id}`} type="tel" style="width:100%;max-width:300px;padding:10px 14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);outline:none;transition:border-color .15s;" placeholder="+1 (xxx) xxx-xxxx" onfocus={e=>(e.target as HTMLElement).style.borderColor='var(--accent)'} onblur={e=>(e.target as HTMLElement).style.borderColor='var(--border)'}/>
                     </div>
                  </div>

                  <div style="padding-top:16px;display:flex;justify-content:flex-end;gap:10px;margin-top:4px;">
                    <button style="padding:8px 16px;background:transparent;border:1px solid var(--border);color:var(--ink);font-size:12px;font-weight:600;border-radius:var(--r-sm);cursor:pointer;outline:none;transition:background .15s;" onmouseenter={e=>(e.target as HTMLElement).style.background='var(--border)'} onmouseleave={e=>(e.target as HTMLElement).style.background='transparent'}>Cancel</button>
                    <button class="btn btn-accent" style="display:flex;align-items:center;gap:8px;font-size:12px;padding:8px 16px;">
                      <Save size={14}/> Save & Continue
                    </button>
                  </div>
                </div>
             {:else}
                  <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 0;gap:16px;">
                    <div style="width:56px;height:56px;background:var(--border);color:var(--ink-muted);border-radius:var(--r-lg);display:flex;align-items:center;justify-content:center;">
                      <Icon size={24} />
                    </div>
                    <div style="text-align:center;max-width:300px;">
                      <h4 style="font-weight:700;color:var(--ink);font-size:15px;margin-bottom:6px;">{section.title} Data Intake</h4>
                      <p style="font-size:11.5px;color:var(--ink-muted);line-height:1.6;">Form matrices dynamically load based on selected geographical region compliance.</p>
                    </div>
                    <button class="btn btn-outline" style="margin-top:12px;font-size:11px;padding:6px 14px;border-color:var(--border);color:var(--ink);">Launch Data Injector</button>
                  </div>
             {/if}

          </div>
        {/if}

      </div>
    {/each}
  </div>

</div>

<style>
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-4px); }
    to { opacity: 1; transform: translateY(0); }
  }
</style>
