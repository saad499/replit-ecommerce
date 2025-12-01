import { useLocation, Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRole, UserRole } from "@/contexts/RoleContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Truck,
  MessageSquare,
  Star,
  Users,
  FolderTree,
  BarChart3,
  Settings,
  CreditCard,
  Store,
  ClipboardList,
  MapPin,
} from "lucide-react";

interface MenuItem {
  title: string;
  url: string;
  icon: typeof LayoutDashboard;
  roles: UserRole[];
}

const menuItems: MenuItem[] = [
  { title: "nav.dashboard", url: "/", icon: LayoutDashboard, roles: ["admin", "commercant", "livreur", "client"] },
  { title: "nav.products", url: "/products", icon: Package, roles: ["admin", "commercant", "client"] },
  { title: "nav.categories", url: "/categories", icon: FolderTree, roles: ["admin", "commercant"] },
  { title: "nav.orders", url: "/orders", icon: ClipboardList, roles: ["admin", "commercant", "client"] },
  { title: "nav.cart", url: "/cart", icon: ShoppingCart, roles: ["client"] },
  { title: "nav.deliveries", url: "/deliveries", icon: Truck, roles: ["admin", "livreur"] },
  { title: "nav.messages", url: "/messages", icon: MessageSquare, roles: ["admin", "commercant", "livreur", "client"] },
  { title: "nav.reviews", url: "/reviews", icon: Star, roles: ["admin", "commercant", "livreur", "client"] },
  { title: "nav.users", url: "/users", icon: Users, roles: ["admin"] },
  { title: "nav.statistics", url: "/statistics", icon: BarChart3, roles: ["admin", "commercant"] },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { t } = useLanguage();
  const { role } = useRole();

  const filteredItems = menuItems.filter((item) => item.roles.includes(role));

  const getGroupedItems = () => {
    const mainItems = filteredItems.filter((item) => 
      ["nav.dashboard", "nav.products", "nav.categories", "nav.cart"].includes(item.title)
    );
    const orderItems = filteredItems.filter((item) => 
      ["nav.orders", "nav.deliveries"].includes(item.title)
    );
    const communicationItems = filteredItems.filter((item) => 
      ["nav.messages", "nav.reviews"].includes(item.title)
    );
    const adminItems = filteredItems.filter((item) => 
      ["nav.users", "nav.statistics"].includes(item.title)
    );

    return { mainItems, orderItems, communicationItems, adminItems };
  };

  const { mainItems, orderItems, communicationItems, adminItems } = getGroupedItems();

  const renderMenuItems = (items: MenuItem[]) => (
    <SidebarMenu>
      {items.map((item) => {
        const isActive = location === item.url || 
          (item.url !== "/" && location.startsWith(item.url));
        return (
          <SidebarMenuItem key={item.url}>
            <SidebarMenuButton 
              asChild 
              isActive={isActive}
              data-testid={`nav-${item.title.split('.')[1]}`}
            >
              <Link href={item.url}>
                <item.icon className="h-4 w-4" />
                <span>{t(item.title)}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
            <Store className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-semibold">MarketFlow</span>
            <span className="text-xs text-muted-foreground">{t(`role.${role}`)}</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {mainItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>{t("nav.home")}</SidebarGroupLabel>
            <SidebarGroupContent>
              {renderMenuItems(mainItems)}
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {orderItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>{t("nav.orders")}</SidebarGroupLabel>
            <SidebarGroupContent>
              {renderMenuItems(orderItems)}
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {communicationItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>{t("nav.messages")}</SidebarGroupLabel>
            <SidebarGroupContent>
              {renderMenuItems(communicationItems)}
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {adminItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>{t("nav.settings")}</SidebarGroupLabel>
            <SidebarGroupContent>
              {renderMenuItems(adminItems)}
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <div className="text-xs text-muted-foreground text-center">
          &copy; 2024 MarketFlow
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
