import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { EmptyState } from "@/components/ui/empty-state";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus,
  CreditCard,
  Package,
  MapPin
} from "lucide-react";

interface CartItemType {
  id: string;
  productId: string;
  productName: string;
  price: string;
  quantity: number;
  size?: string;
  color?: string;
  imageUrl?: string;
}

export default function Cart() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [shippingAddress, setShippingAddress] = useState("");
  const [shippingCity, setShippingCity] = useState("");
  const [shippingPostalCode, setShippingPostalCode] = useState("");

  const { data: cartItems, isLoading } = useQuery<CartItemType[]>({
    queryKey: ["/api/cart"],
  });

  const mockCartItems: CartItemType[] = cartItems || [
    { 
      id: "1", 
      productId: "p1", 
      productName: "T-shirt Premium Coton", 
      price: "29.99", 
      quantity: 2,
      size: "M",
      color: "Blanc"
    },
    { 
      id: "2", 
      productId: "p2", 
      productName: "Sneakers Sport Air", 
      price: "89.00", 
      quantity: 1,
      size: "42",
      color: "Noir/Blanc"
    },
  ];

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ itemId, quantity }: { itemId: string; quantity: number }) => {
      return apiRequest("PATCH", `/api/cart/${itemId}`, { quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (itemId: string) => {
      return apiRequest("DELETE", `/api/cart/${itemId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: language === "fr" ? "Article retiré" : language === "en" ? "Item removed" : "تم إزالة المنتج",
      });
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", "/api/orders", {
        shippingAddress,
        shippingCity,
        shippingPostalCode,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      toast({
        title: t("common.success"),
        description: language === "fr" ? "Commande créée avec succès" : 
                     language === "en" ? "Order created successfully" : "تم إنشاء الطلب بنجاح",
      });
      navigate("/orders");
    },
    onError: () => {
      toast({
        title: t("common.error"),
        variant: "destructive",
      });
    },
  });

  const subtotal = mockCartItems.reduce((sum, item) => 
    sum + parseFloat(item.price) * item.quantity, 0
  );
  const shipping = 5.99;
  const total = subtotal + shipping;

  if (!isLoading && mockCartItems.length === 0) {
    return (
      <div className="p-6">
        <h1 className="font-heading text-3xl font-bold mb-6">{t("nav.cart")}</h1>
        <EmptyState
          icon={ShoppingCart}
          title={t("cart.empty")}
          description={language === "fr" 
            ? "Ajoutez des produits pour commencer vos achats" 
            : language === "en"
              ? "Add products to start shopping"
              : "أضف منتجات لبدء التسوق"
          }
          action={{
            label: language === "fr" ? "Voir les produits" : language === "en" ? "Browse Products" : "تصفح المنتجات",
            onClick: () => navigate("/products"),
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="font-heading text-3xl font-bold">{t("nav.cart")}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {mockCartItems.map((item) => (
            <Card key={item.id} data-testid={`cart-item-${item.id}`}>
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="h-24 w-24 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <Package className="h-8 w-8 text-muted-foreground/30" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold">{item.productName}</h3>
                        <div className="flex gap-2 mt-1 text-sm text-muted-foreground">
                          {item.size && (
                            <span>{t("product.size")}: {item.size}</span>
                          )}
                          {item.color && (
                            <span>{t("product.color")}: {item.color}</span>
                          )}
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => removeItemMutation.mutate(item.id)}
                        data-testid={`button-remove-${item.id}`}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantityMutation.mutate({ 
                            itemId: item.id, 
                            quantity: Math.max(1, item.quantity - 1) 
                          })}
                          disabled={item.quantity <= 1}
                          data-testid={`button-decrease-${item.id}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <Button 
                          variant="outline" 
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantityMutation.mutate({ 
                            itemId: item.id, 
                            quantity: item.quantity + 1 
                          })}
                          data-testid={`button-increase-${item.id}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <p className="font-semibold text-lg">
                        {(parseFloat(item.price) * item.quantity).toFixed(2)} €
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                {t("order.shipping")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">{t("order.address")}</label>
                <Input 
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder={language === "fr" ? "Adresse complète" : language === "en" ? "Full address" : "العنوان الكامل"}
                  data-testid="input-address"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {language === "fr" ? "Ville" : language === "en" ? "City" : "المدينة"}
                  </label>
                  <Input 
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    data-testid="input-city"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {language === "fr" ? "Code postal" : language === "en" ? "Postal Code" : "الرمز البريدي"}
                  </label>
                  <Input 
                    value={shippingPostalCode}
                    onChange={(e) => setShippingPostalCode(e.target.value)}
                    data-testid="input-postal-code"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t("order.details")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("order.subtotal")}</span>
                <span>{subtotal.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("order.shipping")}</span>
                <span>{shipping.toFixed(2)} €</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>{t("order.total")}</span>
                <span>{total.toFixed(2)} €</span>
              </div>

              <div className="pt-2">
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 mb-4">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm">{t("payment.cashOnDelivery")}</span>
                </div>

                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => checkoutMutation.mutate()}
                  disabled={!shippingAddress || !shippingCity || checkoutMutation.isPending}
                  data-testid="button-checkout"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  {t("cart.checkout")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
