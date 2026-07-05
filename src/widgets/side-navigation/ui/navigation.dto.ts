export type NavigationSublink = {
  label: string;
  path: string;
};

export type NavigationItem = {
  icon: React.ReactNode;
  label: string;
  path: string;
  sublinks: NavigationSublink[];
};
