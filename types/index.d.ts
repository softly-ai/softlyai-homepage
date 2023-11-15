export type SiteConfig = {
  mainNav: NavItem[];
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
);
