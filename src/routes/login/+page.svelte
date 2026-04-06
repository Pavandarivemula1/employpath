<script lang="ts">
  import '../landing.css';

  let email = $state('');
  let password = $state('');
  let isLoading = $state(false);

  function handleLogin(e: Event) {
    e.preventDefault();
    isLoading = true;
    setTimeout(() => {
      isLoading = false;
      window.location.href = '/dashboard';
    }, 1500);
  }
</script>

<svelte:head>
  <title>Login — EmployPath</title>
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

    <div style="width:100%; max-width:420px;">

      <!-- Logo -->
      <a href="/" class="nav-logo" style="display:inline-flex; margin-bottom:40px; font-size:20px; text-decoration:none;">
        <span class="nav-logo-dot"></span>EmployPath
      </a>

      <!-- Headline -->
      <h1 style="font-family:'Instrument Serif',serif; font-size:clamp(32px,4vw,44px); line-height:1.1; letter-spacing:-0.02em; color:var(--ink); margin-bottom:10px;">
        Welcome back
      </h1>
      <p style="font-size:15px; color:var(--ink-muted); margin-bottom:36px; line-height:1.6;">
        Sign in to your EmployPath workspace.
      </p>

      <form onsubmit={handleLogin} style="display:flex; flex-direction:column; gap:18px;">

        <!-- Email -->
        <div>
          <label for="email" style="display:block; font-size:13px; font-weight:500; color:var(--ink-soft); margin-bottom:6px;">Email address</label>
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
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;">
            <label for="password" style="font-size:13px; font-weight:500; color:var(--ink-soft);">Password</label>
            <a href="#forgot" style="font-size:13px; font-weight:500; color:var(--accent); text-decoration:none;">Forgot password?</a>
          </div>
          <div style="position:relative;">
            <svg style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <input
              id="password"
              type="password"
              bind:value={password}
              required
              placeholder="Your password"
              style="width:100%; padding:11px 14px 11px 40px; background:var(--surface); border:1px solid var(--border); border-radius:var(--r-sm); font-size:14px; font-family:'DM Sans',sans-serif; color:var(--ink); outline:none; transition:border-color 0.18s, box-shadow 0.18s;"
              onfocus={e => { (e.target as HTMLInputElement).style.borderColor='var(--accent)'; (e.target as HTMLInputElement).style.boxShadow='0 0 0 3px rgba(37,99,235,0.12)'; }}
              onblur={e => { (e.target as HTMLInputElement).style.borderColor='var(--border)'; (e.target as HTMLInputElement).style.boxShadow='none'; }}
            />
          </div>
        </div>

        <!-- Remember -->
        <div style="display:flex; align-items:center; gap:8px;">
          <input id="remember" type="checkbox" style="width:15px;height:15px;accent-color:var(--accent);cursor:pointer;" />
          <label for="remember" style="font-size:13px; color:var(--ink-soft); cursor:pointer;">Remember for 30 days</label>
        </div>

        <!-- CTA -->
        <button
          type="submit"
          disabled={isLoading}
          class="btn btn-primary btn-lg"
          style="width:100%; justify-content:center; margin-top:4px; opacity:{isLoading ? 0.7 : 1}; cursor:{isLoading ? 'not-allowed' : 'pointer'};"
        >
          {#if isLoading}
            <svg style="animation:spin 0.8s linear infinite;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            Signing in...
          {:else}
            Sign In
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          {/if}
        </button>
      </form>

      <!-- Divider -->
      <div style="display:flex; align-items:center; gap:16px; margin:28px 0;">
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

      <!-- Footer link -->
      <p style="text-align:center; font-size:13px; color:var(--ink-muted); margin-top:32px;">
        Don't have an account?
        <a href="/signup" style="font-weight:600; color:var(--accent); text-decoration:none; margin-left:4px;">Create one free</a>
      </p>
    </div>
  </div>

  <!-- RIGHT: Landing page-style dark panel -->
  <div style="display:none; flex:1; background:var(--surface); position:relative; overflow:hidden; padding:64px 56px; flex-direction:column; justify-content:flex-end; min-height:100vh;">
    <!-- Radial glow matching landing page -->
    <div style="position:absolute;top:-120px;right:-120px;width:480px;height:480px;background:radial-gradient(circle,rgba(37,99,235,0.3) 0%,transparent 70%);pointer-events:none;"></div>
    <div style="position:absolute;bottom:-80px;left:-80px;width:340px;height:340px;background:radial-gradient(circle,rgba(16,185,129,0.15) 0%,transparent 65%);pointer-events:none;"></div>

    <!-- Testimonial card — mirrors landing page CTA/preview card style -->
    <div style="background:var(--surface); border:1px solid var(--border); border-radius:20px; padding:36px; position:relative; z-index:1;">
      <svg fill="currentColor" viewBox="0 0 24 24" style="width:28px;height:28px;color:var(--ink-muted);margin-bottom:20px;" xmlns="http://www.w3.org/2000/svg"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
      <p style="font-family:'Instrument Serif',serif; font-size:19px; font-style:italic; line-height:1.55; color:var(--ink); margin-bottom:28px;">
        "EmployPath has completely transformed how we manage our global talent pool. The cleanest, most efficient HR platform we've ever used."
      </p>
      <div style="display:flex; align-items:center; gap:14px;">
        <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Sarah Jenkins" style="width:44px;height:44px;border-radius:50%;border:2px solid var(--border);object-fit:cover;"/>
        <div>
          <div style="color:var(--ink); font-weight:600; font-size:14px;">Sarah Jenkins</div>
          <div style="color:var(--ink-muted); font-size:12px; margin-top:2px;">VP of People, SynergyCorp</div>
        </div>
      </div>
    </div>

    <!-- Trust bar modeled after landing page hero-trust -->
    <div style="margin-top:40px; position:relative; z-index:1;">
      <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:var(--ink-muted); font-weight:500; margin-bottom:16px;">Trusted by forward-thinking teams</div>
      <div style="display:flex; gap:28px; flex-wrap:wrap;">
        {#each ['TechNova','DataStream','SecureNet','Acme Corp'] as brand}
          <span style="font-size:13px; font-weight:600; color:var(--ink-muted); letter-spacing:-0.01em;">{brand}</span>
        {/each}
      </div>
    </div>
  </div>
</div>

<style>
  @media (min-width: 900px) {
    div[style*="display:none"] {
      display: flex !important;
    }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
</style>
