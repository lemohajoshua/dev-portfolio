<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';

  let input = '';
  let output = [];
  let terminalRef;
  let inputRef;

  const commands = {
    about: '👨‍💻 John Doe – Frontend Engineer with 5+ years of experience in Svelte, React, and WebGL.',
    projects: '📂 Check out my projects in the "Projects" section above.',
    contact: '📧 Email: hello@example.com | GitHub: /yourusername | LinkedIn: /in/yourusername',
    clear: () => { output = []; return ''; },
    help: 'Available commands: about, projects, contact, clear, help'
  };

  function runCommand() {
    let cmd = input.trim().toLowerCase();
    let response;
    if (cmd === 'clear') {
      output = [];
    } else if (commands[cmd]) {
      response = typeof commands[cmd] === 'function' ? commands[cmd]() : commands[cmd];
      output = [...output, `> ${input}`, response];
    } else {
      output = [...output, `> ${input}`, `Command not found: ${cmd}. Type 'help' for commands.`];
    }
    input = '';
    setTimeout(() => inputRef?.focus(), 10);
  }

  onMount(() => {
    gsap.fromTo(terminalRef, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.5 });
    inputRef.focus();
  });
</script>

<section id="terminal" class="py-20 px-4">
  <div class="max-w-2xl mx-auto">
    <h2 class="text-3xl font-bold text-center mb-8">Interactive Terminal</h2>
    <div bind:this={terminalRef} class="bg-black/90 rounded-xl p-5 font-mono text-sm shadow-xl">
      <div class="flex items-center gap-2 mb-3">
        <div class="w-3 h-3 rounded-full bg-red-500"></div>
        <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div class="w-3 h-3 rounded-full bg-green-500"></div>
        <span class="text-gray-400 text-xs">developer@portfolio:~</span>
      </div>
      <div class="space-y-2">
        {#each output as line}
          <div class="text-green-400">{line}</div>
        {/each}
        <div class="flex gap-2">
          <span class="text-green-400">$</span>
          <input
            bind:this={inputRef}
            bind:value={input}
            onkeydown={(e) => e.key === 'Enter' && runCommand()}
            class="flex-1 bg-transparent outline-none text-white"
            type="text"
            autofocus
          />
        </div>
      </div>
    </div>
  </div>
</section>