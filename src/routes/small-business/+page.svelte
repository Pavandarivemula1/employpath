<script lang="ts">
  import '../landing.css';
</script>

<svelte:head>
  <title>EmployPath for Small Business | All-in-One HR</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">
</svelte:head>

<!-- ═══════════════════════════════════════════
     HERO
═══════════════════════════════════════════ -->
<div style="background:var(--surface);min-height:70vh;display:flex;align-items:center;position:relative;overflow:hidden;">
  <!-- Background abstract shapes -->
  <div style="position:absolute;top:-20%;right:-10%;width:800px;height:800px;background:radial-gradient(circle,rgba(37,99,235,.15) 0%,transparent 70%);border-radius:50%;filter:blur(80px);pointer-events:none;"></div>
  
  <div style="max-width:1200px;margin:0 auto;padding:160px 40px 80px;display:grid;grid-template-columns:1.15fr 1fr;gap:48px;align-items:center;position:relative;z-index:1;">
    <!-- Left text -->
    <div>
      <div class="hero-badge" style="background:var(--white);border:1px solid var(--border);box-shadow:0 4px 12px rgba(0,0,0,.03);color:var(--accent);margin-bottom:24px;">
        <div class="hero-badge-dot" style="background:var(--accent);"></div>
        Payroll software solutions for small businesses
      </div>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(44px,5vw,64px);color:var(--ink);line-height:1.05;letter-spacing:-.03em;margin-bottom:24px;">
        Do what matters most.<br><em style="color:var(--accent);">Let us handle the admin.</em>
      </h1>
      <div style="font-size:16px;color:var(--ink-soft);line-height:1.7;margin-bottom:40px;max-width:580px;">
        <p style="margin-bottom:12px;font-weight:600;color:var(--ink);">You started a business to follow your passion, not to do paperwork.</p>
        <p>Don't let endless spreadsheets, tax calculations, or attendance tracking slow you down. EmployPath puts all your messy HR tasks on autopilot so you can focus on what actually matters—growing your dream.</p>
      </div>
      <div style="display:flex;gap:16px;align-items:center;">
        <a href="/login" class="btn btn-primary" style="padding:14px 32px;font-size:15px;">Get started</a>
      </div>
    </div>
    
    <!-- Right image -->
    <div style="border-radius:24px;overflow:hidden;box-shadow:var(--shadow-lg);position:relative;">
      <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80" alt="Small business owner" style="width:100%;height:100%;aspect-ratio:4/3;object-fit:cover;display:block;" />
      <div style="position:absolute;bottom:24px;left:24px;background:var(--accent-soft);backdrop-filter:blur(10px);border:1px solid var(--border);border-radius:16px;box-shadow:var(--shadow-md);padding:16px 20px;display:flex;align-items:center;gap:16px;">
        <div style="width:48px;height:48px;border-radius:12px;background:rgba(16,185,129,.15);display:flex;align-items:center;justify-content:center;color:var(--green);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
        <div>
          <div style="font-size:12px;color:var(--ink-soft);font-weight:600;margin-bottom:4px;">Payroll Processed</div>
          <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;font-weight:800;color:var(--ink);">$14,250</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ═══════════════════════════════════════════
     FEATURES GRID
═══════════════════════════════════════════ -->
<div style="background:var(--surface);padding:64px 40px;">
  <div style="max-width:1200px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:48px;">
      <span class="section-label">Simple, flexible, affordable</span>
      <h2 class="section-title" style="margin:12px auto 16px;max-width:600px;">It's <em>all</em> here</h2>
      <p style="font-size:16px;color:var(--ink-soft);max-width:640px;margin:0 auto;line-height:1.7;">You don't need an HR degree to manage your team. Explore how we make the hard stuff incredibly simple.</p>
    </div>

    <!-- 4-column feature grid for the 4 core pillars -->
    <div class="features-grid" style="grid-template-columns: repeat(4, 1fr);">
      <div class="feature-cell">
        <div class="feature-icon blue"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
        <div class="feature-title">Save time</div>
        <div class="feature-desc">Run payroll in just two clicks. We do all the heavy math in the background so you don't have to.</div>
      </div>
      <div class="feature-cell">
        <div class="feature-icon teal"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
        <div class="feature-title">Stay stress-free</div>
        <div class="feature-desc">Never worry about breaking the rules. We automatically block mistakes to keep you 100% legal.</div>
      </div>
      <div class="feature-cell">
        <div class="feature-icon amber"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
        <div class="feature-title">Manage costs</div>
        <div class="feature-desc">No hidden fees or confusing plans. You only pay for the simple tools your team actually uses.</div>
      </div>
      <div class="feature-cell">
        <div class="feature-icon green"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div>
        <div class="feature-title">Stay compliant</div>
        <div class="feature-desc">Zero math errors. Every paycheck and tax form is calculated perfectly and delivered on time.</div>
      </div>
    </div>
  </div>
