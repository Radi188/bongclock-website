"use client";

import { useState } from "react";
import { AnimatedButton } from "@/components/AnimatedButton";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send message');
      }

      setStatus('success');
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      console.error(error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Message to us to start your project
      </h2>
      <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="text-sm font-medium text-gray-700"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-black placeholder-gray-400 focus:border-[#00408C] focus:outline-none focus:ring-2 focus:ring-[#00408C]"
            placeholder="Your name"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-black placeholder-gray-400 focus:border-[#00408C] focus:outline-none focus:ring-2 focus:ring-[#00408C]"
            placeholder="your.email@example.com"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="subject"
            className="text-sm font-medium text-gray-700"
          >
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-black placeholder-gray-400 focus:border-[#00408C] focus:outline-none focus:ring-2 focus:ring-[#00408C]"
            placeholder="What's this about?"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="message"
            className="text-sm font-medium text-gray-700"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-black placeholder-gray-400 focus:border-[#00408C] focus:outline-none focus:ring-2 focus:ring-[#00408C]"
            placeholder="Your message"
            required
          />
        </div>
        <AnimatedButton
          variant="primary"
          className="w-full sm:w-auto bg-[#00408C] hover:bg-[#4A3CE8]"
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Send Message'}
        </AnimatedButton>
        {status === 'success' && (
          <p className="text-green-600 text-sm">Message sent successfully! We'll get back to you soon.</p>
        )}
        {status === 'error' && (
          <p className="text-red-600 text-sm">Failed to send message. Please try again.</p>
        )}
      </form>
    </div>
  );
}
