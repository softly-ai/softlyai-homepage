import CTAButton from "./CTAButton";

export default function SolutionBanner() {
  return (
    <div>
      <div className="gradient-1">
        <div className="app-container py-20 labtop:py-[130px]">
          <div className="flex flex-col items-center gap-5 labtop:items-start labtop:gap-10">
            <h2 className="text-headline4 font-bold labtop:text-headline2">다양한 AI의 가능성을 탐색해 보세요</h2>
            <CTAButton />
          </div>
        </div>
      </div>
    </div>
  );
}
