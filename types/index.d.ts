export type SiteConfig = {
  mainNav: (NavItem | NavGroup)[];
};

export type NavItem = {
  title: string;
  href: string;
};

export type NavGroup = {
  title: string;
  items: NavItemWithDetails[];
};

export type NavItemWithDetails = NavItem & {
  description?: string;
  comingSoon?: boolean;
  disabled?: boolean;
};
