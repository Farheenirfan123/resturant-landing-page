const HIGHLIGHTS = [
    "Sourced from partner farms within 50 miles",
    "No preservatives, no shortcuts",
    "Seasonal menu, rotated every 6 weeks",
    "Sustainably caught seafood only",
  ];
   
  export default function ChefSpecial() {
    return (
      <section id="special" className="bg-[#FDFBF7] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center bg-[#F5EBE0] rounded-[2.5rem] p-8 sm:p-12 lg:p-16 shadow-[0_30px_60px_-30px_rgba(43,27,23,0.2)]">
            {/* Visual */}
            <div className="relative order-1 lg:order-none">
              <div className="absolute -top-5 -left-5 w-40 h-40 bg-[#E9C46A]/25 rounded-full blur-2xl" />
              <div className="relative rounded-[1.75rem] overflow-hidden shadow-[0_20px_40px_-16px_rgba(43,27,23,0.3)]">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?q=80&w=900&auto=format&fit=crop"
                  alt="Chef plating the seasonal special with fresh herbs"
                  className="w-full h-[380px] object-cover bg-[#E9DCC9]"
                  onError={(e) => {
                    // Fallback if the primary image host is blocked/unreachable
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/900x760/E9DCC9/2B1B17?text=Chef%27s+Special";
                  }}
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-5 right-4 flex items-center gap-2 bg-[#2B1B17] rounded-2xl px-5 py-3 shadow-lg">
                <svg
                  className="w-4 h-4 text-[#E9C46A]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 1.5l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L10 15.3l-5.6 3.2 1.4-6.2L1 8l6.4-.6L10 1.5z" />
                </svg>
                <span className="text-sm text-[#FDFBF7] font-medium">
                  Chef's Pick This Week
                </span>
              </div>
            </div>
   
            {/* Copy */}
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E65C40] mb-3">
                Farm to Table
              </p>
              <h2 className="font-serif text-4xl sm:text-[42px] text-[#2B1B17] leading-tight">
                Honest ingredients,
                <br />
                <span className="italic text-[#F26419]">honest plates.</span>
              </h2>
              <p className="mt-5 text-[#706561] leading-relaxed max-w-md">
                We work directly with growers and fishers we know by name. This
                week's special — Roasted Heritage Carrot &amp; Brown Butter
                Risotto — celebrates the first carrot harvest of the season.
              </p>
   
              {/* Checklist */}
              <ul className="mt-8 space-y-4">
                {HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex items-center justify-center w-5 h-5 rounded-full bg-[#E65C40] shrink-0">
                      <svg
                        className="w-3 h-3 text-[#FDFBF7]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                    </span>
                    <span className="text-[#2B1B17]/85 text-sm sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
   
              <a
                href="#reservations"
                className="mt-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2B1B17] text-[#FDFBF7] font-medium hover:bg-[#2B1B17]/90 transition-colors duration-200"
              >
                Taste the Special
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }