/** Aderemi Adewoye's video testimonial (approved by him for use on the website). */
export default function FleetTestimonial({ background = "var(--cream)" }: { background?: string }) {
  return (
    <section className="py-16 md:py-20" style={{ background }}>
      <div style={{ maxWidth: "960px" }} className="mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-[320px_1fr] gap-10 items-center">
        <video
          className="w-full max-w-[320px] mx-auto rounded-xl"
          style={{ boxShadow: "0 30px 60px -25px rgba(14,30,56,.45)", background: "var(--navy)" }}
          controls
          playsInline
          preload="none"
          poster="/videos/aderemi-adewoye-testimonial.jpg"
        >
          <source src="/videos/aderemi-adewoye-testimonial.mp4" type="video/mp4" />
        </video>
        <div>
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>From a client</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>
            Hear it from the man who ran the fleet
          </h2>
          <p className="text-base leading-relaxed mb-5" style={{ color: "var(--ink-soft)" }}>
            The methods in this work were built and tested on real fleets in Nigeria. Aderemi Adewoye led logistics on one of
            them, and here he talks about working with Shina and the SALCOMMS team.
          </p>
          <p className="font-semibold" style={{ color: "var(--navy)" }}>Aderemi Adewoye</p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>Former Head of Logistics, Guinness Nigeria</p>
        </div>
      </div>
    </section>
  );
}
