interface CTAProps {
  mainText: React.ReactNode;
  button: React.ReactNode;
}

export function CTA({ mainText, button }: CTAProps) {
  return (
    <div className="container flex items-center justify-between rounded-3xl bg-black px-[120px] py-[88px]">
      <h2 className="text-[28px] font-extrabold leading-[34px] tracking-[-1.5px] text-[rgba(241,241,241,1)]">
        {mainText}
      </h2>
      {button}
    </div>
  );
}
