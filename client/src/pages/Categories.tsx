import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { EmptyState } from "@/components/ui/empty-state";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { 
  FolderTree, 
  Plus,
  Edit,
  Trash2,
  Shirt,
  Footprints,
  Laptop,
  Package
} from "lucide-react";
import type { Category } from "@shared/schema";

const categorySchema = z.object({
  name: z.string().min(1, "Required"),
  nameEn: z.string().optional(),
  nameAr: z.string().optional(),
  type: z.enum(["clothes", "shoes", "electronics", "other"]),
});

type CategoryFormData = z.infer<typeof categorySchema>;

export default function Categories() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
      nameEn: "",
      nameAr: "",
      type: "other",
    },
  });

  const mockCategories: Category[] = categories || [
    { id: "1", name: "Vêtements", nameEn: "Clothes", nameAr: "ملابس", type: "clothes", description: null, parentId: null, createdAt: new Date() },
    { id: "2", name: "Chaussures", nameEn: "Shoes", nameAr: "أحذية", type: "shoes", description: null, parentId: null, createdAt: new Date() },
    { id: "3", name: "Électronique", nameEn: "Electronics", nameAr: "إلكترونيات", type: "electronics", description: null, parentId: null, createdAt: new Date() },
    { id: "4", name: "Accessoires", nameEn: "Accessories", nameAr: "إكسسوارات", type: "other", description: null, parentId: null, createdAt: new Date() },
  ];

  const createMutation = useMutation({
    mutationFn: async (data: CategoryFormData) => {
      if (editingCategory) {
        return apiRequest("PATCH", `/api/categories/${editingCategory.id}`, data);
      }
      return apiRequest("POST", "/api/categories", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      setIsDialogOpen(false);
      setEditingCategory(null);
      form.reset();
      toast({
        title: t("common.success"),
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/categories/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({
        title: t("common.success"),
      });
    },
  });

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    form.reset({
      name: category.name,
      nameEn: category.nameEn || "",
      nameAr: category.nameAr || "",
      type: category.type as any,
    });
    setIsDialogOpen(true);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setEditingCategory(null);
    form.reset();
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "clothes": return Shirt;
      case "shoes": return Footprints;
      case "electronics": return Laptop;
      default: return Package;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "clothes": return "bg-blue-500/10 text-blue-600 dark:text-blue-400";
      case "shoes": return "bg-green-500/10 text-green-600 dark:text-green-400";
      case "electronics": return "bg-purple-500/10 text-purple-600 dark:text-purple-400";
      default: return "bg-gray-500/10 text-gray-600 dark:text-gray-400";
    }
  };

  const getCategoryName = (category: Category) => {
    if (language === "en" && category.nameEn) return category.nameEn;
    if (language === "ar" && category.nameAr) return category.nameAr;
    return category.name;
  };

  const types = [
    { value: "clothes", label: t("category.clothes") },
    { value: "shoes", label: t("category.shoes") },
    { value: "electronics", label: t("category.electronics") },
    { value: "other", label: t("category.other") },
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">{t("nav.categories")}</h1>
          <p className="text-muted-foreground mt-1">
            {mockCategories.length} {language === "fr" ? "catégories" : 
             language === "en" ? "categories" : "فئات"}
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
          <DialogTrigger asChild>
            <Button onClick={() => setIsDialogOpen(true)} data-testid="button-add-category">
              <Plus className="h-4 w-4 mr-2" />
              {language === "fr" ? "Ajouter une catégorie" : 
               language === "en" ? "Add Category" : "إضافة فئة"}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingCategory 
                  ? (language === "fr" ? "Modifier la catégorie" : language === "en" ? "Edit Category" : "تعديل الفئة")
                  : (language === "fr" ? "Nouvelle catégorie" : language === "en" ? "New Category" : "فئة جديدة")
                }
              </DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => createMutation.mutate(data))} className="space-y-4 pt-4">
                <div className="grid grid-cols-1 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{language === "fr" ? "Nom (FR)" : "Name (FR)"}</FormLabel>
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
                        <FormLabel>{language === "fr" ? "Nom (EN)" : "Name (EN)"}</FormLabel>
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
                        <FormLabel>{language === "fr" ? "Nom (AR)" : "Name (AR)"}</FormLabel>
                        <FormControl>
                          <Input {...field} dir="rtl" data-testid="input-name-ar" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{language === "fr" ? "Type" : "Type"}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-type">
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {types.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="outline" onClick={handleDialogClose}>
                    {t("common.cancel")}
                  </Button>
                  <Button type="submit" disabled={createMutation.isPending} data-testid="button-save">
                    {t("common.save")}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {mockCategories.length === 0 ? (
        <EmptyState
          icon={FolderTree}
          title={t("common.noResults")}
          description={language === "fr" 
            ? "Aucune catégorie créée" 
            : language === "en"
              ? "No categories created"
              : "لم يتم إنشاء أي فئة"
          }
        />
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    {language === "fr" ? "Catégorie" : language === "en" ? "Category" : "الفئة"}
                  </TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>
                    {language === "fr" ? "Traductions" : language === "en" ? "Translations" : "الترجمات"}
                  </TableHead>
                  <TableHead className="text-right">{t("common.actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockCategories.map((category) => {
                  const TypeIcon = getTypeIcon(category.type);
                  return (
                    <TableRow key={category.id} data-testid={`category-row-${category.id}`}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${getTypeColor(category.type)}`}>
                            <TypeIcon className="h-5 w-5" />
                          </div>
                          <span className="font-medium">{getCategoryName(category)}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getTypeColor(category.type)}>
                          {t(`category.${category.type}`)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Badge variant="secondary" className="text-xs">FR</Badge>
                          {category.nameEn && <Badge variant="secondary" className="text-xs">EN</Badge>}
                          {category.nameAr && <Badge variant="secondary" className="text-xs">AR</Badge>}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => handleEdit(category)}
                            data-testid={`button-edit-${category.id}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => deleteMutation.mutate(category.id)}
                            data-testid={`button-delete-${category.id}`}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
