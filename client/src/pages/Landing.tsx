import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { StarRating } from "@/components/ui/star-rating";
import { 
  Store, 
  Truck, 
  Users,
  ShoppingCart,
  ArrowRight,
  Package,
  CreditCard,
  MessageSquare,
  Globe,
  Check,
  Zap,
  Heart
} from "lucide-react";

const features = [
  { icon: Store, titleKey: "landing.feature1", descKey: "landing.feature1Desc" },
  { icon: Truck, titleKey: "landing.feature2", descKey: "landing.feature2Desc" },
  { icon: CreditCard, titleKey: "landing.feature3", descKey: "landing.feature3Desc" },
  { icon: MessageSquare, titleKey: "landing.feature4", descKey: "landing.feature4Desc" },
];

const featureTranslations: Record<string, Record<string, string>> = {
  "landing.feature1": { 
    fr: "Gestion des produits", 
    en: "Product Management", 
    ar: "إدارة المنتجات" 
  },
  "landing.feature1Desc": { 
    fr: "Créez et gérez vos produits avec des catégories et des tailles personnalisées", 
    en: "Create and manage your products with custom categories and sizes", 
    ar: "قم بإنشاء وإدارة منتجاتك مع فئات وأحجام مخصصة" 
  },
  "landing.feature2": { 
    fr: "Livraison en temps réel", 
    en: "Real-time Delivery", 
    ar: "التوصيل في الوقت الحقيقي" 
  },
  "landing.feature2Desc": { 
    fr: "Suivez vos livraisons avec intégration GPS et mises à jour en direct", 
    en: "Track your deliveries with GPS integration and live updates", 
    ar: "تتبع عمليات التوصيل مع تكامل GPS وتحديثات مباشرة" 
  },
  "landing.feature3": { 
    fr: "Paiement à la livraison", 
    en: "Cash on Delivery", 
    ar: "الدفع عند الاستلام" 
  },
  "landing.feature3Desc": { 
    fr: "Système de paiement simple et sécurisé à la réception", 
    en: "Simple and secure payment system on receipt", 
    ar: "نظام دفع بسيط وآمن عند الاستلام" 
  },
  "landing.feature4": { 
    fr: "Messagerie intégrée", 
    en: "Integrated Messaging", 
    ar: "الرسائل المتكاملة" 
  },
  "landing.feature4Desc": { 
    fr: "Communication en temps réel entre tous les acteurs", 
    en: "Real-time communication between all actors", 
    ar: "التواصل في الوقت الحقيقي بين جميع الأطراف" 
  },
};

const featuredProducts = [
  {
    id: "1",
    name: "T-shirt Premium Coton",
    nameEn: "Premium Cotton T-Shirt",
    price: "29.99",
    originalPrice: "39.99",
    image: "bg-blue-500",
    rating: 4.8,
    reviews: 156,
    category: "Vêtements",
    badge: "Populaire",
  },
  {
    id: "2",
    name: "Sneakers Sport Air",
    nameEn: "Sport Air Sneakers",
    price: "89.00",
    originalPrice: "99.00",
    image: "bg-green-500",
    rating: 4.9,
    reviews: 234,
    category: "Chaussures",
    badge: "Nouveau",
  },
  {
    id: "3",
    name: "Casque Bluetooth",
    nameEn: "Bluetooth Headphones",
    price: "79.99",
    originalPrice: "119.99",
    image: "bg-purple-500",
    rating: 4.7,
    reviews: 89,
    category: "Électronique",
    badge: "Promo",
  },
  {
    id: "4",
    name: "Veste Hiver Chaud",
    nameEn: "Warm Winter Jacket",
    price: "129.00",
    originalPrice: "159.99",
    image: "bg-red-500",
    rating: 4.6,
    reviews: 112,
    category: "Vêtements",
    badge: null,
  },
];

