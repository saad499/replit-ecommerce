import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRole } from "@/contexts/RoleContext";
import { DashboardSkeleton } from "@/components/ui/loading-skeleton";
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Package,
  ShoppingCart,
  Users,
  Truck,
  Star
} from "lucide-react";

export default function Statistics() {
  const { t, language } = useLanguage();
  const { role } = useRole();

  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/statistics", { role }],
  });

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  const isAdmin = role === "admin";

  const mockStats = stats || {
    revenue: {
      total: 45680,
      thisMonth: 12450,
      lastMonth: 10230,
      growth: 21.7,
    },
    orders: {
      total: 1247,
      thisMonth: 156,
      completed: 1089,
      cancelled: 45,
    },
    products: {
      total: 328,
      active: 302,
      outOfStock: 26,
    },
    users: isAdmin ? {
      total: 156,
      commercants: 12,
      livreurs: 25,
      clients: 117,
    } : null,
    deliveries: {
      total: 1089,
      onTime: 1012,
      late: 77,
      rate: 92.9,
    },
    ratings: {
      average: 4.6,
      total: 892,
    },
  };

  const monthlyData = [
    { month: language === "fr" ? "Jan" : language === "en" ? "Jan" : "يناير", revenue: 8500, orders: 89 },
    { month: language === "fr" ? "Fév" : language === "en" ? "Feb" : "فبراير", revenue: 9200, orders: 102 },
    { month: language === "fr" ? "Mar" : language === "en" ? "Mar" : "مارس", revenue: 10800, orders: 125 },
    { month: language === "fr" ? "Avr" : language === "en" ? "Apr" : "أبريل", revenue: 11500, orders: 134 },
    { month: language === "fr" ? "Mai" : language === "en" ? "May" : "مايو", revenue: 12450, orders: 156 },
  ];

  const topProducts = [
    { name: "T-shirt Premium", sales: 156, revenue: 4680 },
    { name: "Sneakers Sport", sales: 89, revenue: 7921 },
    { name: "Casque Bluetooth", sales: 67, revenue: 5359 },
    { name: "Veste Hiver", sales: 45, revenue: 5805 },
    { name: "Montre Connectée", sales: 78, revenue: 14039 },
  ];

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">{t("nav.statistics")}</h1>
        <p className="text-muted-foreground mt-1">
          {language === "fr" ? "Analyses et rapports" : 
           language === "en" ? "Analytics and reports" : "التحليلات والتقارير"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={t("dashboard.totalRevenue")}
          value={`${mockStats.revenue.total.toLocaleString()} €`}
          icon={DollarSign}
          trend={{ value: mockStats.revenue.growth, isPositive: true }}
          iconColor="bg-green-500/10 text-green-600 dark:text-green-400"
        />
        <StatCard
          title={t("dashboard.totalOrders")}
          value={mockStats.orders.total}
          icon={ShoppingCart}
          iconColor="bg-blue-500/10 text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title={t("dashboard.products")}
          value={mockStats.products.total}
          icon={Package}
          iconColor="bg-purple-500/10 text-purple-600 dark:text-purple-400"
        />
        <StatCard
          title={t("dashboard.satisfaction")}
          value={mockStats.ratings.average.toFixed(1)}
          icon={Star}
          iconColor="bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-lg font-semibold">
              {language === "fr" ? "Revenus mensuels" : 
               language === "en" ? "Monthly Revenue" : "الإيرادات الشهرية"}
            </CardTitle>
            <TrendingUp className="h-5 w-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyData.map((data, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{data.month}</span>
                    <span className="text-muted-foreground">{data.revenue.toLocaleString()} €</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${(data.revenue / 15000) * 100}%` }}
                    />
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
            <BarChart3 className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {product.sales} {language === "fr" ? "ventes" : language === "en" ? "sales" : "مبيعات"}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold">{product.revenue.toLocaleString()} €</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">
              {language === "fr" ? "Commandes" : language === "en" ? "Orders" : "الطلبات"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {language === "fr" ? "Ce mois" : language === "en" ? "This month" : "هذا الشهر"}
                </span>
                <span className="font-semibold">{mockStats.orders.thisMonth}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {language === "fr" ? "Complétées" : language === "en" ? "Completed" : "مكتملة"}
                </span>
                <span className="font-semibold text-green-600">{mockStats.orders.completed}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {language === "fr" ? "Annulées" : language === "en" ? "Cancelled" : "ملغاة"}
                </span>
                <span className="font-semibold text-red-600">{mockStats.orders.cancelled}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">
              {language === "fr" ? "Livraisons" : language === "en" ? "Deliveries" : "التوصيلات"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {language === "fr" ? "Total" : language === "en" ? "Total" : "الإجمالي"}
                </span>
                <span className="font-semibold">{mockStats.deliveries.total}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {language === "fr" ? "À temps" : language === "en" ? "On time" : "في الوقت"}
                </span>
                <span className="font-semibold text-green-600">{mockStats.deliveries.onTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {language === "fr" ? "Taux de réussite" : language === "en" ? "Success rate" : "معدل النجاح"}
                </span>
                <span className="font-semibold">{mockStats.deliveries.rate}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">
              {language === "fr" ? "Produits" : language === "en" ? "Products" : "المنتجات"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {language === "fr" ? "Total" : language === "en" ? "Total" : "الإجمالي"}
                </span>
                <span className="font-semibold">{mockStats.products.total}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {language === "fr" ? "Actifs" : language === "en" ? "Active" : "نشط"}
                </span>
                <span className="font-semibold text-green-600">{mockStats.products.active}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {language === "fr" ? "Rupture de stock" : language === "en" ? "Out of stock" : "نفذ من المخزون"}
                </span>
                <span className="font-semibold text-red-600">{mockStats.products.outOfStock}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {isAdmin && mockStats.users && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Users className="h-5 w-5" />
              {t("dashboard.totalUsers")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <p className="text-3xl font-bold">{mockStats.users.total}</p>
                <p className="text-sm text-muted-foreground">
                  {language === "fr" ? "Total" : language === "en" ? "Total" : "الإجمالي"}
                </p>
              </div>
              <div className="text-center p-4 rounded-lg bg-blue-500/10">
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{mockStats.users.commercants}</p>
                <p className="text-sm text-muted-foreground">{t("role.commercant")}</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-green-500/10">
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{mockStats.users.livreurs}</p>
                <p className="text-sm text-muted-foreground">{t("role.livreur")}</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-purple-500/10">
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{mockStats.users.clients}</p>
                <p className="text-sm text-muted-foreground">{t("role.client")}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
