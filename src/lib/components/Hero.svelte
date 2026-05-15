<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';

  let nameRef;
  let ctaRef;

  onMount(() => {
    gsap.fromTo(nameRef,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'back.out(1.2)' }
    );
    gsap.fromTo(ctaRef,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, delay: 0.8, ease: 'elastic.out(1, 0.5)' }
    );
  });
</script>

<section class="min-h-screen flex items-center justify-center relative overflow-hidden">
  <!-- animated background blobs -->
  <div class="absolute inset-0 -z-10">
    <div class="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
    <div class="absolute top-1/3 right-0 w-80 h-80 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-float delay-1000"></div>
  </div>

  <div class="text-center px-4">
    <div bind:this={nameRef}>
      <h1 class="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
        John Doe
      </h1>
      <p class="text-xl md:text-2xl mt-4 text-gray-600 dark:text-gray-300">
        Creative Frontend Engineer & Interaction Designer
      </p>
    </div>
    <div bind:this={ctaRef} class="mt-8 flex flex-wrap gap-4 justify-center">
      <a href="#projects" class="px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition transform hover:scale-105">
        View Projects
      </a>
      <a href="/resume.pdf" download class="px-6 py-3 border-2 border-purple-600 text-purple-600 dark:text-purple-400 rounded-full hover:bg-purple-50 dark:hover:bg-purple-900/20 transition">
        Download Resume
      </a>
    </div>
    <div class="mt-12 flex gap-6 justify-center">
      <a href="https://github.com/yourusername" target="_blank" class="text-2xl hover:text-purple-600 transition">GitHub</a>
      <a href="https://linkedin.com/in/yourusername" target="_blank" class="text-2xl hover:text-purple-600 transition">LinkedIn</a>
      <a href="mailto:hello@example.com" class="text-2xl hover:text-purple-600 transition">Email</a>
    </div>
  </div>
</section>

<style>
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  .delay-1000 {
    animation-delay: 1s;
  }
</style>