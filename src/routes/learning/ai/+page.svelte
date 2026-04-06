<script lang="ts">
  import { Sparkles, Network, Route, GitBranch } from 'lucide-svelte';
</script>

<svelte:head><title>AI Career Pathing — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Algorithmic Progression</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        AI Career <em style="color:var(--accent);">Development</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Systematically parse existing skill gaps and predict the specific courses needed for upward mobility</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);background:#fffbeb;border-color:#fde68a;">
    <div class="mini-card-title" style="color:#d97706;border-bottom:1px solid #fde68a;"><Sparkles size={16}/> Generated Trajectory: Staff Engineer</div>
    
    <div style="padding-top:16px;">
      <div style="font-size:13px;color:#92400e;line-height:1.5;margin-bottom:24px;">
        To achieve parity with actual Staff Engineer requirements based on internal job code profiles, the AI recommends heavily fortifying <strong style="text-decoration:underline;">System Architecture</strong> methodologies and completing the <strong style="text-decoration:underline;">Advanced Caching</strong> program segment.
      </div>

      <div style="display:flex;align-items:flex-start;gap:20px;position:relative;">
        <div style="width:2px;background:#fcd34d;position:absolute;left:19px;top:20px;bottom:20px;"></div>
        
        <div style="display:flex;flex-direction:column;gap:32px;width:100%;">
          <div style="display:flex;align-items:flex-start;gap:16px;position:relative;z-index:1;">
            <div style="width:40px;height:40px;border-radius:50%;background:#f59e0b;color:white;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><Network size={18}/></div>
            <div style="background:white;border:1px solid #fde68a;border-radius:var(--r-md);padding:16px;flex:1;">
              <div style="font-size:14px;font-weight:700;color:#92400e;">Step 1: Network Topology Principles</div>
              <div style="font-size:12px;color:#b45309;margin-top:4px;">Read 4 required manual assignments identifying deep sub-nets.</div>
            </div>
          </div>
          
           <div style="display:flex;align-items:flex-start;gap:16px;position:relative;z-index:1;">
            <div style="width:40px;height:40px;border-radius:50%;background:white;border:2px solid #f59e0b;color:#f59e0b;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><Route size={18}/></div>
            <div style="background:white;border:1px dashed #fcd34d;border-radius:var(--r-md);padding:16px;flex:1;opacity:.6;">
               <div style="font-size:14px;font-weight:700;color:#d97706;">Step 2: API Gateway Routing</div>
               <div style="font-size:12px;color:#b45309;margin-top:4px;">Locked until Step 1 execution.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
