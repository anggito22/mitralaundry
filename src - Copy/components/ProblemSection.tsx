import { XCircle } from "lucide-react";
import { useProblems } from "@/hooks/useSupabaseData";
import { getIcon } from "@/lib/icons";

export function ProblemSection() {
  const { data: problems, loading, error } = useProblems();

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
    console.error('Error loading problems:', error);
    return null;
  }

  return (
    <section className="bg-card py-16 md:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-destructive/10 px-4 py-2 text-sm font-medium text-destructive">
            <XCircle className="h-4 w-4" />
            <span>Masalah Buka Laundry Konvensional</span>
          </div>

          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Buka Laundry Sendiri?{" "}
            <span className="text-destructive">Banyak Tantangannya!</span>
          </h2>

          <p className="mb-12 text-muted-foreground">
            Sebelum memutuskan buka laundry konvensional, pertimbangkan dulu hambatan-hambatan ini:
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => {
            const Icon = getIcon(problem.icon);
            return (
              <div
                key={problem.id}
                className="group rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:border-destructive/30 hover:card-shadow-hover"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10 text-destructive transition-colors group-hover:bg-destructive group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {problem.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Transition text */}
        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground">
            Tapi tenang, ada <strong className="text-primary">solusi yang lebih mudah...</strong>
          </p>
        </div>
      </div>
    </section>
  );
}