<script lang="ts">
  import '../../landing.css';
  const skills = [
    { label:'React / TypeScript', match:96 }, { label:'System Design',  match:88 },
    { label:'Node.js / APIs',     match:82 }, { label:'Testing (Jest)',  match:74 },
    { label:'Leadership',         match:91 }, { label:'Communication',   match:85 },
  ];
  let uploaded = $state(false);
  let analyzing = $state(false);
  function simulate() { analyzing=true; setTimeout(()=>{analyzing=false;uploaded=true;},1800); }
</script>
<svelte:head><title>Resume Analysis — EmployPath ATS</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;">
    <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">AI Resume Analysis</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">Resume <em style="color:rgba(96,165,250,1);">Analyzer</em></h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">AI-powered skill extraction and job matching</p>
  </div>
</div>
<div style="padding:20px 32px 48px;">
  <div class="preview-row" style="gap:20px;align-items:flex-start;">
    <!-- Upload panel -->
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
      <div class="mini-card-title">Upload Resume</div>
      <div style="border:2px dashed var(--border);border-radius:var(--r);padding:40px 20px;text-align:center;margin-bottom:16px;cursor:pointer;transition:border-color .2s;"
        onmouseenter={e=>(e.currentTarget as HTMLElement).style.borderColor='var(--accent)'}
        onmouseleave={e=>(e.currentTarget as HTMLElement).style.borderColor='var(--border)'}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color:var(--ink-muted);margin:0 auto 12px;display:block;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        <div style="font-size:13px;font-weight:500;color:var(--ink-soft);">Drop PDF or DOCX here</div>
        <div style="font-size:11px;color:var(--ink-muted);margin-top:4px;">or click to browse</div>
      </div>
      <button onclick={simulate} class="btn btn-accent" style="width:100%;justify-content:center;" disabled={analyzing}>
        {#if analyzing}
          <svg style="animation:spin .8s linear infinite;" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
          Analyzing...
        {:else}Analyze with AI{/if}
      </button>
    </div>

    <!-- Results -->
    {#if uploaded}
    <div class="mini-card" style="border-radius:var(--r-lg);flex:2;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <div class="mini-card-title" style="margin-bottom:0;">Analysis Results</div>
        <span class="ai-match high" style="font-size:12px;">Overall 89%</span>
      </div>
      {#each skills as s}
        <div class="funnel-bar">
          <div class="funnel-bar-label"><span>{s.label}</span><span>{s.match}%</span></div>
          <div class="funnel-track"><div class="funnel-fill" style="width:{s.match}%;background:{s.match>=90?'var(--accent)':'#60a5fa'};"></div></div>
        </div>
      {/each}
      <div style="margin-top:16px;padding:12px 14px;background:var(--surface);border-radius:var(--r-sm);border:1px solid var(--border);">
        <div style="font-size:12px;font-weight:600;color:var(--accent);margin-bottom:4px;">AI Recommendation</div>
        <div style="font-size:12px;color:var(--ink-soft);">Strong match for Senior Frontend Engineer. Advance to technical panel interview.</div>
      </div>
    </div>
    {/if}
  </div>
</div>
<style>@keyframes spin{to{transform:rotate(360deg);}}</style>
