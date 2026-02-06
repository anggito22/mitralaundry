import { Star, Quote } from "lucide-react";
import { useTestimonials } from "@/hooks/useSupabaseData";

export function TestimonialsSection() {
  const { data: testimonials, loading, error } = useTestimonials();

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
    console.error('Error loading testimonials:', error);
    return null;
  }

  return (
    <section className="bg-background py-16 md:py-24" id="testimoni">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span>Testimoni Mitra</span>
          </div>

          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Apa Kata Mitra Kami?
          </h2>

          <p className="mb-12 text-muted-foreground">
            Mereka sudah merasakan manfaatnya. Sekarang giliran Anda!
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative rounded-2xl bg-card p-6 card-shadow transition-all duration-300 hover:card-shadow-hover"
            >
              {/* Quote icon */}
              <div className="absolute -top-3 left-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                  <Quote className="h-5 w-5" />
                </div>
              </div>

              {/* Rating */}
              <div className="mb-4 flex gap-1 pt-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-rating text-rating"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="mb-6 text-muted-foreground leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-border pt-4">
                {testimonial.avatar_url ? (
                  <img
                    src={testimonial.avatar_url}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                    {testimonial.name.charAt(0)}
                  </div>
                )}
                <div>
                  <h4 className="font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} • {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}