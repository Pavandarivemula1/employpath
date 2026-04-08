<script lang="ts">
  import '../../landing.css';
  import { 
    HeartHandshake, PlayCircle, Star, MessageCircle, MapPin, 
    Video, Gift, LayoutGrid, Quote, Book
  } from 'lucide-svelte';
</script>

<svelte:head>
  <title>Welcome to EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Welcome Portal</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Welcome to <em style="color:var(--accent);">EmployPath</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Onboard into our corporate culture with leadership greetings and the core company vision.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Explore HQ Map</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:24px;overflow-y:auto;flex:1;">
  
  <!-- Hero Welcome Media -->
  <div style="background:var(--white); border-radius:var(--r-lg); border:1px solid var(--border); overflow:hidden; position:relative; min-height:400px; display:flex; align-items:center; justify-content:center; flex-direction:column; box-shadow:var(--shadow-sm);">
     <!-- Background image with light overlay instead of dark -->
     <div style="position:absolute;inset:0;background-image:url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80');background-size:cover;background-position:center;opacity:0.1;mix-blend-mode:multiply;pointer-events:none;"></div>
     <div style="position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;text-align:center;width:100%;max-width:800px;">
        <button style="width:64px;height:64px;background:var(--surface);border:1px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--accent);margin:0 auto 24px;cursor:pointer;box-shadow:var(--shadow-sm);transition:all .2s;" onmouseenter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)' }} onmouseleave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)' }}>
          <PlayCircle size={28} strokeWidth={1.5} style="margin-left:4px;"/>
        </button>
        <span style="color:var(--accent);font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;margin-bottom:12px;display:block;">A Message from our CEO</span>
        <h2 style="font-family:'Instrument Serif',serif;font-size:36px;color:var(--ink);line-height:1.1;letter-spacing:-.02em;margin-bottom:16px;">
          Welcome to the future of <em style="color:var(--accent);">global work</em>.
        </h2>
        <p style="font-size:14px;color:var(--ink-muted);line-height:1.6;margin:0 auto;max-width:600px;">EmployPath is more than an infrastructure platform; it's a movement aimed at democratizing talent access anywhere on earth.</p>
     </div>
  </div>

  <div style="display:flex; gap:24px;">
     <!-- SWAG Status -->
     <div style="flex:1;background:var(--surface);border-radius:var(--r-lg);padding:24px;position:relative;overflow:hidden;border:1px solid var(--border);display:flex;flex-direction:column;box-shadow:var(--shadow-sm);">
        <div style="position:absolute;bottom:-40px;right:-40px;opacity:0.03;pointer-events:none;"><Gift size={150}/></div>
        
        <div class="mini-card-title" style="display:flex;justify-content:space-between;align-items:center;color:var(--ink);margin-bottom:16px;z-index:1;position:relative;">
          Welcome Swag Kit
          <div style="width:32px;height:32px;background:var(--white);border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;border:1px solid var(--border);color:var(--accent);">
            <Gift size={16}/>
          </div>
        </div>
        <div style="position:relative;z-index:1;flex:1;display:flex;flex-direction:column;">
           <p style="font-size:13px;color:var(--ink-muted);margin-bottom:24px;line-height:1.5;">Your premium Day 1 kit (Hoodie, Yeti Tumbler, Moleskine) is in transit.</p>
           
           <div style="margin-top:auto;display:inline-flex;align-items:center;gap:6px;background:var(--white);border:1px solid var(--border);color:var(--ink);font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:6px 10px;border-radius:100px;width:max-content;box-shadow:var(--shadow-sm);">
             <MapPin size={12} style="color:var(--accent);"/> Due Oct 18
           </div>
        </div>
     </div>

     <!-- Culture Book -->
     <div style="flex:2;background:var(--white);border-radius:var(--r-lg);padding:24px;border:1px solid var(--border);display:flex;align-items:center;gap:24px;box-shadow:var(--shadow-sm);justify-content:space-between;">
        <div style="flex:1;">
           <div style="color:var(--accent);margin-bottom:12px;">
              <Quote size={20} />
           </div>
           <h3 style="font-size:16px;font-weight:600;color:var(--ink);margin-bottom:8px;">Our Core Velocity Principles</h3>
           <p style="font-size:12px;color:var(--ink-muted);line-height:1.5;margin-bottom:20px;max-width:400px;">Read the Engineering Manifesto detailing async-first communication, our deployment cadences, and radical architectural ownership.</p>
           <button style="background:var(--surface);color:var(--ink);border:1px solid var(--border);font-size:12px;font-weight:600;padding:8px 14px;border-radius:var(--r-sm);cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:background .2s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.backgroundColor='var(--border)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.backgroundColor='var(--surface)'}>
             <Book size={14}/> Open Manifesto
           </button>
        </div>
        <div style="width:160px;height:120px;background:var(--surface);border-radius:var(--r-sm);border:1px solid var(--border);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:pointer;">
           <div role="presentation" style="position:absolute;inset:0;background-image:url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80');background-size:cover;background-position:center;opacity:0.6;transition:opacity .2s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.opacity='0.9'} onmouseleave={e => (e.currentTarget as HTMLElement).style.opacity='0.6'}></div>
           <div style="width:32px;height:32px;background:var(--white);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:var(--shadow-sm);position:relative;z-index:1;border:1px solid var(--border);">
             <LayoutGrid size={16} style="color:var(--ink);"/>
           </div>
        </div>
     </div>
  </div>

  <!-- Peer Networking -->
  <div style="background:var(--white);border-radius:var(--r-lg);padding:32px;border:1px solid var(--border);display:flex;flex-direction:column;align-items:center;text-align:center;box-shadow:var(--shadow-sm);">
     <div style="width:48px;height:48px;background:var(--surface);color:var(--accent);border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;border:1px solid var(--border);margin-bottom:16px;">
       <MessageCircle size={20} strokeWidth={2}/>
     </div>
     <h3 style="font-size:18px;font-weight:600;color:var(--ink);margin-bottom:8px;">Engage your Team</h3>
     <p style="font-size:13px;color:var(--ink-muted);max-width:500px;margin-bottom:24px;line-height:1.5;">Your Slack channels have been auto-populated with your core engineering pod. Drop a "hello world" in #eng-frontend-squad.</p>
     
     <div style="display:flex;justify-content:center;margin-bottom:24px;position:relative;">
       {#each ['A', 'B', 'C', 'D', 'E'] as l, i}
         <div style="width:32px;height:32px;border-radius:50%;border:2px solid var(--white);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:var(--white);background-color:hsl({(i * 50) + 200}, 70%, 60%);z-index:{5-i};margin-left:{i===0 ? '0' : '-8px'};">
           {l}
         </div>
       {/each}
       <div style="width:32px;height:32px;border-radius:50%;border:2px solid var(--white);background:var(--surface);color:var(--ink-muted);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;z-index:0;margin-left:-8px;">
         +12
       </div>
     </div>

     <button class="btn btn-accent" style="font-size:13px;padding:10px 20px;">
       Launch Slack Web App
     </button>
  </div>

</div>
