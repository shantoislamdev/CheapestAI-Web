import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  Database, 
  Code2, 
  Copy, 
  CheckCircle2,
  ArrowRight,
  Cpu
} from 'lucide-react';

const MODELS = [
  "Qwen3 Max", "GLM 5", "Qwen Coder Plus 1M", "Kimi K2.5", 
  "Perplexity Sonar Reasoning", "DeepSeek V3.2", "MiniMax M2.5", 
  "NVIDIA Nemotron 3 Super", "Qwen3 VL Plus", "GPT-5 Mini"
];

const PRICING_DATA = [
  { model: "DeepSeek V3.2", official: { in: "$0.14", out: "$0.28" }, ours: { in: "$0.07", out: "$0.14" }, savings: "50%" },
  { model: "Qwen3 Max", official: { in: "$1.20", out: "$2.40" }, ours: { in: "$0.60", out: "$1.20" }, savings: "50%" },
  { model: "Perplexity Sonar Reasoning", official: { in: "$1.00", out: "$2.00" }, ours: { in: "$0.65", out: "$1.30" }, savings: "35%" },
  { model: "Kimi K2.5", official: { in: "$0.80", out: "$1.60" }, ours: { in: "$0.40", out: "$0.80" }, savings: "50%" },
  { model: "Qwen Coder Plus 1M", official: { in: "$2.00", out: "$4.00" }, ours: { in: "$1.10", out: "$2.20" }, savings: "45%" },
];

const FREE_MODELS = [
  { name: "MiniMax M2.5", type: "General Purpose" },
  { name: "GLM 5", type: "Advanced Reasoning" },
  { name: "NVIDIA Nemotron 3 Super", type: "High-Performance" }
];

const HERO_HIGHLIGHTS = [
  { label: "Active models", value: "15+" },
  { label: "Avg savings", value: "50%" },
  { label: "SDK change", value: "1 line" }
];

const HERO_STRIP = [
  { name: "Qwen3 Max", rate: "$0.60 / $1.20", delta: "-50%" },
  { name: "Kimi K2.5", rate: "$0.40 / $0.80", delta: "-50%" },
  { name: "Sonar Reasoning", rate: "$0.65 / $1.30", delta: "-35%" }
];

