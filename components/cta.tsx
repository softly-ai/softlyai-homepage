interface CTAProps {
  mainText: React.ReactNode;
  button: React.ReactNode;
}

export function CTA({ mainText, button }: CTAProps) {
  return (
    <section className="container">
      <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-black p-8 tablet:flex-row tablet:items-center tablet:px-[120px] tablet:py-[88px]">
        <h2 className="text-[28px] font-extrabold leading-[34px] tracking-[-1.5px] text-[rgba(241,241,241,1)]">
          {mainText}
        </h2>
        {button}
      </div>
    </section>
  );
}
