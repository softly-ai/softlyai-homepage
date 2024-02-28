interface TechnicalSafetyProps {}

export function TechnicalSafety(props: TechnicalSafetyProps) {
  return (
    <section className="pb-20">
      <div className="container mb-16 mt-20 flex flex-col items-center">
        <div className="flex w-full flex-col justify-between gap-6 rounded-3xl bg-[#f2f2f2] px-32 py-20">
          <h2 className="max-w-sm text-pretty text-3xl font-bold">
            Enterprise-ready compliance
          </h2>
          <p className="max-w-md">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Atque, cum
            consequuntur! Molestias vel at commodi doloribus aspernatur ab vero
            temporibus laboriosam alias? Aut sunt possimus temporibus impedit
          </p>
        </div>
      </div>
    </section>
  );
}
