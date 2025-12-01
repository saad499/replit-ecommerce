import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { useLanguage } from "@/contexts/LanguageContext";
import { DashboardSkeleton } from "@/components/ui/loading-skeleton";
import { StatusBadge } from "@/components/ui/status-badge";
import { 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign,
  TrendingUp,
  Store,
  Truck,
  User
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr, enUS, ar } from "date-fns/locale";

export function AdminDashboard() {
  const { t, language } = useLanguage();

  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/admin/stats"],
  });

  const { data: recentOrders } = useQuery({
    queryKey: ["/api/orders", { limit: 5 }],
  });

  const { data: userStats } = useQuery({
    queryKey: ["/api/admin/user-stats"],
  });

  const getLocale = () => {
    switch (language) {
      case "ar": return ar;
      case "en": return enUS;
      default: return fr;
    }
  };

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  const mockStats = {
    totalUsers: stats?.totalUsers || 156,
    totalOrders: stats?.totalOrders || 1247,
    totalRevenue: stats?.totalRevenue || 45680,
    totalProducts: stats?.totalProducts || 328,
  };

  const mockUserStats = {
    admins: userStats?.admins || 2,
    commercants: userStats?.commercants || 12,
    livreurs: userStats?.livreurs || 25,
    clients: userStats?.clients || 117,
  };

  const mockRecentOrders = recentOrders || [
    { id: "1", orderNumber: "CMD-2024-001", status: "en_preparation", total: "125.00", createdAt: new Date().toISOString() },
    { id: "2", orderNumber: "CMD-2024-002", status: "en_cours_de_livraison", total: "89.50", createdAt: new Date(Date.now() - 3600000).toISOString() },
    { id: "3", orderNumber: "CMD-2024-003", status: "livre", total: "210.00", createdAt: new Date(Date.now() - 7200000).toISOString() },
    { id: "4", orderNumber: "CMD-2024-004", status: "en_preparation", total: "45.00", createdAt: new Date(Date.now() - 10800000).toISOString() },
    { id: "5", orderNumber: "CMD-2024-005", status: "livre", total: "178.25", createdAt: new Date(Date.now() - 14400000).toISOString() },
  ];

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">{t("nav.dashboard")}</h1>
        <p className="text-muted-foreground mt-1">
          {language === "fr" ? "Vue d'ensemble de la plateforme" : 
           language === "en" ? "Platform overview" : "نظرة عامة على المنصة"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={t("dashboard.totalUsers")}
          value={mockStats.totalUsers}
          icon={Users}
          trend={{ value: 12, isPositive: true }}
          iconColor="bg-blue-500/10 text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title={t("dashboard.totalOrders")}
          value={mockStats.totalOrders}
          icon={ShoppingCart}
          trend={{ value: 8, isPositive: true }}
          iconColor="bg-green-500/10 text-green-600 dark:text-green-400"
        />
        <StatCard
          title={t("dashboard.totalRevenue")}
          value={`${mockStats.totalRevenue.toLocaleString()} €`}
          icon={DollarSign}
          trend={{ value: 15, isPositive: true }}
          iconColor="bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
        />
        <StatCard
          title={t("dashboard.products")}
          value={mockStats.totalProducts}
          icon={Package}
          trend={{ value: 5, isPositive: true }}
          iconColor="bg-purple-500/10 text-purple-600 dark:text-purple-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-lg font-semibold">
              {language === "fr" ? "Utilisateurs par rôle" : 
               language === "en" ? "Users by Role" : "المستخدمون حسب الدور"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-red-500/5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <span className="font-medium">{t("role.admin")}</span>
                </div>
                <span className="text-xl font-bold">{mockUserStats.admins}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-blue-500/5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Store className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="font-medium">{t("role.commercant")}</span>
                </div>
                <span className="text-xl font-bold">{mockUserStats.commercants}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-green-500/5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <Truck className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <span className="font-medium">{t("role.livreur")}</span>
                </div>
                <span className="text-xl font-bold">{mockUserStats.livreurs}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-purple-500/5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="font-medium">{t("role.client")}</span>
                </div>
                <span className="text-xl font-bold">{mockUserStats.clients}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-lg font-semibold">
              {t("dashboard.recentOrders")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockRecentOrders.map((order: any) => (
                <div 
                  key={order.id} 
                  className="flex items-center justify-between p-3 rounded-lg border hover-elevate"
                  data-testid={`order-row-${order.id}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{order.orderNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(order.createdAt), { 
                        addSuffix: true, 
                        locale: getLocale() 
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={order.status} />
                    <span className="font-semibold">{order.total} €</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
