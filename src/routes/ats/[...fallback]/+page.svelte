<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { Hammer } from 'lucide-svelte';
  import { page } from '$app/stores';
  
  let routeName = $derived($page.url.pathname.split('/').pop() || 'Module');
  
  function capitalizeFirstLetter(string: string) {
    return string.charAt(0).toUpperCase() + string.slice(1).replace('-', ' ');
  }
</script>

<PageHeader 
  title="{capitalizeFirstLetter(routeName)} (Under Construction)" 
  subtitle="This specific ATS module from your spec is next in the deployment queue."
  icon={Hammer}
/>

<div class="p-8 max-w-7xl mx-auto flex items-center justify-center min-h-[400px]">
  <div class="text-center">
    <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-200">
      <Hammer size={32} class="text-slate-400" />
    </div>
    <h3 class="text-xl font-bold text-slate-800 mb-2">Module Not Yet scaffolded</h3>
    <p class="text-slate-500 max-w-md mx-auto">Click back to the Dashboard or prompt the system to scaffold out the structure for this specific feature set.</p>
  </div>
</div>
