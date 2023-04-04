import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="ko">
      <Head>
        <link rel="icon" href="/softly_ai_favicon.ico" />
        <meta property="og:url" content="https://softly.ai/" />
        <meta property="og:image" content="https://softly.ai/images/thumbnail_1600x800.png" />
        <meta property="og:image:width" content="1600" />
        <meta property="og:image:height" content="800" />
        <meta property="og:type" content="website" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
