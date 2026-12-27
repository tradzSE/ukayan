import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    showToast('Message sent. We will reply within 24 hours.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="border-b border-[#e5e5e5] pb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-black sm:text-4xl">
          Contact & Store Policies
        </h1>
        <p className="mt-2 max-w-xl text-[14px] text-[#262626]">
          Questions about measurements, shipping, or an existing order? Reach out
          directly. We respond within one business day.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-12">
        {/* Form */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-xl font-bold text-black">
            Send a Message
          </h2>
          {sent && (
            <div className="mt-4 border border-black bg-[#f5f5f5] px-4 py-3 text-[13px] text-black">
              Thank you for reaching out. Our studio team will get back to you
              shortly.
            </div>
          )}
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full border border-[#e5e5e5] px-3.5 py-2.5 text-[13px] focus:border-black focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full border border-[#e5e5e5] px-3.5 py-2.5 text-[13px] focus:border-black focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#262626]">
                Message
              </label>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about sizing, condition notes, or order status..."
                className="mt-1.5 w-full border border-[#e5e5e5] px-3.5 py-2.5 text-[13px] focus:border-black focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-black px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#222222]"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Policies */}
        <div className="space-y-8 text-[14px] leading-relaxed text-[#262626] lg:col-span-6">
          <div id="shipping" className="scroll-mt-24 border-b border-[#e5e5e5] pb-6">
            <h2 className="font-display text-lg font-bold text-black">
              Shipping Information
            </h2>
            <p className="mt-2">
              Orders ship from Metro Manila within 1–2 business days via LBC Express
              or J&T Express. Standard shipping is ₱150 nationwide, or free on
              orders ₱3,500 and above. Typical transit is 1–3 days within Metro
              Manila and 3–7 days for provincial addresses.
            </p>
          </div>

          <div id="returns" className="scroll-mt-24 border-b border-[#e5e5e5] pb-6">
            <h2 className="font-display text-lg font-bold text-black">
              Returns & Refund Policy
            </h2>
            <p className="mt-2">
              Because all ThriftVille pieces are curated secondhand one-of-ones,
              sales are final once shipped. However, if an item arrives with an
              undisclosed flaw or materially differs from its listing, contact us
              within 48 hours of delivery with photos for a full store credit or
              refund.
            </p>
          </div>

          <div id="privacy" className="scroll-mt-24 border-b border-[#e5e5e5] pb-6">
            <h2 className="font-display text-lg font-bold text-black">
              Privacy Policy
            </h2>
            <p className="mt-2">
              Customer contact and shipping information is used strictly to fulfill
              orders and communicate tracking updates. We never sell or share your
              data with third-party advertisers.
            </p>
          </div>

          <div id="terms" className="scroll-mt-24">
            <h2 className="font-display text-lg font-bold text-black">
              Terms & Conditions
            </h2>
            <p className="mt-2">
              All items are sold individually and priced in Philippine Peso (PHP ₱).
              Inventory is held only once an order is placed. For support, email
              hello@thriftville.ph.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
