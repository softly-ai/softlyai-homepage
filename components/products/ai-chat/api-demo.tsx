interface APIDemoProps {}

export function APIDemo(props: APIDemoProps) {
  return (
    <div className="min-h-[337px] w-full tablet:min-h-[417px]">
      <video
        className="h-[337px] w-full tablet:h-[417px]"
        src="/videos/product_api_main-section.mov"
        autoPlay
        loop
        muted
      ></video>
    </div>
  );
}
