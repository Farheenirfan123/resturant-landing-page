export default function Contact() {
    const details = [
      {
        label: "Location",
        value: "24 Magnolia Lane, Downtown District",
        icon: (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.5-7.5 11.25-7.5 11.25S4.5 18 4.5 10.5a7.5 7.5 0 1115 0z"
          />
        ),
      },
      {
        label: "Phone",
        value: "+1 (555) 014‑2208",
        icon: (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a1.5 1.5 0 001.5-1.5v-3.379a1.5 1.5 0 00-1.06-1.435l-3.36-1.008a1.5 1.5 0 00-1.527.421l-.81.81a11.25 11.25 0 01-5.622-5.622l.81-.81a1.5 1.5 0 00.421-1.527L7.064 2.811A1.5 1.5 0 005.63 1.75H2.25a1.5 1.5 0 00-1.5 1.5v3.5"
          />
        ),
      },
      {
        label: "Email",
        value: "hello@braiserestaurant.com",
        icon: (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 6.75c0-.414.336-.75.75-.75h18a.75.75 0 01.75.75v10.5a.75.75 0 01-.75.75H3a.75.75 0 01-.75-.75V6.75zm0 0l9.75 6.75 9.75-6.75"
          />
        ),
      },
    ];
   
    return (
      <section id="contact-section" className="bg-[#FDFBF7] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left: heading + contact details */}
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E65C40] mb-3">
                Get in Touch
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2B1B17] leading-tight">
                Questions before
                <br />
                <span className="italic text-[#F26419]">you visit?</span>
              </h2>
              <p className="mt-5 text-[#706561] leading-relaxed max-w-md">
                Reach out for private dining, dietary accommodations, or
                anything else — our team usually replies within a few hours.
              </p>
   
              <div className="mt-10 grid sm:grid-cols-1 gap-4 max-w-md">
                {details.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 bg-[#F5EBE0] rounded-2xl px-5 py-4"
                  >
                    <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#FDFBF7] shrink-0">
                      <svg
                        className="w-5 h-5 text-[#E65C40]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        viewBox="0 0 24 24"
                      >
                        {item.icon}
                      </svg>
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-[#706561]">
                        {item.label}
                      </p>
                      <p className="text-[#2B1B17] font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
   
            {/* Right: message form */}
            <div className="bg-[#F5EBE0] rounded-[2rem] p-8 sm:p-10 shadow-[0_30px_60px_-30px_rgba(43,27,23,0.2)]">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  // TODO: wire up to a real endpoint / email service
                  alert("Thanks for reaching out — we'll be in touch soon.");
                  e.target.reset();
                }}
                className="space-y-5"
              >
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#2B1B17] mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#2B1B17]/10 text-[#2B1B17] placeholder:text-[#706561]/60 focus:outline-none focus:ring-2 focus:ring-[#E65C40]/50"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#2B1B17] mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#2B1B17]/10 text-[#2B1B17] placeholder:text-[#706561]/60 focus:outline-none focus:ring-2 focus:ring-[#E65C40]/50"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#2B1B17] mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="How can we help?"
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#2B1B17]/10 text-[#2B1B17] placeholder:text-[#706561]/60 focus:outline-none focus:ring-2 focus:ring-[#E65C40]/50 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-7 py-3.5 rounded-full bg-[#2B1B17] text-[#FDFBF7] font-medium hover:bg-[#2B1B17]/90 transition-colors duration-200"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    );
  }