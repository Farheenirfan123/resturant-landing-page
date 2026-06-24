export default function Hero() {
  return (
    <section
      id="home"
      className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-24 lg:pt-24 lg:pb-32"
    >
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-10 items-center">
    
        <div className="relative">
          {/* Floating badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5EBE0] border border-[#E9C46A]/40 mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E9C46A]" />
            <span className="text-xs font-medium tracking-[0.15em] uppercase text-[#706561]">
              Fine Dining · Est. 2009
            </span>
          </div>
 
          <h1 className="font-serif text-[#2B1B17] text-5xl sm:text-6xl lg:text-[64px] leading-[1.08] tracking-tight">
            Slow food,
            <br />
            <span className="italic text-[#E65C40]">savored</span> properly.
          </h1>
 
          <p className="mt-6 max-w-md text-[#706561] text-lg leading-relaxed">
            Braise pairs seasonal, farm-sourced ingredients with classic
            technique — every plate built to be unhurried, generous, and
            quietly extraordinary.
          </p>
 
          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#reservations"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E65C40] text-[#FDFBF7] font-medium shadow-[0_12px_28px_-8px_rgba(230,92,64,0.55)] hover:bg-[#F26419] hover:-translate-y-0.5 transition-all duration-200"
            >
              Reserve a Table
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12l-7.5 7.5M21 12H3"
                />
              </svg>
            </a>
 
            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#2B1B17]/15 text-[#2B1B17] font-medium hover:bg-[#F5EBE0] transition-colors duration-200"
            >
              View Menu
            </a>
          </div>
 
          {/* Stat row */}
          <div className="mt-12 flex items-center gap-8">
            <div>
              <p className="font-serif text-3xl text-[#2B1B17]">15+</p>
              <p className="text-xs text-[#706561] tracking-wide uppercase mt-1">
                Years Crafting
              </p>
            </div>
            <span className="h-10 w-px bg-[#2B1B17]/10" />
            <div>
              <p className="font-serif text-3xl text-[#2B1B17]">4.9</p>
              <p className="text-xs text-[#706561] tracking-wide uppercase mt-1">
                Guest Rating
              </p>
            </div>
            <span className="h-10 w-px bg-[#2B1B17]/10" />
            <div>
              <p className="font-serif text-3xl text-[#2B1B17]">100%</p>
              <p className="text-xs text-[#706561] tracking-wide uppercase mt-1">
                Local Sourced
              </p>
            </div>
          </div>
        </div>
 
        {/* Right: visual card */}
        <div className="relative flex justify-center lg:justify-end">
          {/* Ambient warm glow behind the card */}
          <div className="absolute -top-6 -right-6 w-72 h-72 bg-[#F26419]/20 rounded-full blur-3xl" />
 
          <div className="relative w-full max-w-md rounded-[2rem] bg-[#F5EBE0] p-3 shadow-[0_30px_60px_-20px_rgba(43,27,23,0.25)]">
            <div className="rounded-[1.6rem] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=900&auto=format&fit=crop"
                alt="Signature seared dish plated with herbs and citrus"
                className="w-full h-[420px] object-cover"
              />
            </div>
 
            {/* Floating rating chip */}
            <div className="absolute -bottom-6 -left-6 flex items-center gap-3 bg-[#FDFBF7] rounded-2xl px-5 py-4 shadow-[0_18px_36px_-12px_rgba(43,27,23,0.25)]">
              <div className="flex -space-x-1 text-[#E9C46A]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" className="w-4 h-4 fill-current">
                    <path d="M10 1.5l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L10 15.3l-5.6 3.2 1.4-6.2L1 8l6.4-.6L10 1.5z" />
                  </svg>
                ))}
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-[#2B1B17]">4.9 / 5.0</p>
                <p className="text-xs text-[#706561]">820+ reviews</p>
              </div>
            </div>
 
            {/* Floating signature label */}
            <div className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-[#2B1B17]/85 backdrop-blur-sm">
              <p className="text-xs font-medium tracking-wide text-[#FDFBF7]">
                Chef's Signature
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 
