import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Store, 
  Truck, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  Package,
  CreditCard,
  MessageSquare,
  Star,
  Globe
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

export default function Landing() {
  const { t, language } = useLanguage();

  const getFeatureText = (key: string) => {
    return featureTranslations[key]?.[language] || key;
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="h-20 w-20 rounded-2xl bg-primary flex items-center justify-center">
                <Store className="h-10 w-10 text-primary-foreground" />
              </div>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              {t("landing.title")}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              {t("landing.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="gap-2" data-testid="button-get-started">
                <a href="/api/login">
                  {t("landing.cta")}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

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

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-4">
              {language === "fr" ? "4 Rôles, 1 Plateforme" : 
               language === "en" ? "4 Roles, 1 Platform" : "4 أدوار، منصة واحدة"}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate border-primary/20 bg-gradient-to-br from-red-500/5 to-transparent">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="h-8 w-8 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-semibold mb-2">{t("role.admin")}</h3>
                <p className="text-sm text-muted-foreground">
                  {language === "fr" ? "Contrôle total de la plateforme" : 
                   language === "en" ? "Full platform control" : "التحكم الكامل بالمنصة"}
                </p>
              </CardContent>
            </Card>
            <Card className="hover-elevate border-primary/20 bg-gradient-to-br from-blue-500/5 to-transparent">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                  <Store className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2">{t("role.commercant")}</h3>
                <p className="text-sm text-muted-foreground">
                  {language === "fr" ? "Gérez vos produits et commandes" : 
                   language === "en" ? "Manage your products and orders" : "إدارة منتجاتك وطلباتك"}
                </p>
              </CardContent>
            </Card>
            <Card className="hover-elevate border-primary/20 bg-gradient-to-br from-green-500/5 to-transparent">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold mb-2">{t("role.livreur")}</h3>
                <p className="text-sm text-muted-foreground">
                  {language === "fr" ? "Livrez avec efficacité" : 
                   language === "en" ? "Deliver efficiently" : "قم بالتوصيل بكفاءة"}
                </p>
              </CardContent>
            </Card>
            <Card className="hover-elevate border-primary/20 bg-gradient-to-br from-purple-500/5 to-transparent">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 rounded-full bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold mb-2">{t("role.client")}</h3>
                <p className="text-sm text-muted-foreground">
                  {language === "fr" ? "Achetez en toute simplicité" : 
                   language === "en" ? "Shop with ease" : "تسوق بسهولة"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Globe className="h-4 w-4" />
            <span>
              {language === "fr" ? "Disponible en Français, English, العربية" : 
               language === "en" ? "Available in Français, English, العربية" : 
               "متوفر بالفرنسية والإنجليزية والعربية"}
            </span>
          </div>
          <p>&copy; 2024 MarketFlow. {language === "fr" ? "Tous droits réservés." : 
             language === "en" ? "All rights reserved." : "جميع الحقوق محفوظة."}</p>
        </div>
      </footer>
    </div>
  );
}
