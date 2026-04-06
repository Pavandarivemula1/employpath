<script lang="ts">
  import { AlertTriangle, Lock, UserX, EyeOff, MessageSquareWarning } from 'lucide-svelte';

  const incidents = [
    { id: 'INC-2026-X1', type: 'Policy Violation (Section 4.1)', status: 'Active Investigation', assignee: 'HR Global Auth', anon: true },
    { id: 'INC-2026-X2', type: 'Workplace Misconduct Report', status: 'Closed (Actioned)', assignee: 'External Counsel', anon: false },
  ];
</script>

<svelte:head><title>Incident Reporting — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Secure Channels</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Incident <em style="color:var(--accent);">Reporting</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Provide a fully encrypted, anonymous whistleblower avenue tracking severity escalations</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;color:#ef4444;border-color:#fca5a5;"><AlertTriangle size={14}/> Submit Anonymous Incident</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Lock size={16}/> Encrypted Incident Vault</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each incidents as i}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);border:1px solid var(--border);color:{i.anon?'#ef4444':'var(--ink-soft)'};display:flex;align-items:center;justify-content:center;">
              {#if i.anon} <EyeOff size={20}/> {:else} <UserX size={20}/> {/if}
            </div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="font-size:14px;font-weight:700;color:var(--ink);">{i.id}</div>
                {#if i.anon}
                  <span style="font-size:10px;font-weight:700;color:#ef4444;background:#fef2f2;padding:2px 8px;border-radius:100px;">Anonymous Entity</span>
                {/if}
              </div>
              <div style="font-size:12px;font-weight:600;color:var(--ink-soft);margin-top:4px;">{i.type}</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:32px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Assigned Adjuster</div>
              <div style="font-size:13px;font-weight:700;color:var(--ink);margin-top:2px;">{i.assignee}</div>
            </div>
            <div style="text-align:right;width:160px;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">State Logic</div>
              <div style="font-size:12px;font-weight:700;color:{i.status.includes('Active')?'#ef4444':'var(--ink-muted)'};margin-top:2px;">{i.status}</div>
            </div>
            <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><MessageSquareWarning size={14}/> Access Portal</button>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
