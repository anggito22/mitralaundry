import { CheckCircle, Building2, Truck, Shirt, ArrowRight } from "lucide-react";

const solutions = [
  "Tanpa perlu beli mesin cuci atau pengering",
  "Tanpa perlu sewa tempat besar",
  "Tanpa perlu hire karyawan khusus laundry",
  "Modal awal sangat minimal",
  "Penghasilan dari setiap orderan",
];

export function SolutionSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 md:py-24">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-white blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white">
              <CheckCircle className="h-4 w-4" />
              <span>Solusi Cerdas untuk Anda</span>
            </div>

            <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
              Gabung Jadi Mitra Laundry Kami!
            </h2>

            <p className="mb-8 text-lg text-white/80">
              Anda hanya perlu menyediakan lokasi penerimaan. Semua proses cuci, 
              setrika, lipat, dan packing <strong className="text-white">100% dikerjakan oleh tim pusat kami</strong>.
            </p>

            <ul className="space-y-4">
              {solutions.map((solution, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <span className="text-white/90">{solution}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right content - Visual flow */}
          <div className="relative">
            <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-sm">
              <h3 className="mb-6 text-center text-xl font-semibold text-white">
                Alur Kerja Sederhana
              </h3>
              
              <div className="space-y-4">
                <FlowItem
                  icon={Building2}
                  title="Anda (Mitra)"
                  description="Terima laundry dari pelanggan di lokasi Anda"
                />
                <div className="flex justify-center">
                  <ArrowRight className="h-6 w-6 rotate-90 text-white/50" />
                </div>
                <FlowItem
                  icon={Truck}
                  title="Tim Kami"
                  description="Jemput laundry dari lokasi mitra"
                />
                <div className="flex justify-center">
                  <ArrowRight className="h-6 w-6 rotate-90 text-white/50" />
                </div>
                <FlowItem
                  icon={Shirt}
                  title="Laundry Pusat"
                  description="Proses cuci, kering, setrika, lipat"
                />
                <div className="flex justify-center">
                  <ArrowRight className="h-6 w-6 rotate-90 text-white/50" />
                </div>
                <FlowItem
                  icon={Building2}
                  title="Kembali ke Mitra"
                  description="Laundry bersih siap diambil pelanggan"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowItem({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white/10 p-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-white">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <h4 className="font-semibold text-white">{title}</h4>
        <p className="text-sm text-white/70">{description}</p>
      </div>
    </div>
  );
}
