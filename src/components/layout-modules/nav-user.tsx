"use client"

import { Sidebar } from "@/components/ui/sidebar"
import { IUser } from "@/modules/auth/types"
import { AccounDropdown } from "@/modules/auth/components/profile-dropdown"
import { UserAvatar } from "../user-avatar"
import { IconDotsVertical } from "@tabler/icons-react"

export function NavUser({
  user,
}: {
  user: IUser
}) {
  const { isMobile } = Sidebar.useSidebar()

  return (
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <AccounDropdown
          user={user}
          className="w-(--radix-dropdown-menu-trigger-width) bg-background min-w-56 rounded-lg"
          side={isMobile ? "bottom" : "right"}
          align="end"
          sideOffset={4}
          shouldHideGroup
        >
          <Sidebar.MenuButton
            size="default"
            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground h-12! w-full"
          >
            <UserAvatar user={user} className="h-8 w-8 rounded-lg grayscale" />
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="text-accent-foreground truncate text-xs">
                {user.email}
              </span>
            </div>
            <IconDotsVertical className="ml-auto size-4" />
          </Sidebar.MenuButton>
        </AccounDropdown>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  )
}
