interface CTAProps {
  mainText: React.ReactNode;
  button: React.ReactNode;
}

export function CTA({ mainText, button }: CTAProps) {
  return (
    <section className="container">
      <div className="flex flex-row items-center justify-between gap-8 rounded-3xl bg-black px-[120px] py-[88px]">
        {mainText}
        {button}
      </div>
    </section>
  );
}
