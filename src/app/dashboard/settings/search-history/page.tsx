import { redirect } from "next/navigation"
import { UNFINISHED_SETTINGS_ENABLED } from "@/lib/features"
import { HistorialBusqueda } from "@/app/ui/dashboard/config/searchHistory"

export default function HistorialBusquedaPage() {
  if (!UNFINISHED_SETTINGS_ENABLED) redirect("/dashboard/settings")
  return <HistorialBusqueda />
}
