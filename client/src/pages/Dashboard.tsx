import { useRole } from "@/contexts/RoleContext";
import { AdminDashboard } from "@/components/dashboards/AdminDashboard";
import { CommercantDashboard } from "@/components/dashboards/CommercantDashboard";
import { LivreurDashboard } from "@/components/dashboards/LivreurDashboard";
import { ClientDashboard } from "@/components/dashboards/ClientDashboard";

export default function Dashboard() {
  const { role } = useRole();

  switch (role) {
    case "admin":
      return <AdminDashboard />;
    case "commercant":
      return <CommercantDashboard />;
    case "livreur":
      return <LivreurDashboard />;
    case "client":
    default:
      return <ClientDashboard />;
  }
}
