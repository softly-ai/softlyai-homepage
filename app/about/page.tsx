import Link from "next/link";

import { AboutHero } from "@/components/about/hero";
import { News } from "@/components/about/news";
import { Publications } from "@/components/about/publications";
import { Values } from "@/components/about/values";

export default function Page() {
  return (
    <>
      <AboutHero />
      <Values />
      <Publications />
      <News />
    </>
  );
}
