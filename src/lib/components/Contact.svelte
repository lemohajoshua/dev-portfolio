<script>
  let name = '', email = '', message = '';
  let status = '';

  async function handleSubmit(e) {
    e.preventDefault();
    status = 'sending';
    // Replace with your own endpoint (Formspree, Netlify Forms, etc.)
    const res = await fetch('https://formspree.io/f/your-id', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    });
    if (res.ok) {
      status = 'success';
      name = email = message = '';
    } else {
      status = 'error';
    }
    setTimeout(() => status = '', 3000);
  }
</script>

<section id="contact" class="py-20 px-4 bg-white dark:bg-gray-900">
  <div class="max-w-2xl mx-auto text-center">
    <h2 class="text-4xl font-bold mb-8">Get In Touch</h2>
    <form onsubmit={handleSubmit} class="space-y-6">
      <input
        type="text"
        bind:value={name}
        placeholder="Your Name"
        required
        class="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
      />
      <input
        type="email"
        bind:value={email}
        placeholder="Email Address"
        required
        class="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
      />
      <textarea
        bind:value={message}
        placeholder="Your Message"
        rows="5"
        required
        class="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
      ></textarea>
      <button
        type="submit"
        class="px-8 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition"
      >
        Send Message
      </button>
      {#if status === 'sending'} <p class="text-gray-500">Sending...</p> {/if}
      {#if status === 'success'} <p class="text-green-600">Message sent!</p> {/if}
      {#if status === 'error'} <p class="text-red-600">Error, please try again.</p> {/if}
    </form>
  </div>
</section>