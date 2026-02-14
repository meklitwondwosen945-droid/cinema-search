'use client';

import { useState } from 'react';

export default function ContactForm() {
  // 1. Create state to store the input values
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents the page from refreshing
    console.log("Form Data:", { email, message });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-6 bg-green-900/20 border border-green-500 rounded-lg text-green-400">
        Thanks! We'll get back to you at {email} soon.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h3 className="text-xl font-bold">Send us a message</h3>
      
      <div>
        <label className="block text-sm font-medium mb-1">Your Email</label>
        <input 
          type="email" 
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 rounded bg-slate-800 border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Message</label>
        <textarea 
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 rounded bg-slate-800 border border-slate-700 h-32 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <button 
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
      >
        Send Message
      </button>
    </form>
  );
}