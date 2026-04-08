<script lang="ts">
  import '../../landing.css';
  import { 
    UploadCloud, FileText, CheckCircle2, Clock, 
    ShieldAlert, RotateCcw
  } from 'lucide-svelte';

  const documents = [
    { id: 'gov', name: 'Government Photo ID', category: 'Identity Proof', status: 'Verified', date: 'Oct 14', size: '2.4 MB', req: true },
    { id: 'tax', name: 'National Taxation ID', category: 'Tax & Payroll', status: 'Verified', date: 'Oct 14', size: '1.1 MB', req: true },
    { id: 'prev', name: 'Previous Employer Relieving Letter', category: 'Employment Record', status: 'Reviewing', date: 'Oct 15', size: '840 KB', req: true },
    { id: 'health', name: 'Healthcare Enrollment Form', category: 'Benefits', status: 'Pending', req: false },
    { id: 'bank', name: 'Direct Deposit Authorization', category: 'Payroll Processing', status: 'Rejected', reason: 'Image blurry. Re-upload.', req: true }
  ];
</script>

<svelte:head>
  <title>Document Submission — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--accent);">Compliance Portal</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Document <em style="color:var(--accent);">Submission</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Upload identity, tax, and compliance artifacts required for final HR approval.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;border-color:var(--ink-muted);color:var(--ink);">Download Templates</button>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Upload Batch ZIP</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:24px;overflow-y:auto;flex:1;">
  
  <!-- Active Dropzone -->
  <div style="border:2px dashed var(--accent);background:var(--accent-soft);border-radius:var(--r-lg);padding:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;cursor:pointer;transition:all .2s;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--white)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='var(--accent-soft)'}>
      <div style="width:64px;height:64px;border-radius:20px;background:var(--white);color:var(--accent);display:flex;align-items:center;justify-content:center;margin-bottom:20px;box-shadow:var(--shadow-sm);border:1px solid rgba(37,99,235,0.1);">
         <UploadCloud size={32} strokeWidth={2}/>
      </div>
      <h3 style="font-size:20px;font-weight:800;color:var(--ink);margin-bottom:8px;">Drag & Drop Files Here</h3>
      <p style="font-size:13px;font-weight:500;color:var(--ink-soft);max-width:340px;line-height:1.5;margin-bottom:24px;">Securely upload PDF, JPG, or PNG files up to 10MB each. Scans must be legible.</p>
      
      <div style="display:flex;align-items:center;gap:16px;width:100%;max-width:320px;">
        <div style="height:1px;flex:1;background:var(--border-dark);opacity:0.4;"></div>
        <span style="font-size:13px;font-weight:600;color:var(--accent);">Or click to browse files</span>
        <div style="height:1px;flex:1;background:var(--border-dark);opacity:0.4;"></div>
      </div>
  </div>

  <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);padding-bottom:16px;margin-top:20px;">
     <h3 style="font-size:18px;font-weight:800;color:var(--ink);letter-spacing:-0.01em;">Required Artifacts</h3>
     <div style="display:flex;align-items:center;gap:20px;font-size:12px;font-weight:700;">
       <span style="display:flex;align-items:center;gap:6px;color:var(--ink-soft);"><CheckCircle2 size={16} color="var(--green)"/> Verified</span>
       <span style="display:flex;align-items:center;gap:6px;color:var(--ink-soft);"><Clock size={16} color="var(--amber)"/> Reviewing</span>
       <span style="display:flex;align-items:center;gap:6px;color:var(--ink-soft);"><ShieldAlert size={16} color="var(--red)"/> Rejected</span>
     </div>
  </div>

  <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(300px, 1fr));gap:20px;">
    {#each documents as doc}
      <div class="mini-card" style="display:flex;flex-direction:column;border-radius:var(--r-lg);padding:0;overflow:hidden;border:1px solid {doc.status === 'Rejected' ? 'var(--red)' : 'var(--border)'};box-shadow:{doc.status === 'Rejected' ? '0 0 0 3px #fef2f2' : 'var(--shadow-sm)'};">
         
         <div style="padding:24px;flex:1;display:flex;flex-direction:column;align-items:center;text-align:center;position:relative;">
            {#if doc.status === 'Verified'}
              <div style="position:absolute;top:16px;right:16px;color:var(--green);background:#f0fdf4;padding:8px;border-radius:12px;"><CheckCircle2 size={18} strokeWidth={3}/></div>
            {/if}
            {#if doc.status === 'Reviewing'}
              <div style="position:absolute;top:16px;right:16px;color:var(--amber);background:#fffbeb;padding:8px;border-radius:12px;"><Clock size={18} strokeWidth={3}/></div>
            {/if}
            {#if doc.req}
              <div style="position:absolute;top:16px;left:16px;font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:0.05em;color:var(--red);background:#fef2f2;padding:4px 10px;border-radius:6px;">Required</div>
            {/if}

            <div style="width:56px;height:56px;background:{doc.status==='Rejected'?'#fef2f2':'var(--surface)'};border-radius:16px;display:flex;align-items:center;justify-content:center;color:{doc.status==='Rejected'?'var(--red)':'var(--ink-muted)'};margin-bottom:20px;border:1px solid {doc.status==='Rejected'?'#fecaca':'var(--border)'};margin-top:8px;">
              <FileText size={24} strokeWidth={2}/>
            </div>
            
            <h4 style="font-weight:800;color:var(--ink);font-size:15px;margin-bottom:6px;">{doc.name}</h4>
            <p style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:24px;">{doc.category}</p>

            <div style="margin-top:auto;width:100%;">
              {#if doc.status === 'Rejected'}
                 <button style="width:100%;padding:10px 0;border-radius:12px;border:1px solid var(--red);color:var(--red);background:#fef2f2;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;">
                   <RotateCcw size={14}/> Re-Upload File
                 </button>
              {:else if doc.status === 'Pending'}
                 <button style="width:100%;padding:10px 0;border-radius:12px;border:1px solid var(--border);color:var(--ink-soft);background:transparent;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:all .15s;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--surface)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
                   <UploadCloud size={14}/> Quick Upload
                 </button>
              {:else}
                 <div style="display:flex;align-items:center;justify-content:center;gap:8px;color:var(--ink-muted);font-size:13px;font-weight:500;background:var(--surface);padding:8px 12px;border-radius:12px;width:100%;border:1px solid var(--border);">
                   {doc.size} — Uploaded {doc.date?.split(',')[0]}
                 </div>
              {/if}
            </div>
         </div>

         {#if doc.status !== 'Pending'}
           <div style="border-top:1px solid {doc.status==='Rejected'?'#fecaca':'var(--border)'};background:{doc.status==='Rejected'?'#fef2f2':'var(--surface)'};padding:14px;display:flex;align-items:center;justify-content:center;">
              {#if doc.status === 'Verified'}
                <span style="font-size:13px;font-weight:700;color:var(--green);display:flex;align-items:center;gap:8px;"><CheckCircle2 size={16}/> Approved & Locked</span>
              {:else if doc.status === 'Rejected'}
                <span style="font-size:13px;font-weight:700;color:var(--red);display:flex;align-items:center;gap:8px;"><ShieldAlert size={16}/> {doc.reason}</span>
              {:else}
                <span style="font-size:13px;font-weight:700;color:var(--amber);display:flex;align-items:center;gap:8px;"><Clock size={16}/> Awaiting AI Pass</span>
              {/if}
           </div>
         {/if}
      </div>
    {/each}
  </div>

</div>
