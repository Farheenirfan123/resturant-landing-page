import { useState } from "react";
 
const TIME_SLOTS = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
];
 
export default function Reservations() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
  });
  const [submitted, setSubmitted] = useState(false);
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: replace with a real API call (e.g. fetch('/api/reservations', ...))
    setSubmitted(true);
  };
 
  return (
    <section id="reservations" className="bg-[#FDFBF7] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: heading + supporting info */}
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E65C40] mb-3">
              Reservations
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#2B1B17] leading-tight">
              Save your seat
              <br />
              <span className="italic text-[#F26419]">at the table.</span>
            </h2>
            <p className="mt-5 text-[#706561] leading-relaxed max-w-md">
              Tables are limited each evening to keep service unhurried. Book
              ahead, especially for weekends — and let us know if you're
              celebrating something.
            </p>
 
            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex items-center justify-center w-9 h-9 rounded-full bg-[#F5EBE0] shrink-0">
                  <svg className="w-4 h-4 text-[#E65C40]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <div>
                  <p className="text-[#2B1B17] font-medium">Open Hours</p>
                  <p className="text-sm text-[#706561]">Tue–Sun, 5:00 PM – 11:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex items-center justify-center w-9 h-9 rounded-full bg-[#F5EBE0] shrink-0">
                  <svg className="w-4 h-4 text-[#E65C40]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                  </svg>
                </span>
                <div>
                  <p className="text-[#2B1B17] font-medium">Groups of 8+</p>
                  <p className="text-sm text-[#706561]">Call us directly for large party bookings</p>
                </div>
              </div>
            </div>
          </div>
 
          {/* Right: form card */}
          <div className="bg-[#F5EBE0] rounded-[2rem] p-8 sm:p-10 shadow-[0_30px_60px_-30px_rgba(43,27,23,0.2)]">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-10">
                <span className="flex items-center justify-center w-14 h-14 rounded-full bg-[#E65C40] mb-5">
                  <svg className="w-7 h-7 text-[#FDFBF7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
                <h3 className="font-serif text-2xl text-[#2B1B17]">Request received</h3>
                <p className="mt-2 text-[#706561] max-w-xs">
                  We'll confirm your table for {form.guests} guest{form.guests === "1" ? "" : "s"} on{" "}
                  {form.date || "your chosen date"} at {form.time || "your chosen time"} by email shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-medium text-[#E65C40] hover:text-[#F26419] transition-colors"
                >
                  Book another table
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#2B1B17] mb-2">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jordan Smith"
                      className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#2B1B17]/10 text-[#2B1B17] placeholder:text-[#706561]/60 focus:outline-none focus:ring-2 focus:ring-[#E65C40]/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#2B1B17] mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#2B1B17]/10 text-[#2B1B17] placeholder:text-[#706561]/60 focus:outline-none focus:ring-2 focus:ring-[#E65C40]/50"
                    />
                  </div>
                </div>
 
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-[#2B1B17] mb-2">
                      Date
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#2B1B17]/10 text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#E65C40]/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="guests" className="block text-sm font-medium text-[#2B1B17] mb-2">
                      Guests
                    </label>
                    <select
                      id="guests"
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#2B1B17]/10 text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#E65C40]/50"
                    >
                      {Array.from({ length: 7 }).map((_, i) => (
                        <option key={i + 1} value={String(i + 1)}>
                          {i + 1} {i === 0 ? "Guest" : "Guests"}
                        </option>
                      ))}
                      <option value="8+">8+ Guests (call us)</option>
                    </select>
                  </div>
                </div>
 
                <div>
                  <label className="block text-sm font-medium text-[#2B1B17] mb-2">
                    Time
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const isActive = form.time === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, time: slot }))}
                          className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150 ${
                            isActive
                              ? "bg-[#E65C40] border-[#E65C40] text-[#FDFBF7]"
                              : "bg-[#FDFBF7] border-[#2B1B17]/10 text-[#706561] hover:border-[#E65C40]/40 hover:text-[#2B1B17]"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
 
                <button
                  type="submit"
                  className="w-full mt-2 px-7 py-3.5 rounded-full bg-[#E65C40] text-[#FDFBF7] font-medium shadow-[0_12px_28px_-8px_rgba(230,92,64,0.55)] hover:bg-[#F26419] transition-all duration-200"
                >
                  Confirm Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
 