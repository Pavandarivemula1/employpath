<script lang="ts">
  import '../landing.css';

  let form = $state({ name: '', email: '', company: '', size: '', subject: '', message: '' });
  let submitted = $state(false);
  let loading = $state(false);

  async function handleSubmit(e: Event) {
    e.preventDefault();
    loading = true;
    await new Promise(r => setTimeout(r, 900));
    loading = false;
    submitted = true;
  }

  const offices = [
    { city: 'Bengaluru', type: 'HQ', address: '5th Floor, Prestige Tech Park,\nOuter Ring Road, Marathahalli', phone: '+91 80 4567 8900', flag: '🇮🇳' },
    { city: 'Mumbai',    type: 'Regional', address: '12th Floor, Bandra Kurla Complex,\nBandra East', phone: '+91 22 6789 0123', flag: '🇮🇳' },
    { city: 'Delhi NCR', type: 'Regional', address: 'Tower B, DLF Cyber City,\nSector 25A, Gurugram', phone: '+91 124 456 7890', flag: '🇮🇳' },
  ];

  const channels = [
    { label:'Sales',        desc:'Get a personalised demo', email:'sales@employpath.com',    color:'var(--accent)', time:'< 2 hrs' },
    { label:'Support',      desc:'Technical help & billing', email:'support@employpath.com', color:'var(--green)', time:'< 4 hrs' },
    { label:'Partnerships', desc:'Integrations & resellers', email:'partners@employpath.com',color:'var(--ink-muted)', time:'1 day'   },
    { label:'Press',        desc:'Media & PR enquiries',     email:'press@employpath.com',   color:'var(--amber)', time:'1 day'   },
  ];

  const sizeOptions = ['1–25', '26–100', '101–500', '500–2000', '2000+'];
  const subjectOptions = ['Request a Demo', 'Sales Enquiry', 'Technical Support', 'Billing', 'Partnership', 'Other'];
</script>

<svelte:head>
  <title>Contact Us — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">
</svelte:head>

<div style="min-height:100vh;background:var(--surface);font-family:'DM Sans',sans-serif;">

<!-- HERO SECTION -->
<div style="background:var(--surface);padding:100px 40px 60px;position:relative;overflow:hidden;">
  <!-- Soft background shapes for light theme -->
  <div style="position:absolute;top:-10%;right:10%;width:600px;height:600px;background:radial-gradient(circle,rgba(37,99,235,.08) 0%,transparent 70%);border-radius:50%;filter:blur(60px);pointer-events:none;"></div>
  
  <div style="max-width:1080px;margin:0 auto;text-align:center;position:relative;z-index:1;">
    <span class="section-label" style="display:inline-block;margin-bottom:16px;">Contact Us</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(40px,5vw,60px);color:var(--ink);line-height:1.1;letter-spacing:-.03em;margin-bottom:20px;">
      We're here to <em style="color:var(--accent);">help.</em>
    </h1>
    <p style="font-size:17px;color:var(--ink-soft);line-height:1.7;max-width:540px;margin:0 auto 48px;">
      Whether you need a demo, technical support, or want to partner with us, our team is ready to respond.
    </p>

    <!-- Channel Cards -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;text-align:left;">
      {#each channels as ch}
        <a href="mailto:{ch.email}" style="text-decoration:none;">
          <div style="background:var(--white);border:1px solid var(--border);border-radius:20px;padding:24px;cursor:pointer;transition:all .2s;height:100%;box-shadow:0 8px 24px rgba(0,0,0,.03);"
            onmouseenter={e => { const el = e.currentTarget as HTMLElement; el.style.transform='translateY(-4px)'; el.style.boxShadow='0 20px 40px rgba(0,0,0,.08)'; el.style.borderColor=ch.color; }}
            onmouseleave={e => { const el = e.currentTarget as HTMLElement; el.style.transform='none'; el.style.boxShadow='0 8px 24px rgba(0,0,0,.03)'; el.style.borderColor='var(--border)'; }}>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--surface);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;">
                <div style="width:10px;height:10px;border-radius:50%;background:{ch.color};"></div>
              </div>
              <span style="font-size:11px;font-weight:700;color:{ch.color};background:var(--surface);border:1px solid var(--border);padding:4px 10px;border-radius:100px;">{ch.time}</span>
            </div>
            <div style="font-size:15px;font-weight:700;color:var(--ink);margin-bottom:4px;">{ch.label}</div>
            <div style="font-size:13px;color:var(--ink-muted);line-height:1.5;margin-bottom:12px;">{ch.desc}</div>
            <div style="font-size:12px;color:{ch.color};font-weight:600;">{ch.email}</div>
          </div>
        </a>
      {/each}
    </div>
  </div>
