import { useState } from "react";
import { useLocation, useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { ArrowLeft, Plus, X, Upload, Package } from "lucide-react";
import type { Category } from "@shared/schema";

const productSchema = z.object({
  name: z.string().min(1, "Required"),
  nameEn: z.string().optional(),
  nameAr: z.string().optional(),
  description: z.string().optional(),
  descriptionEn: z.string().optional(),
  descriptionAr: z.string().optional(),
  price: z.string().min(1, "Required"),
  discountPrice: z.string().optional(),
  categoryId: z.string().min(1, "Required"),
  stock: z.string().min(1, "Required"),
  color: z.string().optional(),
  model: z.string().optional(),
  capacity: z.string().optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

export default function ProductForm() {
  const [, navigate] = useLocation();
  const [, params] = useRoute("/products/:id");
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const isEdit = params?.id && params.id !== "new";

  const [clothesSizes, setClothesSizes] = useState<string[]>([]);
  const [shoeSizes, setShoeSizes] = useState<string[]>([]);
  const [newClothesSize, setNewClothesSize] = useState("");
  const [newShoeSize, setNewShoeSize] = useState("");

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const form = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      nameEn: "",
      nameAr: "",
      description: "",
      descriptionEn: "",
      descriptionAr: "",
      price: "",
      discountPrice: "",
      categoryId: "",
      stock: "0",
      color: "",
      model: "",
      capacity: "",
    },
  });

  const selectedCategoryId = form.watch("categoryId");
  const selectedCategory = (categories || []).find((c) => c.id === selectedCategoryId);
  const categoryType = selectedCategory?.type || "other";

  const mockCategories = categories || [
    { id: "1", name: "Vêtements", nameEn: "Clothes", nameAr: "ملابس", type: "clothes", description: null, parentId: null, createdAt: new Date() },
    { id: "2", name: "Chaussures", nameEn: "Shoes", nameAr: "أحذية", type: "shoes", description: null, parentId: null, createdAt: new Date() },
    { id: "3", name: "Électronique", nameEn: "Electronics", nameAr: "إلكترونيات", type: "electronics", description: null, parentId: null, createdAt: new Date() },
    { id: "4", name: "Autre", nameEn: "Other", nameAr: "أخرى", type: "other", description: null, parentId: null, createdAt: new Date() },
  ];

  const currentCategoryType = mockCategories.find((c) => c.id === selectedCategoryId)?.type || categoryType;

  const getCategoryName = (category: typeof mockCategories[0]) => {
    if (language === "en" && category.nameEn) return category.nameEn;
    if (language === "ar" && category.nameAr) return category.nameAr;
    return category.name;
  };

  const mutation = useMutation({
    mutationFn: async (data: ProductFormData) => {
      const payload = {
        ...data,
        price: data.price,
        discountPrice: data.discountPrice || null,
        stock: parseInt(data.stock),
        clothesSizes: currentCategoryType === "clothes" ? clothesSizes : null,
        shoeSizes: currentCategoryType === "shoes" ? shoeSizes : null,
      };
      
      if (isEdit) {
        return apiRequest("PATCH", `/api/products/${params?.id}`, payload);
      }
      return apiRequest("POST", "/api/products", payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: t("common.success"),
        description: isEdit 
          ? (language === "fr" ? "Produit modifié" : language === "en" ? "Product updated" : "تم تعديل المنتج")
          : (language === "fr" ? "Produit créé" : language === "en" ? "Product created" : "تم إنشاء المنتج"),
      });
      navigate("/products");
    },
    onError: () => {
      toast({
        title: t("common.error"),
        variant: "destructive",
      });
    },
  });

  const addClothesSize = () => {
    if (newClothesSize && !clothesSizes.includes(newClothesSize.toUpperCase())) {
      setClothesSizes([...clothesSizes, newClothesSize.toUpperCase()]);
      setNewClothesSize("");
    }
  };

  const addShoeSize = () => {
    if (newShoeSize && !shoeSizes.includes(newShoeSize)) {
      setShoeSizes([...shoeSizes, newShoeSize]);
      setNewShoeSize("");
    }
  };

  const onSubmit = (data: ProductFormData) => {
    mutation.mutate(data);
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/products")} data-testid="button-back">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="font-heading text-3xl font-bold">
            {isEdit ? t("product.edit") : t("product.add")}
          </h1>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {language === "fr" ? "Informations générales" : 
                     language === "en" ? "General Information" : "معلومات عامة"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("product.name")} (FR)</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="nameEn"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("product.name")} (EN)</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-name-en" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="nameAr"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("product.name")} (AR)</FormLabel>
                          <FormControl>
                            <Input {...field} dir="rtl" data-testid="input-name-ar" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("product.description")} (FR)</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={3} data-testid="input-description" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="categoryId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("product.category")}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-category">
                              <SelectValue placeholder={t("product.category")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {mockCategories.map((category) => (
                              <SelectItem key={category.id} value={category.id}>
                                {getCategoryName(category)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {currentCategoryType === "clothes" && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {language === "fr" ? "Tailles (Vêtements)" : 
                       language === "en" ? "Sizes (Clothes)" : "المقاسات (ملابس)"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {clothesSizes.map((size) => (
                        <Badge key={size} variant="secondary" className="gap-1">
                          {size}
                          <button
                            type="button"
                            onClick={() => setClothesSizes(clothesSizes.filter((s) => s !== size))}
                            className="hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Select value={newClothesSize} onValueChange={setNewClothesSize}>
                        <SelectTrigger className="w-[120px]">
                          <SelectValue placeholder={t("product.size")} />
                        </SelectTrigger>
                        <SelectContent>
                          {["XS", "S", "M", "L", "XL", "XXL", "XXXL"].map((size) => (
                            <SelectItem key={size} value={size}>{size}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button type="button" onClick={addClothesSize} data-testid="button-add-size">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {currentCategoryType === "shoes" && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {language === "fr" ? "Pointures (Chaussures)" : 
                       language === "en" ? "Sizes (Shoes)" : "المقاسات (أحذية)"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {shoeSizes.map((size) => (
                        <Badge key={size} variant="secondary" className="gap-1">
                          {size}
                          <button
                            type="button"
                            onClick={() => setShoeSizes(shoeSizes.filter((s) => s !== size))}
                            className="hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        step="0.5"
                        min="35"
                        max="50"
                        placeholder="ex: 42"
                        value={newShoeSize}
                        onChange={(e) => setNewShoeSize(e.target.value)}
                        className="w-[120px]"
                      />
                      <Button type="button" onClick={addShoeSize} data-testid="button-add-shoe-size">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {currentCategoryType === "electronics" && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {language === "fr" ? "Spécifications techniques" : 
                       language === "en" ? "Technical Specifications" : "المواصفات التقنية"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="model"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {language === "fr" ? "Modèle" : language === "en" ? "Model" : "الموديل"}
                            </FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-model" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="capacity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {language === "fr" ? "Capacité" : language === "en" ? "Capacity" : "السعة"}
                            </FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="ex: 128GB" data-testid="input-capacity" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="color"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("product.color")}</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-color" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {language === "fr" ? "Prix et stock" : 
                     language === "en" ? "Price & Stock" : "السعر والمخزون"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("product.price")} (€)</FormLabel>
                        <FormControl>
                          <Input {...field} type="number" step="0.01" min="0" data-testid="input-price" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="discountPrice"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {language === "fr" ? "Prix promotionnel" : 
                           language === "en" ? "Discount Price" : "سعر التخفيض"} (€)
                        </FormLabel>
                        <FormControl>
                          <Input {...field} type="number" step="0.01" min="0" data-testid="input-discount-price" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="stock"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("product.stock")}</FormLabel>
                        <FormControl>
                          <Input {...field} type="number" min="0" data-testid="input-stock" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t("product.images")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center">
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                      <Upload className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {language === "fr" ? "Glissez vos images ici" : 
                       language === "en" ? "Drag your images here" : "اسحب صورك هنا"}
                    </p>
                    <Button variant="outline" size="sm" type="button">
                      {language === "fr" ? "Parcourir" : language === "en" ? "Browse" : "تصفح"}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-2">
                <Button type="button" variant="outline" className="flex-1" onClick={() => navigate("/products")}>
                  {t("common.cancel")}
                </Button>
                <Button type="submit" className="flex-1" disabled={mutation.isPending} data-testid="button-save">
                  {t("common.save")}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
