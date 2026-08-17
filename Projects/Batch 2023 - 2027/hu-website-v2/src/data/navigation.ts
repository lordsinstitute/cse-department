export interface NavigationItem {
  label: string;
  href: `/${string}`;
}

export const navigation: NavigationItem[] = [
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Programs",
    href: "/programs",
  },
  {
    label: "Events",
    href: "/events",
  },
  {
    label: "Open Build Week",
    href: "/open-build-week",
  },
  {
    label: "Community",
    href: "/community",
  },
  {
    label: "Contact",
    href: "/contact",
  },
  {
    label: "Resources",
    href: "/resources",
  },
];
