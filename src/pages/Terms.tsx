import React from 'react';
import { motion } from 'motion/react';

export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="prose prose-invert max-w-none"
      >
        <h1 className="font-mono text-3xl md:text-5xl font-bold mb-8">Terms and Conditions</h1>
        <p className="text-text-muted font-sans text-sm mb-8">Last updated: March 14, 2026</p>

        <div className="space-y-8 text-text-main font-sans leading-relaxed">
          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">1. Acceptance of Terms</h2>
            <p className="text-text-muted">
              By accessing and using the Cheapest AI API and services ("Services"), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our Services.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">2. API Usage and Restrictions</h2>
            <p className="text-text-muted mb-4">
              You are granted a non-exclusive, non-transferable, revocable license to access and use the API. You agree not to:
            </p>
            <ul className="list-disc pl-6 text-text-muted space-y-2">
              <li>Use the API for any illegal or unauthorized purpose.</li>
              <li>Attempt to bypass or break any security mechanism of the Services.</li>
              <li>Share, transfer, or resell your API keys to third parties.</li>
              <li>Send automated requests that exceed the rate limits associated with your account tier.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">3. Billing and Payments</h2>
            <p className="text-text-muted mb-4">
              Our services are billed on a pay-as-you-go basis based on token usage (input and output tokens). 
            </p>
            <ul className="list-disc pl-6 text-text-muted space-y-2">
              <li>You are responsible for all charges incurred under your account and API keys.</li>
              <li>Prices are subject to change with a 30-day notice provided via email or dashboard notification.</li>
              <li>Failed payments may result in immediate suspension of API access.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">4. Account Security</h2>
            <p className="text-text-muted">
              You are responsible for maintaining the confidentiality of your account credentials and API keys. Cheapest AI cannot and will not be liable for any loss or damage arising from your failure to comply with this security obligation. If you suspect your API key has been compromised, you must revoke it immediately in your dashboard.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">5. Termination</h2>
            <p className="text-text-muted">
              We reserve the right to suspend or terminate your access to the Services at any time, with or without cause, and with or without notice. Upon termination, your right to use the API will immediately cease, and any outstanding balances will become immediately due.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">6. Limitation of Liability</h2>
            <p className="text-text-muted">
              In no event shall Cheapest AI be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Services.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">7. Changes to Terms</h2>
            <p className="text-text-muted">
              We reserve the right to modify these terms at any time. We will notify users of any material changes. Your continued use of the Services following the posting of revised Terms means that you accept and agree to the changes.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
