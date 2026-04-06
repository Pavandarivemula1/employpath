<script lang="ts">
  import '../landing.css';

  type Article = {
    id: number;
    title: string;
    excerpt: string;
    category: string;
    categoryColor: string;
    author: string;
    authorInitials: string;
    authorColor: string;
    role: string;
    date: string;
    readTime: string;
    featured?: boolean;
    tag?: string;
  };

  const articles: Article[] = [
    {
      id: 1,
      title: 'How AI Is Rewriting the Rules of High-Volume Hiring',
      excerpt: 'Recruiters at fast-growing companies are cutting time-to-hire by 60% with AI-ranked pipelines. Here\'s the playbook.',
      category: 'Talent Acquisition',
      categoryColor: '#2563eb',
      author: 'Maya Patel',
      authorInitials: 'MP',
      authorColor: '#6366f1',
      role: 'Head of Talent Strategy',
      date: 'Apr 3, 2026',
      readTime: '8 min read',
      featured: true,
      tag: 'Editor\'s Pick',
    },
    {
      id: 2,
      title: 'The Hidden Cost of Manual Payroll Processing',
      excerpt: 'A breakdown of exactly what hours, errors, and compliance gaps are costing mid-market finance teams every quarter.',
      category: 'Payroll',
      categoryColor: '#059669',
      author: 'James Okafor',
      authorInitials: 'JO',
      authorColor: '#10b981',
      role: 'CFO Advisor',
      date: 'Mar 28, 2026',
      readTime: '6 min read',
    },
    {
      id: 3,
      title: '360° Reviews That Actually Work: A Manager\'s Guide',
      excerpt: 'Most performance cycles fail before they start. Here\'s how top-performing orgs structure reviews for real growth.',
      category: 'Performance',
      categoryColor: '#ea580c',
      author: 'Sofia Reyes',
      authorInitials: 'SR',
      authorColor: '#f59e0b',
      role: 'People Ops Lead',
      date: 'Mar 21, 2026',
      readTime: '7 min read',
    },
    {
      id: 4,
      title: 'Building a Compliant Global Workforce in 2026',
      excerpt: 'From EOR agreements to local labour law nuances — a practical primer for HR leaders managing cross-border teams.',
      category: 'Compliance',
      categoryColor: '#dc2626',
      author: 'Anika Schmidt',
      authorInitials: 'AS',
      authorColor: '#dc2626',
      role: 'Global HR Counsel',
      date: 'Mar 15, 2026',
      readTime: '10 min read',
      tag: 'Deep Dive',
    },
    {
      id: 5,
      title: 'Leave Management Trends: What Employees Actually Want',
      excerpt: 'Data from 2,400 employees shows the leave benefits that drive retention — and which ones fall flat.',
      category: 'Benefits',
      categoryColor: '#db2777',
      author: 'Chris Nakamura',
      authorInitials: 'CN',
      authorColor: '#db2777',
      role: 'Benefits Specialist',
      date: 'Mar 9, 2026',
      readTime: '5 min read',
    },
    {
      id: 6,
      title: 'Why Your HRIS Might Be Slowing Down Your HR Team',
      excerpt: 'Legacy systems create data silos and manual workarounds. Here\'s how modern HRIS stacks change the game.',
      category: 'HRIS',
      categoryColor: '#4f46e5',
      author: 'Leila Mansouri',
      authorInitials: 'LM',
      authorColor: '#4f46e5',
      role: 'Systems Architect',
      date: 'Mar 2, 2026',
      readTime: '9 min read',
    },
    {
      id: 7,
      title: 'Onboarding Automation: From Offer Letter to Day 30',
      excerpt: 'The best onboarding programs take 90 days. The best software makes every touchpoint feel human at scale.',
      category: 'Onboarding',
      categoryColor: '#0d9488',
      author: 'Dmitri Volkov',
      authorInitials: 'DV',
      authorColor: '#0d9488',
      role: 'Onboarding Lead',
      date: 'Feb 24, 2026',
      readTime: '7 min read',
    },
    {
      id: 8,
      title: 'Workforce Analytics: From Dashboards to Decisions',
      excerpt: 'Collecting HR data is easy. Turning it into decisions that reduce attrition and improve planning — that\'s the hard part.',
      category: 'Analytics',
      categoryColor: '#0891b2',
      author: 'Priya Sundaram',
      authorInitials: 'PS',
      authorColor: '#0891b2',
      role: 'Data Strategist',
      date: 'Feb 17, 2026',
      readTime: '11 min read',
      tag: 'Trending',
    },
  ];

  const categories = ['All', 'Talent Acquisition', 'Payroll', 'Performance', 'Compliance', 'Benefits', 'HRIS', 'Onboarding', 'Analytics'];

  let activeCategory = $state('All');
  let emailValue = $state('');

  let filteredArticles = $derived(
    activeCategory === 'All'
      ? articles.filter(a => !a.featured)
      : articles.filter(a => a.category === activeCategory && !a.featured)
  );

  const featured = articles.find(a => a.featured)!;
