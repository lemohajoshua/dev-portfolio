<script>
  import { projects } from '$lib/data/projects';
  import { fly } from 'svelte/transition';
</script>

<section id="projects" class="py-20 px-4 bg-gray-50 dark:bg-gray-800/50">
  <h2 class="text-4xl font-bold text-center mb-12">Featured Projects</h2>
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {#each projects as project, idx}
      <div
        transition:fly={{ y: 20, duration: 400, delay: idx * 100 }}
        class="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
      >
        <img src={project.image} alt={project.title} class="w-full h-48 object-cover" />
        <div class="p-6">
          <h3 class="text-xl font-bold">{project.title}</h3>
          <p class="text-gray-600 dark:text-gray-400 mt-2">{project.description}</p>
          <div class="flex flex-wrap gap-2 mt-4">
            {#each project.tech as tech}
              <span class="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 rounded-full">{tech}</span>
            {/each}
          </div>
          <div class="flex gap-4 mt-6">
            <a href={project.demo} target="_blank" class="text-purple-600 hover:underline">Live Demo</a>
            <a href={project.repo} target="_blank" class="text-gray-600 dark:text-gray-400 hover:underline">GitHub</a>
          </div>
        </div>
      </div>
    {/each}
  </div>
</section>