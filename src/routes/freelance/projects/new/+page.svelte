<script lang="ts">
  import { FolderKanban } from 'lucide-svelte';
  let title = $state('');
  let category = $state('Web Development');
  let budgetType = $state('fixed');
  let budget = $state('');
  let duration = $state('');
  let description = $state('');
  let skills = $state('');
  let submitted = $state(false);

  const categories = ['Web Development','Mobile Development','UI / UX Design','AI / ML','Data Engineering','DevOps / Cloud','Content & SEO','Security','Finance & Legal','Other'];
</script>
<svelte:head><title>Post New Project — Freelance Marketplace</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Project Management</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Post New <em style="color:#7c3aed;">Project</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Describe your project clearly to attract the best freelance talent on the marketplace</p>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:720px;">
  {#if submitted}
    <div style="text-align:center;padding:48px;background:#f5f3ff;border:1px solid #e9d5ff;border-radius:var(--r-lg);">
      <div style="font-size:48px;margin-bottom:12px;">🚀</div>
      <div style="font-size:18px;font-weight:700;color:#7c3aed;margin-bottom:6px;">Project Posted Successfully!</div>
      <div style="font-size:13px;color:var(--ink-muted);">Freelancers can now discover and submit proposals for <strong>"{title}"</strong>.</div>
    </div>
  {:else}
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div>
          <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Project Title *</label>
          <input bind:value={title} placeholder="e.g. Full-Stack E-Commerce Platform" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);background:var(--surface);outline:none;"/>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
          <div>
            <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Category *</label>
            <select bind:value={category} style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);background:var(--surface);">
              {#each categories as c}<option>{c}</option>{/each}
            </select>
          </div>
          <div>
            <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Duration</label>
            <input bind:value={duration} placeholder="e.g. 6 weeks" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);background:var(--surface);outline:none;"/>
          </div>
        </div>
        <div>
          <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Budget Type</label>
          <div style="display:flex;gap:10px;">
            {#each ['fixed','hourly','milestone'] as bt}
              <button onclick={() => budgetType = bt} style="padding:8px 18px;border-radius:var(--r-sm);border:1.5px solid {budgetType===bt?'#7c3aed':'var(--border)'};background:{budgetType===bt?'#f5f3ff':'white'};color:{budgetType===bt?'#7c3aed':'var(--ink-muted)'};font-size:12px;font-weight:600;cursor:pointer;text-transform:capitalize;">{bt}</button>
            {/each}
          </div>
        </div>
        <div>
          <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Budget (₹) *</label>
          <input bind:value={budget} placeholder={budgetType==='hourly'?'Rate per hour':'Total project budget'} style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);background:var(--surface);outline:none;"/>
        </div>
        <div>
          <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Required Skills</label>
          <input bind:value={skills} placeholder="e.g. React, Node.js, PostgreSQL" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);background:var(--surface);outline:none;"/>
        </div>
        <div>
          <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Project Description *</label>
          <textarea bind:value={description} rows={5} placeholder="Describe the scope, deliverables, and requirements..." style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);background:var(--surface);outline:none;resize:vertical;"></textarea>
        </div>
        <button onclick={() => submitted = true} class="btn btn-accent" style="background:#7c3aed;border:none;justify-content:center;font-size:14px;padding:12px;">Post Project →</button>
      </div>
    </div>
  {/if}
</div>
