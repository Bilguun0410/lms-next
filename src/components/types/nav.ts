import type { Icon } from "@tabler/icons-react";

export interface INavigationItem {
  title: string;
  url: string;
  icon?: Icon;
}

export interface INavigationMenu {
  [key: string]: {
    groupTitle?: string;
    items: INavigationItem[];
  };
}