</script>

<svelte:head>
  <title>Blog & Insights — EmployPath</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<div style="min-height:100vh;background:var(--surface);font-family:'DM Sans',sans-serif;">

  <!-- Hero -->
  <div style="background:var(--white);border-bottom:1px solid var(--border);padding:56px 48px 48px;position:relative;overflow:hidden;">
    <div style="position:absolute;top:-80px;right:-80px;width:400px;height:400px;background:radial-gradient(circle,rgba(37,99,235,0.1) 0%,transparent 70%);pointer-events:none;"></div>
    <div style="position:absolute;bottom:-60px;left:10%;width:300px;height:300px;background:radial-gradient(circle,rgba(99,102,241,0.08) 0%,transparent 70%);pointer-events:none;"></div>
    <div style="max-width:1100px;margin:0 auto;position:relative;z-index:1;">
      <span class="section-label" style="color:rgba(37,99,235,0.9);display:block;margin-bottom:12px;">Blog & Insights</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(30px,4.5vw,52px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;margin-bottom:14px;max-width:640px;">
        The HR leader's <em style="color:var(--accent);">resource hub</em>
      </h1>
      <p style="font-size:16px;color:var(--ink-muted);max-width:500px;line-height:1.65;">
        Expert guides, industry benchmarks, and product deep-dives from the EmployPath team — written for the people shaping the future of work.
      </p>
    </div>
  </div>

  <div style="max-width:1100px;margin:0 auto;padding:48px 48px 80px;">

    <!-- Featured Article -->
    <div style="margin-bottom:52px;">
      <p style="font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--ink-muted);margin-bottom:18px;">Featured Article</p>
      <div
        class="pipeline-card"
        style="border-radius:20px;padding:0;overflow:hidden;display:grid;grid-template-columns:1fr 380px;cursor:pointer;transition:box-shadow .2s,transform .2s;"
        onmouseenter={e => { (e.currentTarget as HTMLElement).style.transform='translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-lg)'; }}
        onmouseleave={e => { (e.currentTarget as HTMLElement).style.transform='none'; (e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-sm)'; }}
      >
        <!-- Text -->
        <div style="padding:40px 44px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
              <span style="font-size:11px;font-weight:700;padding:4px 12px;border-radius:100px;background:{featured.categoryColor}18;color:{featured.categoryColor};">{featured.category}</span>
              {#if featured.tag}
                <span style="font-size:11px;font-weight:600;padding:4px 10px;border-radius:100px;background:#fffbeb;color:#d97706;border:1px solid rgba(217,119,6,.2);">⭐ {featured.tag}</span>
              {/if}
            </div>
            <h2 style="font-family:'Instrument Serif',serif;font-size:clamp(22px,2.5vw,30px);line-height:1.2;color:var(--ink);letter-spacing:-.01em;margin-bottom:16px;">{featured.title}</h2>
            <p style="font-size:15px;color:var(--ink-muted);line-height:1.65;max-width:480px;">{featured.excerpt}</p>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:32px;padding-top:24px;border-top:1px solid var(--border);">
            <div style="display:flex;align-items:center;gap:10px;">
              <div class="avatar" style="background:{featured.authorColor};width:38px;height:38px;font-size:12px;border-radius:10px;">{featured.authorInitials}</div>
              <div>
                <div style="font-size:13px;font-weight:600;color:var(--ink);">{featured.author}</div>
                <div style="font-size:11.5px;color:var(--ink-muted);">{featured.role}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:16px;">
              <span style="font-size:12px;color:var(--ink-muted);">{featured.date}</span>
              <span style="font-size:12px;font-weight:500;color:var(--ink-soft);background:var(--surface);padding:4px 10px;border-radius:100px;border:1px solid var(--border);">{featured.readTime}</span>
            </div>
          </div>
        </div>
        <!-- Visual panel -->
        <div style="background:linear-gradient(135deg,{featured.categoryColor}14 0%,{featured.authorColor}1a 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 32px;position:relative;overflow:hidden;border-left:1px solid var(--border);">
          <div style="position:absolute;top:-60px;right:-60px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,{featured.categoryColor}22 0%,transparent 70%);"></div>
          <div style="position:absolute;bottom:-40px;left:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,{featured.authorColor}18 0%,transparent 70%);"></div>
          <div style="position:relative;z-index:1;text-align:center;">
            <div style="font-size:64px;margin-bottom:20px;">🤖</div>
            <div style="font-family:'Instrument Serif',serif;font-size:18px;color:var(--ink);line-height:1.4;max-width:240px;font-style:italic;">"AI is not replacing recruiters — it's giving them superpowers."</div>
            <div style="font-size:12px;color:var(--ink-muted);margin-top:12px;">— {featured.author}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Category Filter -->
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:32px;padding-bottom:28px;border-bottom:1px solid var(--border);">
      {#each categories as cat}
        <button
          onclick={() => activeCategory = cat}
          style="font-size:12.5px;font-weight:500;padding:6px 14px;border-radius:100px;border:1.5px solid {activeCategory===cat ? 'var(--accent)' : 'var(--border)'};background:{activeCategory===cat ? 'var(--accent)' : 'var(--white)'};color:{activeCategory===cat ? 'white' : 'var(--ink-soft)'};cursor:pointer;transition:all .15s;font-family:'DM Sans',sans-serif;"
        >{cat}</button>
      {/each}
    </div>

    <!-- Article Grid -->
    {#if filteredArticles.length > 0}
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:52px;">
        {#each filteredArticles as article (article.id)}
          <div
            class="pipeline-card"
            style="border-radius:16px;padding:0;overflow:hidden;display:flex;flex-direction:column;cursor:pointer;transition:box-shadow .2s,transform .2s;"
            onmouseenter={e => { (e.currentTarget as HTMLElement).style.transform='translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-md)'; }}
            onmouseleave={e => { (e.currentTarget as HTMLElement).style.transform='none'; (e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-sm)'; }}
          >
            <!-- Card top accent -->
            <div style="height:4px;background:linear-gradient(90deg,{article.categoryColor},{article.authorColor});"></div>
            <div style="padding:24px;flex:1;display:flex;flex-direction:column;gap:12px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-size:10.5px;font-weight:700;padding:3px 10px;border-radius:100px;background:{article.categoryColor}18;color:{article.categoryColor};">{article.category}</span>
                {#if article.tag}
                  <span style="font-size:10px;font-weight:600;padding:3px 8px;border-radius:100px;background:#f0fdf4;color:#16a34a;border:1px solid rgba(16,185,129,.2);">{article.tag}</span>
                {/if}
              </div>
              <h3 style="font-family:'Instrument Serif',serif;font-size:18px;line-height:1.3;color:var(--ink);letter-spacing:-.01em;flex:1;">{article.title}</h3>
              <p style="font-size:13px;color:var(--ink-muted);line-height:1.6;">{article.excerpt}</p>
              <div style="display:flex;align-items:center;justify-content:space-between;padding-top:14px;border-top:1px solid var(--border);">
                <div style="display:flex;align-items:center;gap:8px;">
                  <div class="avatar" style="background:{article.authorColor};width:28px;height:28px;font-size:10px;border-radius:7px;">{article.authorInitials}</div>
                  <div>
                    <div style="font-size:12px;font-weight:600;color:var(--ink);">{article.author}</div>
                    <div style="font-size:10.5px;color:var(--ink-muted);">{article.date}</div>
                  </div>
                </div>
                <span style="font-size:11px;color:var(--ink-muted);background:var(--surface);padding:3px 8px;border-radius:100px;border:1px solid var(--border);">{article.readTime}</span>
              </div>
            </div>
          </div>
        {/each}
      </div>
    {:else}
      <div style="text-align:center;padding:64px 0;color:var(--ink-muted);">
        <div style="font-size:36px;margin-bottom:12px;">📭</div>
        <p style="font-size:15px;">No articles in this category yet. Check back soon!</p>
      </div>
    {/if}

    <!-- Newsletter CTA -->
    <div style="background:linear-gradient(135deg,var(--accent) 0%,#4f46e5 100%);border-radius:24px;padding:56px 64px;position:relative;overflow:hidden;">
      <div style="position:absolute;top:-80px;right:-80px;width:280px;height:280px;border-radius:50%;background:rgba(255,255,255,0.08);pointer-events:none;"></div>
      <div style="position:absolute;bottom:-40px;left:20%;width:200px;height:200px;border-radius:50%;background:rgba(255,255,255,0.05);pointer-events:none;"></div>
      <div style="position:relative;z-index:1;display:grid;grid-template-columns:1fr auto;align-items:center;gap:48px;">
        <div>
          <h2 style="font-family:'Instrument Serif',serif;font-size:clamp(22px,3vw,32px);color:white;margin-bottom:10px;line-height:1.2;">Get the weekly HR intel, in your inbox.</h2>
          <p style="font-size:14px;color:rgba(255,255,255,0.75);line-height:1.6;max-width:400px;">Join 14,000+ HR leaders who get curated insights, benchmarks, and product updates every Thursday.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;min-width:360px;">
          <input
            type="email"
            bind:value={emailValue}
            placeholder="you@company.com"
            style="flex:1;padding:12px 18px;border-radius:10px;border:none;font-size:14px;font-family:'DM Sans',sans-serif;outline:none;color:var(--ink);"
          />
          <button class="btn" style="background:var(--ink);color:white;padding:12px 22px;font-size:14px;white-space:nowrap;border-radius:10px;">Subscribe →</button>
        </div>
      </div>
      <p style="position:relative;z-index:1;font-size:11.5px;color:rgba(255,255,255,0.5);margin-top:16px;">No spam. Unsubscribe any time.</p>
    </div>

  </div>

  <!-- Footer -->
  <footer style="margin:0;border-top:1px solid var(--border);">
    <div>
      <div class="footer-brand"><span></span>EmployPath</div>
      <div class="footer-copy">2026 EmployPath · All rights reserved.</div>
    </div>
    <div class="footer-links">
      <a href="/terms">Privacy</a>
      <a href="/terms">Terms</a>
      <a href="/">Home</a>
    </div>
  </footer>
</div>

<style>
  @media (max-width: 1024px) {
    div[style*="grid-template-columns:1fr 380px"] {
      grid-template-columns: 1fr !important;
    }
    div[style*="grid-template-columns:repeat(3,1fr)"] {
      grid-template-columns: repeat(2, 1fr) !important;
    }
    div[style*="grid-template-columns:1fr auto"] {
      grid-template-columns: 1fr !important;
    }
  }
  @media (max-width: 640px) {
    div[style*="grid-template-columns:repeat(3,1fr)"] {
      grid-template-columns: 1fr !important;
    }
    div[style*="padding:56px 48px"] {
      padding: 40px 20px 36px !important;
    }
    div[style*="padding:48px 48px 80px"] {
      padding: 32px 20px 60px !important;
    }
    div[style*="padding:56px 64px"] {
      padding: 36px 24px !important;
    }
    div[style*="min-width:360px"] {
      min-width: unset !important;
      width: 100% !important;
      flex-direction: column !important;
    }
  }
  .footer-brand {
    font-size: 16px; font-weight: 600; color: var(--ink);
    display: flex; align-items: center; gap: 8px; margin-bottom: 4px;
  }
  .footer-copy { font-size: 12px; color: var(--ink-muted); }
  footer { padding: 32px 48px; display: flex; align-items: center; justify-content: space-between; background: var(--white); }
  .footer-links { display: flex; gap: 20px; }
  .footer-links a { font-size: 13px; color: var(--ink-muted); text-decoration: none; }
  .footer-links a:hover { color: var(--ink); }
</style>
