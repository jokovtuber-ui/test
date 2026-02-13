import { Bus } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card py-12 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Bus className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-foreground">
                TiketBus
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Layanan pemesanan tiket bus antarkota terpercaya. Melayani
              perjalanan nyaman ke seluruh tujuan favorit Anda sejak 2018.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">
              Layanan
            </h4>
            <ul className="space-y-2">
              {["Rute Populer", "Jadwal Bus", "Kelas Bus", "Promo"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">
              Kontak
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>+62 812-3456-7890</li>
              <li>info@tiketbus.id</li>
              <li>Jl. Terminal No. 1</li>
              <li>Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} TiketBus. Semua hak dilindungi.
          </p>
          <div className="flex items-center gap-6">
            {["Syarat & Ketentuan", "Kebijakan Privasi"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
