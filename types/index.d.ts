export type SiteConfig = {
  mainNav: NavItem[];
};

type ProductNavItem = {
  title: string;
  description: string;
  href: string;
  external?: boolean;
  comingSoon?: boolean;
};

type NavItemsWithDetail = {
  title: string;
  href: string;
  description?: string;
  comingSoon?: boolean;
  disabled?: boolean;
  external?: boolean;
};

export type NavItem = {
  title: string;
} & (
  | {
      href: string;
      external?: boolean;
      items?: never;
    }
  | {
      href?: string;
      external?: boolean;
      items: NavItemsWithDetail[];
    }
  | {
      products: ProductNavItem[];
    }
);

type ProductLink = {
  title: string;
  description: string;
  version: "production" | "beta";
  href: string;
  external?: boolean;
};

type NavItemLink = {
  label: string;
  href: string;
  external?: boolean;
};

type NavigationItem = {
  label: string;
  products?: ProductLink[];
  links?: NavItemLink[];
  external?: boolean;
  href?: string;
};

type NavConfig = {
  mainNav: NavigationItem[];
};
