// data/article-dozeno-ai-platform.js
// Product Spotlight & Architecture Guide: DOZENO (https://dozeno.joelxorbit.in/) for JoelX Orbit

const authorJoel = {
  name: "Joel Roys",
  role: "Lead Architect & Security Engineer, JoelX Orbit",
  avatar: "/joelx.png"
};

const dozenoProductArticle = {
  id: "dozeno-autonomous-ai-email-social-multi-llm-platform-guide",
  slug: "dozeno-autonomous-ai-email-social-multi-llm-platform-guide",
  title: "Meet DOZENO: The Autonomous AI Email, Social Media & Multi-LLM Failover API Platform by JoelX Orbit",
  category: "Artificial Intelligence",
  icon: "smart_toy",
  gradient: "from-blue-500/20 via-amber-500/10 to-transparent",
  tagColor: "text-[#f9c591] bg-[#f9c591]/10 border-[#f9c591]/30",
  featured: true,
  date: "December 23, 2026",
  readTime: "12 min read",
  author: authorJoel,
  coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  imageAlt: "DOZENO autonomous AI email, LinkedIn, Instagram scheduler and multi-LLM failover API platform",
  imageSource: "https://unsplash.com",
  imageLicense: "Unsplash License",
  primaryKeyword: "DOZENO AI Automation Platform",
  secondaryKeywords: [
    "DOZENO",
    "dozeno.joelxorbit.in",
    "multi-LLM failover router",
    "unified chatbot API key",
    "Gmail SMTP AI email scheduler",
    "LinkedIn and Instagram AI automation",
    "AES-256-GCM encrypted API key vault"
  ],
  searchIntent: "commercial",
  excerpt: "Introducing DOZENO (dozeno.joelxorbit.in), an autonomous AI automation SaaS platform built to schedule daily AI email briefings via Gmail SMTP, auto-publish LinkedIn & Instagram posts, and route chatbots through a unified API key with multi-LLM failover across Gemini, OpenRouter, Groq, OpenAI, and Anthropic.",
  tags: [
    "DOZENO AI Automation Platform",
    "DOZENO",
    "Multi-LLM Failover",
    "AI Chatbot API",
    "Gmail SMTP Automation",
    "LinkedIn AI Scheduler",
    "Instagram Graph API",
    "JoelX Orbit Products"
  ],
  content: `
    <!-- Executive Overview -->
    <section class="mb-12">
      <div class="text-xl text-gray-200 leading-relaxed mb-6 font-medium border-l-4 border-[#f9c591] pl-5 italic bg-white/[0.02] py-4 rounded-r-xl">
        Modern startups, creators, and engineering teams rely on AI every day&mdash;yet stitching together cron servers, Gmail SMTP mailers, LinkedIn/Instagram schedulers, and brittle single-vendor LLM keys quickly becomes fragile. Today we are excited to spotlight <a href="https://dozeno.joelxorbit.in/" target="_blank" rel="noopener noreferrer" class="text-[#f9c591] underline font-bold">DOZENO</a> (<strong>dozeno.joelxorbit.in</strong>), an autonomous AI automation SaaS platform built to unify scheduled email intelligence, social publishing, and resilient multi-LLM API routing in one workspace.
      </div>

      <p class="text-gray-300 leading-relaxed mb-6">
        Built with a serverless-first mindset, <strong>DOZENO</strong> removes the operational friction of running dedicated workers or worrying about an LLM provider hitting rate limits mid-request. Whether you want daily automated AI research briefings in your inbox, consistent LinkedIn &amp; Instagram publishing, or a single drop-in chatbot endpoint backed by 10+ AI providers, DOZENO handles orchestration and automatic failover out of the box.
      </p>

      <!-- Snapshot Metrics -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 my-8">
        <div class="p-5 rounded-xl bg-[#131313] border border-white/10 hover:border-[#f9c591]/30 transition-all">
          <span class="text-xs font-mono text-[#f9c591] block mb-1">Unified Gateway</span>
          <h4 class="text-white font-bold text-xl">10+ AI Providers</h4>
          <p class="text-gray-400 text-xs mt-1">OpenRouter, Gemini, Groq, OpenAI, Anthropic, Mistral, Cerebras, NVIDIA NIM, Cohere &amp; Hugging Face.</p>
        </div>
        <div class="p-5 rounded-xl bg-[#131313] border border-white/10 hover:border-[#f9c591]/30 transition-all">
          <span class="text-xs font-mono text-emerald-400 block mb-1">Email &amp; Social</span>
          <h4 class="text-white font-bold text-xl">Autonomous Runs</h4>
          <p class="text-gray-400 text-xs mt-1">Gmail SMTP daily AI briefings plus scheduled LinkedIn &amp; Instagram Graph API publishing.</p>
        </div>
        <div class="p-5 rounded-xl bg-[#131313] border border-white/10 hover:border-[#f9c591]/30 transition-all">
          <span class="text-xs font-mono text-cyan-400 block mb-1">Credential Security</span>
          <h4 class="text-white font-bold text-xl">AES-256-GCM</h4>
          <p class="text-gray-400 text-xs mt-1">API keys &amp; Gmail App Passwords encrypted with unique initialization vectors (IVs).</p>
        </div>
        <div class="p-5 rounded-xl bg-[#131313] border border-white/10 hover:border-[#f9c591]/30 transition-all">
          <span class="text-xs font-mono text-amber-400 block mb-1">Starting Cost</span>
          <h4 class="text-white font-bold text-xl">$0 / Free Tier</h4>
          <p class="text-gray-400 text-xs mt-1">Works seamlessly with Vercel serverless cron or free external triggers.</p>
        </div>
      </div>
    </section>

    <!-- Section 1: Four Core Pillars of DOZENO -->
    <section class="mb-14">
      <div class="flex items-center gap-3 mb-6">
        <span class="w-10 h-10 rounded-xl bg-[#f9c591]/10 text-[#f9c591] font-label font-bold text-lg flex items-center justify-center border border-[#f9c591]/20">01</span>
        <h2 class="text-3xl font-headline italic text-white">What DOZENO Automates End-to-End</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div class="p-6 rounded-2xl bg-[#131313] border border-white/5 space-y-2">
          <span class="text-xs font-mono text-[#f9c591]">01 &bull; Email Automation</span>
          <h3 class="text-xl font-bold text-white">Scheduled AI Briefings via Gmail SMTP</h3>
          <p class="text-gray-300 text-sm leading-relaxed">
            Configure custom AI prompts, schedule recurring delivery slots, specify any target Receiver Mail ID, and let DOZENO generate responsive HTML briefings sent directly through Gmail SMTP. Each task card includes an instant <strong>Run Now</strong> button to preview and verify output immediately.
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-[#131313] border border-white/5 space-y-2">
          <span class="text-xs font-mono text-cyan-400">02 &bull; Unified API Router</span>
          <h3 class="text-xl font-bold text-white">Single Chatbot API Key with Multi-LLM Failover</h3>
          <p class="text-gray-300 text-sm leading-relaxed">
            Connect multiple AI provider accounts in priority order and expose one unified API endpoint. If your #1 free-tier or primary provider hits a quota cap or times out, DOZENO automatically fails over to #2, #3, and beyond without dropping visitor requests.
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-[#131313] border border-white/5 space-y-2">
          <span class="text-xs font-mono text-emerald-400">03 &bull; LinkedIn Publishing</span>
          <h3 class="text-xl font-bold text-white">LinkedIn AI Post Generator &amp; Auto-Publisher</h3>
          <p class="text-gray-300 text-sm leading-relaxed">
            Automate daily developer insights, thought leadership updates, and brand announcements on LinkedIn using scheduled time slots, topic prompts, and your priority LLM stack.
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-[#131313] border border-white/5 space-y-2">
          <span class="text-xs font-mono text-purple-400">04 &bull; Instagram Growth</span>
          <h3 class="text-xl font-bold text-white">Instagram AI Content &amp; Media Scheduler</h3>
          <p class="text-gray-300 text-sm leading-relaxed">
            Generate engaging captions, visual concepts, and publish consistently through official Instagram Graph API automation without manual daily posting bottlenecks.
          </p>
        </div>
      </div>
    </section>

    <!-- Section 2: Developer Integration Example -->
    <section class="mb-14">
      <div class="flex items-center gap-3 mb-6">
        <span class="w-10 h-10 rounded-xl bg-[#f9c591]/10 text-[#f9c591] font-label font-bold text-lg flex items-center justify-center border border-[#f9c591]/20">02</span>
        <h2 class="text-3xl font-headline italic text-white">Integrating DOZENO's Unified Chatbot API in Node.js</h2>
      </div>

      <p class="text-gray-300 leading-relaxed mb-4">
        Instead of embedding provider-specific SDKs for OpenAI, Gemini, and Groq throughout your web or mobile backend, DOZENO exposes a clean webhook/REST endpoint at <code>/api/chatbot/chat</code>. In fact, JoelX Orbit's own website assistant <strong>Christy</strong> uses DOZENO's multi-LLM router in production.
      </p>

      <pre class="p-4 rounded-xl bg-[#09090b] border border-white/10 text-[#f9c591] font-mono text-xs sm:text-sm overflow-x-auto mb-6"><code>async function askDozenoChatbot(userMessage) {
  const response = await fetch("https://dozeno.joelxorbit.in/api/chatbot/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      apiKey: process.env.DOZENO_API_KEY,
      authToken: process.env.DOZENO_AUTH_TOKEN,
      systemPrompt: "You are a helpful product specialist introducing our services.",
      message: userMessage
    })
  });

  const data = await response.json();
  // Returns { success: true, reply: "...", provider: "openrouter", fallbackUsed: false }
  return data.reply;
}</code></pre>

      <div class="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 my-6">
        <h4 class="text-emerald-400 font-bold text-sm mb-1">Zero-Downtime Provider Failover</h4>
        <p class="text-gray-300 text-xs leading-relaxed">
          Every API response reports which provider served the reply (<code>openrouter</code>, <code>groq</code>, <code>gemini</code>, <code>cohere</code>, <code>huggingface</code>, etc.), along with <code>fallbackUsed</code> and attempt telemetry&mdash;giving engineering teams full observability without extra orchestration code.
        </p>
      </div>
    </section>

    <!-- Section 3: Architecture & Security Comparison -->
    <section class="mb-14">
      <div class="flex items-center gap-3 mb-6">
        <span class="w-10 h-10 rounded-xl bg-[#f9c591]/10 text-[#f9c591] font-label font-bold text-lg flex items-center justify-center border border-[#f9c591]/20">03</span>
        <h2 class="text-3xl font-headline italic text-white">Why Teams Choose DOZENO Over Custom Cron Scripts</h2>
      </div>

      <div class="overflow-x-auto my-6">
        <table class="w-full text-left text-sm text-gray-300 border border-white/10 rounded-xl overflow-hidden">
          <thead class="bg-white/[0.05] text-white font-label font-bold">
            <tr>
              <th class="p-4 border-b border-white/10">Capability</th>
              <th class="p-4 border-b border-white/10">DOZENO Platform</th>
              <th class="p-4 border-b border-white/10">DIY Scripts</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5 text-xs">
            <tr class="hover:bg-white/[0.02]">
              <td class="p-4 font-bold text-white">Multi-LLM Routing</td>
              <td class="p-4 text-emerald-400">Automatic priority failover across 10+ providers</td>
              <td class="p-4 text-gray-400">Manual SDK &amp; retry logic per provider</td>
            </tr>
            <tr class="hover:bg-white/[0.02]">
              <td class="p-4 font-bold text-white">Secret Storage</td>
              <td class="p-4 text-[#f9c591] font-bold">AES-256-GCM encrypted vault with unique IVs</td>
              <td class="p-4 text-amber-300">Plaintext .env files scattered across servers</td>
            </tr>
            <tr class="hover:bg-white/[0.02]">
              <td class="p-4 font-bold text-white">Scheduling</td>
              <td class="p-4 text-emerald-400">Serverless cron + instant "Run Now" test button</td>
              <td class="p-4 text-gray-400">Requires managing VM crontabs or queues</td>
            </tr>
            <tr class="hover:bg-white/[0.02]">
              <td class="p-4 font-bold text-white">Social &amp; Email</td>
              <td class="p-4 text-emerald-400">Gmail SMTP + LinkedIn + Instagram in one dashboard</td>
              <td class="p-4 text-gray-400">Separate integrations &amp; OAuth refresh bugs</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Section 4: FAQ -->
    <section class="mb-14 border-t border-white/10 pt-10">
      <h3 class="text-2xl font-headline italic text-white mb-6">Frequently Asked Questions: DOZENO Platform</h3>

      <div class="space-y-4">
        <div class="p-5 rounded-xl bg-[#131313] border border-white/5">
          <h4 class="text-white font-bold text-base mb-2">How are API keys and Gmail App Passwords secured in DOZENO?</h4>
          <p class="text-gray-300 text-sm">All sensitive credentials—including third-party LLM keys and Gmail App Passwords—are encrypted at rest using <strong>AES-256-GCM</strong> encryption with unique initialization vectors (IVs).</p>
        </div>

        <div class="p-5 rounded-xl bg-[#131313] border border-white/5">
          <h4 class="text-white font-bold text-base mb-2">Can I run DOZENO automations without paying for expensive worker servers?</h4>
          <p class="text-gray-300 text-sm">Yes. DOZENO is architected for serverless cron execution on Vercel and works seamlessly with free external schedulers such as <code>cron-job.org</code> and GitHub Actions.</p>
        </div>

        <div class="p-5 rounded-xl bg-[#131313] border border-white/5">
          <h4 class="text-white font-bold text-base mb-2">Where can I try DOZENO today?</h4>
          <p class="text-gray-300 text-sm">Visit <a href="https://dozeno.joelxorbit.in/" target="_blank" rel="noopener noreferrer" class="text-[#f9c591] underline">https://dozeno.joelxorbit.in/</a> to configure your LLM connections, test automated email &amp; social pipelines, and generate your unified chatbot API key.</p>
        </div>
      </div>
    </section>

    <!-- CTA Box -->
    <section class="mb-12 border-t border-white/10 pt-8">
      <div class="p-6 rounded-2xl bg-gradient-to-r from-blue-950/40 via-amber-950/20 to-transparent border border-[#f9c591]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 class="text-white font-bold text-lg">Ready to Automate Your AI Workflows with DOZENO?</h4>
          <p class="text-gray-300 text-sm mt-1">Launch autonomous email briefings, social scheduling, and multi-LLM chatbot APIs in minutes.</p>
        </div>
        <div class="flex flex-wrap gap-3 shrink-0">
          <a href="https://dozeno.joelxorbit.in/" target="_blank" rel="noopener noreferrer" class="px-6 py-3 rounded-full bg-[#f9c591] text-[#0e0e0e] font-label font-bold text-sm tracking-wide hover:bg-[#c99668] transition-colors shadow-lg">
            Visit DOZENO
          </a>
          <a href="/quote" class="px-5 py-3 rounded-full border border-white/20 text-white font-label font-semibold text-sm hover:border-[#f9c591] hover:text-[#f9c591] transition-colors">
            Build Custom AI
          </a>
        </div>
      </div>
    </section>
  `
};

module.exports = dozenoProductArticle;
