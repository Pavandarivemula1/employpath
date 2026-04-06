<script lang="ts">
  import { Users, BookOpen, FolderOpen, Network } from 'lucide-svelte';

  const submodules = [
    { title: 'Employee Directory', desc: '1,248 Employees — Search, Filter, Quick Profile Access', href: '/hris/directory', icon: Users },
    { title: 'Onboarding Workflows', desc: '4 New Hires In Progress — 2 Tasks Pending HR Action', href: '/onboarding/dashboard', icon: BookOpen },
    { title: 'Employee Documents', desc: 'Contracts, Certificates, NDAs — Central Document Store', href: '/hris/employee', icon: FolderOpen },
    { title: 'Organizational Chart', desc: 'Live Reporting Hierarchy — Manager → Team Mapping', href: '/hris/org-chart', icon: Network },
  ];
</script>

<svelte:head><title>Employee Management — HR Manager</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Workforce Records</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Employee <em style="color:var(--accent);">Management</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Central system for maintaining employee records, onboarding, documents, and org structure</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each submodules as s}
      <a href={s.href} style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;text-decoration:none;transition:box-shadow .2s;" class="hover-card">
        <div style="width:44px;height:44px;background:rgba(8,145,178,.08);color:var(--accent);border-radius:10px;display:flex;align-items:center;justify-content:center;">
          <s.icon size={22}/>
        </div>
        <div>
          <div style="font-size:15px;font-weight:700;color:var(--ink);">{s.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.4;">{s.desc}</div>
        </div>
        <div style="margin-top:auto;font-size:11.5px;font-weight:700;color:var(--accent);">Open Module →</div>
      </a>
    {/each}
  </div>
</div>
