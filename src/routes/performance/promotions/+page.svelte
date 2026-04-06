<script lang="ts">
  import { TrendingUp, Medal, DollarSign, CheckCircle2, ChevronRight } from 'lucide-svelte';

  const appraisals = [
    { name: 'Alex Torres', dept: 'Engineering', current: 'Senior Frontend Dev (IC4)', score: '4.9/5', propTitle: 'Lead Engineer (IC5)', propPay: '+14% Raise', status: 'Pending VP Approval' },
    { name: 'Priya Sharma', dept: 'Design', current: 'Product Designer (IC3)', score: '4.7/5', propTitle: 'Senior Designer (IC4)', propPay: '+10% Raise', status: 'Drafting' },
  ];
</script>

<svelte:head><title>Promotions & Appraisals — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Manager Workflows</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Promotions & <em style="color:var(--accent);">Appraisals</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Draft and submit vertical promotion paths and compensation increases directly to HR ops</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><TrendingUp size={14}/> Propose Promotion</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Nominated Pipeline</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(350px, 1fr));gap:20px;">
      {#each appraisals as a}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);position:relative;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:36px;height:36px;border-radius:8px;background:var(--surface);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--ink);">{a.name.split(' ').map(n=>n[0]).join('')}</div>
              <div>
                <div style="font-size:14px;font-weight:700;color:var(--ink);">{a.name}</div>
                <div style="font-size:11.5px;font-weight:600;color:var(--accent);text-transform:uppercase;margin-top:2px;">Scorecard: {a.score}</div>
              </div>
            </div>
            <span style="font-size:10px;font-weight:700;text-transform:uppercase;padding:4px 8px;border-radius:100px;
                 background:{a.status.includes('Pending')?'#fef3c7':'#f1f5f9'};
                 color:{a.status.includes('Pending')?'#d97706':'#64748b'};">
              {a.status}
            </span>
          </div>

          <div style="background:#f8fafc;border:1px solid var(--border);border-radius:var(--r-sm);padding:16px;margin-bottom:16px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
              <div style="flex:1;">
                <div style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">Current Role</div>
                <div style="font-size:12px;font-weight:600;color:var(--ink);margin-top:2px;">{a.current}</div>
              </div>
              <ChevronRight size={16} color="var(--ink-muted)" style="flex-shrink:0;margin:0 12px;"/>
              <div style="flex:1;text-align:right;">
                <div style="font-size:10px;font-weight:700;color:var(--accent);text-transform:uppercase;">Proposed Mapping</div>
                <div style="font-size:12px;font-weight:600;color:var(--ink);margin-top:2px;">{a.propTitle}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;border-top:1px dashed var(--border);padding-top:12px;">
              <DollarSign size={14} color="#16a34a"/>
              <div style="font-size:12.5px;font-weight:700;color:#16a34a;">{a.propPay} adjustment</div>
            </div>
          </div>

          <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;"><CheckCircle2 size={14}/> Support Justification</button>
        </div>
      {/each}
    </div>
  </div>
</div>