</div>

<!-- ═══════════════════════════════════════════
     MAIN BODY — form & sidebar
═══════════════════════════════════════════ -->
<div style="background:var(--white);padding:80px 40px;">
  <div style="max-width:1080px;margin:0 auto;display:grid;grid-template-columns:1fr 340px;gap:40px;align-items:start;">

    <!-- Form Section -->
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:24px;padding:48px;box-shadow:0 8px 32px rgba(0,0,0,.02);">
      {#if submitted}
        <div style="text-align:center;padding:40px 20px;">
          <div style="width:72px;height:72px;border-radius:50%;background:var(--surface);border:2px solid var(--border);display:flex;align-items:center;justify-content:center;margin:0 auto 24px;">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;font-weight:800;color:var(--ink);margin-bottom:12px;">Message received!</div>
          <p style="font-size:15px;color:var(--ink-soft);line-height:1.7;max-width:380px;margin:0 auto 32px;">
            Thanks, <strong>{form.name.split(' ')[0]}</strong>. We'll get back to you at <strong>{form.email}</strong> shortly.
          </p>
          <button onclick={() => { submitted = false; form = { name:'', email:'', company:'', size:'', subject:'', message:'' }; }}
            class="btn btn-outline" style="font-size:14px;padding:12px 24px;">Send another message</button>
        </div>
      {:else}
        <div style="margin-bottom:32px;">
          <h2 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">Send us a message</h2>
          <p style="font-size:14px;color:var(--ink-muted);">Fill in the form below and we'll route it to the right team.</p>
        </div>

        <form onsubmit={handleSubmit} style="display:flex;flex-direction:column;gap:20px;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
            <div>
              <label style="display:block;font-size:12px;font-weight:600;color:var(--ink-soft);margin-bottom:8px;">Full Name *</label>
              <input bind:value={form.name} required placeholder="Arjun Mehta"
                style="width:100%;padding:12px 16px;border:1.5px solid var(--border);border-radius:12px;font-size:14px;font-family:'DM Sans',sans-serif;color:var(--ink);outline:none;background:var(--white);transition:all .2s;"
                onfocus={e => { (e.target as HTMLInputElement).style.borderColor='var(--accent)'; (e.target as HTMLInputElement).style.boxShadow='0 4px 12px rgba(37,99,235,.08)'; }}
                onblur={e => { (e.target as HTMLInputElement).style.borderColor='var(--border)'; (e.target as HTMLInputElement).style.boxShadow='none'; }} />
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:600;color:var(--ink-soft);margin-bottom:8px;">Work Email *</label>
              <input bind:value={form.email} type="email" required placeholder="arjun@company.com"
                style="width:100%;padding:12px 16px;border:1.5px solid var(--border);border-radius:12px;font-size:14px;font-family:'DM Sans',sans-serif;color:var(--ink);outline:none;background:var(--white);transition:all .2s;"
                onfocus={e => { (e.target as HTMLInputElement).style.borderColor='var(--accent)'; (e.target as HTMLInputElement).style.boxShadow='0 4px 12px rgba(37,99,235,.08)'; }}
                onblur={e => { (e.target as HTMLInputElement).style.borderColor='var(--border)'; (e.target as HTMLInputElement).style.boxShadow='none'; }} />
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
            <div>
              <label style="display:block;font-size:12px;font-weight:600;color:var(--ink-soft);margin-bottom:8px;">Company</label>
              <input bind:value={form.company} placeholder="Acme Corp"
                style="width:100%;padding:12px 16px;border:1.5px solid var(--border);border-radius:12px;font-size:14px;font-family:'DM Sans',sans-serif;color:var(--ink);outline:none;background:var(--white);transition:all .2s;"
                onfocus={e => { (e.target as HTMLInputElement).style.borderColor='var(--accent)'; (e.target as HTMLInputElement).style.boxShadow='0 4px 12px rgba(37,99,235,.08)'; }}
                onblur={e => { (e.target as HTMLInputElement).style.borderColor='var(--border)'; (e.target as HTMLInputElement).style.boxShadow='none'; }} />
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:600;color:var(--ink-soft);margin-bottom:8px;">Company Size</label>
              <select bind:value={form.size}
                style="width:100%;padding:12px 16px;border:1.5px solid var(--border);border-radius:12px;font-size:14px;font-family:'DM Sans',sans-serif;color:var(--ink);outline:none;background:var(--white);cursor:pointer;transition:all .2s;"
                onfocus={e => (e.target as HTMLSelectElement).style.borderColor='var(--accent)'}
                onblur={e => (e.target as HTMLSelectElement).style.borderColor='var(--border)'}>
                <option value="">Select…</option>
                {#each sizeOptions as s}<option value={s}>{s} employees</option>{/each}
              </select>
            </div>
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:600;color:var(--ink-soft);margin-bottom:8px;">Subject *</label>
            <select bind:value={form.subject} required
              style="width:100%;padding:12px 16px;border:1.5px solid var(--border);border-radius:12px;font-size:14px;font-family:'DM Sans',sans-serif;color:var(--ink);outline:none;background:var(--white);cursor:pointer;transition:all .2s;"
              onfocus={e => (e.target as HTMLSelectElement).style.borderColor='var(--accent)'}
              onblur={e => (e.target as HTMLSelectElement).style.borderColor='var(--border)'}>
              <option value="">Choose a topic</option>
              {#each subjectOptions as s}<option value={s}>{s}</option>{/each}
            </select>
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:600;color:var(--ink-soft);margin-bottom:8px;">Message *</label>
            <textarea bind:value={form.message} required rows="5" placeholder="Tell us how we can help you…"
              style="width:100%;padding:12px 16px;border:1.5px solid var(--border);border-radius:12px;font-size:14px;font-family:'DM Sans',sans-serif;color:var(--ink);outline:none;background:var(--white);resize:vertical;line-height:1.6;transition:all .2s;"
              onfocus={e => { (e.target as HTMLTextAreaElement).style.borderColor='var(--accent)'; (e.target as HTMLTextAreaElement).style.boxShadow='0 4px 12px rgba(37,99,235,.08)'; }}
              onblur={e => { (e.target as HTMLTextAreaElement).style.borderColor='var(--border)'; (e.target as HTMLTextAreaElement).style.boxShadow='none'; }}
            ></textarea>
          </div>

          <button type="submit" class="btn btn-primary" style="font-size:15px;justify-content:center;padding:14px 28px;margin-top:8px;" disabled={loading}>
            {#if loading}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation:spin 1s linear infinite;">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Sending…
            {:else}
              Send Message
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            {/if}
          </button>
        </form>
      {/if}
    </div>

    <!-- Right Sidebar Content -->
    <div style="display:flex;flex-direction:column;gap:24px;">
      
      <!-- Toll-free Card -->
      <div style="background:var(--accent-soft);border:1px solid rgba(37,99,235,.15);border-radius:20px;padding:28px 24px;text-align:center;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--accent);margin-bottom:12px;">Immediate Help</div>
        <a href="tel:18001234567" style="font-family:'Plus Jakarta Sans',sans-serif;font-size:26px;font-weight:800;color:var(--ink);text-decoration:none;letter-spacing:-.02em;display:block;">1800 123 4567</a>
        <div style="font-size:13px;color:var(--ink-soft);margin-top:8px;">Mon–Fri, 9 AM – 6 PM IST</div>
      </div>

      <!-- Offices List -->
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:24px;">
        <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:20px;border-bottom:1px solid var(--border);padding-bottom:10px;">Our Offices</div>
        {#each offices as office, i}
          <div style="{i < offices.length-1 ? 'border-bottom:1px solid rgba(0,0,0,.04);padding-bottom:16px;margin-bottom:16px;' : ''}">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
              <span style="font-size:16px;">{office.flag}</span>
              <span style="font-size:14px;font-weight:700;color:var(--ink);">{office.city}</span>
              <span style="font-size:10px;font-weight:700;color:var(--accent);background:var(--white);border:1px solid var(--border);padding:2px 8px;border-radius:100px;">{office.type}</span>
            </div>
            <div style="font-size:13px;color:var(--ink-soft);line-height:1.6;white-space:pre-line;padding-left:24px;">{office.address}</div>
          </div>
        {/each}
      </div>

    </div>
  </div>
</div>

<!-- Footer -->
<footer style="margin:0;border-top:1px solid var(--border);padding:32px 48px;display:flex;align-items:center;justify-content:space-between;background:var(--white);">
  <div>
    <div style="font-size:16px;font-weight:600;color:var(--ink);margin-bottom:4px;">EmployPath</div>
    <div style="font-size:12px;color:var(--ink-muted);">2026 EmployPath · All rights reserved.</div>
  </div>
  <div style="display:flex;gap:20px;">
    <a href="/terms" style="font-size:13px;color:var(--ink-muted);text-decoration:none;">Privacy</a>
    <a href="/terms" style="font-size:13px;color:var(--ink-muted);text-decoration:none;">Terms</a>
    <a href="/" style="font-size:13px;color:var(--ink-muted);text-decoration:none;">Home</a>
  </div>
</footer>

</div>
