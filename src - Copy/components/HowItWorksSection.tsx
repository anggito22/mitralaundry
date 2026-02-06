import { useHowItWorksSteps } from "@/hooks/useSupabaseData";
import { getIcon } from "@/lib/icons";

export function HowItWorksSection() {
  const { data: steps, loading, error } = useHowItWorksSteps();

  if (loading) {
    return (
      <section className="bg-background py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-muted-foreground">Memuat data...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    console.error('Error loading steps:', error);
    return null;
  }

  return (
    <section className="bg-background py-16 md:py-24" id="cara-kerja">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span>Cara Kerja</span>
          </div>

          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            {steps.length} Langkah Mudah Jadi Mitra
          </h2>

          <p className="mb-12 text-muted-foreground">
            Prosesnya sangat simpel. Anda tidak perlu pusing dengan operasional laundry!
          </p>
        </div>

        <div className="relative">
          {/* Connection line for desktop */}
          <div className="absolute left-0 right-0 top-1/2 hidden h-0.5 -translate-y-1/2 bg-border lg:block" />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = getIcon(step.icon);
              return (
                <div key={step.id} className="relative">
                  <div className="group flex flex-col items-center text-center">
                    {/* Step number badge */}
                    <div className="relative mb-6">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-card card-shadow transition-all duration-300 group-hover:card-shadow-hover group-hover:-translate-y-1">
                        <Icon className="h-10 w-10 text-primary" />
                      </div>
                      <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white">
                        {step.step_number}
                      </div>
                    </div>

                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}