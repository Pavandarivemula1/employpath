<script lang="ts">
  import { PenTool, UploadCloud, Film, CheckSquare, AlignLeft } from 'lucide-svelte';
</script>

<svelte:head><title>Course Management — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Creation Engine</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Course <em style="color:var(--accent);">Management</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Upload MP4 vectors, construct PDF readers, and assemble mandatory assessments</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Film size={16}/> Upload New Media Node</div>
      <div style="border:2px dashed var(--border);border-radius:var(--r-md);background:var(--surface);padding:48px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;">
        <div style="color:var(--ink-muted);"><UploadCloud size={48} strokeWidth={1} /></div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">Drag & Drop Scorm Packages or MP4s</div>
        <div style="font-size:11px;color:var(--ink-soft);">Maximum File Size: 2.5 GB. Must conform to EmployPath transcoding specs.</div>
        <button class="btn btn-accent" style="margin-top:16px;">Browse File System</button>
      </div>
    </div>

    <div class="preview-row" style="gap:20px;align-items:flex-start;">
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><CheckSquare size={16}/> Build Native Assessment</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Construct multi-choice validation loops that natively grade completions.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Launch Assessment Builder</button>
      </div>
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><AlignLeft size={16}/> Draft Text / Markdown</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Compose long-form manual documentation using the internal markdown builder.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Open Markdown Canvas</button>
      </div>
    </div>

  </div>
</div>
