import { useBenefits } from "@/hooks/useSupabaseData";
import { getIcon } from "@/lib/icons";

export function BenefitsSection() {
  const { data: benefits, loading, error } = useBenefits();

  if (loading) {
    return (
      <section className="bg-muted py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-muted-foreground">Memuat data...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    console.error('Error loading benefits:', error);
    return null;
  }

  return (
    <section className="bg-muted py-16 md:py-24" id="keuntungan">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-2 text-sm font-medium text-secondary">
            <span>Keuntungan Mitra</span>
          </div>

          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Mengapa Harus Gabung Jadi Mitra?
          </h2>

          <p className="mb-12 text-muted-foreground">
            Banyak keuntungan yang bisa Anda dapatkan tanpa harus repot mengurus operasional laundry!
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = getIcon(benefit.icon);
            return (
              <div
                key={benefit.id}
                className="group rounded-2xl bg-card p-6 card-shadow transition-all duration-300 hover:card-shadow-hover hover:-translate-y-1"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}