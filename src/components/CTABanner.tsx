import Link from "next/link";

export default function CTABanner() {
  return (
    <div>
      <div className="app-container">
        <div className="bg-yellow100 rounded  flex flex-col gap-6 items-center text-center pt-[60px] pb-12 px-5 labtop:pt-[76px] labtop:pb-[68px]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="text-headline4 font-extrabold text-gray900 labtop:text-headline3">
                지금 바로 AI를 도입하세요!
              </h3>
              <div>
                <p className="text-label text-gray800 labtop:text-paragraph">
                  AI를 활용해 더 매력적인 서비스를 개발하고 싶으신가요? SoftlyAI와 함께 AI가 열어주는 가능성을 탐색하고,
                  나만의 AI 솔루션을 도입하세요.
                </p>
              </div>
            </div>
          </div>
          <div>
            <Link
              href="https://99w83yas2g4.typeform.com/to/wG9Yeh2p"
              target="_blank"
              rel="noopener noreferrer"
              className="cta button"
            >
              AI 도입 문의하기
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
