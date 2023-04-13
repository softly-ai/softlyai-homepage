import Link from "next/link";
import React from "react";

type Props = React.PropsWithChildren<{ to?: string }>;

export default function CTAButton(props: Props) {
  const text = props.children ?? "AI 도입 문의하기";

  return (
    <Link
      href={props.to ?? "https://195cgp443hh.typeform.com/to/Gl4kaMrY"}
      target="_blank"
      rel="noopener noreferrer"
      className="cta button"
    >
      {text}
    </Link>
  );
}
