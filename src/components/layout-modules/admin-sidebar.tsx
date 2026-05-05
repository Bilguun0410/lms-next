"use client";

import * as React from "react";
import { IconDashboard, IconUser, type Icon } from "@tabler/icons-react";

import { NavMain } from "@/components/layout-modules";
import { NavUser } from "@/components/layout-modules";
import { Sidebar } from "@/components/ui/sidebar";
import { useAuth } from "@/modules/auth/hooks/useAuth";
import Link from "next/link";
import { ErxesLogoIcon } from "../ui";
import { NavSettings } from "./nav-setttings";
import { usePathname } from "next/navigation";
import { INavigationMenu } from "../types/nav";

const navigation: INavigationMenu = {
  navMain: {
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: IconDashboard,
      },
    ],
  },
  navSettings: {
    groupTitle: "Settings",
    items: [
      {
        title: "Profile",
        url: "/settings",
        icon: IconUser,
      },
    ],
  },
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAuth();
  const pathname = usePathname();
  const isSettingsPath = pathname.startsWith("/settings");
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <Sidebar.Header>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <Sidebar.MenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5! bg-transparent h-10!"
            >
              <Link href="/">
                <div className="flex size-8 rounded-lg items-center justify-center overflow-hidden flex-none shadow-xs">
                  <ErxesLogoIcon className="size-7 flex-none text-primary" />
                </div>
                <span className="text-sm font-normal text-accent-foreground">
                  Erxes Academy
                </span>
              </Link>
            </Sidebar.MenuButton>
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Header>
      <Sidebar.Content>
        {isSettingsPath ? (
          <NavSettings menu={navigation.navSettings} />
        ) : (
          <NavMain items={navigation.navMain.items} />
        )}
      </Sidebar.Content>
      <Sidebar.Footer>{user && <NavUser user={user} />}</Sidebar.Footer>
    </Sidebar>
  );
}
