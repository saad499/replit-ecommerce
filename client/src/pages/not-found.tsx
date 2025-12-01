import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-muted-foreground/20">404</h1>
        <h2 className="font-heading text-2xl font-semibold mt-4 mb-2">
          {language === "fr" ? "Page non trouvée" : 
           language === "en" ? "Page Not Found" : "الصفحة غير موجودة"}
        </h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          {language === "fr" 
            ? "La page que vous recherchez n'existe pas ou a été déplacée."
            : language === "en"
              ? "The page you're looking for doesn't exist or has been moved."
              : "الصفحة التي تبحث عنها غير موجودة أو تم نقلها."}
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="outline" onClick={() => window.history.back()} data-testid="button-go-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {language === "fr" ? "Retour" : language === "en" ? "Go Back" : "عودة"}
          </Button>
          <Button asChild data-testid="button-go-home">
            <Link href="/">
              <Home className="h-4 w-4 mr-2" />
              {language === "fr" ? "Accueil" : language === "en" ? "Home" : "الرئيسية"}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
