<script lang="ts">
  import '../landing.css';

  let firstName = $state('');
  let lastName = $state('');
  let email = $state('');
  let password = $state('');
  let agreed = $state(false);
  let isLoading = $state(false);

  function handleSignup(e: Event) {
    e.preventDefault();
    isLoading = true;
    setTimeout(() => {
      isLoading = false;
      window.location.href = '/dashboard';
    }, 1500);
  }

  const perks = [
    {
      icon: `<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>`,
      title: 'AI-Powered Matching',
      desc: 'Source candidates objectively and automatically with precision AI scoring.'
    },
    {
      icon: `<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>`,
      title: 'Global Automated Payroll',
      desc: 'Run multi-currency payroll across USD, EUR, GBP, INR, and more in seconds.'
    },
    {
      icon: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>`,
      title: 'Unified HR Stack',
      desc: 'Everything from compliance to benefits in one secure, intelligent layer.'
    },
  ];
</script>

<svelte:head>
  <title>Sign Up — EmployPath</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<div style="min-height:100vh; display:flex; background:var(--white); font-family:'DM Sans',sans-serif;">

  <!-- LEFT: Form -->
  <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; padding:48px; position:relative;">

    <!-- Back link -->
    <a href="/" style="position:absolute; top:32px; left:40px; display:flex; align-items:center; gap:6px; font-size:13px; font-weight:500; color:var(--ink-muted); text-decoration:none; transition:color 0.2s;"
      onmouseenter={e => (e.currentTarget as HTMLElement).style.color='var(--ink)'}
      onmouseleave={e => (e.currentTarget as HTMLElement).style.color='var(--ink-muted)'}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
      Back to platform
    </a>

    <div style="width:100%; max-width:440px;">

      <!-- Logo -->
      <a href="/" class="nav-logo" style="display:inline-flex; margin-bottom:36px; font-size:20px; text-decoration:none;">
        <span class="nav-logo-dot"></span>EmployPath
      </a>

      <!-- Badge — exact match from landing hero-badge -->
      <div class="hero-badge" style="margin-bottom:20px;">
        <div class="hero-badge-dot">
          <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
        </div>
        No credit card required
      </div>

      <h1 style="font-family:'Instrument Serif',serif; font-size:clamp(30px,4vw,42px); line-height:1.1; letter-spacing:-0.02em; color:var(--ink); margin-bottom:10px;">
        Build your <em style="font-style:italic;color:var(--accent);">dream</em> org
      </h1>
      <p style="font-size:15px; color:var(--ink-muted); margin-bottom:32px; line-height:1.6;">
        Setup your organization in seconds.
      </p>

      <form onsubmit={handleSignup} style="display:flex; flex-direction:column; gap:16px;">

        <!-- Name row -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div>
            <label for="firstName" style="display:block; font-size:13px; font-weight:500; color:var(--ink-soft); margin-bottom:6px;">First name</label>
            <input
              id="firstName"
              type="text"
              bind:value={firstName}
              required
              placeholder="Jane"
              style="width:100%; padding:11px 14px; background:var(--surface); border:1px solid var(--border); border-radius:var(--r-sm); font-size:14px; font-family:'DM Sans',sans-serif; color:var(--ink); outline:none; transition:border-color 0.18s, box-shadow 0.18s;"
              onfocus={e => { (e.target as HTMLInputElement).style.borderColor='var(--accent)'; (e.target as HTMLInputElement).style.boxShadow='0 0 0 3px rgba(37,99,235,0.12)'; }}
              onblur={e => { (e.target as HTMLInputElement).style.borderColor='var(--border)'; (e.target as HTMLInputElement).style.boxShadow='none'; }}
            />
          </div>
          <div>
            <label for="lastName" style="display:block; font-size:13px; font-weight:500; color:var(--ink-soft); margin-bottom:6px;">Last name</label>
            <input
              id="lastName"
              type="text"
              required
              placeholder="Doe"
              style="width:100%; padding:11px 14px; background:var(--surface); border:1px solid var(--border); border-radius:var(--r-sm); font-size:14px; font-family:'DM Sans',sans-serif; color:var(--ink); outline:none; transition:border-color 0.18s, box-shadow 0.18s;"
              onfocus={e => { (e.target as HTMLInputElement).style.borderColor='var(--accent)'; (e.target as HTMLInputElement).style.boxShadow='0 0 0 3px rgba(37,99,235,0.12)'; }}
              onblur={e => { (e.target as HTMLInputElement).style.borderColor='var(--border)'; (e.target as HTMLInputElement).style.boxShadow='none'; }}
            />
          </div>
        </div>

        <!-- Email -->
        <div>
          <label for="email" style="display:block; font-size:13px; font-weight:500; color:var(--ink-soft); margin-bottom:6px;">Work email</label>
          <div style="position:relative;">
            <svg style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <input
              id="email"
              type="email"
              bind:value={email}
              required
              placeholder="name@company.com"
              style="width:100%; padding:11px 14px 11px 40px; background:var(--surface); border:1px solid var(--border); border-radius:var(--r-sm); font-size:14px; font-family:'DM Sans',sans-serif; color:var(--ink); outline:none; transition:border-color 0.18s, box-shadow 0.18s;"
              onfocus={e => { (e.target as HTMLInputElement).style.borderColor='var(--accent)'; (e.target as HTMLInputElement).style.boxShadow='0 0 0 3px rgba(37,99,235,0.12)'; }}
              onblur={e => { (e.target as HTMLInputElement).style.borderColor='var(--border)'; (e.target as HTMLInputElement).style.boxShadow='none'; }}
            />
          </div>
        </div>

        <!-- Password -->
        <div>
          <label for="password" style="display:block; font-size:13px; font-weight:500; color:var(--ink-soft); margin-bottom:6px;">Password</label>
          <div style="position:relative;">
            <svg style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <input
              id="password"
              type="password"
              bind:value={password}
              required
              placeholder="Create a strong password"
              style="width:100%; padding:11px 14px 11px 40px; background:var(--surface); border:1px solid var(--border); border-radius:var(--r-sm); font-size:14px; font-family:'DM Sans',sans-serif; color:var(--ink); outline:none; transition:border-color 0.18s, box-shadow 0.18s;"
              onfocus={e => { (e.target as HTMLInputElement).style.borderColor='var(--accent)'; (e.target as HTMLInputElement).style.boxShadow='0 0 0 3px rgba(37,99,235,0.12)'; }}
              onblur={e => { (e.target as HTMLInputElement).style.borderColor='var(--border)'; (e.target as HTMLInputElement).style.boxShadow='none'; }}
            />
          </div>
        </div>

        <!-- Terms -->
        <div style="display:flex; align-items:flex-start; gap:8px;">
          <input id="terms" type="checkbox" bind:checked={agreed} required style="width:15px;height:15px;accent-color:var(--accent);cursor:pointer;margin-top:2px;flex-shrink:0;" />
          <label for="terms" style="font-size:13px; color:var(--ink-soft); cursor:pointer; line-height:1.5;">
            I agree to EmployPath's
            <a href="/terms" style="color:var(--accent); text-decoration:none; font-weight:500;">Terms of Service</a>
            &amp;
            <a href="/" style="color:var(--accent); text-decoration:none; font-weight:500;">Privacy Policy</a>
          </label>
        </div>

        <!-- CTA — uses landing's btn-accent -->
        <button
          type="submit"
          disabled={isLoading}
          class="btn btn-accent btn-lg"
          style="width:100%; justify-content:center; margin-top:4px; opacity:{isLoading ? 0.7 : 1}; cursor:{isLoading ? 'not-allowed' : 'pointer'};"
        >
          {#if isLoading}
            <svg style="animation:spin 0.8s linear infinite;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            Setting up workspace...
          {:else}
            Get Started Free
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          {/if}
        </button>
      </form>

      <!-- Divider -->
      <div style="display:flex; align-items:center; gap:16px; margin:24px 0;">
        <div style="flex:1; height:1px; background:var(--border);"></div>
        <span style="font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:var(--ink-muted); font-weight:500; white-space:nowrap;">Or continue with</span>
        <div style="flex:1; height:1px; background:var(--border);"></div>
      </div>

      <!-- SSO -->
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <button class="btn btn-outline" style="justify-content:center;">
          <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
          Google
        </button>
        <button class="btn btn-outline" style="justify-content:center;">
          <svg width="16" height="16" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg"><path d="M10 0H0v10h10V0z" fill="#f25022"/><path d="M21 0H11v10h10V0z" fill="#7fba00"/><path d="M10 11H0v10h10V11z" fill="#00a4ef"/><path d="M21 11H11v10h10V11z" fill="#ffb900"/></svg>
          Microsoft
        </button>
      </div>

      <p style="text-align:center; font-size:13px; color:var(--ink-muted); margin-top:28px;">
        Already have an account?
        <a href="/login" style="font-weight:600; color:var(--accent); text-decoration:none; margin-left:4px;">Log in</a>
      </p>
    </div>
  </div>

  <!-- RIGHT: Dark panel — mirrors landing stats-bar / cta-card dark bg -->
  <div class="signup-right-panel" style="display:none; flex:1; background:var(--surface); position:relative; overflow:hidden; padding:64px 56px; flex-direction:column; justify-content:center; min-height:100vh;">
    <div style="position:absolute;top:-100px;right:-100px;width:400px;height:400px;background:radial-gradient(circle,rgba(37,99,235,0.30) 0%,transparent 70%);pointer-events:none;"></div>
    <div style="position:absolute;bottom:-80px;left:-80px;width:320px;height:320px;background:radial-gradient(circle,rgba(16,185,129,0.18) 0%,transparent 65%);pointer-events:none;"></div>

    <div style="position:relative;z-index:1;">
      <!-- Section label — exact from landing page -->
      <span class="section-label" style="color:rgba(96,165,250,0.9);">Why EmployPath</span>
      <h2 style="font-family:'Instrument Serif',serif; font-size:clamp(28px,3.5vw,40px); line-height:1.1; letter-spacing:-0.02em; color:var(--ink); margin-top:12px; margin-bottom:40px;">
        Build your <em style="color:rgba(96,165,250,1);">dream</em> organization.
      </h2>

      <!-- Perk list — mirrors payroll-feature + mini-card structure  -->
      {#each perks as perk}
        <div class="payroll-feature" style="margin-bottom:28px;">
          <div class="payroll-feature-icon" style="background:rgba(37,99,235,0.25); color:var(--ink); flex-shrink:0;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              {@html perk.icon}
            </svg>
          </div>
          <div>
            <div class="payroll-feature-title" style="color:var(--ink);">{perk.title}</div>
            <div class="payroll-feature-desc" style="color:var(--ink-soft);">{perk.desc}</div>
          </div>
        </div>
      {/each}

      <!-- Stats — mirrors landing stats-bar items -->
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:48px; border-top:1px solid var(--border); padding-top:40px;">
        <div>
          <div style="font-family:'Instrument Serif',serif; font-size:36px; color:var(--ink); line-height:1; margin-bottom:6px;">18d</div>
          <div style="font-size:12px; color:var(--ink-muted); font-weight:400;">Avg. time to hire</div>
        </div>
        <div>
          <div style="font-family:'Instrument Serif',serif; font-size:36px; color:var(--ink); line-height:1; margin-bottom:6px;">94%</div>
          <div style="font-size:12px; color:var(--ink-muted); font-weight:400;">Retention rate</div>
        </div>
        <div>
          <div style="font-family:'Instrument Serif',serif; font-size:36px; color:var(--ink); line-height:1; margin-bottom:6px;">$2.4M</div>
          <div style="font-size:12px; color:var(--ink-muted); font-weight:400;">Monthly payroll</div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  @media (min-width: 900px) {
    .signup-right-panel {
      display: flex !important;
    }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
</style>
