import { Link } from "react-router-dom";
import { MessageCircle, ShieldCheck, Stethoscope } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#e6dfd2] bg-[#153323] text-[#ece5d8]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-3d.jpg"
                alt="Hosteler's Bite Logo"
                className="h-12 w-auto rounded-xl bg-white p-1 shadow-sm"
              />
              <div>
                <p className="font-display text-2xl font-bold text-white">
                  Hosteler&apos;s Bite
                </p>
                <p className="text-[11px] font-medium text-[#d49b35]">
                  Healthy Bites, Happy Lives! 🌿
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#cbd4ce]">
              Doctor-founded healthy Indian snack brand crafted for students,
              hostelers, working professionals, and families who want clean,
              tasty nutrition every day.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-[#f6efe2]">
              <Stethoscope className="h-3.5 w-3.5 text-[#d49b35]" />
              Crafted by BAMS Doctors
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#d49b35]">
              Shop Wellness
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#cbd4ce]">
              <li>
                <Link to="/shop" className="hover:text-white">
                  All Healthy Snacks
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/hostel-survival-wellness-combo"
                  className="hover:text-white"
                >
                  Hostel Survival Combo Box
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/turmeric-tulsi-roasted-makhana"
                  className="hover:text-white"
                >
                  Roasted Makhana
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/ragi-ashwagandha-energy-laddoo"
                  className="hover:text-white"
                >
                  Ragi &amp; Ashwagandha Laddoos
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/ojass-tulsi-ginger-kadha-sachets"
                  className="hover:text-white"
                >
                  Kettle-Ready Kadha Sachets
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#d49b35]">
              Explore &amp; Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#cbd4ce]">
              <li>
                <Link to="/about" className="hover:text-white">
                  Our Story (BAMS Doctors)
                </Link>
              </li>
              <li>
                <Link to="/ayurveda-hub" className="hover:text-white">
                  Health &amp; Nutrition Hub
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-white">
                  My Account &amp; Track Order
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white">
                  Cart &amp; Checkout
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact &amp; Bulk Hostel Orders
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-[#d49b35] hover:underline">
                  Doctor / Store Admin (Firebase)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#d49b35]">
              Doctor &amp; Order Support
            </h3>
            <p className="mt-4 text-sm text-[#cbd4ce]">
              Phone: +91 91466 62772
              <br />
              Email: hostellersbite@gmail.com
              <br />
              Mon–Sat • 9:30 AM – 7:30 PM IST
            </p>
            <a
              href="https://wa.me/919146662772?text=Namaste%20Hosteler's%20Bite!%20I%20would%20like%20help%20choosing%20a%20healthy%20snack%20pack."
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-[#0e2918] transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <div className="mt-4 flex items-center gap-2 text-xs text-[#a5b5ab]">
              <ShieldCheck className="h-4 w-4 text-[#d49b35]" />
              Zero Palm Oil • Zero Refined Sugar • FSSAI Compliant Kitchen
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#a5b5ab] sm:flex-row">
          <p>© {new Date().getFullYear()} Hosteler&apos;s Bite Wellness Pvt. Ltd. All rights reserved.</p>
          <p>Healthy Bites, Happy Lives! 🌿 • React + Firebase Storefront</p>
        </div>
      </div>
    </footer>
  );
}
