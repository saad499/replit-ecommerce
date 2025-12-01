import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { DashboardSkeleton } from "@/components/ui/loading-skeleton";
import { StatusBadge } from "@/components/ui/status-badge";
import { Link } from "wouter";
import { 
  Package, 
  ShoppingCart, 
  DollarSign,
  TrendingUp,
  Plus,
  Eye,
  ArrowRight
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr, enUS, ar } from "date-fns/locale";

export function CommercantDashboard() {
  const { t, language } = useLanguage();

  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/commercant/stats"],
  });

  const { data: recentOrders } = useQuery({
    queryKey: ["/api/orders", { role: "commercant", limit: 5 }],
  });

  const { data: bestSellers } = useQuery({
    queryKey: ["/api/products/best-sellers"],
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
    totalProducts: stats?.totalProducts || 45,
    pendingOrders: stats?.pendingOrders || 12,
    revenue: stats?.revenue || 8750,
    deliveryRate: stats?.deliveryRate || 94,
  };

  const mockRecentOrders = recentOrders || [
    { id: "1", orderNumber: "CMD-2024-001", status: "en_preparation", total: "125.00", clientName: "Jean Dupont", createdAt: new Date().toISOString() },
    { id: "2", orderNumber: "CMD-2024-002", status: "en_cours_de_livraison", total: "89.50", clientName: "Marie Martin", createdAt: new Date(Date.now() - 3600000).toISOString() },
    { id: "3", orderNumber: "CMD-2024-003", status: "livre", total: "210.00", clientName: "Pierre Durand", createdAt: new Date(Date.now() - 7200000).toISOString() },
  ];

  const mockBestSellers = bestSellers || [
    { id: "1", name: "T-shirt Premium", salesCount: 156, stock: 24, price: "29.99" },
    { id: "2", name: "Sneakers Sport", salesCount: 89, stock: 12, price: "89.00" },
    { id: "3", name: "Casque Bluetooth", salesCount: 67, stock: 8, price: "79.99" },
    { id: "4", name: "Veste Hiver", salesCount: 45, stock: 15, price: "129.00" },
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">{t("nav.dashboard")}</h1>
          <p className="text-muted-foreground mt-1">
            {language === "fr" ? "Gérez votre boutique" : 
             language === "en" ? "Manage your store" : "إدارة متجرك"}
          </p>
        </div>
        <Button asChild data-testid="button-add-product">
          <Link href="/products/new">
            <Plus className="h-4 w-4 mr-2" />
            {t("product.add")}
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={t("dashboard.products")}
          value={mockStats.totalProducts}
          icon={Package}
          trend={{ value: 5, isPositive: true }}
          iconColor="bg-blue-500/10 text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title={language === "fr" ? "Commandes en attente" : language === "en" ? "Pending Orders" : "الطلبات المعلقة"}
          value={mockStats.pendingOrders}
          icon={ShoppingCart}
          iconColor="bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
        />
        <StatCard
          title={t("dashboard.revenue")}
          value={`${mockStats.revenue.toLocaleString()} €`}
          icon={DollarSign}
          trend={{ value: 12, isPositive: true }}
          iconColor="bg-green-500/10 text-green-600 dark:text-green-400"
        />
        <StatCard
          title={language === "fr" ? "Taux de livraison" : language === "en" ? "Delivery Rate" : "معدل التوصيل"}
          value={`${mockStats.deliveryRate}%`}
          icon={TrendingUp}
          trend={{ value: 2, isPositive: true }}
          iconColor="bg-purple-500/10 text-purple-600 dark:text-purple-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-lg font-semibold">
              {t("dashboard.recentOrders")}
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/orders">
                {t("common.viewAll")}
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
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
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{order.orderNumber}</p>
                      <StatusBadge status={order.status} />
                    </div>
                    <p className="text-sm text-muted-foreground">{order.clientName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{order.total} €</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(order.createdAt), { 
                        addSuffix: true, 
                        locale: getLocale() 
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-lg font-semibold">
              {t("dashboard.bestSellers")}
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/products">
                {t("common.viewAll")}
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockBestSellers.map((product: any, index: number) => (
                <div 
                  key={product.id} 
                  className="flex items-center justify-between p-3 rounded-lg border hover-elevate"
                  data-testid={`product-row-${product.id}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium truncate">{product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {product.salesCount} {language === "fr" ? "ventes" : language === "en" ? "sales" : "مبيعات"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{product.price} €</p>
                    <p className="text-xs text-muted-foreground">
                      {t("product.stock")}: {product.stock}
                    </p>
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
