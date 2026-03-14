import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, CheckCircle2, Terminal, Code2 } from 'lucide-react';

export default function Docs() {
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStates({ ...copiedStates, [id]: true });
    setTimeout(() => {
      setCopiedStates({ ...copiedStates, [id]: false });
    }, 2000);
  };

  const highlightCode = (code: string, language: string) => {
    const lines = code.split('\n');
    
    return lines.map((line, i) => {
      let formattedLine: React.ReactNode[] = [];
      
      if (language === 'json') {
        const regex = /("[^"]*"\s*:)|("[^"]*")|(\btrue\b|\bfalse\b|\bnull\b|-?\d+(?:\.\d+)?)/g;
        let lastIndex = 0;
        let match;
        let j = 0;
        
        while ((match = regex.exec(line)) !== null) {
          if (match.index > lastIndex) {
            formattedLine.push(<span key={`text-${j++}`}>{line.substring(lastIndex, match.index)}</span>);
          }
          if (match[1]) {
            formattedLine.push(<span key={`key-${j++}`} className="text-text-main">{match[1]}</span>);
          } else if (match[2]) {
            formattedLine.push(<span key={`str-${j++}`} className="text-[#908E86]">{match[2]}</span>);
          } else if (match[3]) {
            formattedLine.push(<span key={`num-${j++}`} className="text-[#C9A76C]">{match[3]}</span>);
          }
          lastIndex = regex.lastIndex;
        }
        if (lastIndex < line.length) {
          formattedLine.push(<span key={`text-${j++}`}>{line.substring(lastIndex)}</span>);
        }
      } else {
        const regex = /("[^"]*"|'[^']*')|(\b(?:import|from|const|new|await|curl|Authorization|Bearer|console|log)\b|-[Hd]\b)/g;
        let lastIndex = 0;
        let match;
        let j = 0;
        
        while ((match = regex.exec(line)) !== null) {
          if (match.index > lastIndex) {
            formattedLine.push(<span key={`text-${j++}`}>{line.substring(lastIndex, match.index)}</span>);
          }
          if (match[1]) {
            formattedLine.push(<span key={`str-${j++}`} className="text-[#908E86]">{match[1]}</span>);
          } else if (match[2]) {
            formattedLine.push(<span key={`kw-${j++}`} className="text-[#C9A76C]">{match[2]}</span>);
          }
          lastIndex = regex.lastIndex;
        }
        if (lastIndex < line.length) {
          formattedLine.push(<span key={`text-${j++}`}>{line.substring(lastIndex)}</span>);
        }
      }
      
      return <div key={i} className="min-h-[1.5em]">{formattedLine.length > 0 ? formattedLine : line}</div>;
    });
  };

  const CodeBlock = ({ code, language, id, filename }: { code: string, language: string, id: string, filename?: string }) => {
    const displayFilename = filename || (language === 'javascript' ? 'app.ts' : language === 'bash' ? 'request.sh' : language === 'json' ? 'response.json' : language);
    return (
      <div className="border border-border rounded-2xl bg-surface p-2 shadow-xl my-6">
        <div className="border border-border/50 rounded-xl bg-inset overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-surface/50">
            <div className="flex gap-4 items-center">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-border" />
                <div className="w-3 h-3 rounded-full bg-border" />
                <div className="w-3 h-3 rounded-full bg-border" />
              </div>
              <div className="text-xs font-mono text-text-muted">{displayFilename}</div>
            </div>
            <button 
              onClick={() => copyToClipboard(code, id)}
              className="text-text-muted hover:text-text-main transition-colors"
              title="Copy code"
            >
              {copiedStates[id] ? <CheckCircle2 className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="p-4 md:p-6 overflow-x-auto no-scrollbar">
            <pre className="font-mono text-xs md:text-sm leading-relaxed text-text-main">
              <code>{highlightCode(code, language)}</code>
            </pre>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 flex flex-col md:flex-row gap-8 lg:gap-12">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="sticky top-24">
          <h3 className="font-mono font-bold text-lg mb-4 text-text-main">API Reference</h3>
          <nav className="space-y-1">
            <a href="#authentication" className="block px-3 py-2 text-sm font-sans text-text-muted hover:text-text-main hover:bg-surface rounded-lg transition-colors">
              Authentication
            </a>
            <a href="#base-url" className="block px-3 py-2 text-sm font-sans text-text-muted hover:text-text-main hover:bg-surface rounded-lg transition-colors">
              Base URL
            </a>
            <div className="pt-4 pb-2">
              <h4 className="px-3 text-xs font-mono font-bold text-text-muted uppercase tracking-wider">Endpoints</h4>
            </div>
            <a href="#chat-completions" className="block px-3 py-2 text-sm font-sans text-text-muted hover:text-text-main hover:bg-surface rounded-lg transition-colors">
              Chat Completions
            </a>
            <a href="#models" className="block px-3 py-2 text-sm font-sans text-text-muted hover:text-text-main hover:bg-surface rounded-lg transition-colors">
              Models
            </a>
          </nav>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 min-w-0">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose prose-invert max-w-none"
        >
          <h1 className="font-mono text-3xl md:text-5xl font-bold mb-4">Documentation</h1>
          <p className="text-lg text-text-muted font-sans mb-12">
            Cheapest AI provides a REST API that is fully compatible with the OpenAI API specification. 
            You can use the official OpenAI SDKs for Python, Node.js, and other languages by simply changing the base URL and API key.
          </p>

          <section id="authentication" className="mb-16 scroll-mt-24">
            <h2 className="font-mono text-2xl font-bold mb-4 border-b border-border pb-2">Authentication</h2>
            <p className="text-text-muted font-sans mb-4">
              The Cheapest AI API uses API keys for authentication. Visit your dashboard to retrieve the API key you'll use in your requests.
            </p>
            <p className="text-text-muted font-sans mb-4">
              Remember that your API key is a secret! Do not share it with others or expose it in any client-side code (browsers, apps). Production requests must be routed through your own backend server where your API key can be securely loaded from an environment variable or key management service.
            </p>
            <p className="text-text-muted font-sans mb-4">
              All API requests should include your API key in an Authorization HTTP header as follows:
            </p>
            <CodeBlock 
              id="auth-header"
              language="http"
              code="Authorization: Bearer CAI_API_KEY"
            />
          </section>

          <section id="base-url" className="mb-16 scroll-mt-24">
            <h2 className="font-mono text-2xl font-bold mb-4 border-b border-border pb-2">Base URL</h2>
            <p className="text-text-muted font-sans mb-4">
              All API requests must be made to the following base URL:
            </p>
            <CodeBlock 
              id="base-url-code"
              language="text"
              code="https://ai.shantoislam.dev/v1"
            />
          </section>

          <section id="chat-completions" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-4 border-b border-border pb-2">
              <h2 className="font-mono text-2xl font-bold m-0">Chat Completions</h2>
              <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-mono rounded-md border border-accent/20">POST</span>
            </div>
            <p className="font-mono text-sm text-text-muted mb-6 bg-surface inline-block px-3 py-1.5 rounded-md border border-border">
              /v1/chat/completions
            </p>
            <p className="text-text-muted font-sans mb-6">
              Creates a model response for the given chat conversation.
            </p>

            <h3 className="font-mono text-xl font-bold mb-4 mt-8">Request Body</h3>
            
            <div className="space-y-6 mb-8">
              <div className="border-l-2 border-border pl-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono font-bold text-text-main">model</span>
                  <span className="text-xs text-accent font-mono">string</span>
                  <span className="text-xs text-red-400 font-mono uppercase">Required</span>
                </div>
                <p className="text-sm text-text-muted font-sans">
                  ID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.
                </p>
              </div>

              <div className="border-l-2 border-border pl-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono font-bold text-text-main">messages</span>
                  <span className="text-xs text-accent font-mono">array</span>
                  <span className="text-xs text-red-400 font-mono uppercase">Required</span>
                </div>
                <p className="text-sm text-text-muted font-sans">
                  A list of messages comprising the conversation so far.
                </p>
              </div>

              <div className="border-l-2 border-border pl-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono font-bold text-text-main">temperature</span>
                  <span className="text-xs text-accent font-mono">number</span>
                  <span className="text-xs text-text-muted font-mono uppercase">Optional</span>
                </div>
                <p className="text-sm text-text-muted font-sans">
                  What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic.
                </p>
              </div>

              <div className="border-l-2 border-border pl-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono font-bold text-text-main">stream</span>
                  <span className="text-xs text-accent font-mono">boolean</span>
                  <span className="text-xs text-text-muted font-mono uppercase">Optional</span>
                </div>
                <p className="text-sm text-text-muted font-sans">
                  If set, partial message deltas will be sent, like in ChatGPT. Tokens will be sent as data-only server-sent events as they become available.
                </p>
              </div>
            </div>

            <h3 className="font-mono text-xl font-bold mb-4">Example Request</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
              <div>
                <h4 className="text-sm font-mono text-text-muted mb-2">cURL</h4>
                <CodeBlock 
                  id="curl-chat"
                  language="bash"
                  code={`curl https://ai.shantoislam.dev/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $CAI_API_KEY" \\
  -d '{
    "model": "deepseek-v3.2",
    "messages": [
      {
        "role": "system",
        "content": "You are a helpful assistant."
      },
      {
        "role": "user",
        "content": "Hello!"
      }
    ]
  }'`}
                />
              </div>
              <div>
                <h4 className="text-sm font-mono text-text-muted mb-2">Node.js</h4>
                <CodeBlock 
                  id="node-chat"
                  language="javascript"
                  code={`import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://ai.shantoislam.dev/v1",
  apiKey: process.env.CAI_API_KEY,
});

const completion = await openai.chat.completions.create({
  model: "deepseek-v3.2",
  messages: [
    { role: "system", content: "You are a helpful assistant." },
    { role: "user", content: "Hello!" }
  ],
});

console.log(completion.choices[0].message);`}
                />
              </div>
            </div>

            <h3 className="font-mono text-xl font-bold mb-4">Response</h3>
            <CodeBlock 
              id="response-chat"
              language="json"
              code={`{
  "id": "chatcmpl-123",
  "object": "chat.completion",
  "created": 1677652288,
  "model": "deepseek-v3.2",
  "system_fingerprint": "fp_44709d6fcb",
  "choices": [{
    "index": 0,
    "message": {
      "role": "assistant",
      "content": "Hello there, how may I assist you today?",
    },
    "logprobs": null,
    "finish_reason": "stop"
  }],
  "usage": {
    "prompt_tokens": 9,
    "completion_tokens": 12,
    "total_tokens": 21
  }
}`}
            />
          </section>

          <section id="models" className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-3 mb-4 border-b border-border pb-2">
              <h2 className="font-mono text-2xl font-bold m-0">Models</h2>
              <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-mono rounded-md border border-primary/20">GET</span>
            </div>
            <p className="font-mono text-sm text-text-muted mb-6 bg-surface inline-block px-3 py-1.5 rounded-md border border-border">
              /v1/models
            </p>
            <p className="text-text-muted font-sans mb-6">
              Lists the currently available models, and provides basic information about each one such as the owner and availability.
            </p>

            <h3 className="font-mono text-xl font-bold mb-4 mt-8">Example Request</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
              <div>
                <h4 className="text-sm font-mono text-text-muted mb-2">cURL</h4>
                <CodeBlock 
                  id="curl-models"
                  language="bash"
                  code={`curl https://ai.shantoislam.dev/v1/models \\
  -H "Authorization: Bearer $CAI_API_KEY"`}
                />
              </div>
              <div>
                <h4 className="text-sm font-mono text-text-muted mb-2">Node.js</h4>
                <CodeBlock 
                  id="node-models"
                  language="javascript"
                  code={`import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://ai.shantoislam.dev/v1",
  apiKey: process.env.CAI_API_KEY,
});

const list = await openai.models.list();

for await (const model of list) {
  console.log(model);
}`}
                />
              </div>
            </div>

            <h3 className="font-mono text-xl font-bold mb-4">Response</h3>
            <CodeBlock 
              id="response-models"
              language="json"
              code={`{
  "object": "list",
  "data": [
    {
      "id": "deepseek-v3.2",
      "object": "model",
      "created": 1686935002,
      "owned_by": "deepseek"
    },
    {
      "id": "qwen3-max",
      "object": "model",
      "created": 1692901427,
      "owned_by": "alibaba"
    },
    {
      "id": "kimi-k2.5",
      "object": "model",
      "created": 1698740507,
      "owned_by": "moonshot"
    }
  ]
}`}
            />
          </section>
        </motion.div>
      </main>
    </div>
  );
}
