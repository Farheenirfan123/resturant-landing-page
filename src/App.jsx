
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuDisplay from "./components/MenuDisplay";
import ChefSpecial from "./components/ChefSpecial";
import Reservations from "./components/Reservations";
import Contact from "./components/Contact";
 
export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B1B17] antialiased">
      <Navbar />
      <main>
        <Hero />
        <MenuDisplay />
        <ChefSpecial />
        <Reservations/>
        <Contact/>
      </main>
 
      {/* Lightweight footer to close out the page cleanly */}
      <footer
        id="contact"
        className="border-t border-[#2B1B17]/10 py-10 mt-10"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-serif italic text-lg text-[#2B1B17]">
            Braise
          </p>
          <p className="text-sm text-[#706561]">
            © {new Date().getFullYear()} Braise Restaurant. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
 
