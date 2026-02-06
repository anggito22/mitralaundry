import { useTargetAudiences } from "@/hooks/useSupabaseData";
import { getIcon } from "@/lib/icons";

export function TargetAudienceSection() {
  const { data: audiences, loading, error } = useTargetAudiences();

  if (loading) {
    return (
      <section className="bg-card py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-muted-foreground">Memuat data...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    console.error('Error loading target audiences:', error);
    return null;
  }

  return (
    <section className="bg-card py-16 md:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span>Cocok untuk Siapa?</span>
          </div>

          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Apakah Anda Salah Satunya?
          </h2>

          <p className="mb-12 text-muted-foreground">
            Program mitra laundry kami terbuka untuk berbagai kalangan. Cek apakah Anda cocok!
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {audiences.map((audience) => {
            const Icon = getIcon(audience.icon);
            return (
              <div
                key={audience.id}
                className="group flex flex-col items-center rounded-2xl bg-background p-6 text-center transition-all duration-300 hover:bg-primary hover:card-shadow-hover"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-white/20 group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-sm font-semibold text-foreground transition-colors group-hover:text-white">
                  {audience.title}
                </h3>
                <p className="text-xs text-muted-foreground transition-colors group-hover:text-white/80">
                  {audience.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}