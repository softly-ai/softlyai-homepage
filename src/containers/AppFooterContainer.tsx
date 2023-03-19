import Image from "next/image";
import Link from "next/link";
import Blog from "../../public/icons/blog.png";
import Facebook from "../../public/icons/facebook.png";
import LinkedIn from "../../public/icons/linkedin.png";
import Logo from "../../public/images/logo.png";

export default function AppFooterContainer() {
  return (
    <footer>
      <div className="container mx-auto p-4 py-16">
        <div className="flex justify-between mb-10">
          <div className="flex flex-col gap-6">
            <Image src={Logo} width={128} alt="SoftlyAI" />
            <p className="text-label text-gray100">
              회사명: 주식회자 소프트리에이아이 | 대표자: 박성준 | 사업자등록번호: 843-81-02613
            </p>
          </div>
          <nav className="flex gap-3">
            <div className="products-nav">
              <h3 className="font-bold px-4 pb-3">Products</h3>
              <div className="flex flex-col">
                <Link className="footer-link" href="/extract">
                  /extract
                </Link>
                <Link className="footer-link" href="/detect">
                  /detect
                </Link>
                <Link className="footer-link" href="/moderate">
                  /moderate
                </Link>
              </div>
            </div>
            <div className="publications-nav">
              <h3 className="font-bold px-4 pb-3">Publications</h3>
            </div>
            <div className="company-nav">
              <h3 className="font-bold px-4 pb-3">Company</h3>
              <div className="flex flex-col">
                <Link className="footer-link" href="/about">
                  About
                </Link>
                <Link className="footer-link" href="https://blog.softly.ai" target="_blank" rel="noopener noreferrer">
                  Blog
                </Link>
                <Link
                  className="footer-link"
                  href="https://careers.softly.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Careers
                </Link>
                <Link className="footer-link" href="/press">
                  Press
                </Link>
              </div>
            </div>
          </nav>
        </div>
        <div className="flex justify-between">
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
