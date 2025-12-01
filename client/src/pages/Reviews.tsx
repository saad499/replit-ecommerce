import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRole } from "@/contexts/RoleContext";
import { useToast } from "@/hooks/use-toast";
import { StarRating } from "@/components/ui/star-rating";
import { EmptyState } from "@/components/ui/empty-state";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { 
  Star, 
  Plus,
  Package,
  Store,
  Truck,
  MessageSquare
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr, enUS, ar } from "date-fns/locale";
import type { Review } from "@shared/schema";

export default function Reviews() {
  const { t, language } = useLanguage();
  const { role } = useRole();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [reviewType, setReviewType] = useState<"product" | "commercant" | "livreur">("product");

  const getLocale = () => {
    switch (language) {
      case "ar": return ar;
      case "en": return enUS;
      default: return fr;
    }
  };

  const { data: reviews, isLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews", { type: activeTab }],
  });

  const mockReviews = reviews || [
    {
      id: "1",
      reviewerId: "u1",
      productId: "p1",
      commercantId: null,
      livreurId: null,
      rating: 5,
      comment: "Excellent produit ! La qualité est vraiment au rendez-vous. Je recommande vivement.",
      createdAt: new Date(),
      reviewerName: "Jean Dupont",
      reviewerImage: null,
      targetName: "T-shirt Premium Coton",
      targetType: "product",
    },
    {
      id: "2",
      reviewerId: "u2",
      productId: null,
      commercantId: "c1",
      livreurId: null,
      rating: 4,
      comment: "Très bon commerçant, produits de qualité et livraison rapide.",
      createdAt: new Date(Date.now() - 86400000),
      reviewerName: "Marie Martin",
      reviewerImage: null,
      targetName: "Boutique Mode",
      targetType: "commercant",
    },
    {
      id: "3",
      reviewerId: "u3",
      productId: null,
      commercantId: null,
      livreurId: "l1",
      rating: 5,
      comment: "Livreur très professionnel et ponctuel. Colis en parfait état.",
      createdAt: new Date(Date.now() - 172800000),
      reviewerName: "Pierre Durand",
      reviewerImage: null,
      targetName: "Ahmed Livreur",
      targetType: "livreur",
    },
    {
      id: "4",
      reviewerId: "u4",
      productId: "p2",
      commercantId: null,
      livreurId: null,
      rating: 3,
      comment: "Produit correct mais la taille est un peu petite. À prendre en compte.",
      createdAt: new Date(Date.now() - 259200000),
      reviewerName: "Sophie Bernard",
      reviewerImage: null,
      targetName: "Sneakers Sport Air",
      targetType: "product",
    },
  ];

  const createReviewMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", "/api/reviews", {
        rating: newRating,
        comment: newComment,
        type: reviewType,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      setIsDialogOpen(false);
      setNewRating(0);
      setNewComment("");
      toast({
        title: t("common.success"),
        description: language === "fr" ? "Avis publié avec succès" : 
                     language === "en" ? "Review published successfully" : "تم نشر التقييم بنجاح",
      });
    },
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "product": return Package;
      case "commercant": return Store;
      case "livreur": return Truck;
      default: return Star;
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, Record<string, string>> = {
      product: { fr: "Produit", en: "Product", ar: "منتج" },
      commercant: { fr: "Commerçant", en: "Merchant", ar: "تاجر" },
      livreur: { fr: "Livreur", en: "Driver", ar: "عامل توصيل" },
    };
    return labels[type]?.[language] || type;
  };

  const filteredReviews = activeTab === "all" 
    ? mockReviews 
    : mockReviews.filter((r: any) => r.targetType === activeTab);

  const averageRating = mockReviews.length > 0
    ? (mockReviews.reduce((sum: number, r: any) => sum + r.rating, 0) / mockReviews.length).toFixed(1)
    : "0";

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: mockReviews.filter((r: any) => r.rating === star).length,
    percentage: mockReviews.length > 0 
      ? (mockReviews.filter((r: any) => r.rating === star).length / mockReviews.length) * 100 
      : 0,
  }));

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">{t("nav.reviews")}</h1>
          <p className="text-muted-foreground mt-1">
            {mockReviews.length} {language === "fr" ? "avis" : 
             language === "en" ? "reviews" : "تقييمات"}
          </p>
        </div>
        {role === "client" && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-write-review">
                <Plus className="h-4 w-4 mr-2" />
                {t("review.write")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("review.write")}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {language === "fr" ? "Type d'avis" : language === "en" ? "Review Type" : "نوع التقييم"}
                  </label>
                  <Select value={reviewType} onValueChange={(v: any) => setReviewType(v)}>
                    <SelectTrigger data-testid="select-review-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="product">{getTypeLabel("product")}</SelectItem>
                      <SelectItem value="commercant">{getTypeLabel("commercant")}</SelectItem>
                      <SelectItem value="livreur">{getTypeLabel("livreur")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">{t("review.rating")}</label>
                  <StarRating
                    rating={newRating}
                    size="lg"
                    interactive
                    onRatingChange={setNewRating}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">{t("review.comment")}</label>
                  <Textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder={language === "fr" ? "Partagez votre expérience..." : 
                                 language === "en" ? "Share your experience..." : "شارك تجربتك..."}
                    rows={4}
                    data-testid="textarea-comment"
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    {t("common.cancel")}
                  </Button>
                  <Button 
                    onClick={() => createReviewMutation.mutate()}
                    disabled={newRating === 0 || !newComment.trim() || createReviewMutation.isPending}
                    data-testid="button-submit-review"
                  >
                    {t("review.submit")}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1">
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <div className="text-5xl font-bold mb-2">{averageRating}</div>
              <StarRating rating={parseFloat(averageRating)} size="md" />
              <p className="text-sm text-muted-foreground mt-2">
                {mockReviews.length} {language === "fr" ? "avis" : language === "en" ? "reviews" : "تقييمات"}
              </p>
            </div>

            <div className="space-y-2">
              {ratingDistribution.map(({ star, count, percentage }) => (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-sm w-3">{star}</span>
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yellow-400 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-6">{count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-3 space-y-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all" data-testid="tab-all">
                {t("common.all")}
              </TabsTrigger>
              <TabsTrigger value="product" data-testid="tab-products">
                {language === "fr" ? "Produits" : language === "en" ? "Products" : "منتجات"}
              </TabsTrigger>
              <TabsTrigger value="commercant" data-testid="tab-merchants">
                {language === "fr" ? "Commerçants" : language === "en" ? "Merchants" : "تجار"}
              </TabsTrigger>
              <TabsTrigger value="livreur" data-testid="tab-drivers">
                {language === "fr" ? "Livreurs" : language === "en" ? "Drivers" : "عمال توصيل"}
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-4">
              {filteredReviews.length === 0 ? (
                <EmptyState
                  icon={Star}
                  title={t("common.noResults")}
                  description={language === "fr" 
                    ? "Aucun avis pour le moment" 
                    : language === "en"
                      ? "No reviews yet"
                      : "لا توجد تقييمات بعد"
                  }
                />
              ) : (
                <div className="space-y-4">
                  {filteredReviews.map((review: any) => {
                    const TypeIcon = getTypeIcon(review.targetType);
                    return (
                      <Card key={review.id} data-testid={`review-${review.id}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <Avatar>
                              <AvatarImage src={review.reviewerImage} />
                              <AvatarFallback>
                                {review.reviewerName?.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-4 mb-2">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold">{review.reviewerName}</span>
                                    <Badge variant="outline" className="gap-1">
                                      <TypeIcon className="h-3 w-3" />
                                      {review.targetName}
                                    </Badge>
                                  </div>
                                  <div className="flex items-center gap-2 mt-1">
                                    <StarRating rating={review.rating} size="sm" />
                                    <span className="text-sm text-muted-foreground">
                                      {formatDistanceToNow(new Date(review.createdAt), { 
                                        addSuffix: true, 
                                        locale: getLocale() 
                                      })}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <p className="text-sm">{review.comment}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
