import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { DashboardSkeleton } from "@/components/ui/loading-skeleton";
import { StarRating } from "@/components/ui/star-rating";
import { Link } from "wouter";
import { 
  Truck, 
  MapPin, 
  Star,
  Clock,
  CheckCircle2,
  Navigation,
  ArrowRight,
  Package
} from "lucide-react";

export function LivreurDashboard() {
  const { t, language } = useLanguage();

  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/livreur/stats"],
  });

  const { data: pendingDeliveries } = useQuery({
    queryKey: ["/api/deliveries", { status: "pending" }],
  });

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  const mockStats = {
    todayDeliveries: stats?.todayDeliveries || 8,
    completedDeliveries: stats?.completedDeliveries || 156,
    kmTraveled: stats?.kmTraveled || 1240,
    satisfaction: stats?.satisfaction || 4.8,
  };

  const mockDeliveries = pendingDeliveries || [
    { 
      id: "1", 
      orderNumber: "CMD-2024-001", 
      status: "en_attente",
      pickupAddress: "15 Rue de la Paix, Paris",
      deliveryAddress: "42 Avenue des Champs-Élysées, Paris",
      distance: 3.5,
      clientName: "Jean Dupont",
      productCount: 3
    },
    { 
      id: "2", 
      orderNumber: "CMD-2024-002", 
      status: "pris_en_charge",
      pickupAddress: "8 Rue du Commerce, Lyon",
      deliveryAddress: "25 Place Bellecour, Lyon",
      distance: 2.1,
      clientName: "Marie Martin",
      productCount: 1
    },
    { 
      id: "3", 
      orderNumber: "CMD-2024-003", 
      status: "en_route",
      pickupAddress: "12 Quai de la Gare, Marseille",
      deliveryAddress: "5 Rue de la République, Marseille",
      distance: 4.2,
      clientName: "Pierre Durand",
      productCount: 2
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "en_attente": return "bg-gray-500/10 text-gray-700 dark:text-gray-400";
      case "pris_en_charge": return "bg-purple-500/10 text-purple-700 dark:text-purple-400";
      case "en_route": return "bg-blue-500/10 text-blue-700 dark:text-blue-400";
      case "livre": return "bg-green-500/10 text-green-700 dark:text-green-400";
      default: return "bg-gray-500/10 text-gray-700 dark:text-gray-400";
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, Record<string, string>> = {
      en_attente: { fr: "En attente", en: "Pending", ar: "قيد الانتظار" },
      pris_en_charge: { fr: "Pris en charge", en: "Picked Up", ar: "تم الاستلام" },
      en_route: { fr: "En route", en: "On the Way", ar: "في الطريق" },
      livre: { fr: "Livré", en: "Delivered", ar: "تم التوصيل" },
    };
    return labels[status]?.[language] || status;
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">{t("nav.dashboard")}</h1>
          <p className="text-muted-foreground mt-1">
            {language === "fr" ? "Vos livraisons du jour" : 
             language === "en" ? "Your deliveries today" : "توصيلاتك اليوم"}
          </p>
        </div>
        <Button asChild data-testid="button-view-map">
          <Link href="/deliveries">
            <Navigation className="h-4 w-4 mr-2" />
            {language === "fr" ? "Voir la carte" : language === "en" ? "View Map" : "عرض الخريطة"}
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={language === "fr" ? "Livraisons aujourd'hui" : language === "en" ? "Today's Deliveries" : "توصيلات اليوم"}
          value={mockStats.todayDeliveries}
          icon={Truck}
          iconColor="bg-blue-500/10 text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title={language === "fr" ? "Total livrées" : language === "en" ? "Total Delivered" : "إجمالي التوصيلات"}
          value={mockStats.completedDeliveries}
          icon={CheckCircle2}
          trend={{ value: 8, isPositive: true }}
          iconColor="bg-green-500/10 text-green-600 dark:text-green-400"
        />
        <StatCard
          title={t("dashboard.kmTraveled")}
          value={`${mockStats.kmTraveled} km`}
          icon={MapPin}
          iconColor="bg-purple-500/10 text-purple-600 dark:text-purple-400"
        />
        <StatCard
          title={t("dashboard.satisfaction")}
          value={mockStats.satisfaction.toFixed(1)}
          icon={Star}
          iconColor="bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
        />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
          <CardTitle className="text-lg font-semibold">
            {language === "fr" ? "Livraisons en cours" : 
             language === "en" ? "Current Deliveries" : "التوصيلات الجارية"}
          </CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/deliveries">
              {t("common.viewAll")}
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockDeliveries.map((delivery: any) => (
              <div 
                key={delivery.id} 
                className="p-4 rounded-lg border hover-elevate"
                data-testid={`delivery-card-${delivery.id}`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{delivery.orderNumber}</span>
                      <Badge variant="outline" className={getStatusColor(delivery.status)}>
                        {getStatusLabel(delivery.status)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{delivery.clientName}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm">
                      <Package className="h-4 w-4" />
                      <span>{delivery.productCount} {language === "fr" ? "articles" : language === "en" ? "items" : "منتجات"}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{delivery.distance} km</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm">
                    <div className="h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {language === "fr" ? "Retrait" : language === "en" ? "Pickup" : "الاستلام"}
                      </p>
                      <p>{delivery.pickupAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <div className="h-5 w-5 rounded-full bg-green-500/10 flex items-center justify-center mt-0.5">
                      <MapPin className="h-3 w-3 text-green-500" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {language === "fr" ? "Livraison" : language === "en" ? "Delivery" : "التوصيل"}
                      </p>
                      <p>{delivery.deliveryAddress}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  {delivery.status === "en_attente" && (
                    <Button size="sm" className="flex-1" data-testid={`button-pickup-${delivery.id}`}>
                      {language === "fr" ? "Prendre en charge" : language === "en" ? "Pick Up" : "استلام"}
                    </Button>
                  )}
                  {delivery.status === "pris_en_charge" && (
                    <Button size="sm" className="flex-1" data-testid={`button-start-${delivery.id}`}>
                      {language === "fr" ? "Commencer la livraison" : language === "en" ? "Start Delivery" : "بدء التوصيل"}
                    </Button>
                  )}
                  {delivery.status === "en_route" && (
                    <Button size="sm" className="flex-1" data-testid={`button-complete-${delivery.id}`}>
                      {language === "fr" ? "Marquer comme livré" : language === "en" ? "Mark as Delivered" : "تأكيد التوصيل"}
                    </Button>
                  )}
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/deliveries/${delivery.id}`}>
                      <Navigation className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
