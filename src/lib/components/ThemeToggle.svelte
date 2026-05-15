<script>
  import { isDark } from '$lib/stores/theme';
</script>

<button
  onclick={() => $isDark = !$isDark}
  class="p-2 rounded-full bg-gray-200 dark:bg-gray-800 transition"
  aria-label="Toggle dark mode"
>
  {$isDark ? '☀️' : '🌙'}
</button>