<script lang="ts">
  import { TrendingUp, ArrowRightCircle, RefreshCcw, Handshake } from 'lucide-svelte';

  const history = [
    { user: 'Alex Torres', type: 'Promotion', action: 'Promoted to Senior Frontend Engineer', date: 'Jan 01, 2026', icon: TrendingUp, color: '#16a34a' },
    { user: 'David Kim', type: 'Transfer', action: 'Moved from Cloud Ops to Infrastructure', date: 'Dec 15, 2025', icon: ArrowRightCircle, color: '#f59e0b' },
    { user: 'Lena Fischer', type: 'Compensation', action: 'Salary structured updated (Band M2)', date: 'Nov 01, 2025', icon: RefreshCcw, color: '#6366f1' },
    { user: 'Marcus Johnson', type: 'Onboarding', action: 'Joined as DevOps Architect (Contractor)', date: 'Oct 14, 2025', icon: Handshake, color: '#06b6d4' },
  ];
</script>

<svelte:head><title>Employment History — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Workforce</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Employment <em style="color:var(--accent);">History</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Immutable ledger of career progression, lateral moves, and appraisals across the platform</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Chronological Event Stream</div>
    
    <div style="position:relative;padding-left:24px;">
      <div style="position:absolute;left:34px;top:20px;bottom:20px;width:2px;background:var(--border);"></div>
      <div style="display:flex;flex-direction:column;gap:32px;">
        {#each history as h}
          <div style="display:flex;align-items:flex-start;gap:20px;position:relative;z-index:1;">
            <div style="width:24px;height:24px;border-radius:50%;background:var(--white);border:2px solid {h.color};display:flex;align-items:center;justify-content:center;color:{h.color};flex-shrink:0;">
              <h.icon size={12}/>
            </div>
            <div style="flex:1;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:16px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">
                <div style="font-size:14px;font-weight:700;color:var(--ink);">{h.action}</div>
                <div style="font-size:11.5px;color:var(--ink-muted);font-weight:600;">{h.date}</div>
              </div>
              <div style="display:flex;align-items:center;gap:12px;font-size:12px;">
                <div style="color:var(--ink-soft);">Employee: <span style="font-weight:600;color:var(--ink);">{h.user}</span></div>
                <span style="font-size:10px;font-weight:700;color:{h.color};border:1px solid {h.color};padding:2px 6px;border-radius:4px;text-transform:uppercase;">{h.type}</span>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
