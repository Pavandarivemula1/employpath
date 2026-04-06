<script lang="ts">
  import { Sparkles, Copy, MonitorPlay, Send, RefreshCcw, Building, FileText } from 'lucide-svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  let jobTitle = $state('Senior Frontend Engineer');
  let department = $state('Engineering');
  let seniority = $state('Senior');
  let location = $state('Remote');
  let generating = $state(false);
  let generatedData = $state<string | null>(null);

  function simulateGeneration() {
    generating = true;
    generatedData = null;
    
    // Simulate LLM streaming/latency
    setTimeout(() => {
      generating = false;
      generatedData = `## About EmployPath

We are building the next generation of HR and Talent Acquisition infrastructure. Our mission is to seamlessly connect brilliant talent with impactful work using AI.

## The Role: ${jobTitle}

We are looking for a highly skilled **${jobTitle}** to join our **${department}** team. In this role, you will architect and implement the core interfaces of our ATS module, taking ownership of critical UI pipelines and ensuring a robust, bug-free psychological Lite UI experience.

### Key Responsibilities
- Architect high-performance Svelte 5 components.
- Establish robust client-side validation and optimistic UI pipelines.
- Mentor junior engineers and collaborate deeply with product designers.
- Drive technological excellence utilizing modern CSS capabilities (Tailwind v4).

### Requirements
- 5+ years of experience engineering complex React, Vue, or Svelte applications.
- Strong opinions on web typography, spacing, and micro-interactions.
- Proven track record of scaling single-page applications.

### Benefits
- Competitive salary & generous equity.
- 100% remote work flexibility.
- Premier health, dental, and vision insurance.`;
    }, 1800);
  }
</script>

<svelte:head>
  <title>AI Job Description Generator  EmployPath</title>
</svelte:head>

<div class="h-full flex flex-col bg-slate-50">
  <PageHeader
    title="AI Job Description Generator"
    subtitle="Leverage LLMs to draft compelling, inclusive job postings in seconds."
    icon={Sparkles}
    color="violet"
    breadcrumb={[{ label: 'Jobs', href: '/ats/jobs' }, { label: 'AI Generator', href: '/ats/jobs/ai-generator' }]}
  />

  <div class="p-4 lg:p-8 flex-1 overflow-y-auto w-full">
    
    <div class="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 lg:gap-8 h-full min-h-[600px]">
      
      <!-- Input Panel -->
      <div class="w-full lg:w-[400px] lg:min-w-[400px] lg:max-w-[400px] flex flex-col gap-6 shrink-0">
        <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <h2 class="text-lg font-extrabold text-slate-800 mb-6 flex items-center gap-2"><FileText size={20} class="text-blue-500"/> Parameters</h2>
          
          <div class="space-y-4">
            <div>
              <label class="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Job Title</label>
              <input type="text" bind:value={jobTitle} class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-semibold shadow-sm transition-all" />
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Department</label>
                <select bind:value={department} class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-semibold shadow-sm transition-all text-slate-700">
                  <option>Engineering</option>
                  <option>Product</option>
                  <option>Design</option>
                  <option>Sales</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Seniority</label>
                <select bind:value={seniority} class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-semibold shadow-sm transition-all text-slate-700">
                  <option>Junior</option>
                  <option>Mid-Level</option>
                  <option>Senior</option>
                  <option>Staff</option>
                </select>
              </div>
            </div>
            
            <div>
              <label class="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Location/Type</label>
              <select bind:value={location} class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-semibold shadow-sm transition-all text-slate-700">
                <option>Remote</option>
                <option>Hybrid (San Francisco)</option>
                <option>On-site (New York)</option>
              </select>
            </div>
          </div>
          
          <div class="mt-8">
            <button onclick={simulateGeneration} disabled={generating} class="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white p-4 rounded-xl font-bold shadow-lg shadow-violet-600/20 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100">
              {#if generating}
                <RefreshCcw size={20} class="animate-spin" /> Generating...
              {:else}
                <Sparkles size={20} /> Generate Description
              {/if}
            </button>
          </div>
        </div>
      </div>

      <!-- Output Panel -->
      <div class="flex-1 min-w-[300px] w-full lg:w-auto bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <div class="border-b border-slate-100 bg-slate-50 px-6 py-4 flex items-center justify-between">
          <h2 class="text-sm font-bold text-slate-700 flex items-center gap-2">
            <MonitorPlay size={18} class="text-slate-400" /> Output Preview
          </h2>
          <div class="flex items-center gap-2">
             <button class="p-2 text-slate-500 hover:bg-slate-200 rounded-lg transition-colors hover:text-slate-900" title="Copy to clipboard"><Copy size={18} /></button>
          </div>
        </div>
        
        <div class="flex-1 p-6 sm:p-10 overflow-y-auto bg-slate-50/50">
          {#if generating}
            <div class="h-full flex flex-col items-center justify-center text-center space-y-4 animate-pulse">
              <div class="w-16 h-16 bg-violet-100 text-violet-500 rounded-2xl flex items-center justify-center">
                <Sparkles size={32} />
              </div>
              <div class="space-y-1">
                <p class="text-sm font-bold text-slate-600">Synthesizing role requirements...</p>
                <p class="text-xs font-semibold text-slate-400">Tuning inclusiveness and psychological impact.</p>
              </div>
            </div>
          {:else if generatedData}
            <article class="prose prose-slate prose-h2:text-slate-800 prose-h2:font-black prose-h3:text-slate-800 prose-h3:font-extrabold prose-p:text-slate-600 prose-p:font-medium max-w-none prose-ul:font-medium prose-ul:text-slate-600">
              <!-- Simple parsing for mock purposes -->
              {#each generatedData.split('\n') as line}
                {#if line.startsWith('### ')}
                  <h3 class="mt-6 mb-3">{line.replace('### ', '')}</h3>
                {:else if line.startsWith('## ')}
                  <h2 class="mt-8 mb-4 text-2xl">{line.replace('## ', '')}</h2>
                {:else if line.startsWith('- ')}
                  <ul class="my-1"><li class="ml-4 list-disc">{line.replace('- ', '')}</li></ul>
                {:else if line.trim() === ''}
                  <br/>
                {:else}
                  <p class="mb-4">{line.replace(/\*\*/g, '')}</p>
                {/if}
              {/each}
            </article>
            
            <div class="mt-12 pt-6 border-t border-slate-200 flex justify-end">
               <button class="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5">
                  <Send size={18} /> Publish to Job Board
               </button>
            </div>
          {:else}
            <div class="h-full flex flex-col items-center justify-center text-center space-y-3 opacity-60">
              <Building size={48} class="text-slate-300 mx-auto" />
              <p class="text-sm font-bold text-slate-500 max-w-[250px]">Adjust the parameters on the left and hit generate to construct a highly compelling job post using AI.</p>
            </div>
          {/if}
        </div>
      </div>
      
    </div>
  </div>
</div>
