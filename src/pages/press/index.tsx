import Head from "next/head";
import PressContainer from "@/containers/PressContainer";

export default function press() {
  return (
    <>
      <Head>
        <title>SoftlyAI - Press</title>
        <meta content="Make AI part of every business" name="description" />
        <meta content="SoftlyAI, softly, 소프트리, 소프트리에이아이, 소프틀리" name="keywords" />
        <meta property="og:title" content="SoftlyAI - Press" />
        <meta property="og:description" content="미디어 속 SoftlyAI는 어떻게 비추어지는지 확인하세요." />
      </Head>
      <PressContainer />
    </>
  );
}
