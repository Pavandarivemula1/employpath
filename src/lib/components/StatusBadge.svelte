<script lang="ts">
  interface Props { 
    status: string;
    label?: string;
    popup?: boolean;
  }
  let { status, label, popup }: Props = $props();

  const styles: Record<string, string> = {
    'Active':        'bg-white text-slate-700 ring-1 ring-inset ring-slate-300',
    'Hired':         'bg-white text-slate-700 ring-1 ring-inset ring-slate-300',
    'Approved':      'bg-white text-slate-700 ring-1 ring-inset ring-slate-300',
    'Completed':     'bg-white text-slate-700 ring-1 ring-inset ring-slate-300',
    'Paid':          'bg-white text-slate-700 ring-1 ring-inset ring-slate-300',
    'Present':       'bg-white text-slate-700 ring-1 ring-inset ring-slate-300',
    'Interviewing':  'bg-white text-slate-600 ring-1 ring-inset ring-slate-200',
    'Screening':     'bg-white text-slate-600 ring-1 ring-inset ring-slate-200',
    'In Progress':   'bg-white text-slate-600 ring-1 ring-inset ring-slate-200',
    'Under Review':  'bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-200',
    'Pending':       'bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-200',
    'Applied':       'bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-200',
    'Processing':    'bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-200',
    'Rejected':      'bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-200 line-through',
    'Terminated':    'bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-200',
    'Overdue':       'bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-200',
    'Absent':        'bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-200',
    'Offer Sent':    'bg-white text-slate-700 ring-1 ring-inset ring-slate-300',
    'On Leave':      'bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-200',
    'Remote':        'bg-white text-slate-700 ring-1 ring-inset ring-slate-300',
    'Contract':      'bg-white text-slate-700 ring-1 ring-inset ring-slate-300',
    'Full-time':     'bg-white text-slate-700 ring-1 ring-inset ring-slate-300',
  };

  let cls = $derived(styles[status] ?? 'bg-white text-slate-600 ring-1 ring-inset ring-slate-200');
</script>

<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold {cls}">
  {label || status}
</span>
