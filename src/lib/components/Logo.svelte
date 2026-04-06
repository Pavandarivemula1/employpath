<script lang="ts">
  type Size = 'sm' | 'md' | 'lg' | 'xl';
  let { size = 'md' }: { size?: Size } = $props();

  const cfg: Record<Size, { word: string; sub: string | null }> = {
    sm: { word: '14px', sub: null  },
    md: { word: '18px', sub: null  },
    lg: { word: '22px', sub: '8px' },
    xl: { word: '28px', sub: '9px' },
  };
  let c = $derived(cfg[size]);
</script>

<svelte:head>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;800&display=swap" rel="stylesheet">
</svelte:head>

<span style="display:inline-flex;flex-direction:column;gap:0;line-height:1;user-select:none;text-decoration:none;">
  <span style="font-family:'Plus Jakarta Sans','DM Sans',sans-serif;font-weight:800;font-size:{c.word};letter-spacing:-0.035em;color:#0d0f12;line-height:1;">
    Employ<span style="color:#2563eb;">Path</span>
  </span>
  {#if c.sub}
    <span style="font-family:'Plus Jakarta Sans','DM Sans',sans-serif;font-size:{c.sub};font-weight:500;letter-spacing:0.09em;text-transform:uppercase;color:#94a3b8;margin-top:3px;line-height:1;">
      Workforce Intelligence
    </span>
  {/if}
</span>
