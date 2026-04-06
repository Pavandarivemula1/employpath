<script lang="ts">
  import StatusBadge from './StatusBadge.svelte';

  interface Column {
    key: string;
    label: string;
    type?: 'text' | 'badge' | 'date' | 'number';
  }

  interface Props {
    columns: Column[];
    rows: Record<string, any>[];
    emptyText?: string;
  }
  let { columns, rows, emptyText = 'No records found.' }: Props = $props();
</script>

<div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
  <table class="w-full text-sm">
    <thead>
      <tr class="border-b border-slate-100 bg-slate-50">
        {#each columns as col}
          <th class="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">
            {col.label}
          </th>
        {/each}
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-100">
      {#if rows.length === 0}
        <tr>
          <td colspan={columns.length} class="px-5 py-10 text-center text-slate-400 text-sm">
            {emptyText}
          </td>
        </tr>
      {:else}
        {#each rows as row}
          <tr class="hover:bg-slate-50 transition-colors duration-150 group">
            {#each columns as col}
              <td class="px-5 py-3.5 whitespace-nowrap text-slate-700">
                {#if col.type === 'badge'}
                  <StatusBadge status={row[col.key]} />
                {:else if col.type === 'date'}
                  <span class="text-slate-500">{row[col.key]}</span>
                {:else if col.type === 'number'}
                  <span class="font-semibold text-slate-800">{row[col.key]}</span>
                {:else}
                  {row[col.key]}
                {/if}
              </td>
            {/each}
          </tr>
        {/each}
      {/if}
    </tbody>
  </table>
</div>
