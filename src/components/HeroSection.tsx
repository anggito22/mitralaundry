import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";
import { useSiteSettings, getWhatsAppLink } from "@/hooks/useSupabaseData";

export function HeroSection() {
  const { settings } = useSiteSettings();
  const WHATSAPP_LINK = getWhatsAppLink(settings);

  return (
    <section className="relative min-h-[600px] overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 pt-20">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <div className="container relative z-10 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span>í²¼ Peluang Bisnis Tanpa Modal Besar</span>
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
            Raih Penghasilan Tambahan dengan{" "}
            <span className="text-primary">Jadi Mitra Laundry</span>
          </h1>

          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            Tanpa modal besar, tanpa repot operasional. Cukup rekomendasikan layanan kami dan dapatkan komisi menarik setiap transaksi!
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              variant="whatsapp"
              size="xl"
              asChild
              className="w-full sm:w-auto"
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-6 w-6" />
                Daftar Sekarang Gratis
              </a>
            </Button>

            <Button
              variant="outline"
              size="xl"
              asChild
              className="w-full sm:w-auto"
            >
              <a href="#cara-kerja">
                Pelajari Lebih Lanjut
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">100+</span>
              <span>Mitra Aktif</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">1000+</span>
              <span>Transaksi/Bulan</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">4.8â˜…</span>
              <span>Rating Pelanggan</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
