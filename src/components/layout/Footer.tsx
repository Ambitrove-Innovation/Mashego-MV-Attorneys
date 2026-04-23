import { Logo } from "../ui/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-gray-400">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Logo className="w-8 h-8 text-white" />
            <h3 className="font-clash text-xl text-white pt-1">MASHEGO MV</h3>
          </div>
          <p>Professional legal solutions tailored to your needs.</p>
        </div>

        <div>
          <h4 className="text-white mb-3 font-medium">Contact</h4>
          <div className="space-y-1">
            <p>073 008 3181</p>
            <p>Pretoria, South Africa</p>
          </div>
        </div>

        <div>
          <h4 className="text-white mb-3 font-medium">Address</h4>
          <div className="space-y-1">
            <p>10 Ouklipmuur Ave</p>
            <p>Willow Park Manor</p>
            <p>Pretoria, 0184</p>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 mt-10 font-grotesk tracking-wide">
        © {currentYear} Mashego MV Attorneys
      </div>
    </footer>
  );
}
