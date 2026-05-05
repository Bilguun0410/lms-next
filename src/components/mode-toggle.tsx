"use client";

import { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";

import { Switch } from "@/components/ui/switch";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { Sidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { IconMoon, IconSun, IconSunMoon } from "@tabler/icons-react";
import { Button, Tooltip } from "./ui";

function ModeToggleBase({ className }: { className?: string }) {
  const id = useId();
  const { setTheme, resolvedTheme } = useTheme();
  const [checked, setChecked] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      setChecked(resolvedTheme === "light");
    }
  }, [resolvedTheme, mounted]);

  const toggleSwitch = (checked: boolean) => {
    setChecked(checked);
    setTheme(checked ? "light" : "dark");
  };

  const toggleLight = (e: React.MouseEvent) => {
    e.stopPropagation();
    setChecked(false);
    setTheme("dark");
  };

  const toggleDark = (e: React.MouseEvent) => {
    e.stopPropagation();
    setChecked(true);
    setTheme("light");
  };

  if (!mounted) {
    return null;
  }

  return (
    <div
      className={cn("group inline-flex items-center gap-2", className)}
      data-state={checked ? "checked" : "unchecked"}
      onClick={(e) => e.stopPropagation()}
    >
      <span
        aria-controls={id}
        className="cursor-pointer text-right font-medium text-sm text-muted-foreground/70 group-data-[state=checked]:text-muted-foreground/30 hover:text-foreground transition-colors"
        id={`${id}-off`}
        onClick={toggleLight}
      >
        <IconMoon aria-hidden="true" size={16} />
      </span>
      <Switch
        aria-label="Toggle between dark and light mode"
        aria-labelledby={`${id}-off ${id}-on`}
        checked={checked}
        id={id}
        onCheckedChange={toggleSwitch}
      />
      <span
        aria-controls={id}
        className="cursor-pointer text-left font-medium text-sm text-muted-foreground/70 group-data-[state=unchecked]:text-muted-foreground/30 hover:text-foreground transition-colors"
        id={`${id}-on`}
        onClick={toggleDark}
      >
        <IconSun aria-hidden="true" size={16} />
      </span>
    </div>
  );
}

const MenuItem = ({ className }: { className?: string }) => {
  return (
    <Sidebar.MenuButton className={cn("justify-between", className)}>
      <span className="flex items-center gap-2">
        <IconSun className="size-4" />
        <span>Theme</span>
      </span>
      <ModeToggleBase />
    </Sidebar.MenuButton>
  );
};

const DropDownItem = ({ className }: { className?: string }) => {
  return (
    <DropdownMenu.Item className={cn("justify-between", className)} onSelect={(e) => e.preventDefault()}>
      <span className="flex items-center gap-2">
        <IconSunMoon className="size-4" />
        <span>Theme</span>
      </span>
      <ModeToggleBase />
    </DropdownMenu.Item>
  );
};

const NavItem = () => {
  const { setTheme, resolvedTheme } = useTheme();

  const toggleSwitch = () => {
    setTheme(resolvedTheme === "light" ? "dark" : "light");
  };

  return (
    <Tooltip.Provider>
      <Tooltip>
        <Tooltip.Trigger asChild>
          <Button variant={'ghost'} size={'icon'} onClick={toggleSwitch}>
            {
              resolvedTheme === "light" ? <IconMoon /> : <IconSun />
            }
          </Button>
        </Tooltip.Trigger>
        <Tooltip.Content>
          {
            resolvedTheme === "light" ? "Dark Mode" : "Light Mode"
          }
        </Tooltip.Content>
      </Tooltip>
    </Tooltip.Provider>
  )
}

const ModeToggle = Object.assign(ModeToggleBase, {
  MenuItem,
  DropDownItem,
  NavItem,
});

export default ModeToggle;
