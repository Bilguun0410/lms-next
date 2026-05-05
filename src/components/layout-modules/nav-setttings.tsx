import type { Icon } from "@tabler/icons-react";
import { Sidebar } from "../ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { INavigationMenu } from "../types/nav";

export function NavSettings({
  menu,
}: {
  menu: INavigationMenu[keyof INavigationMenu];
}) {
  const pathname = usePathname();

  return (
    <Sidebar.Group>
      <Sidebar.GroupLabel>{menu.groupTitle}</Sidebar.GroupLabel>
      <Sidebar.GroupContent className="flex flex-col gap-2">
        <Sidebar.Menu>
          {menu.items.map((item) => (
            <Sidebar.MenuItem key={item.title}>
              <Link href={item.url}>
                <Sidebar.MenuButton
                  tooltip={item.title}
                  className="cursor-pointer!"
                  isActive={pathname === item.url}
                >
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </Sidebar.MenuButton>
              </Link>
            </Sidebar.MenuItem>
          ))}
        </Sidebar.Menu>
      </Sidebar.GroupContent>
    </Sidebar.Group>
  );
}
