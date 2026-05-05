import { IconLogout } from "@tabler/icons-react"
import { DropdownMenu } from "@/components/ui/dropdown-menu"
import { useLogout } from "../hooks/useLogout";

export const LogOut = () => {
  const { handleLogout, loading } = useLogout();
  return (
    <DropdownMenu.Item onClick={handleLogout} disabled={loading} className="text-destructive hover:bg-destructive/10 text-xs">
      <IconLogout />
      Log out
    </DropdownMenu.Item>
  )
}