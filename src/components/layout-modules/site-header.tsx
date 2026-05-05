"use client";

import Link from "next/link";
import { Button, ErxesLogoIcon, Separator, Tooltip } from "../ui";
import ModeToggle from "../mode-toggle";
import { useAuth } from "@/modules/auth/hooks/useAuth";
import { AccounDropdown } from "@/modules/auth/components/profile-dropdown";
import { UserAvatar } from "../user-avatar";

import { useLayout } from "./layout-context";
import { IconCarouselHorizontal, IconCarouselHorizontalFilled } from "@tabler/icons-react";
import { MainContentWrapper } from "./main-content-wrapper";

export function SiteHeader() {
  const { user } = useAuth();
  const { isFluid, toggleFluid } = useLayout();

  return (
    <header className="sticky top-0 z-50 w-full shadow-2xs bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <MainContentWrapper className="flex h-16 items-center gap-4 px-4 md:px-6">
        <div className="flex items-center gap-2">
          <ErxesLogoIcon className="size-6" />
          <span className="text-lg font-semibold">Erxes Academy</span>
        </div>
        <div className="flex-1 flex items-center justify-end">
          <div className="flex-none flex items-center gap-2">
            <Separator orientation="vertical" className="h-6" />
            <Tooltip.Provider>
              <Tooltip>
                <Tooltip.Trigger asChild>
                  <Button variant={'ghost'} size={'icon'} onClick={toggleFluid}>
                    <IconCarouselHorizontal />
                  </Button>
                </Tooltip.Trigger>
                <Tooltip.Content>
                  Toggle Fluid
                </Tooltip.Content>
              </Tooltip>
            </Tooltip.Provider>
            <Separator orientation="vertical" className="h-6" />
          </div>
        </div>
        {
          user ? (
            <nav className="flex items-center gap-4">
              <AccounDropdown user={user} sideOffset={12} align="end">
                <Button variant={'ghost'} className="h-10">
                  <UserAvatar user={user} className="h-8 w-8 rounded-lg grayscale" />
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{user.name}</span>
                    <span className="text-accent-foreground truncate text-xs">
                      {user.email}
                    </span>
                  </div>
                </Button>
              </AccounDropdown>
            </nav>
          ) : (
            <>
              <ModeToggle.NavItem />
              <Separator orientation="vertical" className="h-6" />
              <nav className="flex items-center gap-4">
                <Link href="/login" className="text-sm font-medium hover:underline">
                  <Button size={'sm'}>
                    Login
                  </Button>
                </Link>
                <Link href="/sign-up" className="text-sm font-medium hover:underline">
                  <Button size={'sm'} variant={'outline'}>
                    Register
                  </Button>
                </Link>
              </nav>
            </>
          )
        }
      </MainContentWrapper>
    </header>
  )
}