</div>

<!-- ═══════════════════════════════════════════
     PERFECT MATCH SECTION
═══════════════════════════════════════════ -->
<div style="padding:96px 40px;background:var(--white);">
  <div style="max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1fr 1.2fr;gap:80px;align-items:center;">
    <div>
      <div style="display:inline-flex;align-items:center;gap:6px;padding:6px 14px;background:var(--accent-soft);color:var(--accent);border-radius:100px;font-size:13px;font-weight:600;margin-bottom:24px;border:1px solid rgba(37,99,235,.15);">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        Payroll Solutions & Time and Attendance
      </div>
      <h2 class="section-title" style="margin-bottom:24px;font-size:clamp(32px, 4vw, 42px);">Built for beginners,<br><em>powered by experts</em></h2>
      <p style="font-size:16px;color:var(--ink-soft);line-height:1.7;margin-bottom:20px;max-width:540px;">
        You don't need a business degree to use EmployPath. We built our entire system specifically for first-time founders and small teams.
      </p>
      <p style="font-size:16px;color:var(--ink-soft);line-height:1.7;margin-bottom:0;max-width:540px;">
        We take all the complex rules that big enterprises deal with and run them seamlessly in the background. You just push a button, and we handle the rest.
      </p>
    </div>
    
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:24px;padding:48px 40px;box-shadow:var(--shadow-sm);">
      <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:20px;">
        <li style="display:flex;align-items:flex-start;gap:16px;">
          <div style="width:24px;height:24px;background:var(--accent-soft);color:var(--accent);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size:15px;color:var(--ink-soft);line-height:1.5;">We automatically calculate and pay your taxes for you</span>
        </li>
        <li style="display:flex;align-items:flex-start;gap:16px;">
          <div style="width:24px;height:24px;background:var(--accent-soft);color:var(--accent);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size:15px;color:var(--ink-soft);line-height:1.5;">We instantly generate all mandatory employee forms and records</span>
        </li>
        <li style="display:flex;align-items:flex-start;gap:16px;">
          <div style="width:24px;height:24px;background:var(--accent-soft);color:var(--accent);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size:15px;color:var(--ink-soft);line-height:1.5;">You click "Run Payroll" on your laptop, and employees get payslips directly on their phones</span>
        </li>
        <li style="display:flex;align-items:flex-start;gap:16px;">
          <div style="width:24px;height:24px;background:var(--accent-soft);color:var(--accent);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size:15px;color:var(--ink-soft);line-height:1.5;">Direct deposits hit your team's bank accounts perfectly on time</span>
        </li>
        <li style="display:flex;align-items:flex-start;gap:16px;">
          <div style="width:24px;height:24px;background:var(--accent-soft);color:var(--accent);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size:15px;color:var(--ink-soft);line-height:1.5;">Instant 24/7 chat support whenever you have a basic question</span>
        </li>
      </ul>
    </div>
  </div>
</div>

<!-- ═══════════════════════════════════════════
     CTA SECTION
═══════════════════════════════════════════ -->
<div style="padding:64px 40px 96px;background:var(--white);">
  <div style="max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;background:var(--surface);border:1px solid var(--border);border-radius:32px;overflow:hidden;box-shadow:var(--shadow-md);align-items:center;">
    
    <div style="height:100%;min-height:480px;">
      <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80" alt="Colleagues laughing and working" style="width:100%;height:100%;object-fit:cover;display:block;border-right:1px solid var(--border);" />
    </div>

    <div style="padding:64px 48px;position:relative;z-index:1;">
      <h2 class="section-title" style="margin-bottom:16px;font-size:clamp(32px, 4vw, 38px);">Enterprise-grade HR on a <em>small business budget</em></h2>
      <p style="font-size:15px;color:var(--ink-muted);margin:0 0 24px;line-height:1.6;">
        Get all the magical features you need to manage your team without breaking the bank. Zero setup fees, and total transparency.
      </p>
      <div style="background:var(--accent-soft);display:inline-block;padding:12px 24px;border-radius:12px;margin-bottom:36px;border:1px solid rgba(37,99,235,.15);">
        <p style="font-size:16px;font-weight:600;color:var(--accent);margin:0;">
          Costs less than buying a cup of coffee every day!
        </p>
      </div>
      <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap;">
        <span style="font-size:14px;color:var(--ink);font-weight:500;">Want to discuss your options?</span>
        <a href="/contact" class="btn btn-primary" style="padding:14px 28px;font-size:15px;box-shadow:0 8px 20px rgba(37,99,235,.25);">Get a quote</a>
      </div>
    </div>
    
  </div>
</div>

<style>
  @media (max-width: 900px) {
    div[style*="grid-template-columns:1.1fr 1fr"],
    div[style*="grid-template-columns:1fr 1.2fr"] { grid-template-columns: 1fr !important; }
    .features-grid { grid-template-columns: 1fr !important; }
  }
</style>
