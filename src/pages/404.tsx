import Head from "next/head";
import Image from "next/image";
import ArrowRight from "@/components/ArrowRight";
import NavigationLink from "@/components/NavigationLink";
import CircleYellow from "../../public/images/circle-yellow.png";

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>SoftlyAI</title>
        <meta name="description" content="Make AI part of every business" />
        <meta content="SoftlyAI, softly, 소프트리, 소프트리에이아이, 소프틀리" name="keywords" />
        <meta property="og:title" content="SoftlyAI" />
        <meta
          property="og:description"
          content="Make AI part of every business. We believe AI has the potential to revolutionize the way we live, work, and interact, but only if it is developed in a way that is reliable, steerable, and responsible. We build impactful, powerful, and trustworthy AI that benefits every business and individual."
        />
      </Head>
      <div className="md:h-[calc(100vh-80px-351px)]">
        <div className="app-container flex flex-col items-center justify-center h-full w-full">
          <div className="flex flex-col gap-20">
            <div className="flex flex-col gap-4 items-center text-center">
              <div className="flex gap-4">
                <Image src={CircleYellow} alt="circle" />
                <Image src={CircleYellow} alt="circle" />
                <Image src={CircleYellow} alt="circle" />
              </div>
              <h2 className="text-[72px] uppercase text-yellow300 font-bold">Page Not Found</h2>
              <div className="text-sm text-gray100">
                <p>죄송합니다. 페이지를 찾을 수 없습니다.</p>
                <p>존재하지 않는 주소를 입력하셨거나,</p>
                <p>요청하신 페이지 주소가 변경, 삭제되어 찾을 수 없습니다.</p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <NavigationLink colored to="/" icon={<ArrowRight />}>
                홈으로 돌아가기
              </NavigationLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
