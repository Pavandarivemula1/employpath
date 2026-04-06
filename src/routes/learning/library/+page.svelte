<script lang="ts">
  import { LibraryBig, PlaySquare, FileText, CheckSquare, Search } from 'lucide-svelte';

  const courses = [
    { title: 'Intro to SaaS Go-To-Market', type: 'Video Module', runtime: '45 Min', enroll: 420 },
    { title: 'Employee Handbook Q3 Update', type: 'Manual PDF', runtime: '15 Min', enroll: 1205 },
    { title: 'Data Security Final Assessment', type: 'Quiz / Test', runtime: '30 Min', enroll: 110 },
  ];
</script>

<svelte:head><title>Course Library — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Global Index</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Course <em style="color:var(--accent);">Library</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">A searchable, categorized catalog of every individual atomic learning module</p>
    </div>
    <div style="position:relative;width:300px;">
      <div style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-muted);"><Search size={16}/></div>
      <input type="text" placeholder="Search knowledge catalog..." style="width:100%;padding:10px 14px 10px 36px;border-radius:var(--r-md);border:1px solid var(--border);font-size:13px;outline:none;" />
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Course Descriptor</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Modality</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Runtime</th>
          <th style="padding:12px 10px;text-align:right;"></th>
        </tr>
      </thead>
      <tbody>
        {#each courses as c}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:36px;height:36px;border-radius:8px;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--ink-soft);">
                  {#if c.type.includes('Video')} <PlaySquare size={16}/> {:else if c.type.includes('PDF')} <FileText size={16}/> {:else} <CheckSquare size={16}/> {/if}
                </div>
                <div>
                  <div style="font-weight:700;color:var(--ink);font-size:13px;">{c.title}</div>
                  <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">Currently Enrolled: {c.enroll} Users</div>
                </div>
              </div>
            </td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink-soft);">{c.type}</td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink);">{c.runtime}</td>
            <td style="padding:16px 10px;text-align:right;">
              <button class="btn btn-outline" style="padding:6px 12px;font-size:11px;">Preview Content</button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>

  </div>
</div>
