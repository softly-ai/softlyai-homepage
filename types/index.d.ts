export type MainNavItem = NavItem | NavGroup;

export type SiteConfig = {
  mainNav: MainNavItem[];
};

export type NavItem = {
  title: string;
  href: string;
};

export type NavGroup = {
  title: string;
  subItems: NavItemWithDetails[];
};

export type NavItemWithDetails = NavItem & {
  description?: string;
  comingSoon?: boolean;
  disabled?: boolean;
};

export type IconProps = {
  className?: string;
  viewBox?: string;
};
