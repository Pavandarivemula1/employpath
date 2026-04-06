<script lang="ts">
  import '../../landing.css';
  const threads = [
    { from:'Alex Torres',   subject:'Technical Interview Prep Resources',    preview:'Hi Alex, here are the resources for your panel…', time:'2h ago',   initials:'AT', color:'#6366f1', unread:true  },
    { from:'Priya Sharma',  subject:'Portfolio Review Scheduled',             preview:'Looking forward to our session tomorrow at 2pm…',  time:'5h ago',   initials:'PS', color:'#ec4899', unread:false },
    { from:'Marcus Johnson',subject:'Application Status Update',              preview:'Thank you for applying to EmployPath…',            time:'1d ago',   initials:'MJ', color:'#f59e0b', unread:false },
    { from:'HR Team',       subject:'Bulk offer outreach — DevOps batch',     preview:'Sending offer letters to 4 candidates…',           time:'2d ago',   initials:'HR', color:'#0ea5e9', unread:false },
  ];
  let selected = $state(0);
</script>
<svelte:head><title>Communication — EmployPath ATS</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;">
    <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Communication Center</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">Candidate <em style="color:rgba(96,165,250,1);">Messaging</em></h1>
  </div>
</div>
<div style="padding:20px 32px 48px;display:flex;gap:16px;align-items:flex-start;">
  <!-- Thread list -->
  <div class="mini-card" style="border-radius:var(--r-lg);width:280px;flex-shrink:0;padding:12px 0;">
    <div style="padding:0 16px 10px;border-bottom:1px solid var(--border);margin-bottom:4px;" class="mini-card-title">Inbox</div>
    {#each threads as t, i}
      <button onclick={()=>selected=i} style="display:flex;align-items:flex-start;gap:10px;width:100%;padding:10px 16px;background:{selected===i?'var(--accent-soft)':'transparent'};border:none;cursor:pointer;text-align:left;transition:background .15s;">
        <div class="avatar" style="background:{t.color};width:30px;height:30px;font-size:10px;flex-shrink:0;">{t.initials}</div>
        <div style="min-width:0;flex:1;">
          <div style="font-size:12px;font-weight:{t.unread?'700':'500'};color:{t.unread?'var(--ink)':'var(--ink-soft)'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{t.from}</div>
          <div style="font-size:11px;color:var(--ink-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{t.subject}</div>
        </div>
        {#if t.unread}<span style="width:6px;height:6px;background:var(--accent);border-radius:50%;flex-shrink:0;margin-top:4px;"></span>{/if}
      </button>
    {/each}
  </div>
  <!-- Thread view -->
  <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid var(--border);">
      <div class="avatar" style="background:{threads[selected].color};">{threads[selected].initials}</div>
      <div>
        <div style="font-size:14px;font-weight:600;color:var(--ink);">{threads[selected].from}</div>
        <div style="font-size:12px;color:var(--ink-muted);">{threads[selected].subject}</div>
      </div>
      <span style="margin-left:auto;font-size:11px;color:var(--ink-muted);">{threads[selected].time}</span>
    </div>
    <p style="font-size:13px;color:var(--ink-soft);line-height:1.7;margin-bottom:20px;">{threads[selected].preview} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed commodo, magna in scelerisque dictum.</p>
    <div style="border-top:1px solid var(--border);padding-top:14px;display:flex;gap:8px;">
      <input placeholder="Write a reply…" style="flex:1;padding:9px 14px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);font-family:'DM Sans',sans-serif;outline:none;"/>
      <button class="btn btn-primary" style="font-size:13px;padding:8px 16px;">Send</button>
    </div>
  </div>
</div>
