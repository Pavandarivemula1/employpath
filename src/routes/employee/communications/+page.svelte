<script lang="ts">
  import { Megaphone, Calendar, PartyPopper } from 'lucide-svelte';

  const announcements = [
    {
      title: 'Company Town Hall — April 12, 2026',
      tag: 'Event',
      tagColor: '#7c3aed',
      tagBg: '#ede9fe',
      date: '2 hours ago',
      body: 'Join us for our quarterly all-hands meeting. The CEO will share Q1 results and our roadmap for H2. Attendance is strongly encouraged for all full-time staff.',
      icon: Calendar,
    },
    {
      title: 'Updated Remote Work Policy — Effective May 1',
      tag: 'Policy',
      tagColor: '#0369a1',
      tagBg: '#e0f2fe',
      date: 'Yesterday',
      body: 'HR has updated the remote work guidelines to allow 3 flexible remote days per week. Please review the updated Handbook accessible via the policy portal.',
      icon: Megaphone,
    },
    {
      title: 'Diwali Celebration — October 20',
      tag: 'Celebration',
      tagColor: '#b45309',
      tagBg: '#fef3c7',
      date: '3 days ago',
      body: 'We will be hosting an in-office Diwali celebration. Fun activities, food, and team events planned. Details coming soon — block your calendars!',
      icon: PartyPopper,
    },
  ];
</script>

<svelte:head><title>Company Updates — Employee</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Internal Broadcast</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Company <em style="color:var(--accent);">Updates</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Company-wide announcements, HR policy updates, and upcoming events</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:16px;max-width:760px;">
    {#each announcements as a}
      <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);color:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <a.icon size={20}/>
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:var(--ink);">{a.title}</div>
              <div style="display:flex;align-items:center;gap:8px;margin-top:4px;">
                <span style="font-size:10px;font-weight:700;color:{a.tagColor};background:{a.tagBg};padding:2px 7px;border-radius:4px;">{a.tag}</span>
                <span style="font-size:11px;color:var(--ink-muted);">{a.date}</span>
              </div>
            </div>
          </div>
        </div>
        <p style="font-size:13px;color:var(--ink-soft);line-height:1.6;margin:0;">{a.body}</p>
      </div>
    {/each}
  </div>
</div>
