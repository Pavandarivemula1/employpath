<script lang="ts">
  import { MessageSquare, Send } from 'lucide-svelte';

  const messages = [
    { from: 'Sunita Rao (Recruiter)', mine: false, text: 'Hi Alex! Congratulations on making it to the HR round. Your interview is confirmed for April 8 at 11:00 AM IST. Please join via the Google Meet link shared on your email.', time: '2h ago' },
    { from: 'Me', mine: true, text: 'Thank you so much Sunita! I look forward to it. I have also uploaded my AWS certification as requested.', time: '1h ago' },
    { from: 'Sunita Rao (Recruiter)', mine: false, text: 'Received it — documents are under review by our team. You\'re all set for the interview. Do you have any questions about the role?', time: '45m ago' },
  ];

  let newMsg = '';
</script>

<svelte:head><title>Recruiter Inbox — Candidate Portal</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Direct Channel</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Recruiter <em style="color:var(--accent);">Inbox</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Send messages, ask questions, and receive updates from your recruiter</p>
  </div>
</div>

<div style="padding:20px 32px 0;overflow-y:auto;flex:1;display:flex;flex-direction:column;max-width:760px;">

  <!-- Recruiter info banner -->
  <div style="display:flex;align-items:center;gap:14px;padding:14px 16px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);margin-bottom:20px;">
    <div style="width:40px;height:40px;border-radius:50%;background:var(--accent);color:white;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;">S</div>
    <div>
      <div style="font-size:13px;font-weight:700;color:var(--ink);">Sunita Rao</div>
      <div style="font-size:11px;color:var(--ink-soft);">Senior Recruiter · EmployPath · 🟢 Online</div>
    </div>
  </div>

  <!-- Messages -->
  <div style="flex:1;display:flex;flex-direction:column;gap:14px;padding-bottom:16px;">
    {#each messages as m}
      <div style="display:flex;flex-direction:column;align-items:{m.mine?'flex-end':'flex-start'};">
        {#if !m.mine}
          <div style="font-size:10px;font-weight:700;color:var(--ink-muted);margin-bottom:4px;">{m.from}</div>
        {/if}
        <div style="max-width:72%;padding:12px 16px;border-radius:{m.mine?'14px 14px 4px 14px':'14px 14px 14px 4px'};background:{m.mine?'var(--accent)':'var(--white)'};color:{m.mine?'white':'var(--ink)'};border:1px solid {m.mine?'var(--accent)':'var(--border)'};font-size:13px;line-height:1.5;">
          {m.text}
        </div>
        <div style="font-size:10px;color:var(--ink-muted);margin-top:4px;">{m.time}</div>
      </div>
    {/each}
  </div>

  <!-- Compose -->
  <div style="position:sticky;bottom:0;padding:16px 0 32px;background:var(--white);border-top:1px solid var(--border);">
    <div style="display:flex;gap:10px;align-items:flex-end;">
      <textarea
        bind:value={newMsg}
        placeholder="Type a message to your recruiter..."
        rows="2"
        style="flex:1;resize:none;padding:10px 14px;font-size:13px;border:1px solid var(--border);border-radius:var(--r-md);outline:none;font-family:inherit;line-height:1.4;"
      ></textarea>
      <button class="btn btn-accent" style="padding:10px 16px;background:#d97706;border:none;flex-shrink:0;">
        <Send size={16}/>
      </button>
    </div>
  </div>
</div>
