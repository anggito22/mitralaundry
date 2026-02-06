import { Button } from "@/components/ui/button";
import { MessageCircle, CheckCircle, Phone } from "lucide-react";
import { useSiteSettings, getWhatsAppLink } from "@/hooks/useSupabaseData";

const quickFacts = [
  "Pendaftaran GRATIS",
  "Tanpa modal besar",
  "Langsung dapat komisi",
];

export function CtaSection() {
  const { settings } = useSiteSettings();
  const WHATSAPP_LINK = getWhatsAppLink(settings);

  return (
    <section className="relative overflow-hidden bg-primary py-16 md:py-24">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-white blur-3xl" />
        <div className="absolute -right-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-white blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            Siap Jadi Mitra Laundry?
          </h2>

          <p className="mb-8 text-lg text-white/80">
            Jangan lewatkan kesempatan untuk mendapatkan penghasilan tambahan dengan cara yang mudah. 
            Hubungi kami sekarang dan mulai perjalanan bisnis Anda!
          </p>

          {/* Quick facts */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {quickFacts.map((fact, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2"
              >
                <CheckCircle className="h-5 w-5 text-secondary" />
                <span className="text-sm font-medium text-white">{fact}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              variant="whatsapp"
              size="xl"
              asChild
              className="w-full sm:w-auto"
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-6 w-6" />
                Chat WhatsApp Sekarang
              </a>
            </Button>
          </div>

          {/* Contact info */}
          <div className="mt-8 flex items-center justify-center gap-2 text-white/70">
            <Phone className="h-4 w-4" />
            <span className="text-sm">
              Atau hubungi: {settings.business_phone || '0812-3456-7890'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}