export default function Landing() {
  const { t, language } = useLanguage();

  const getFeatureText = (key: string) => {
    return featureTranslations[key]?.[language] || key;
  };

  const getProductName = (product: any) => {
    return language === "en" ? product.nameEn : product.name;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4" variant="outline" data-testid="badge-welcome">
                {language === "fr" ? "Bienvenue sur MarketFlow" : 
                 language === "en" ? "Welcome to MarketFlow" : 
                 "أهلا بك في MarketFlow"}
              </Badge>
              <h1 className="font-heading text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                {language === "fr" 
                  ? "Vendez et Achetez en Ligne" 
                  : language === "en"
                    ? "Buy and Sell Online"
                    : "اشتر وبع عبر الإنترنت"}
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-xl">
                {language === "fr"
                  ? "Plateforme e-commerce complète avec gestion de produits, livraison en temps réel et paiement à la livraison"
                  : language === "en"
                    ? "Complete e-commerce platform with product management, real-time delivery and cash on delivery"
                    : "منصة تجارة إلكترونية كاملة مع إدارة المنتجات والتوصيل في الوقت الفعلي والدفع عند الاستلام"}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gap-2" data-testid="button-get-started">
                  <a href="/api/login" className="flex items-center gap-2">
                    {t("landing.cta")}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button size="lg" variant="outline">
                  {language === "fr" ? "Explorer les produits" : 
                   language === "en" ? "Browse Products" : 
                   "استكشف المنتجات"}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: ShoppingCart, label: "Produits", value: "10K+" },
                { icon: Store, label: "Vendeurs", value: "500+" },
                { icon: Truck, label: "Livraisons", value: "50K+" },
                { icon: Users, label: "Clients", value: "100K+" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-card border rounded-lg p-6 text-center hover-elevate"
                  data-testid={`stat-${i}`}
                >
                  <item.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-heading text-3xl font-bold mb-2">
                {language === "fr" ? "Produits en vedette" : 
                 language === "en" ? "Featured Products" : 
                 "المنتجات المميزة"}
              </h2>
              <p className="text-muted-foreground">
                {language === "fr" ? "Découvrez notre sélection des meilleurs produits" : 
                 language === "en" ? "Discover our selection of the best products" : 
                 "اكتشف اختيارنا من أفضل المنتجات"}
              </p>
            </div>
            <Button variant="outline" className="gap-2" data-testid="button-view-all">
              {language === "fr" ? "Voir tout" : 
               language === "en" ? "View All" : 
               "عرض الكل"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card
                key={product.id}
                className="hover-elevate overflow-hidden transition-all cursor-pointer group"
                data-testid={`product-card-${product.id}`}
              >
                <div className="relative overflow-hidden bg-gradient-to-br h-48 flex items-center justify-center">
                  <div className={`${product.image} absolute inset-0 opacity-10`}></div>
                  <Package className="h-16 w-16 text-muted-foreground relative z-10" />
                  {product.badge && (
                    <Badge className="absolute top-3 right-3 z-20" data-testid={`badge-${product.id}`}>
                      {product.badge}
                    </Badge>
                  )}
                  <button className="absolute top-3 left-3 h-8 w-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <Heart className="h-4 w-4 text-red-500" />
                  </button>
                </div>

                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground mb-2">{product.category}</p>
                  <h3 className="font-semibold mb-2 line-clamp-2">{getProductName(product)}</h3>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <StarRating rating={product.rating} size="sm" />
                    <span className="text-xs text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg font-bold">{product.price}€</span>
                    <span className="text-sm text-muted-foreground line-through">
                      {product.originalPrice}€
                    </span>
                  </div>

                  <Button className="w-full gap-2" size="sm" data-testid={`button-add-${product.id}`}>
                    <ShoppingCart className="h-4 w-4" />
                    {language === "fr" ? "Ajouter" : language === "en" ? "Add" : "إضافة"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-4">
              {language === "fr" ? "Fonctionnalités principales" : 
               language === "en" ? "Key Features" : "الميزات الرئيسية"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {language === "fr" 
                ? "Tout ce dont vous avez besoin pour gérer votre commerce en ligne"
                : language === "en" 
                  ? "Everything you need to manage your online business"
                  : "كل ما تحتاجه لإدارة تجارتك الإلكترونية"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate border-0 bg-card">
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{getFeatureText(feature.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground">{getFeatureText(feature.descKey)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-4">
              {language === "fr" ? "Pourquoi MarketFlow" : 
               language === "en" ? "Why MarketFlow" : 
               "لماذا MarketFlow"}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: language === "fr" ? "Rapide" : language === "en" ? "Fast" : "سريع",
                desc: language === "fr" 
                  ? "Livraison rapide et efficace" 
                  : language === "en" 
                    ? "Fast and efficient delivery"
                    : "التوصيل السريع والفعال",
              },
              {
                icon: Check,
                title: language === "fr" ? "Sécurisé" : language === "en" ? "Secure" : "آمن",
                desc: language === "fr"
                  ? "Transactions sûres et protégées"
                  : language === "en"
                    ? "Safe and protected transactions"
                    : "معاملات آمنة ومحمية",
              },
              {
                icon: Globe,
                title: language === "fr" ? "Accessible" : language === "en" ? "Accessible" : "يسهل الوصول",
                desc: language === "fr"
                  ? "Disponible 24/7 en 3 langues"
                  : language === "en"
                    ? "Available 24/7 in 3 languages"
                    : "متاح 24/7 بـ 3 لغات",
              },
            ].map((item, index) => (
              <div key={index} className="text-center" data-testid={`why-choose-${index}`}>
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-4xl font-bold mb-6">
            {language === "fr" ? "Prêt à commencer ?" : 
             language === "en" ? "Ready to get started?" : 
             "هل أنت مستعد للبدء؟"}
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            {language === "fr"
              ? "Rejoignez des milliers d'utilisateurs qui achètent et vendent sur MarketFlow"
              : language === "en"
                ? "Join thousands of users buying and selling on MarketFlow"
                : "انضم إلى آلاف المستخدمين الذين يشترون ويبيعون على MarketFlow"}
          </p>
          <Button size="lg" className="gap-2" data-testid="button-start-now">
            <a href="/api/login" className="flex items-center gap-2">
              {language === "fr" ? "Commencer maintenant" : 
               language === "en" ? "Start Now" : 
               "ابدأ الآن"}
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">MarketFlow</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">{language === "fr" ? "À propos" : language === "en" ? "About" : "عننا"}</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">{language === "fr" ? "Contact" : language === "en" ? "Contact" : "اتصل"}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{language === "fr" ? "Catégories" : language === "en" ? "Categories" : "الفئات"}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">{language === "fr" ? "Vêtements" : language === "en" ? "Clothing" : "الملابس"}</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">{language === "fr" ? "Chaussures" : language === "en" ? "Shoes" : "الأحذية"}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{language === "fr" ? "Support" : language === "en" ? "Support" : "الدعم"}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">{language === "fr" ? "Centre d'aide" : language === "en" ? "Help Center" : "مركز المساعدة"}</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">{language === "fr" ? "FAQ" : language === "en" ? "FAQ" : "الأسئلة الشائعة"}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{language === "fr" ? "Légal" : language === "en" ? "Legal" : "قانوني"}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">{language === "fr" ? "Conditions" : language === "en" ? "Terms" : "الشروط"}</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">{language === "fr" ? "Confidentialité" : language === "en" ? "Privacy" : "الخصوصية"}</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 MarketFlow. {language === "fr" ? "Tous droits réservés." : 
               language === "en" ? "All rights reserved." : "جميع الحقوق محفوظة."}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
