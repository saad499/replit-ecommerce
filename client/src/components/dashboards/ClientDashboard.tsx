import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/hooks/useAuth";
import { DashboardSkeleton } from "@/components/ui/loading-skeleton";
import { StatusBadge } from "@/components/ui/status-badge";
import { Link } from "wouter";
import { 
  ShoppingBag, 
  Package, 
  Truck,
  Heart,
  ArrowRight,
  Clock
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr, enUS, ar } from "date-fns/locale";

export function ClientDashboard() {
  const { t, language } = useLanguage();
  const { user } = useAuth();

  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/client/stats"],
  });

  const { data: recentOrders } = useQuery({
    queryKey: ["/api/orders", { role: "client", limit: 3 }],
  });

  const { data: featuredProducts } = useQuery({
    queryKey: ["/api/products", { featured: true, limit: 4 }],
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
    totalOrders: stats?.totalOrders || 12,
    activeOrders: stats?.activeOrders || 2,
    wishlistItems: stats?.wishlistItems || 8,
  };

  const mockRecentOrders = recentOrders || [
    { 
      id: "1", 
      orderNumber: "CMD-2024-001", 
      status: "en_cours_de_livraison", 
      total: "125.00", 
      itemCount: 3,
      createdAt: new Date().toISOString() 
    },
    { 
      id: "2", 
      orderNumber: "CMD-2024-002", 
      status: "livre", 
      total: "89.50", 
      itemCount: 1,
      createdAt: new Date(Date.now() - 86400000).toISOString() 
    },
    { 
      id: "3", 
      orderNumber: "CMD-2024-003", 
      status: "livre", 
      total: "210.00", 
      itemCount: 5,
      createdAt: new Date(Date.now() - 172800000).toISOString() 
    },
  ];

  const mockFeaturedProducts = featuredProducts || [
    { id: "1", name: "T-shirt Premium", price: "29.99", imageUrl: null },
    { id: "2", name: "Sneakers Sport", price: "89.00", imageUrl: null },
    { id: "3", name: "Casque Bluetooth", price: "79.99", imageUrl: null },
    { id: "4", name: "Veste Hiver", price: "129.00", imageUrl: null },
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">
            {t("auth.welcome")}, {user?.firstName || language === "fr" ? "Client" : language === "en" ? "Client" : "عميل"}!
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === "fr" ? "Découvrez nos derniers produits" : 
             language === "en" ? "Discover our latest products" : "اكتشف أحدث منتجاتنا"}
          </p>
        </div>
        <Button asChild data-testid="button-browse-products">
          <Link href="/products">
            <ShoppingBag className="h-4 w-4 mr-2" />
            {language === "fr" ? "Parcourir les produits" : 
             language === "en" ? "Browse Products" : "تصفح المنتجات"}
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title={language === "fr" ? "Total commandes" : language === "en" ? "Total Orders" : "إجمالي الطلبات"}
          value={mockStats.totalOrders}
          icon={Package}
          iconColor="bg-blue-500/10 text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title={language === "fr" ? "Commandes actives" : language === "en" ? "Active Orders" : "الطلبات النشطة"}
          value={mockStats.activeOrders}
          icon={Truck}
          iconColor="bg-green-500/10 text-green-600 dark:text-green-400"
        />
        <StatCard
          title={language === "fr" ? "Liste de souhaits" : language === "en" ? "Wishlist" : "قائمة الأمنيات"}
          value={mockStats.wishlistItems}
          icon={Heart}
          iconColor="bg-red-500/10 text-red-600 dark:text-red-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-lg font-semibold">
              {language === "fr" ? "Mes commandes récentes" : 
               language === "en" ? "My Recent Orders" : "طلباتي الأخيرة"}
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
                <Link key={order.id} href={`/orders/${order.id}`}>
                  <div 
                    className="flex items-center justify-between p-3 rounded-lg border hover-elevate cursor-pointer"
                    data-testid={`order-card-${order.id}`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{order.orderNumber}</span>
                        <StatusBadge status={order.status} />
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>
                          {formatDistanceToNow(new Date(order.createdAt), { 
                            addSuffix: true, 
                            locale: getLocale() 
                          })}
                        </span>
                        <span>•</span>
                        <span>
                          {order.itemCount} {language === "fr" ? "articles" : language === "en" ? "items" : "منتجات"}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{order.total} €</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-lg font-semibold">
              {language === "fr" ? "Produits populaires" : 
               language === "en" ? "Popular Products" : "المنتجات الشائعة"}
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/products">
                {t("common.viewAll")}
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {mockFeaturedProducts.map((product: any) => (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <div 
                    className="p-3 rounded-lg border hover-elevate cursor-pointer"
                    data-testid={`product-card-${product.id}`}
                  >
                    <div className="aspect-square rounded-md bg-muted mb-2 flex items-center justify-center">
                      <Package className="h-8 w-8 text-muted-foreground/40" />
                    </div>
                    <p className="font-medium text-sm truncate">{product.name}</p>
                    <p className="text-sm font-semibold text-primary">{product.price} €</p>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