export default function Home() {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(`import { OpenAI } from "openai";

const client = new OpenAI({
  baseURL: "https://ai.shantoislam.dev/v1",
  apiKey: "cai_your_api_key_here",
});

const response = await client.chat.completions.create({
  model: "deepseek-v3.2",
  messages: [{ role: "user", content: "Hello, world!" }],
});`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-8 pb-16 md:pt-24 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.72fr)] gap-10 lg:gap-12 items-start">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl"
            >
              <h1 className="font-mono text-4xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 md:mb-8">
                FLAGSHIP AI MODELS <br />
                <span className="text-accent text-glow">
                  AT 50% THE COST
                </span>
              </h1>
              
              <p className="text-lg md:text-2xl text-text-muted max-w-2xl mb-8 md:mb-10 leading-relaxed font-sans">
                Access 15+ Flagship AI models including Qwen, GLM, Kimi, Deepseek and Perplexity at up to <strong className="text-accent font-mono font-normal">50% lower</strong> than official rates.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <button className="bg-primary text-primary-text px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-mono font-bold rounded-full hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group w-full sm:w-auto">
                  Start Building
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <Link to="/docs" className="border border-border bg-transparent px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-mono font-bold rounded-full hover:bg-surface transition-colors flex items-center justify-center gap-2 w-full sm:w-auto">
                  View Documentation
                </Link>
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="hero-panel border border-border/80 bg-surface/70 rounded-[2rem] p-4 md:p-5 lg:mt-8"
            >
              <div className="hero-panel__glow" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.24em] text-text-muted font-mono mb-2">Quick Snapshot</p>
                    <h2 className="font-mono text-lg md:text-xl text-text-main">Why teams switch</h2>
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_14px_rgba(201,167,108,0.55)]" />
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  {HERO_HIGHLIGHTS.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-border/70 bg-background/45 px-3 py-3">
                      <div className="font-mono text-lg md:text-xl text-text-main">{item.value}</div>
                      <div className="text-[0.65rem] uppercase tracking-[0.18em] text-text-muted mt-2">{item.label}</div>
                    </div>
                  ))}
                </div>

                <div className="rounded-[1.5rem] border border-border/70 bg-background/55 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-border/70">
                    <span className="text-[0.68rem] uppercase tracking-[0.22em] text-text-muted font-mono">Example rates</span>
                    <span className="text-[0.68rem] uppercase tracking-[0.18em] text-accent font-mono">Live pricing</span>
                  </div>
                  <div className="divide-y divide-border/70">
                    {HERO_STRIP.map((item) => (
                      <div key={item.name} className="flex items-center justify-between gap-4 px-4 py-3">
                        <div>
                          <div className="font-mono text-sm text-text-main">{item.name}</div>
                          <div className="text-xs text-text-muted mt-1">{item.rate}</div>
                        </div>
                        <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">
                          {item.delta}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="border-y border-border bg-surface overflow-hidden py-4">
        <div className="animate-marquee flex gap-8 items-center">
          {[...MODELS, ...MODELS].map((model, i) => (
            <div key={i} className="flex items-center gap-8 shrink-0">
              <span className="font-mono text-sm text-text-muted uppercase tracking-wider">{model}</span>
              <span className="text-accent/30">/</span>
            </div>
          ))}
        </div>
      </section>

      {/* Value Props */}
      <section className="py-16 md:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="mb-8 md:mb-10">
            <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">Platform Advantages</h2>
            <p className="text-text-muted text-sm font-sans">Why developers choose Cheapest AI for their infrastructure</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-5 md:p-6 border border-border bg-surface rounded-2xl flex flex-col group hover:border-border/80 transition-colors"
            >
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="text-sm text-text-muted font-sans">Pricing</span>
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
              </div>
              <h3 className="font-mono text-3xl md:text-4xl font-bold text-text-main mb-2 md:mb-3">50% Less</h3>
              <p className="text-sm text-text-muted font-sans leading-relaxed">
                We aggregate volume to offer prices up to 50% lower than official provider rates. Same models, fraction of the cost.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-5 md:p-6 border border-border bg-surface rounded-2xl flex flex-col group hover:border-border/80 transition-colors"
            >
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="text-sm text-text-muted font-sans">Integration</span>
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-accent" />
                </div>
              </div>
              <h3 className="font-mono text-3xl md:text-4xl font-bold text-text-main mb-2 md:mb-3">Drop-in</h3>
              <p className="text-sm text-text-muted font-sans leading-relaxed">
                Fully compatible with the OpenAI SDK. Just change your base URL and API key. No code rewrites required.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-5 md:p-6 border border-border bg-surface rounded-2xl flex flex-col group hover:border-border/80 transition-colors"
            >
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <span className="text-sm text-text-muted font-sans">Selection</span>
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Database className="w-5 h-5 text-accent" />
                </div>
              </div>
              <h3 className="font-mono text-3xl md:text-4xl font-bold text-text-main mb-2 md:mb-3">15+ Models</h3>
              <p className="text-sm text-text-muted font-sans leading-relaxed">
                Access Qwen, DeepSeek, GLM, Kimi, and Perplexity through a single, unified gateway. Switch models instantly.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Data Grid */}
      <section id="pricing" className="py-16 md:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-10 gap-4 md:gap-6">
            <div>
              <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">Radical Pricing</h2>
              <p className="text-text-muted text-sm font-sans">
                Compare our rates per 1M tokens (input / output).
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
               <button className="w-full md:w-auto px-4 py-2 md:px-6 md:py-2.5 rounded-full bg-primary text-primary-text text-sm font-mono font-bold hover:opacity-90 transition-opacity">View All</button>
            </div>
          </div>

          <div className="border border-border rounded-2xl overflow-hidden bg-surface p-2 shadow-xl">
            <div className="border border-border/50 rounded-xl overflow-hidden">
              <div className="data-row data-header hidden md:grid bg-background/50">
                <div>Model</div>
                <div>Official (In/Out)</div>
                <div className="text-accent">Cheapest AI (In/Out)</div>
                <div className="text-right">Savings</div>
              </div>
              
              {PRICING_DATA.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="data-row flex flex-col md:grid hover:bg-background/50"
                >
                  <div className="data-cell font-mono font-bold border-b md:border-b-0 border-border/50 md:border-transparent">
                    <Cpu className="w-4 h-4 mr-3 text-text-muted hidden md:block" />
                    {item.model}
                  </div>
                  <div className="data-cell font-mono text-sm text-text-muted border-b md:border-b-0 border-border/50 md:border-transparent justify-between md:justify-start">
                    <span className="md:hidden text-xs uppercase tracking-wider">Official:</span>
                    <div className="flex items-center gap-1">
                      <span className="line-through opacity-50">{item.official.in}</span>
                      <span className="opacity-30">/</span>
                      <span className="line-through opacity-50">{item.official.out}</span>
                    </div>
                  </div>
                  <div className="data-cell font-mono text-sm text-accent font-bold border-b md:border-b-0 border-border/50 md:border-transparent justify-between md:justify-start">
                    <span className="md:hidden text-xs uppercase tracking-wider text-text-muted">Ours:</span>
                    <div className="flex items-center gap-1">
                      <span>{item.ours.in}</span>
                      <span className="opacity-30">/</span>
                      <span>{item.ours.out}</span>
                    </div>
                  </div>
                  <div className="data-cell justify-between md:justify-end">
                    <span className="md:hidden font-mono text-xs uppercase tracking-wider text-text-muted">Savings:</span>
                    <span className="inline-block px-2 py-1 bg-accent/10 text-accent text-xs font-mono rounded-full border border-accent/20">
                      -{item.savings}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Free Tier Section */}
      <section className="py-16 md:py-24 border-b border-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="mb-8 md:mb-10">
            <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">Zero Cost. Full Power.</h2>
            <p className="text-text-muted text-sm font-sans">
              Test models in our playground for free. Use them via API at absolutely no cost.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {FREE_MODELS.map((model, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 md:p-6 border border-border bg-surface rounded-2xl flex flex-col group hover:border-border/80 transition-colors"
              >
                <div className="flex justify-between items-start mb-4 md:mb-6">
                  <span className="text-sm text-text-muted font-sans">{model.type}</span>
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-accent" />
                  </div>
                </div>
                <h3 className="font-mono text-2xl md:text-3xl font-bold text-text-main mb-2 md:mb-3">{model.name}</h3>
                <p className="text-sm text-text-muted font-sans leading-relaxed">
                  $0.00 / 1M tokens
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Integration */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">Two Lines of Code</h2>
              <p className="text-text-muted text-sm font-sans mb-6 md:mb-8">
                Cheapest AI provides a fully OpenAI-compatible endpoint. You don't need to learn a new SDK or rewrite your application logic.
              </p>
              
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                {[
                  "100% OpenAI API compatibility",
                  "Streaming support out of the box",
                  "Function calling & JSON mode supported",
                  "Unified billing across all 15+ models"
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs md:text-sm font-sans text-text-muted">
                    <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-accent shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link to="/docs" className="inline-block bg-primary text-primary-text px-6 py-3 text-sm font-mono font-bold rounded-full hover:opacity-90 transition-opacity w-full sm:w-auto text-center">
                Read the Docs
              </Link>
            </div>

            <div className="border border-border rounded-2xl bg-surface p-2 shadow-2xl mt-8 lg:mt-0">
              <div className="border border-border/50 rounded-xl bg-inset overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-surface/50">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-border" />
                    <div className="w-3 h-3 rounded-full bg-border" />
                    <div className="w-3 h-3 rounded-full bg-border" />
                  </div>
                  <div className="text-xs font-mono text-text-muted">app.ts</div>
                  <button 
                    onClick={copyCode}
                    className="text-text-muted hover:text-text-main transition-colors"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="p-4 md:p-6 overflow-x-auto no-scrollbar">
                  <pre className="font-mono text-xs md:text-sm leading-relaxed">
                    <code className="text-[#C9A76C]">import</code> <span className="text-text-main">{'{'} OpenAI {'}'}</span> <code className="text-[#C9A76C]">from</code> <span className="text-[#908E86]">"openai"</span>;<br/><br/>
                    <code className="text-[#C9A76C]">const</code> <span className="text-text-main">client</span> <span className="text-text-main">=</span> <code className="text-[#C9A76C]">new</code> <span className="text-text-main">OpenAI</span><span className="text-text-main">({'{'}</span><br/>
                    <span className="text-text-main">  baseURL:</span> <span className="text-[#908E86]">"https://ai.shantoislam.dev/v1"</span>,<br/>
                    <span className="text-text-main">  apiKey:</span> <span className="text-[#908E86]">"cai_your_api_key_here"</span>,<br/>
                    <span className="text-text-main">{'}'});</span><br/><br/>
                    <code className="text-[#C9A76C]">const</code> <span className="text-text-main">response</span> <span className="text-text-main">=</span> <code className="text-[#C9A76C]">await</code> <span className="text-text-main">client.chat.completions.</span><span className="text-text-main">create</span><span className="text-text-main">({'{'}</span><br/>
                    <span className="text-text-main">  model:</span> <span className="text-[#908E86]">"deepseek-v3.2"</span>,<br/>
                    <span className="text-text-main">  messages: [{'{'} role:</span> <span className="text-[#908E86]">"user"</span><span className="text-text-main">, content:</span> <span className="text-[#908E86]">"Hello, world!"</span> <span className="text-text-main">{'}'}],</span><br/>
                    <span className="text-text-main">{'}'});</span>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
