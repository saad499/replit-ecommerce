import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

type OrderStatus = "en_preparation" | "en_cours_de_livraison" | "livre" | "annule";
type DeliveryStatus = "en_attente" | "pris_en_charge" | "en_route" | "livre";

interface StatusBadgeProps {
  status: OrderStatus | DeliveryStatus;
  type?: "order" | "delivery";
}

const statusStyles: Record<string, string> = {
  en_preparation: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20",
  en_cours_de_livraison: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
  livre: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
  annule: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
  en_attente: "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20",
  pris_en_charge: "bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20",
  en_route: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
};

export function StatusBadge({ status, type = "order" }: StatusBadgeProps) {
  const { t } = useLanguage();
  const translationKey = type === "order" ? `status.${status}` : `delivery.${status}`;
  
  return (
    <Badge 
      variant="outline" 
      className={cn("border font-medium", statusStyles[status])}
    >
      {t(translationKey)}
    </Badge>
  );
}
