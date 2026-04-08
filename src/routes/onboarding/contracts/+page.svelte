<script lang="ts">
  import '../../landing.css';
  import { 
    PenTool, FileSignature, FileText, CheckCircle2, 
    Download, ExternalLink, CalendarClock, ShieldCheck
  } from 'lucide-svelte';

  const agreements = [
    { title: 'Master Employment Contract', status: 'Cryptographically Signed', date: 'Oct 14, 10:20 AM', icon: FileSignature, req: true, signed: true },
    { title: 'Non-Disclosure Agreement (NDA)', status: 'Cryptographically Signed', date: 'Oct 14, 10:22 AM', icon: ShieldCheck, req: true, signed: true },
    { title: 'Intellectual Property Assignment', status: 'Pending Applicant Signature', date: null, icon: FileText, req: true, signed: false },
    { title: 'Stock Options Addendum', status: 'Pending Countersign', date: 'Countersign via CFO', icon: PenTool, req: false, signed: false }
  ];
</script>

<svelte:head>
  <title>Digital Contracts — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--accent);">Compliance Portal</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Digital <em style="color:var(--accent);">Contract Signing</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Cryptographically sealed, timestamped employment documents integrated with standard digital signature providers.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Generate Ad-Hoc Document</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:32px;overflow-y:auto;flex:1;">
  
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(360px, 1fr));gap:32px;">
     <!-- Left: Doc List -->
     <div style="display:flex;flex-direction:column;gap:16px;">
        
        <!-- Active Packet Banner -->
        <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;box-shadow:var(--shadow-sm);position:relative;overflow:hidden;display:flex;flex-direction:column;margin-bottom:8px;">
           <div style="position:absolute;right:-60px;top:-60px;width:190px;height:190px;background:var(--accent-soft);border-radius:50%;filter:blur(60px);pointer-events:none;"></div>
           <h3 style="color:var(--ink);font-weight:800;font-size:18px;margin-bottom:4px;position:relative;z-index:10;letter-spacing:-0.02em;">Active Packet</h3>
           <p style="color:var(--accent);font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:0.1em;position:relative;z-index:10;margin-bottom:16px;">Packet ID: EP-9982X</p>
           
           <div style="display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:16px;margin-top:auto;position:relative;z-index:10;">
              <div>
                 <p style="font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:0.1em;color:var(--ink-muted);margin-bottom:4px;">Completion</p>
                 <p style="font-size:24px;font-weight:900;color:var(--ink);letter-spacing:-0.04em;">2 / 4</p>
              </div>
              <div style="width:48px;height:48px;background:var(--accent-soft);border:1px solid rgba(37,99,235,0.1);border-radius:12px;display:flex;align-items:center;justify-content:center;">
                 <PenTool size={20} color="var(--accent)"/>
              </div>
           </div>
        </div>

        {#each agreements as doc}
           {@const DocIcon = doc.icon}
           <div style="background:var(--white);border:1px solid {doc.signed ? 'var(--green)' : 'var(--border)'};border-radius:var(--r-md);padding:16px;transition:all .2s;box-shadow:var(--shadow-sm);cursor:{doc.signed ? 'default' : 'pointer'};display:flex;align-items:flex-start;gap:16px;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-md)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-sm)'}>
              <div style="width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0;border:1px solid {doc.signed ? 'var(--green)' : 'var(--border)'};background:{doc.signed ? '#f0fdf4' : 'var(--surface)'};color:{doc.signed ? 'var(--green)' : 'var(--ink-muted)'};">
                 <DocIcon size={18} strokeWidth={2.5}/>
              </div>
              <div style="min-width:0;flex:1;">
                 <h4 style="font-weight:800;color:var(--ink);font-size:14px;margin-bottom:4px;line-height:1.2;">{doc.title}</h4>
                 {#if doc.signed}
                   <span style="display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;color:var(--green);background:#f0fdf4;padding:2px 8px;border-radius:4px;border:1px solid #dcfce7;margin-bottom:4px;">
                     <CheckCircle2 size={12}/> {doc.status}
                   </span>
                   <p style="font-size:11px;font-weight:700;color:var(--ink-muted);display:flex;align-items:center;gap:4px;"><CalendarClock size={12}/> {doc.date}</p>
                 {:else}
                   <span style="display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;color:var(--amber);background:#fffbeb;padding:2px 8px;border-radius:4px;border:1px solid #fef3c7;margin-bottom:4px;">
                     {doc.status}
                   </span>
                 {/if}
              </div>
              {#if doc.signed}
                 <button style="color:var(--ink-muted);background:transparent;border:none;cursor:pointer;padding:6px;transition:color .15s;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.color='var(--accent)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.color='var(--ink-muted)'}>
                   <Download size={16}/>
                 </button>
              {/if}
           </div>
        {/each}
     </div>

     <!-- Right: Document Viewer Sandbox -->
     <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);padding:8px;height:750px;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;margin-bottom:32px;">
        <div style="background:rgba(0,0,0,0.04);height:48px;border-radius:18px 18px 0 0;display:flex;align-items:center;padding:0 16px;justify-content:space-between;flex-shrink:0;">
           <div style="display:flex;gap:6px;">
              <div style="width:12px;height:12px;border-radius:50%;background:#fb7185;"></div>
              <div style="width:12px;height:12px;border-radius:50%;background:#fbbf24;"></div>
              <div style="width:12px;height:12px;border-radius:50%;background:#34d399;"></div>
           </div>
           <div style="background:rgba(255,255,255,0.6);padding:4px 16px;font-size:12px;font-weight:700;color:var(--ink-muted);border-radius:6px;">Intell. Property Assignment.pdf</div>
           <button style="color:var(--ink-muted);background:transparent;border:none;cursor:pointer;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.color='var(--ink)'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.color='var(--ink-muted)'}><ExternalLink size={14}/></button>
        </div>
        
        <div style="background:var(--white);flex:1;border-radius:0 0 18px 18px;border-top:1px solid var(--border);box-shadow:var(--shadow-sm);display:flex;align-items:center;justify-content:center;padding:32px;position:relative;">
           
           <!-- Mock Document Content -->
           <div style="max-width:400px;width:100%;height:100%;display:flex;flex-direction:column;">
             <div style="width:96px;height:16px;background:var(--border);border-radius:4px;margin-bottom:32px;"></div>
             <div style="width:100%;height:40px;background:var(--surface);border-radius:4px;margin-bottom:16px;"></div>
             
             <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:40px;">
               <div style="width:100%;height:8px;background:var(--surface);border-radius:4px;"></div>
               <div style="width:100%;height:8px;background:var(--surface);border-radius:4px;"></div>
               <div style="width:83%;height:8px;background:var(--surface);border-radius:4px;"></div>
               <div style="width:100%;height:8px;background:var(--surface);border-radius:4px;"></div>
               <div style="width:66%;height:8px;background:var(--surface);border-radius:4px;"></div>
             </div>

             <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:auto;">
               <div style="width:100%;height:8px;background:var(--surface);border-radius:4px;"></div>
               <div style="width:100%;height:8px;background:var(--surface);border-radius:4px;"></div>
               <div style="width:83%;height:8px;background:var(--surface);border-radius:4px;"></div>
             </div>

             <div style="margin-top:32px;border-top:1px dashed var(--border);padding-top:24px;">
                <p style="font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:0.1em;color:var(--amber);margin-bottom:8px;">Needs Action</p>
                <div style="border:2px dashed #fcd34d;background:#fffbeb;height:80px;border-radius:12px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .15s;" onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='#fef3c7'} onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='#fffbeb'} role="button" tabindex="0">
                   <p style="font-size:12px;font-weight:700;color:#b45309;display:flex;align-items:center;gap:8px;"><PenTool size={14}/> Click to digitally sign</p>
                </div>
             </div>
           </div>

        </div>
     </div>
  </div>

</div>
