<script lang="ts">
  import '../../landing.css';
  import { 
    UserPlus, Database, Users, CalendarDays, Briefcase, Mail, 
    Phone, CheckCircle2, Search, ArrowRight, User
  } from 'lucide-svelte';

  let activeTab = $state<'manual' | 'import'>('manual');
  
  // Form bindings
  let formData = $state({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: '',
    department: '',
    manager: '',
    startDate: ''
  });

  const atsCandidates = [
    { id: 'C-9821', name: 'Alice Chen', role: 'Full Stack Developer', status: 'Offer Accepted', date: 'Oct 12' },
    { id: 'C-9844', name: 'James Kim', role: 'DevOps Engineer', status: 'Verbal Offer', date: 'Oct 14' }
  ];

  function fillFromATS(c: any) {
    formData.firstName = c.name.split(' ')[0];
    formData.lastName = c.name.split(' ')[1] || '';
    formData.role = c.role;
    activeTab = 'manual';
  }
</script>

<svelte:head>
  <title>New Hire Registration — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Registration</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        New Hire <em style="color:var(--accent);">Provisioning</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Import candidates from the ATS pipeline or manually provision a profile.</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;gap:24px;flex-wrap:wrap;align-items:flex-start;">
  
  <!-- Left Column: Context Tabs & Import Sidebar -->
  <div style="flex:1;min-width:300px;max-width:360px;display:flex;flex-direction:column;gap:16px;">
     <!-- Tab Switcher -->
     <div style="background:var(--surface);padding:4px;border-radius:var(--r);border:1px solid var(--border);display:flex;font-weight:600;font-size:12px;">
       <button 
         style="flex:1;padding:10px 0;border-radius:var(--r-sm);transition:all .2s;border:none;outline:none;cursor:pointer;background:{activeTab === 'manual' ? 'var(--ink)' : 'transparent'};color:{activeTab === 'manual' ? 'var(--surface)' : 'var(--ink-muted)'};"
         onclick={() => activeTab = 'manual'}
       >
         Manual Entry
       </button>
       <button 
         style="flex:1;padding:10px 0;border-radius:var(--r-sm);transition:all .2s;border:none;outline:none;cursor:pointer;background:{activeTab === 'import' ? 'var(--ink)' : 'transparent'};color:{activeTab === 'import' ? 'var(--surface)' : 'var(--ink-muted)'};"
         onclick={() => activeTab = 'import'}
       >
         Import from ATS
       </button>
     </div>

     <!-- ATS Context Panel -->
     {#if activeTab === 'import'}
       <div class="mini-card" style="border-radius:var(--r-lg);padding:24px;display:flex;flex-direction:column;height:450px;">
          <h3 style="font-weight:600;color:var(--ink);font-size:15px;display:flex;align-items:center;gap:8px;margin-bottom:16px;">
            <Database size={16} style="color:var(--accent);"/> ATS Pipeline Sync
          </h3>
          
          <div style="position:relative;margin-bottom:16px;flex-shrink:0;">
             <Search size={14} style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" />
             <input type="text" placeholder="Search accepted offers..." style="width:100%;padding:10px 12px 10px 34px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:12px;outline:none;font-family:'DM Sans',sans-serif;color:var(--ink);background:var(--white);" />
          </div>

          <div style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:10px;">
             {#each atsCandidates as candidate}
               <button onclick={() => fillFromATS(candidate)} style="text-align:left;padding:14px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--white);cursor:pointer;transition:border-color .2s;outline:none;" onmouseenter={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.borderColor='var(--border)'}>
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
                    <span style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">{candidate.id}</span>
                    <span class="risk-badge" style="background:#f0fdf4;color:#16a34a;">{candidate.status}</span>
                  </div>
                  <div style="font-size:13px;font-weight:600;color:var(--ink);margin-bottom:2px;">{candidate.name}</div>
                  <div style="font-size:11px;color:var(--ink-muted);">{candidate.role}</div>
               </button>
             {/each}
          </div>
       </div>
     {:else}
       <!-- Helper Panel -->
       <div class="mini-card" style="border-radius:var(--r-lg);padding:24px;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;height:450px;">
         <div style="position:absolute;bottom:-40px;right:-40px;width:150px;height:150px;background:var(--accent);opacity:0.05;border-radius:50%;pointer-events:none;"></div>
         <div>
           <div style="width:36px;height:36px;border-radius:var(--r-sm);background:rgba(37,99,235,0.05);display:flex;align-items:center;justify-content:center;margin-bottom:20px;border:1px solid rgba(37,99,235,0.1);">
             <UserPlus size={18} style="color:var(--accent);"/>
           </div>
           <h3 style="font-size:16px;font-weight:600;color:var(--ink);margin-bottom:8px;">Manual Provisioning</h3>
           <p style="color:var(--ink-muted);font-size:12px;line-height:1.6;font-weight:400;">
             Creating a manual profile bypasses the ATS module. Use this only for internal transfers, direct executive hires, or M&A batches.
           </p>
         </div>
         
         <div style="display:flex;flex-direction:column;gap:12px;position:relative;z-index:1;background:var(--white);padding:16px;border-radius:var(--r-sm);border:1px solid var(--border);">
           <div style="display:flex;align-items:flex-start;gap:12px;">
             <CheckCircle2 size={14} style="color:var(--accent);flex-shrink:0;margin-top:1px;"/>
             <span style="font-size:11px;color:var(--ink);font-weight:500;">Generates base system ID natively.</span>
           </div>
           <div style="display:flex;align-items:flex-start;gap:12px;">
             <CheckCircle2 size={14} style="color:var(--accent);flex-shrink:0;margin-top:1px;"/>
             <span style="font-size:11px;color:var(--ink);font-weight:500;">Auto-triggers IT equipment baseline.</span>
           </div>
         </div>
       </div>
     {/if}
  </div>

  <!-- Right Column: Registration Form -->
  <div class="mini-card" style="flex:2;min-width:400px;border-radius:var(--r-lg);padding:32px;">
    
     <div style="margin-bottom:32px;border-bottom:1px solid var(--border);padding-bottom:16px;display:flex;align-items:center;justify-content:space-between;">
       <h2 style="font-size:16px;font-weight:600;color:var(--ink);">Employee Master Record</h2>
       <span style="font-size:10px;font-weight:700;background:var(--border);color:var(--ink-muted);padding:4px 10px;border-radius:100px;text-transform:uppercase;letter-spacing:.05em;">Draft State</span>
     </div>

     <form style="display:flex;flex-direction:column;gap:32px;" onsubmit={(e) => e.preventDefault()}>
       
       <!-- Section 1: Identity -->
       <div style="display:flex;flex-direction:column;gap:16px;">
         <h3 style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.1em;display:flex;opacity:0.8;align-items:center;gap:6px;"><User size={13}/> Identity Data</h3>
         <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
           <div style="display:flex;flex-direction:column;gap:6px;">
             <label style="font-size:11px;font-weight:600;color:var(--ink);">Legal First Name *</label>
             <input type="text" bind:value={formData.firstName} style="width:100%;padding:10px 14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;outline:none;font-family:'DM Sans',sans-serif;color:var(--ink);" placeholder="e.g. Eleanor"/>
           </div>
           <div style="display:flex;flex-direction:column;gap:6px;">
             <label style="font-size:11px;font-weight:600;color:var(--ink);">Legal Last Name *</label>
             <input type="text" bind:value={formData.lastName} style="width:100%;padding:10px 14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;outline:none;font-family:'DM Sans',sans-serif;color:var(--ink);" placeholder="e.g. Shellstrop"/>
           </div>
         </div>
       </div>

       <!-- Section 2: Contact -->
       <div style="display:flex;flex-direction:column;gap:16px;padding-top:20px;border-top:1px solid var(--border);">
         <h3 style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.1em;display:flex;opacity:0.8;align-items:center;gap:6px;"><Mail size={13}/> Contact Information</h3>
         <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
           <div style="display:flex;flex-direction:column;gap:6px;">
             <label style="font-size:11px;font-weight:600;color:var(--ink);">Personal Email *</label>
             <div style="position:relative;">
               <Mail size={14} style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" />
               <input type="email" bind:value={formData.email} style="width:100%;padding:10px 14px 10px 34px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;outline:none;font-family:'DM Sans',sans-serif;color:var(--ink);" placeholder="email@example.com"/>
             </div>
           </div>
           <div style="display:flex;flex-direction:column;gap:6px;">
             <label style="font-size:11px;font-weight:600;color:var(--ink);">Phone Number *</label>
             <div style="position:relative;">
               <Phone size={14} style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" />
               <input type="tel" bind:value={formData.phone} style="width:100%;padding:10px 14px 10px 34px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;outline:none;font-family:'DM Sans',sans-serif;color:var(--ink);" placeholder="+1 (555) 000-0000"/>
             </div>
           </div>
         </div>
       </div>

       <!-- Section 3: Job Placement -->
       <div style="display:flex;flex-direction:column;gap:16px;padding-top:20px;border-top:1px solid var(--border);">
         <h3 style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.1em;display:flex;opacity:0.8;align-items:center;gap:6px;"><Briefcase size={13}/> Job Placement</h3>
         <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
           <div style="display:flex;flex-direction:column;gap:6px;grid-column:1 / -1;">
             <label style="font-size:11px;font-weight:600;color:var(--ink);">Assigned Job Role *</label>
             <input type="text" bind:value={formData.role} style="width:100%;padding:10px 14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;outline:none;font-family:'DM Sans',sans-serif;color:var(--ink);" placeholder="e.g. Senior Frontend Engineer"/>
           </div>
           
           <div style="display:flex;flex-direction:column;gap:6px;">
             <label style="font-size:11px;font-weight:600;color:var(--ink);">Department *</label>
             <div style="position:relative;">
               <Users size={14} style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-muted);pointer-events:none;" />
               <select bind:value={formData.department} style="width:100%;padding:10px 14px 10px 34px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;outline:none;font-family:'DM Sans',sans-serif;color:var(--ink);appearance:none;cursor:pointer;">
                 <option value="">Select Department...</option>
                 <option value="engineering">Engineering</option>
                 <option value="product">Product & Design</option>
                 <option value="marketing">Sales & Marketing</option>
                 <option value="hr">Human Resources</option>
               </select>
             </div>
           </div>
           
           <div style="display:flex;flex-direction:column;gap:6px;">
             <label style="font-size:11px;font-weight:600;color:var(--ink);">Reporting Manager *</label>
             <input type="text" bind:value={formData.manager} style="width:100%;padding:10px 14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;outline:none;font-family:'DM Sans',sans-serif;color:var(--ink);" placeholder="Search manager..."/>
           </div>
         </div>
       </div>

       <!-- Section 4: Timeline -->
       <div style="display:flex;flex-direction:column;gap:16px;padding-top:20px;border-top:1px solid var(--border);">
         <h3 style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.1em;display:flex;opacity:0.8;align-items:center;gap:6px;"><CalendarDays size={13}/> Execution Timeline</h3>
         <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:end;">
           <div style="display:flex;flex-direction:column;gap:6px;">
             <label style="font-size:11px;font-weight:600;color:var(--ink);">Target Start Date *</label>
             <input type="date" bind:value={formData.startDate} style="width:100%;padding:10px 14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;outline:none;font-family:'DM Sans',sans-serif;color:var(--ink);"/>
           </div>
           <div>
              <button class="btn btn-accent" style="width:100%;justify-content:center;">
                Create Master Record <ArrowRight size={14} style="margin-left:6px;"/>
              </button>
           </div>
         </div>
       </div>

     </form>
  </div>
</div>

