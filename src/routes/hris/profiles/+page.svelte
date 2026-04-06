<script lang="ts">
  import { UserPlus, Mail, Phone, MapPin, Building2, Calendar, FileText, Settings, Wallet, Umbrella, Edit } from 'lucide-svelte';

  const user = {
    name: 'Alex Torres', role: 'Senior Frontend Engineer', dept: 'Engineering',
    manager: 'Sarah Jenkins', type: 'Full-time', status: 'Active',
    email: 'alex.torres@employpath.com', phone: '+1 (555) 019-2831', loc: 'San Francisco, CA (HQ)',
    joined: 'Jan 10, 2023', id: 'EMP-0492'
  };
</script>

<svelte:head><title>{user.name} Profile — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div style="display:flex;align-items:center;gap:20px;">
      <div style="width:72px;height:72px;border-radius:20px;background:var(--white);border:1px solid var(--border);box-shadow:var(--shadow-sm);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:var(--accent);font-family:'Instrument Serif',serif;">{user.name.split(' ').map(n=>n[0]).join('')}</div>
      <div>
        <span style="color:var(--accent);display:block;margin-bottom:4px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">{user.id} • {user.status}</span>
        <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1;letter-spacing:-.02em;margin-bottom:6px;">
          {user.name}
        </h1>
        <p style="font-size:13px;font-weight:600;color:var(--ink-soft);">{user.role} — <span style="font-weight:400;color:var(--ink-muted);">{user.dept}</span></p>
      </div>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><Edit size={14}/> Edit Profile</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:24px;align-items:flex-start;">
    
    <!-- Left Column (Identity) -->
    <div style="flex:1;display:flex;flex-direction:column;gap:24px;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title">Contact & Basic Info</div>
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;align-items:center;gap:12px;font-size:12.5px;color:var(--ink-soft);"><Mail size={16} style="color:var(--ink-muted);"/> {user.email}</div>
          <div style="display:flex;align-items:center;gap:12px;font-size:12.5px;color:var(--ink-soft);"><Phone size={16} style="color:var(--ink-muted);"/> {user.phone}</div>
          <div style="display:flex;align-items:center;gap:12px;font-size:12.5px;color:var(--ink-soft);"><MapPin size={16} style="color:var(--ink-muted);"/> {user.loc}</div>
          <div style="display:flex;align-items:center;gap:12px;font-size:12.5px;color:var(--ink-soft);"><Calendar size={16} style="color:var(--ink-muted);"/> Joined {user.joined}</div>
        </div>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title">Employment Matrix</div>
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px;">
            <div style="font-size:12px;color:var(--ink-muted);display:flex;align-items:center;gap:8px;"><Building2 size={14}/> Reporting Manager</div>
            <div style="font-size:12.5px;font-weight:600;color:var(--ink);">{user.manager}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px;">
            <div style="font-size:12px;color:var(--ink-muted);display:flex;align-items:center;gap:8px;"><Settings size={14}/> Emp. Type</div>
            <div style="font-size:12.5px;font-weight:600;color:var(--ink);">{user.type}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Column (Data Vault) -->
    <div style="flex:2;display:flex;flex-direction:column;gap:24px;">
      
      <!-- Vault Nav -->
      <div style="display:flex;gap:4px;border-bottom:1px solid var(--border);padding-bottom:1px;">
        <button style="border:none;background:transparent;padding:10px 16px;font-size:12.5px;font-weight:600;color:var(--accent);border-bottom:2px solid var(--accent);cursor:pointer;font-family:inherit;">Digital Vault</button>
        <button style="border:none;background:transparent;padding:10px 16px;font-size:12.5px;font-weight:600;color:var(--ink-soft);cursor:pointer;font-family:inherit;">Compensation & Tax</button>
        <button style="border:none;background:transparent;padding:10px 16px;font-size:12.5px;font-weight:600;color:var(--ink-soft);cursor:pointer;font-family:inherit;">Leave Assets</button>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:flex-start;gap:12px;">
          <div style="width:36px;height:36px;background:rgba(6,182,212,.1);color:var(--accent);border-radius:8px;display:flex;align-items:center;justify-content:center;"><FileText size={18}/></div>
          <div>
            <div style="font-size:13.5px;font-weight:600;color:var(--ink);margin-bottom:2px;">Offer Letter & Contracts</div>
            <div style="font-size:11px;color:var(--ink-soft);margin-bottom:12px;">Signed Jan 05, 2023</div>
            <button style="background:transparent;border:none;color:var(--accent);font-size:11px;font-weight:600;padding:0;cursor:pointer;">View Document</button>
          </div>
        </div>
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:flex-start;gap:12px;">
          <div style="width:36px;height:36px;background:rgba(6,182,212,.1);color:var(--accent);border-radius:8px;display:flex;align-items:center;justify-content:center;"><Wallet size={18}/></div>
          <div>
            <div style="font-size:13.5px;font-weight:600;color:var(--ink);margin-bottom:2px;">Salary & Deductions</div>
            <div style="font-size:11px;color:var(--ink-soft);margin-bottom:12px;">Mapped to Payroll Processing</div>
            <button style="background:transparent;border:none;color:var(--accent);font-size:11px;font-weight:600;padding:0;cursor:pointer;">Jump to Salary View</button>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
