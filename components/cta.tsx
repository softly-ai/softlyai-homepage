interface CTAProps {
  mainText: React.ReactNode;
  button: React.ReactNode;
}

export function CTA({ mainText, button }: CTAProps) {
  return (
    <section className="container">
      <div className="flex flex-col gap-6 rounded-3xl bg-black px-8 py-16 tablet:flex-row tablet:items-center tablet:justify-between tablet:px-[120px] tablet:py-[88px]">
        {mainText}
        {button}
      </div>
    </section>
  );
}
