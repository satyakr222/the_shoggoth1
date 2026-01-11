import { Footer } from "@/components/footer/Footer";
import { MaxWidthWrapper } from "@/components/utils/MaxWidthWrapper";
import { Barlow } from "next/font/google";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const barlowFont = Barlow({
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const MAP_EMBED_URL =
  "https://www.google.com/maps?q=BHIVE%20HSR%20Layout%20Sector%206,%20Bengaluru,%20Karnataka&output=embed";

export default function Contact() {
  return (
    <main className={`${barlowFont.className} bg-zinc-950 text-zinc-50`}>
      <section className="py-20">
        <MaxWidthWrapper className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.25em] text-green-400">
                Say hello
              </p>
              <h1 className="text-3xl font-semibold sm:text-4xl">
                We’re here to help your brand grow.
              </h1>
              <p className="text-zinc-400">
                Drop us a message and we’ll get back within one business day.
                Prefer a quick chat? Call or WhatsApp us anytime.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 shadow-xl shadow-black/20 overflow-hidden">
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
                    Head Office
                  </p>
                  <h3 className="text-xl font-semibold text-zinc-50">
                    BHIVE HSR Layout Sector 6
                  </h3>
                  <p className="text-zinc-400">
                    Bengaluru, Karnataka
                  </p>
                </div>
                <div className="space-y-2 text-sm text-zinc-300">
                  <div className="flex items-center gap-2">
                    <FiPhone className="text-green-400" />
                    <a
                      href="tel:+917975225390"
                      className="hover:text-green-200 transition-colors"
                    >
                      +91 79752 25390
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiMail className="text-green-400" />
                    <a
                      href="mailto:team@pcubecreatives.com"
                      className="hover:text-green-200 transition-colors"
                    >
                      team@pcubecreatives.com
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <FiMapPin className="mt-0.5 text-green-400" />
                    <span>
                      L-194, Santhosapuram, Sector 6, HSR Layout, Bengaluru,
                      Karnataka 560102
                    </span>
                  </div>
                </div>
              </div>
              <div className="h-72 sm:h-80 md:h-96">
                <iframe
                  title="PCube Creatives Location"
                  src={MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-xl shadow-black/20 sm:p-8">
            <div className="space-y-1">
              <p className="text-sm uppercase tracking-[0.25em] text-green-400">
                Contact us
              </p>
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Let’s start something great
              </h2>
              <p className="text-sm text-zinc-400">
                Tell us about your project or question. We’ll respond within one
                business day.
              </p>
            </div>

            <form
              className="mt-6 space-y-4"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="space-y-2">
                <label className="block text-sm text-zinc-300" htmlFor="name">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-600/30"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm text-zinc-300" htmlFor="email">
                  Your e-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-600/30"
                  placeholder="you@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm text-zinc-300" htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-600/30"
                  placeholder="Project inquiry or question"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm text-zinc-300" htmlFor="message">
                  Your message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-600/30"
                  placeholder="Tell us a bit about what you need help with..."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-gradient-to-r from-green-400 to-green-600 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:from-green-500 hover:to-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-300"
              >
                Submit Now
              </button>
            </form>
          </div>
        </MaxWidthWrapper>
      </section>

      <Footer />
    </main>
  );
}
