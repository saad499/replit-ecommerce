import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRole } from "@/contexts/RoleContext";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { OrderCardSkeleton } from "@/components/ui/loading-skeleton";
import { 
  Search, 
  Filter,
  Eye,
  FileText,
  Package,
  Clock
} from "lucide-react";
import { formatDistanceToNow, format } from "date-fns";
import { fr, enUS, ar } from "date-fns/locale";
import type { Order } from "@shared/schema";

export default function Orders() {
  const { t, language } = useLanguage();
  const { role } = useRole();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data: orders, isLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders", { role, status: statusFilter }],
  });

  const getLocale = () => {
    switch (language) {
      case "ar": return ar;
      case "en": return enUS;
      default: return fr;
    }
  };

  const mockOrders = orders || [
    { 
      id: "1", 
      orderNumber: "CMD-2024-001", 
      clientId: "c1",
      commercantId: "m1",
      livreurId: "l1",
      status: "en_preparation" as const, 
      subtotal: "145.00",
      discount: "20.00",
      total: "125.00",
      shippingAddress: "42 Avenue des Champs-Élysées, Paris",
      shippingCity: "Paris",
      shippingPostalCode: "75008",
      notes: null,
      isPaid: false,
      paidAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      clientName: "Jean Dupont",
      itemCount: 3
    },
    { 
      id: "2", 
      orderNumber: "CMD-2024-002", 
      clientId: "c2",
      commercantId: "m1",
      livreurId: "l1",
      status: "en_cours_de_livraison" as const, 
      subtotal: "89.50",
      discount: "0",
      total: "89.50",
      shippingAddress: "15 Rue de la Paix, Lyon",
      shippingCity: "Lyon",
      shippingPostalCode: "69001",
      notes: null,
      isPaid: false,
      paidAt: null,
      createdAt: new Date(Date.now() - 3600000),
      updatedAt: new Date(),
      clientName: "Marie Martin",
      itemCount: 1
    },
    { 
      id: "3", 
      orderNumber: "CMD-2024-003", 
      clientId: "c3",
      commercantId: "m1",
      livreurId: "l2",
      status: "livre" as const, 
      subtotal: "210.00",
      discount: "0",
      total: "210.00",
      shippingAddress: "8 Place Bellecour, Lyon",
      shippingCity: "Lyon",
      shippingPostalCode: "69002",
      notes: null,
      isPaid: true,
      paidAt: new Date(Date.now() - 86400000),
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 86400000),
      clientName: "Pierre Durand",
      itemCount: 5
    },
    { 
      id: "4", 
      orderNumber: "CMD-2024-004", 
      clientId: "c4",
      commercantId: "m1",
      livreurId: null,
      status: "annule" as const, 
      subtotal: "45.00",
      discount: "0",
      total: "45.00",
      shippingAddress: "12 Rue du Commerce, Marseille",
      shippingCity: "Marseille",
      shippingPostalCode: "13001",
      notes: "Client absent",
      isPaid: false,
      paidAt: null,
      createdAt: new Date(Date.now() - 259200000),
      updatedAt: new Date(Date.now() - 172800000),
      clientName: "Sophie Bernard",
      itemCount: 2
    },
  ];

  const filteredOrders = mockOrders.filter((order: any) => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.clientName?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statuses = [
    { value: "all", label: t("common.all") },
    { value: "en_preparation", label: t("status.en_preparation") },
    { value: "en_cours_de_livraison", label: t("status.en_cours_de_livraison") },
    { value: "livre", label: t("status.livre") },
    { value: "annule", label: t("status.annule") },
  ];

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">{t("nav.orders")}</h1>
        <p className="text-muted-foreground mt-1">
          {filteredOrders.length} {language === "fr" ? "commandes" : 
           language === "en" ? "orders" : "طلبات"}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t("common.search")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-status">
            <Filter className="h-4 w-4 mr-2" />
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

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <OrderCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredOrders.length === 0 ? (
        <EmptyState
          icon={Package}
          title={t("common.noResults")}
          description={language === "fr" 
            ? "Aucune commande ne correspond à votre recherche" 
            : language === "en"
              ? "No orders match your search"
              : "لا توجد طلبات تطابق بحثك"
          }
        />
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    {language === "fr" ? "Commande" : language === "en" ? "Order" : "الطلب"}
                  </TableHead>
                  <TableHead>
                    {language === "fr" ? "Client" : language === "en" ? "Customer" : "العميل"}
                  </TableHead>
                  <TableHead>{t("order.status")}</TableHead>
                  <TableHead>{t("common.date")}</TableHead>
                  <TableHead className="text-right">{t("order.total")}</TableHead>
                  <TableHead className="text-right">{t("common.actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order: any) => (
                  <TableRow key={order.id} data-testid={`order-row-${order.id}`}>
                    <TableCell>
                      <div className="font-medium">{order.orderNumber}</div>
                      <div className="text-sm text-muted-foreground">
                        {order.itemCount} {language === "fr" ? "articles" : language === "en" ? "items" : "منتجات"}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>{order.clientName}</div>
                      <div className="text-sm text-muted-foreground truncate max-w-[200px]">
                        {order.shippingCity}
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={order.status} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <Clock className="h-3 w-3" />
                        {formatDistanceToNow(new Date(order.createdAt), { 
                          addSuffix: true, 
                          locale: getLocale() 
                        })}
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-semibold">
                      {order.total} €
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" asChild data-testid={`button-view-${order.id}`}>
                          <Link href={`/orders/${order.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="icon" data-testid={`button-invoice-${order.id}`}>
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
