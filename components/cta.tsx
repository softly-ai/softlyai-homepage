interface CTAProps {
  mainText: React.ReactNode;
  button: React.ReactNode;
}

export function CTA({ mainText, button }: CTAProps) {
  return (
    <section className="container">
      <div className="flex flex-col gap-5 rounded-[24px] bg-secondary px-7 py-10 tablet:flex-row tablet:items-center tablet:justify-between tablet:px-[120px] tablet:py-[88px]">
        {mainText}
        {button}
      </div>
    </section>
  );
}
