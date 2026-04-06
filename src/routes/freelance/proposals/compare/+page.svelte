<script lang="ts">
  const proposals = [
    { name:'Vikram Patel',  bid:'₹4,20,000', time:'12 weeks', rating:4.8, score:92, skills:['AWS','Terraform','Docker'] },
    { name:'Asha Reddy',    bid:'₹3,90,000', time:'10 weeks', rating:4.6, score:87, skills:['GCP','Kubernetes','CI/CD'] },
    { name:'Kiran Joshi',   bid:'₹5,10,000', time:'14 weeks', rating:4.9, score:85, skills:['Azure','Ansible','Helm'] },
  ];
  const cols = ['Freelancer','Bid','Timeline','Rating','AI Score','Skills'];
</script>
<svelte:head><title>Proposal Comparison — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Proposals</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Proposal <em style="color:#7c3aed;">Comparison</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Side-by-side comparison of shortlisted proposals for Cloud Migration Strategy</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each cols as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each proposals as p, i}
          <tr style="border-bottom:1px solid var(--border);background:{i===1?'#f5f3ff':'transparent'};" class="hover-row">
            <td style="padding:14px 10px;"><div style="font-weight:700;color:var(--ink);">{p.name}</div>{#if i===1}<span style="font-size:9px;background:#7c3aed;color:white;padding:2px 6px;border-radius:100px;">Best Value</span>{/if}</td>
            <td style="padding:14px 10px;font-weight:700;color:#7c3aed;">{p.bid}</td>
            <td style="padding:14px 10px;color:var(--ink-muted);">{p.time}</td>
            <td style="padding:14px 10px;color:#f59e0b;font-weight:700;">{p.rating}★</td>
            <td style="padding:14px 10px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="flex:1;height:6px;background:var(--surface);border-radius:3px;border:1px solid var(--border);overflow:hidden;"><div style="height:100%;width:{p.score}%;background:#7c3aed;border-radius:3px;"></div></div>
                <span style="font-size:11px;font-weight:700;color:#7c3aed;">{p.score}/100</span>
              </div>
            </td>
            <td style="padding:14px 10px;"><div style="display:flex;flex-wrap:wrap;gap:4px;">{#each p.skills as sk}<span style="padding:2px 7px;background:#f5f3ff;color:#7c3aed;border-radius:100px;font-size:10px;font-weight:600;">{sk}</span>{/each}</div></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
