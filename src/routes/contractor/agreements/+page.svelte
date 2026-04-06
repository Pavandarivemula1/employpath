<script lang="ts">
  import { ScrollText, Download, CheckCircle2, CalendarDays } from 'lucide-svelte';

  const contracts = [
    {
      ref: 'CON-2025-018',
      title: 'UI/UX Consulting Agreement',
      scope: 'Design system, component library, and product UX for EmployPath v3.',
      start: 'Jan 1, 2026',
      end: 'Jun 30, 2026',
      rate: '₹80,000 / month',
      status: 'Active',
    },
    {
      ref: 'CON-2025-009',
      title: 'Branding & Style Guide Contract',
      scope: 'Full brand identity, color system, and typography guide.',
      start: 'Aug 1, 2025',
      end: 'Dec 31, 2025',
      rate: '₹60,000 / month',
      status: 'Completed',
    },
  ];
</script>

<svelte:head><title>Work Agreements — Contractor Portal</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Contractual Terms</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Work <em style="color:var(--accent);">Agreements</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Review contract terms, track active engagements, and digitally sign new agreements</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:20px;max-width:800px;">
    {#each contracts as c}
      <div style="background:var(--white);border:1px solid {c.status==='Active'?'#c4b5fd':'var(--border)'};border-radius:var(--r-lg);padding:24px;">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:16px;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
              <ScrollText size={16} style="color:var(--accent);"/>
              <span style="font-size:16px;font-weight:700;color:var(--ink);">{c.title}</span>
            </div>
            <div style="font-family:monospace;font-size:11px;color:var(--ink-muted);">{c.ref}</div>
          </div>
          <span style="flex-shrink:0;font-size:11px;font-weight:700;padding:4px 10px;border-radius:4px;
            background:{c.status==='Active'?'#ede9fe':'var(--surface)'};
            color:{c.status==='Active'?'#7e22ce':'var(--ink-soft)'};">
            {c.status}
          </span>
        </div>

        <p style="font-size:13px;color:var(--ink-soft);line-height:1.5;margin-bottom:16px;">{c.scope}</p>

        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px;">
          {#each [['Start Date', c.start, CalendarDays], ['End Date', c.end, CalendarDays], ['Monthly Rate', c.rate, CheckCircle2]] as [label, val, Icon]}
            <div style="padding:12px;background:var(--surface);border-radius:var(--r-md);border:1px solid var(--border);">
              <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:4px;">{label}</div>
              <div style="font-size:13px;font-weight:700;color:var(--ink);">{val}</div>
            </div>
          {/each}
        </div>

        <div style="display:flex;gap:10px;">
          {#if c.status === 'Active'}
            <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;background:#7e22ce;border:none;">
              <CheckCircle2 size={14}/> Sign Agreement
            </button>
          {/if}
          <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;background:var(--white);">
            <Download size={14}/> Download PDF
          </button>
        </div>
      </div>
    {/each}
  </div>
</div>
