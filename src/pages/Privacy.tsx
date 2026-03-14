import React from 'react';
import { motion } from 'motion/react';

export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="prose prose-invert max-w-none"
      >
        <h1 className="font-mono text-3xl md:text-5xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-text-muted font-sans text-sm mb-8">Last updated: March 14, 2026</p>

        <div className="space-y-8 text-text-main font-sans leading-relaxed">
          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">1. Introduction</h2>
            <p className="text-text-muted">
              At Cheapest AI, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our API services.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">2. Information We Collect</h2>
            <p className="text-text-muted mb-4">
              We collect information that you provide directly to us, as well as data generated through your use of our API:
            </p>
            <ul className="list-disc pl-6 text-text-muted space-y-2">
              <li><strong>Account Information:</strong> Name, email address, password, and billing details.</li>
              <li><strong>API Usage Data:</strong> IP addresses, request timestamps, token counts, model selections, and error logs.</li>
              <li><strong>Prompt Data:</strong> We temporarily process the prompts and responses sent through our API to route them to the underlying model providers.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">3. How We Use Your Information</h2>
            <p className="text-text-muted mb-4">
              We use the collected information for various purposes, including:
            </p>
            <ul className="list-disc pl-6 text-text-muted space-y-2">
              <li>Providing, maintaining, and improving our API services.</li>
              <li>Processing transactions and sending related information, including confirmations and invoices.</li>
              <li>Monitoring and analyzing usage trends, rate limits, and potential abuse.</li>
              <li>Sending technical notices, updates, security alerts, and support messages.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">4. Data Retention and Privacy of Prompts</h2>
            <p className="text-text-muted mb-4">
              We act as a proxy between you and various AI model providers.
            </p>
            <ul className="list-disc pl-6 text-text-muted space-y-2">
              <li><strong>Zero Data Retention:</strong> We do not store your prompts or the generated completions on our servers after the request is fulfilled.</li>
              <li><strong>No Training:</strong> We do not use your API data (prompts or completions) to train any AI models.</li>
              <li><strong>Third-Party Providers:</strong> Your prompts are sent securely to the respective model providers (e.g., OpenAI, Anthropic, DeepSeek). Please review their individual privacy policies regarding data retention, as they may log data for abuse monitoring purposes.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">5. Data Security</h2>
            <p className="text-text-muted">
              We implement appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure. Although we will do our best to protect your personal information, transmission of personal information to and from our Services is at your own risk.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">6. Your Rights</h2>
            <p className="text-text-muted">
              Depending on your location, you may have certain rights regarding your personal information, such as the right to access, correct, or delete your data. To exercise these rights, please contact our support team.
            </p>
          </section>

          <section>
            <h2 className="font-mono text-2xl font-bold mb-4 text-text-main">7. Contact Us</h2>
            <p className="text-text-muted">
              If you have questions or comments about this Privacy Policy, please contact us at privacy@cheapestai.example.com.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
