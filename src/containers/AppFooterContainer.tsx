import Image from "next/image";
import Link from "next/link";
import routes from "@/routes";
import { Navigation } from "@/types";
import Blog from "../../public/icons/blog.png";
import Facebook from "../../public/icons/facebook.png";
import LinkedIn from "../../public/icons/linkedin.png";
import Logo from "../../public/images/logo.svg";

export default function AppFooterContainer() {
  const flattenRoutes = routes.reduce((acc, route) => {
    if (route.subNavItems) {
      return [...acc, ...route.subNavItems];
    }
    return [...acc, route];
  }, [] as Array<Partial<Navigation>>);

  const gridItems = Array.from({ length: 6 }, (_, index) => {
    const route = flattenRoutes[index];
    return (
      route && (
        <Link
          key={route.label}
          href={route.url!}
          target={route.isExtrenal ? "_blank" : ""}
          rel={route.isExtrenal ? "noopener noreferrer" : ""}
          className="pl-2 py-2"
        >
          {route.label}
        </Link>
      )
    );
  });

  return (
    <footer>
      <div className="app-container py-10 flex flex-col gap-10 md:py-20">
        <div className="flex flex-col gap-10 items-start md:flex-row md:justify-between">
          <div className="flex flex-col gap-6">
            <Link href="/">
              <Image src={Logo} width={143} alt="SoftlyAI" />
            </Link>
            <p className="text-label text-gray100">
              회사명: 주식회자 소프트리에이아이 | 대표자: 박성준 | 사업자등록번호: 843-81-02613
            </p>
          </div>
          <div className="grid grid-cols-2 grid-rows-3 gap-x-5 md:gap-x-10">{gridItems}</div>
        </div>
        <div className="flex flex-col gap-3 md:flex-row justify-between">
          <div>
            <p className="text-label text-gray100">2023 © SoftlyAI. All Rights Reserved</p>
          </div>
          <div className="flex gap-2">
            <p className="text-label text-gray100">Email: contact@softly.ai</p>
            <div className="flex gap-2 items-center justify-center">
              <Link href="https://www.facebook.com/SoftlyAI" target="_blank" rel="noopener noreferrer">
                <Image src={Facebook} width={24} alt="Facebook" />
              </Link>
              <Link href="https://www.linkedin.com/company/softly-ai" target="_blank" rel="noopener noreferrer">
                <Image src={LinkedIn} width={24} alt="LinkedIn" />
              </Link>
              <Link href="https://blog.softly.ai" target="_blank" rel="noopener noreferrer">
                <Image src={Blog} width={24} alt="Blog" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
