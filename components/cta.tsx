interface CTAProps {
  mainText: React.ReactNode;
  button: React.ReactNode;
}

export function CTA({ mainText, button }: CTAProps) {
  return (
    <section className="container">
      <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-black p-8 tablet:flex-row tablet:items-center tablet:px-[120px] tablet:py-[88px]">
        {mainText}
        {button}
      </div>
    </section>
  );
}
