import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Stethoscope,
} from "lucide-react";
import { submitEnquiryToStore } from "@/services/firebaseStore";

export function ContactPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState("Order / Delivery Help");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const whatsappUrl = `https://wa.me/919146662772?text=${encodeURIComponent(
    `Namaste Hosteler's Bite Team! Name: ${name || "Student"}. Topic: ${topic}. ${
      message || "I would like to know more about your healthy snacks."
    }`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSending(true);
    try {
      await submitEnquiryToStore({
        name: name.trim(),
        contact: contact.trim(),
        topic,
        message: message.trim(),
      });
      setSubmitted(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="pb-16">
      <section className="border-b border-[#e6dfd2] bg-[#f2ece1] py-14">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#1e4631]">
            <Stethoscope className="h-4 w-4 text-[#b86b35]" />
            WhatsApp Support &amp; Doctor Enquiries
          </span>
          <h1 className="font-display mt-4 text-4xl font-bold text-[#1c231f] sm:text-5xl">
            We&apos;re Here for Hostelers, Parents &amp; Campuses
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#56625a] sm:text-base">
            Have a question about ingredients, nutrition, order tracking,
            or bulk hostel / office / campus orders? Reach us directly on
            WhatsApp or drop a message below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#25D366]/40 bg-[#153323] p-6 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-[#0e2918]">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#25D366]">
                    Fastest Response
                  </p>
                  <h2 className="font-display text-2xl font-bold">
                    WhatsApp Care Desk
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#cbd4ce]">
                Chat directly with our support &amp; BAMS nutrition team for
                personalized snack recommendations, order changes, or parent care
                box queries.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0e2918] transition hover:brightness-105"
              >
                <MessageCircle className="h-4 w-4" />
                Start WhatsApp Chat (+91 91466 62772)
              </a>
            </div>

            <div className="space-y-4 rounded-3xl border border-[#e6dfd2] bg-white p-6 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-[#1e4631]" />
                <div>
                  <p className="font-bold text-[#1c231f]">Phone Helpline</p>
                  <p className="text-[#56625a]">+91 91466 62772</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[#1e4631]" />
                <div>
                  <p className="font-bold text-[#1c231f]">Email Support</p>
                  <p className="text-[#56625a]">hostellersbite@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-[#1e4631]" />
                <div>
                  <p className="font-bold text-[#1c231f]">Support Hours</p>
                  <p className="text-[#56625a]">
                    Monday – Saturday, 9:30 AM – 7:30 PM IST
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#1e4631]" />
                <div>
                  <p className="font-bold text-[#1c231f]">
                    Healthy Food Kitchen &amp; Studio
                  </p>
                  <p className="text-[#56625a]">
                    Plot 18, Karve Nagar Wellness Park, Pune, Maharashtra 411052
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#e6dfd2] bg-white p-6 sm:p-8">
              <h2 className="font-display text-3xl font-bold text-[#1c231f]">
                Send an Enquiry
              </h2>
              <p className="mt-1 text-sm text-[#56625a]">
                Saved directly to Firebase Firestore for our BAMS care team.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-[#1e4631]/20 bg-[#f2ece1] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#1e4631]" />
                  <h3 className="font-display mt-3 text-2xl font-bold text-[#1c231f]">
                    Enquiry Received!
                  </h3>
                  <p className="mt-1.5 text-sm text-[#56625a]">
                    Thank you, <strong>{name}</strong>. Our BAMS care team will
                    reach out on <strong>{contact}</strong> within a few hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="mt-5 rounded-full bg-[#1e4631] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-bold text-[#56625a]">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Nair"
                        className="mt-1.5 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-2.5 text-sm focus:border-[#1e4631] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-[#56625a]">
                        Phone or Email *
                      </label>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+91 98XXXXXXXX / email"
                        className="mt-1.5 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-2.5 text-sm focus:border-[#1e4631] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#56625a]">
                      Enquiry Topic
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-2.5 text-sm focus:border-[#1e4631] focus:outline-none"
                    >
                      <option>Order / Delivery Help</option>
                      <option>Ask a BAMS Doctor (Nutrition &amp; Ingredients)</option>
                      <option>Bulk Hostel / College Canteen Order</option>
                      <option>Parent Monthly Care Box Subscription</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#56625a]">
                      Your Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how we can help..."
                      className="mt-1.5 w-full rounded-xl border border-[#d7ccb8] bg-[#faf7f2] px-4 py-2.5 text-sm focus:border-[#1e4631] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1e4631] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#153323] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {sending ? "Sending..." : "Submit Enquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
