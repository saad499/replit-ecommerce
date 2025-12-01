import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLanguage, Language } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useRole, UserRole } from "@/contexts/RoleContext";
import { useAuth } from "@/hooks/useAuth";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { 
  Sun, 
  Moon, 
  Globe, 
  ChevronDown, 
  Bell,
  Shield,
  Store,
  Truck,
  User
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const roleIcons: Record<UserRole, typeof Shield> = {
  admin: Shield,
  commercant: Store,
  livreur: Truck,
  client: User,
};

const roleColors: Record<UserRole, string> = {
  admin: "bg-red-500/10 text-red-600 dark:text-red-400",
  commercant: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  livreur: "bg-green-500/10 text-green-600 dark:text-green-400",
  client: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
};

const languages: { code: Language; label: string; flag: string }[] = [
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
];

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { role, setRole } = useRole();
  const { user, isAuthenticated } = useAuth();

  const RoleIcon = roleIcons[role];
  const currentLanguage = languages.find((l) => l.code === language);

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
      <div className="flex items-center gap-4">
        <SidebarTrigger data-testid="button-sidebar-toggle" />
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
            <Store className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-heading font-semibold text-lg hidden sm:inline">MarketFlow</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2" data-testid="dropdown-role">
              <RoleIcon className="h-4 w-4" />
              <span className="hidden sm:inline">{t(`role.${role}`)}</span>
              <ChevronDown className="h-3 w-3 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {(["admin", "commercant", "livreur", "client"] as UserRole[]).map((r) => {
              const Icon = roleIcons[r];
              return (
                <DropdownMenuItem
                  key={r}
                  onClick={() => setRole(r)}
                  className="gap-2"
                  data-testid={`role-option-${r}`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{t(`role.${r}`)}</span>
                  {role === r && (
                    <Badge variant="secondary" className="ml-auto text-xs">
                      {t("common.actions")}
                    </Badge>
                  )}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2" data-testid="dropdown-language">
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">{currentLanguage?.flag}</span>
              <ChevronDown className="h-3 w-3 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {languages.map((lang) => (
              <DropdownMenuItem
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className="gap-2"
                data-testid={`language-option-${lang.code}`}
              >
                <span>{lang.flag}</span>
                <span>{lang.label}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleTheme}
          data-testid="button-theme-toggle"
        >
          {theme === "light" ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Sun className="h-4 w-4" />
          )}
        </Button>

        <Button variant="ghost" size="icon" className="relative" data-testid="button-notifications">
          <Bell className="h-4 w-4" />
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground flex items-center justify-center">
            3
          </span>
        </Button>

        {isAuthenticated && user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2" data-testid="dropdown-user">
                <Avatar className="h-7 w-7">
                  <AvatarImage src={user.profileImageUrl || undefined} />
                  <AvatarFallback className="text-xs">
                    {user.firstName?.[0] || user.email?.[0] || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:inline text-sm">
                  {user.firstName || user.email?.split("@")[0]}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <a href="/api/logout" data-testid="button-logout">
                  {t("auth.logout")}
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button asChild size="sm" data-testid="button-login">
            <a href="/api/login">{t("auth.login")}</a>
          </Button>
        )}
      </div>
    </header>
  );
}
