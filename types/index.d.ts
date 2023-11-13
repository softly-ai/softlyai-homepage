export type MainNavItem = NavItem | NavGroup;

export type SiteConfig = {
  mainNav: NavItem[];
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

export type IconProps = {
  className?: string;
  viewBox?: string;
};
