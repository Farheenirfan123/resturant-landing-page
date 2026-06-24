import { useState } from "react";
 
const MENU = {
  Starters: [
    {
      name: "Charred Heirloom Tomato",
      desc: "Smoked burrata, basil oil, aged balsamic reduction",
      price: "$16",
    },
    {
      name: "Seared Scallops",
      desc: "Brown butter, citrus segments, micro fennel",
      price: "$22",
    },
    {
      name: "Roasted Beet Carpaccio",
      desc: "Whipped goat cheese, candied walnuts, honey",
      price: "$14",
    },
    {
      name: "Wild Mushroom Tart",
      desc: "Thyme, gruyère, truffle drizzle",
      price: "$18",
    },
  ],
  Mains: [
    {
      name: "Slow-Braised Short Rib",
      desc: "Red wine jus, root vegetable purée, charred leek",
      price: "$38",
    },
    {
      name: "Pan-Seared Duck Breast",
      desc: "Cherry gastrique, polenta, seasonal greens",
      price: "$34",
    },
    {
      name: "Grilled Atlantic Salmon",
      desc: "Lemon beurre blanc, asparagus, herb oil",
      price: "$32",
    },
    {
      name: "Wild Mushroom Risotto",
      desc: "Parmesan, white truffle, crispy sage",
      price: "$28",
    },
  ],
  Desserts: [
    {
      name: "Dark Chocolate Fondant",
      desc: "Salted caramel core, vanilla bean ice cream",
      price: "$14",
    },
    {
      name: "Crème Brûlée",
      desc: "Madagascar vanilla, fresh berries",
      price: "$12",
    },
    {
      name: "Pear & Almond Tart",
      desc: "Brown butter frangipane, honey glaze",
      price: "$13",
    },
    {
      name: "Basque Cheesecake",
      desc: "Burnt top, citrus crème fraîche",
      price: "$13",
    },
  ],
};
 
const TABS = ["Starters", "Mains", "Desserts"];
 
export default function MenuDisplay() {
  const [activeTab, setActiveTab] = useState("Starters");
 
  return (
    <section id="menu" className="bg-[#FDFBF7] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section heading */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E65C40] mb-3">
            Our Menu
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#2B1B17]">
            Crafted with intention
          </h2>
          <p className="mt-4 text-[#706561]">
            A small, seasonal menu — built around what's freshest, not what's
            easiest.
          </p>
        </div>
 
        {/* Tab switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-[#F5EBE0] rounded-full p-1.5 gap-1">
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? "bg-[#E65C40] text-[#FDFBF7] shadow-[0_8px_18px_-6px_rgba(230,92,64,0.55)]"
                      : "text-[#706561] hover:text-[#2B1B17]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
 
        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {MENU[activeTab].map((item) => (
            <div
              key={item.name}
              className="flex items-start justify-between gap-4 bg-[#F5EBE0] rounded-2xl p-6 border border-[#2B1B17]/5 hover:shadow-[0_16px_32px_-16px_rgba(43,27,23,0.18)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div>
                <h3 className="font-serif text-xl text-[#2B1B17]">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-[#706561] leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <span className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#2B1B17] text-[#FDFBF7] text-sm font-semibold">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
