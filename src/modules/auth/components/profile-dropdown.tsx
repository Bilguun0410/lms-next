"use client";

import React from "react";
import { DropdownMenu } from "@/components/ui";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { IUser } from "../types";
import { UserAvatar } from "@/components/user-avatar";
import {
  IconDashboard,
  IconSettings,
  IconUserCircle,
} from "@tabler/icons-react";
import ModeToggle from "@/components/mode-toggle";
import { LogOut } from "./log-out";

type Props = {
  user: IUser;
  children?: React.ReactNode;
  className?: string;
  align?: "start" | "end" | "center";
  sideOffset?: number;
  side?: "top" | "right" | "bottom" | "left";
  alignOffset?: number;
  shouldHideGroup?: boolean;
};

export function AccounDropdown({
  user,
  children,
  className,
  align,
  sideOffset,
  side,
  alignOffset,
  shouldHideGroup,
  ...props
}: Omit<React.ComponentProps<typeof DropdownMenu>, "children"> & Props) {
  return (
    <DropdownMenu {...props}>
      <DropdownMenu.Trigger
        className={cn("text-sm font-medium", className)}
        asChild
      >
        {children}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content
        className="text-xs"
        sideOffset={sideOffset}
        align={align}
        side={side}
        alignOffset={alignOffset}
      >
        <DropdownMenu.Label className="p-0 font-normal">
          <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
            <UserAvatar user={user} className="h-8 w-8 rounded-lg" editable />
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="text-muted-foreground truncate text-xs">
                {user.email}
              </span>
            </div>
          </div>
        </DropdownMenu.Label>
        {!shouldHideGroup && (
          <>
            <DropdownMenu.Separator />
            <DropdownMenu.Item asChild className="text-xs hover:bg-primary/10!">
              <Link href="/dashboard">
                <IconDashboard />
                Dashboard
              </Link>
            </DropdownMenu.Item>
          </>
        )}
        <DropdownMenu.Separator />
        <DropdownMenu.Group>
          <DropdownMenu.Item asChild className="text-xs hover:bg-primary/10!">
            <Link href="/account">
              <IconUserCircle />
              Account
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Item asChild className="text-xs hover:bg-primary/10!">
            <Link href="/settings">
              <IconSettings />
              Settings
            </Link>
          </DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <ModeToggle.DropDownItem className="text-xs hover:bg-primary/10!" />
        <DropdownMenu.Separator />
        <LogOut />
        <DropdownMenu.Separator />
        <DropdownMenu.Item
          asChild
          className="text-xs hover:bg-primary/10!"
          disabled
        >
          <span className="text-muted-foreground justify-end">v1.0.0 beta</span>
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
