import Link from "next/link";
import React from "react";

type Props = React.PropsWithChildren<{ to?: string }>;

export default function CTAButton(props: Props) {
  const text = props.children ?? "AI 도입 문의하기";

  return (
    <Link
      href={props.to ?? "https://99w83yas2g4.typeform.com/to/wG9Yeh2p"}
      target="_blank"
      rel="noopener noreferrer"
      className="cta button"
    >
      {text}
    </Link>
  );
}
