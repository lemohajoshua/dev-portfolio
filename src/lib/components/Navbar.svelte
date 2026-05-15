<script>
  import ThemeToggle from './ThemeToggle.svelte';
</script>

<nav class="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50">
  <div class="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
    <a href="/" class="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">JD</a>
    <div class="hidden md:flex gap-8">
      <a href="#projects" class="hover:text-purple-600 transition">Projects</a>
      <a href="#terminal" class="hover:text-purple-600 transition">Terminal</a>
      <a href="#contact" class="hover:text-purple-600 transition">Contact</a>
    </div>
    <ThemeToggle />
  </div>
</nav>