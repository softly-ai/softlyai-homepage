export type Navigation = {
  label: string;
  url?: string;
  isExtrenal?: boolean;
  isExpanded?: boolean;
  subNavItems?: Navigation[];
};
