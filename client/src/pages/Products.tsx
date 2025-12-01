import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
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
import { useLanguage } from "@/contexts/LanguageContext";
import { useRole } from "@/contexts/RoleContext";
import { ProductCardSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { StarRating } from "@/components/ui/star-rating";
import { 
  Search, 
  Plus, 
  Package, 
  Filter,
  ShoppingCart,
  Edit,
  Grid3X3,
  List
} from "lucide-react";
import type { Product, Category } from "@shared/schema";

export default function Products() {
  const { t, language } = useLanguage();
  const { role } = useRole();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", { search: searchQuery, category: selectedCategory }],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const isCommercant = role === "commercant" || role === "admin";

  const mockProducts: (Product & { images?: { imageUrl: string }[] })[] = products || [
    { 
      id: "1", 
      name: "T-shirt Premium Coton", 
      nameEn: "Premium Cotton T-shirt",
      nameAr: "تيشيرت قطن فاخر",
      price: "29.99", 
      discountPrice: "24.99",
      stock: 45, 
      salesCount: 156,
      averageRating: "4.5",
      reviewCount: 23,
      categoryId: "1",
      commercantId: "1",
      clothesSizes: ["S", "M", "L", "XL"],
      shoeSizes: null,
      model: null,
      capacity: null,
      color: "Blanc",
      description: "T-shirt en coton premium de haute qualité",
      descriptionEn: null,
      descriptionAr: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      images: []
    },
    { 
      id: "2", 
      name: "Sneakers Sport Air", 
      nameEn: "Air Sport Sneakers",
      nameAr: "حذاء رياضي اير",
      price: "89.00", 
      discountPrice: null,
      stock: 23, 
      salesCount: 89,
      averageRating: "4.8",
      reviewCount: 45,
      categoryId: "2",
      commercantId: "1",
      clothesSizes: null,
      shoeSizes: ["39", "40", "41", "42", "43", "44"],
      model: null,
      capacity: null,
      color: "Noir/Blanc",
      description: "Sneakers confortables pour le sport",
      descriptionEn: null,
      descriptionAr: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      images: []
    },
    { 
      id: "3", 
      name: "Casque Bluetooth Pro", 
      nameEn: "Pro Bluetooth Headphones",
      nameAr: "سماعات بلوتوث برو",
      price: "129.99", 
      discountPrice: "99.99",
      stock: 12, 
      salesCount: 67,
      averageRating: "4.7",
      reviewCount: 34,
      categoryId: "3",
      commercantId: "1",
      clothesSizes: null,
      shoeSizes: null,
      model: "Pro X3",
      capacity: null,
      color: "Noir",
      description: "Casque sans fil avec réduction de bruit",
      descriptionEn: null,
      descriptionAr: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      images: []
    },
    { 
      id: "4", 
      name: "Veste Hiver Imperméable", 
      nameEn: "Waterproof Winter Jacket",
      nameAr: "جاكيت شتوي مقاوم للماء",
      price: "149.00", 
      discountPrice: null,
      stock: 8, 
      salesCount: 45,
      averageRating: "4.3",
      reviewCount: 12,
      categoryId: "1",
      commercantId: "1",
      clothesSizes: ["M", "L", "XL", "XXL"],
      shoeSizes: null,
      model: null,
      capacity: null,
      color: "Bleu Marine",
      description: "Veste chaude et imperméable pour l'hiver",
      descriptionEn: null,
      descriptionAr: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      images: []
    },
    { 
      id: "5", 
      name: "Montre Connectée Sport", 
      nameEn: "Sport Smart Watch",
      nameAr: "ساعة ذكية رياضية",
      price: "199.99", 
      discountPrice: "179.99",
      stock: 15, 
      salesCount: 78,
      averageRating: "4.6",
      reviewCount: 56,
      categoryId: "3",
      commercantId: "1",
      clothesSizes: null,
      shoeSizes: null,
      model: "FitPro 5",
      capacity: "32GB",
      color: "Noir",
      description: "Montre connectée avec GPS et suivi cardiaque",
      descriptionEn: null,
      descriptionAr: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      images: []
    },
    { 
      id: "6", 
      name: "Baskets Running", 
      nameEn: "Running Sneakers",
      nameAr: "حذاء جري",
      price: "119.00", 
      discountPrice: null,
      stock: 0, 
      salesCount: 112,
      averageRating: "4.9",
      reviewCount: 89,
      categoryId: "2",
      commercantId: "1",
      clothesSizes: null,
      shoeSizes: ["40", "41", "42", "43", "44", "45"],
      model: null,
      capacity: null,
      color: "Rouge/Noir",
      description: "Chaussures de course légères et réactives",
      descriptionEn: null,
      descriptionAr: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      images: []
    },
  ];

  const mockCategories = categories || [
    { id: "1", name: "Vêtements", nameEn: "Clothes", nameAr: "ملابس", type: "clothes", description: null, parentId: null, createdAt: new Date() },
    { id: "2", name: "Chaussures", nameEn: "Shoes", nameAr: "أحذية", type: "shoes", description: null, parentId: null, createdAt: new Date() },
    { id: "3", name: "Électronique", nameEn: "Electronics", nameAr: "إلكترونيات", type: "electronics", description: null, parentId: null, createdAt: new Date() },
  ];

  const getProductName = (product: typeof mockProducts[0]) => {
    if (language === "en" && product.nameEn) return product.nameEn;
    if (language === "ar" && product.nameAr) return product.nameAr;
    return product.name;
  };

  const getCategoryName = (category: typeof mockCategories[0]) => {
    if (language === "en" && category.nameEn) return category.nameEn;
    if (language === "ar" && category.nameAr) return category.nameAr;
    return category.name;
  };

  const filteredProducts = mockProducts.filter((product) => {
    const name = getProductName(product).toLowerCase();
    const matchesSearch = name.includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">{t("nav.products")}</h1>
          <p className="text-muted-foreground mt-1">
            {filteredProducts.length} {language === "fr" ? "produits trouvés" : 
             language === "en" ? "products found" : "منتجات موجودة"}
          </p>
        </div>
        {isCommercant && (
          <Button asChild data-testid="button-add-product">
            <Link href="/products/new">
              <Plus className="h-4 w-4 mr-2" />
              {t("product.add")}
            </Link>
          </Button>
        )}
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
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-category">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder={t("product.category")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("common.all")}</SelectItem>
            {mockCategories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {getCategoryName(category)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex gap-1 border rounded-md p-1">
          <Button 
            variant={viewMode === "grid" ? "secondary" : "ghost"} 
            size="icon"
            onClick={() => setViewMode("grid")}
            data-testid="button-view-grid"
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button 
            variant={viewMode === "list" ? "secondary" : "ghost"} 
            size="icon"
            onClick={() => setViewMode("list")}
            data-testid="button-view-list"
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <EmptyState
          icon={Package}
          title={t("common.noResults")}
          description={language === "fr" 
            ? "Aucun produit ne correspond à votre recherche" 
            : language === "en"
              ? "No products match your search"
              : "لا توجد منتجات تطابق بحثك"
          }
        />
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <Card className="overflow-hidden hover-elevate cursor-pointer h-full" data-testid={`product-card-${product.id}`}>
                <div className="aspect-square bg-muted flex items-center justify-center relative">
                  <Package className="h-16 w-16 text-muted-foreground/30" />
                  {product.discountPrice && (
                    <Badge className="absolute top-2 left-2 bg-red-500">
                      {language === "fr" ? "Promo" : language === "en" ? "Sale" : "تخفيض"}
                    </Badge>
                  )}
                  {product.stock === 0 && (
                    <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                      <Badge variant="secondary">{t("product.outOfStock")}</Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold truncate mb-1">{getProductName(product)}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <StarRating rating={parseFloat(product.averageRating || "0")} size="sm" />
                    <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      {product.discountPrice ? (
                        <>
                          <span className="text-lg font-bold text-primary">{product.discountPrice} €</span>
                          <span className="text-sm text-muted-foreground line-through">{product.price} €</span>
                        </>
                      ) : (
                        <span className="text-lg font-bold">{product.price} €</span>
                      )}
                    </div>
                    {!isCommercant && product.stock > 0 && (
                      <Button size="sm" variant="secondary" data-testid={`button-add-to-cart-${product.id}`}>
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    )}
                    {isCommercant && (
                      <Button size="sm" variant="ghost" data-testid={`button-edit-${product.id}`}>
                        <Edit className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <Card className="hover-elevate cursor-pointer" data-testid={`product-row-${product.id}`}>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-20 w-20 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <Package className="h-8 w-8 text-muted-foreground/30" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold">{getProductName(product)}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <StarRating rating={parseFloat(product.averageRating || "0")} size="sm" />
                          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {t("product.stock")}: {product.stock}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-baseline gap-2">
                          {product.discountPrice ? (
                            <>
                              <span className="text-xl font-bold text-primary">{product.discountPrice} €</span>
                              <span className="text-sm text-muted-foreground line-through">{product.price} €</span>
                            </>
                          ) : (
                            <span className="text-xl font-bold">{product.price} €</span>
                          )}
                        </div>
                        <div className="flex gap-2 mt-2">
                          {!isCommercant && product.stock > 0 && (
                            <Button size="sm" data-testid={`button-add-to-cart-${product.id}`}>
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              {t("product.addToCart")}
                            </Button>
                          )}
                          {isCommercant && (
                            <Button size="sm" variant="outline" data-testid={`button-edit-${product.id}`}>
                              <Edit className="h-4 w-4 mr-2" />
                              {t("common.edit")}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
