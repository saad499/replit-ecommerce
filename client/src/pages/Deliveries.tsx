import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { EmptyState } from "@/components/ui/empty-state";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { 
  Truck, 
  MapPin, 
  Package,
  Navigation,
  Clock,
  CheckCircle2,
  Camera,
  Phone
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr, enUS, ar } from "date-fns/locale";
import type { Delivery } from "@shared/schema";

export default function Deliveries() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedDelivery, setSelectedDelivery] = useState<string | null>(null);

  const { data: deliveries, isLoading } = useQuery<Delivery[]>({
    queryKey: ["/api/deliveries", { status: statusFilter }],
  });

  const getLocale = () => {
    switch (language) {
      case "ar": return ar;
      case "en": return enUS;
      default: return fr;
    }
  };

  const updateStatusMutation = useMutation({
    mutationFn: async ({ deliveryId, status }: { deliveryId: string; status: string }) => {
      return apiRequest("PATCH", `/api/deliveries/${deliveryId}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deliveries"] });
      toast({
        title: t("common.success"),
        description: language === "fr" ? "Statut mis à jour" : 
                     language === "en" ? "Status updated" : "تم تحديث الحالة",
      });
    },
  });

  const mockDeliveries = deliveries || [
    { 
      id: "1", 
      orderId: "o1",
      livreurId: "l1",
      orderNumber: "CMD-2024-001", 
      status: "en_attente" as const,
      pickupAddress: "15 Rue de la Paix, Paris 75002",
      pickupLat: "48.8698",
      pickupLng: "2.3310",
      deliveryAddress: "42 Avenue des Champs-Élysées, Paris 75008",
      deliveryLat: "48.8707",
      deliveryLng: "2.3075",
      estimatedDistance: "3.5",
      proofPhotoUrl: null,
      pickedUpAt: null,
      deliveredAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      clientName: "Jean Dupont",
      clientPhone: "+33 6 12 34 56 78",
      productCount: 3,
      total: "125.00"
    },
    { 
      id: "2", 
      orderId: "o2",
      livreurId: "l1",
      orderNumber: "CMD-2024-002", 
      status: "pris_en_charge" as const,
      pickupAddress: "8 Rue du Commerce, Lyon 69001",
      pickupLat: "45.7640",
      pickupLng: "4.8357",
      deliveryAddress: "25 Place Bellecour, Lyon 69002",
      deliveryLat: "45.7578",
      deliveryLng: "4.8320",
      estimatedDistance: "2.1",
      proofPhotoUrl: null,
      pickedUpAt: new Date(Date.now() - 1800000),
      deliveredAt: null,
      createdAt: new Date(Date.now() - 3600000),
      updatedAt: new Date(Date.now() - 1800000),
      clientName: "Marie Martin",
      clientPhone: "+33 6 98 76 54 32",
      productCount: 1,
      total: "89.50"
    },
    { 
      id: "3", 
      orderId: "o3",
      livreurId: "l1",
      orderNumber: "CMD-2024-003", 
      status: "en_route" as const,
      pickupAddress: "12 Quai de la Gare, Marseille 13002",
      pickupLat: "43.3026",
      pickupLng: "5.3663",
      deliveryAddress: "5 Rue de la République, Marseille 13001",
      deliveryLat: "43.2965",
      deliveryLng: "5.3698",
      estimatedDistance: "4.2",
      proofPhotoUrl: null,
      pickedUpAt: new Date(Date.now() - 3600000),
      deliveredAt: null,
      createdAt: new Date(Date.now() - 7200000),
      updatedAt: new Date(Date.now() - 1800000),
      clientName: "Pierre Durand",
      clientPhone: "+33 6 11 22 33 44",
      productCount: 2,
      total: "210.00"
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "en_attente": return "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20";
      case "pris_en_charge": return "bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20";
      case "en_route": return "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20";
      case "livre": return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20";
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

  const getNextAction = (status: string) => {
    switch (status) {
      case "en_attente": return { 
        nextStatus: "pris_en_charge", 
        label: language === "fr" ? "Prendre en charge" : language === "en" ? "Pick Up" : "استلام" 
      };
      case "pris_en_charge": return { 
        nextStatus: "en_route", 
        label: language === "fr" ? "Démarrer la livraison" : language === "en" ? "Start Delivery" : "بدء التوصيل" 
      };
      case "en_route": return { 
        nextStatus: "livre", 
        label: language === "fr" ? "Marquer comme livré" : language === "en" ? "Mark Delivered" : "تأكيد التوصيل" 
      };
      default: return null;
    }
  };

  const filteredDeliveries = mockDeliveries.filter((d: any) => 
    statusFilter === "all" || d.status === statusFilter
  );

  const statuses = [
    { value: "all", label: t("common.all") },
    { value: "en_attente", label: getStatusLabel("en_attente") },
    { value: "pris_en_charge", label: getStatusLabel("pris_en_charge") },
    { value: "en_route", label: getStatusLabel("en_route") },
    { value: "livre", label: getStatusLabel("livre") },
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">{t("nav.deliveries")}</h1>
          <p className="text-muted-foreground mt-1">
            {filteredDeliveries.length} {language === "fr" ? "livraisons" : 
             language === "en" ? "deliveries" : "توصيلات"}
          </p>
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-status">
            <SelectValue placeholder={t("order.status")} />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {filteredDeliveries.length === 0 ? (
            <EmptyState
              icon={Truck}
              title={t("common.noResults")}
              description={language === "fr" 
                ? "Aucune livraison disponible" 
                : language === "en"
                  ? "No deliveries available"
                  : "لا توجد توصيلات متاحة"
              }
            />
          ) : (
            filteredDeliveries.map((delivery: any) => {
              const action = getNextAction(delivery.status);
              const isSelected = selectedDelivery === delivery.id;
              
              return (
                <Card 
                  key={delivery.id} 
                  className={`cursor-pointer transition-all ${isSelected ? 'ring-2 ring-primary' : 'hover-elevate'}`}
                  onClick={() => setSelectedDelivery(delivery.id)}
                  data-testid={`delivery-card-${delivery.id}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{delivery.orderNumber}</span>
                          <Badge variant="outline" className={getStatusColor(delivery.status)}>
                            {getStatusLabel(delivery.status)}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>
                            {formatDistanceToNow(new Date(delivery.createdAt), { 
                              addSuffix: true, 
                              locale: getLocale() 
                            })}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{delivery.total} €</p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Package className="h-3 w-3" />
                          <span>{delivery.productCount}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-start gap-2 text-sm">
                        <div className="h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center mt-0.5 shrink-0">
                          <div className="h-2 w-2 rounded-full bg-blue-500" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">
                            {language === "fr" ? "Retrait" : language === "en" ? "Pickup" : "الاستلام"}
                          </p>
                          <p className="truncate">{delivery.pickupAddress}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 text-sm">
                        <div className="h-5 w-5 rounded-full bg-green-500/10 flex items-center justify-center mt-0.5 shrink-0">
                          <MapPin className="h-3 w-3 text-green-500" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">
                            {language === "fr" ? "Livraison" : language === "en" ? "Delivery" : "التوصيل"}
                          </p>
                          <p className="truncate">{delivery.deliveryAddress}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">{delivery.clientName}</span>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <Phone className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Navigation className="h-3 w-3" />
                        <span>{delivery.estimatedDistance} km</span>
                      </div>
                    </div>

                    {action && (
                      <div className="flex gap-2 mt-4">
                        <Button 
                          className="flex-1"
                          onClick={(e) => {
                            e.stopPropagation();
                            updateStatusMutation.mutate({ 
                              deliveryId: delivery.id, 
                              status: action.nextStatus 
                            });
                          }}
                          disabled={updateStatusMutation.isPending}
                          data-testid={`button-action-${delivery.id}`}
                        >
                          {action.nextStatus === "livre" && <CheckCircle2 className="h-4 w-4 mr-2" />}
                          {action.label}
                        </Button>
                        {delivery.status === "en_route" && (
                          <Button variant="outline" size="icon" data-testid={`button-photo-${delivery.id}`}>
                            <Camera className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        <Card className="h-[600px] lg:sticky lg:top-20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">
              {language === "fr" ? "Carte des livraisons" : 
               language === "en" ? "Delivery Map" : "خريطة التوصيلات"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 h-[calc(100%-60px)]">
            <div className="h-full w-full bg-muted/50 flex items-center justify-center">
              <div className="text-center p-6">
                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">
                  {language === "fr" ? "Carte OpenStreetMap" : 
                   language === "en" ? "OpenStreetMap" : "خريطة OpenStreetMap"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {language === "fr" ? "Sélectionnez une livraison pour voir l'itinéraire" : 
                   language === "en" ? "Select a delivery to see the route" : 
                   "اختر توصيلة لرؤية المسار"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
