<script lang="ts">
  import { Bell } from 'lucide-svelte';
  const notifications = [
    { title: 'Milestone submitted for review', desc: 'Priya Nair submitted Milestone 3 on "E-Commerce Platform Revamp"', time: '2h ago', type: 'milestone', urgent: true },
    { title: 'New proposal received',           desc: '3 new proposals for "Cloud Migration Strategy" — review now', time: '4h ago', type: 'proposal', urgent: true },
    { title: 'Contract expiring soon',          desc: 'Contract EP-C-879 expires in 3 days — action required', time: '6h ago',  type: 'contract', urgent: true },
    { title: 'Payment released',                desc: '₹80,000 successfully released to Arjun Mehta for Mobile App Design', time: 'Yesterday', type: 'payment', urgent: false },
    { title: 'Freelancer joined workspace',     desc: 'Sarah Kim has been added to the AI Chatbot project workspace', time: 'Yesterday', type: 'general', urgent: false },
    { title: 'Review reminder',                 desc: 'Project "Brand Identity" is complete — submit your review for Lucía García', time: '2 days ago', type: 'review', urgent: false },
    { title: 'Dispute update',                  desc: 'Dispute EP-2241 has been resolved in your favour. Funds released.', time: '2 days ago', type: 'dispute', urgent: false },
  ];
  const tc: Record<string,string> = { milestone:'#7c3aed', proposal:'#2563eb', contract:'#ef4444', payment:'#10b981', general:'#6b7280', review:'#f59e0b', dispute:'#d97706' };
</script>
<svelte:head><title>Notifications — Freelance Marketplace</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Dashboard</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Notifications <em style="color:#7c3aed;">& Alerts</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Marketplace events, deadline reminders, and action items requiring your attention</p>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:760px;">
  <div style="display:flex;flex-direction:column;gap:10px;">
    {#each notifications as n}
      <div style="padding:16px 18px;background:{n.urgent?'#faf5ff':'var(--white)'};border:1px solid {n.urgent?'#e9d5ff':'var(--border)'};border-radius:var(--r-lg);display:flex;gap:14px;align-items:flex-start;">
        <div style="width:10px;height:10px;border-radius:50%;background:{tc[n.type]};flex-shrink:0;margin-top:5px;"></div>
        <div style="flex:1;">
          <div style="font-size:13px;font-weight:700;color:var(--ink);">{n.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:3px;line-height:1.5;">{n.desc}</div>
          <div style="font-size:10px;color:var(--ink-muted);margin-top:6px;">{n.time}</div>
        </div>
        {#if n.urgent}
          <span style="font-size:9px;font-weight:700;background:#ef4444;color:white;padding:2px 7px;border-radius:100px;flex-shrink:0;">ACTION</span>
        {/if}
      </div>
    {/each}
  </div>
</div>
