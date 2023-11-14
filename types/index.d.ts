export type SiteConfig = {
  mainNav: NavItem[];
  footer: FooterItem[];
};

type NavItemsWithDetail = {
  title: string;
  href: string;
  description?: string;
  comingSoon?: boolean;
  disabled?: boolean;
};

export type NavItem = {
  title: string;
} & (
  | {
      href: string;
      items?: never;
    }
  | {
      href?: string;
      items: NavItemsWithDetail[];
    }
);

type FooterItemWithDetail = {
  title: string;
  href: string;
};

export type FooterItem = {
  title: string;
} & (
  | {
      href: string;
      items?: never;
    }
  | {
      href?: string;
      items: FooterItemWithDetail[];
    }
);
