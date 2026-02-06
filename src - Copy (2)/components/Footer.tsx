import { Shirt, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { useSiteSettings, getWhatsAppLink } from "@/hooks/useSupabaseData";

export function Footer() {
  const { settings } = useSiteSettings();
  const WHATSAPP_LINK = getWhatsAppLink(settings);

  return (
    <footer className="bg-foreground py-12 text-white">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Shirt className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">Mitra Laundry</span>
            </div>
            <p className="mb-4 max-w-md text-sm text-white/60 leading-relaxed">
              Platform kemitraan laundry terpercaya. Kami membantu Anda memulai bisnis laundry 
              tanpa perlu modal besar dan ribet dengan operasional.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-whatsapp/90"
            >
              <MessageCircle className="h-4 w-4" />
              Hubungi Kami
            </a>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold">Kontak</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{settings.business_address || 'Jl. Laundry Bersih No. 123, Jakarta'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>{settings.business_phone || '0812-3456-7890'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>{settings.business_email || 'mitra@laundry.com'}</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold">Tautan</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <a href="#cara-kerja" className="transition-colors hover:text-white">
                  Cara Kerja
                </a>
              </li>
              <li>
                <a href="#keuntungan" className="transition-colors hover:text-white">
                  Keuntungan Mitra
                </a>
              </li>
              <li>
                <a href="#testimoni" className="transition-colors hover:text-white">
                  Testimoni
                </a>
              </li>
              <li>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  Daftar Mitra
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/40">
          <p>© {new Date().getFullYear()} Mitra Laundry. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}