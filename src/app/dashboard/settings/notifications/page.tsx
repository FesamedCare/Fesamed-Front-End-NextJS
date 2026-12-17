import { redirect } from "next/navigation"
import { UNFINISHED_SETTINGS_ENABLED } from "@/lib/features"
import { Notificaciones } from "@/app/ui/dashboard/config/notifications"

export default function NotificacionesPage() {
  if (!UNFINISHED_SETTINGS_ENABLED) redirect("/dashboard/settings")
  return <Notificaciones />
}
