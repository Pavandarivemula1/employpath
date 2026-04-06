<script lang="ts">
  import { FolderUp, FileText, ShieldCheck, Upload, CheckCircle2 } from 'lucide-svelte';

  const docs = [
    { name: 'Resume_AlexTorres_2026.pdf', type: 'Resume', size: '241 KB', uploaded: 'Mar 28', verified: true },
    { name: 'Cover_Letter_EmployPath.pdf', type: 'Cover Letter', size: '88 KB', uploaded: 'Mar 28', verified: true },
    { name: 'AWS_Developer_Cert.pdf', type: 'Certification', size: '1.2 MB', uploaded: 'Apr 2', verified: false },
  ];

  const required = [
    { label: 'Government-issued Photo ID', done: false },
    { label: 'Educational Qualification (Degree)', done: false },
  ];
</script>

<svelte:head><title>My Documents — Candidate Portal</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">File Submission</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        My <em style="color:var(--accent);">Documents</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Upload your resume, certifications, and any verification documents requested by the recruiter</p>
    </div>
    <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;background:#d97706;border:none;">
      <Upload size={14}/> Upload File
    </button>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 280px;gap:20px;">

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><FolderUp size={16}/> Uploaded Documents</div>
      <div style="display:flex;flex-direction:column;gap:10px;padding-top:8px;">
        {#each docs as d}
          <div style="display:flex;align-items:center;gap:14px;padding:14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);">
            <div style="width:38px;height:38px;border-radius:8px;background:{d.verified?'#f0fdf4':'#fffbeb'};color:{d.verified?'#16a34a':'#d97706'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <FileText size={18}/>
            </div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:13px;font-weight:600;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{d.name}</div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{d.type} · {d.size} · Uploaded {d.uploaded}</div>
            </div>
            <div style="flex-shrink:0;">
              {#if d.verified}
                <span style="font-size:11px;font-weight:700;color:#16a34a;display:flex;align-items:center;gap:4px;"><CheckCircle2 size={13}/> Verified</span>
              {:else}
                <span style="font-size:11px;font-weight:700;color:#d97706;">Under Review</span>
              {/if}
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);background:#fffbeb;border-color:#fde68a;">
      <div class="mini-card-title" style="color:#b45309;border-bottom:1px solid #fde68a;"><ShieldCheck size={16}/> Pending Requirements</div>
      <div style="padding-top:12px;display:flex;flex-direction:column;gap:10px;">
        {#each required as r}
          <div style="display:flex;align-items:center;gap:10px;padding:12px;background:white;border:1px solid #fde68a;border-radius:var(--r-md);">
            <div style="width:20px;height:20px;border-radius:50%;border:2px solid #fcd34d;flex-shrink:0;"></div>
            <div style="font-size:12px;font-weight:600;color:#92400e;">{r.label}</div>
          </div>
        {/each}
        <p style="font-size:11.5px;color:#b45309;line-height:1.4;margin-top:4px;">Please upload these before your scheduled HR round interview.</p>
      </div>
    </div>

  </div>
</div>
