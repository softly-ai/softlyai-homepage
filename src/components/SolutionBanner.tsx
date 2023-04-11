import Button from "./Button";

export default function SolutionBanner() {
  return (
    <div>
      <div className="gradient-1">
        <div className="app-container py-20 md:py-[130px]">
          <div className="flex flex-col items-center gap-5 md:items-start md:gap-10">
            <h2 className="text-headline4 font-bold md:text-headline2">다양한 AI의 가능성을 탐색해 보세요</h2>
            <Button filled round href="https://99w83yas2g4.typeform.com/to/wG9Yeh2p" target="_blank">
              AI 도입 문의하기
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
