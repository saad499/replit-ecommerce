import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { EmptyState } from "@/components/ui/empty-state";
import { 
  Users as UsersIcon, 
  Search,
  Filter,
  Shield,
  Store,
  Truck,
  User as UserIcon,
  Mail,
  Phone,
  MoreVertical
} from "lucide-react";
import { format } from "date-fns";
import { fr, enUS, ar } from "date-fns/locale";
import type { User } from "@shared/schema";

export default function Users() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const { data: users, isLoading } = useQuery<User[]>({
    queryKey: ["/api/users", { role: roleFilter }],
  });

  const getLocale = () => {
    switch (language) {
      case "ar": return ar;
      case "en": return enUS;
      default: return fr;
    }
  };

  const mockUsers: User[] = users || [
    {
      id: "1",
      email: "admin@marketflow.com",
      firstName: "Admin",
      lastName: "System",
      profileImageUrl: null,
      role: "admin",
      phone: "+33 1 23 45 67 89",
      address: "1 Rue de l'Admin, Paris",
      city: "Paris",
      postalCode: "75001",
      isActive: true,
      createdAt: new Date(Date.now() - 30 * 86400000),
      updatedAt: new Date(),
    },
    {
      id: "2",
      email: "boutique@mode.fr",
      firstName: "Marie",
      lastName: "Dupont",
      profileImageUrl: null,
      role: "commercant",
      phone: "+33 6 12 34 56 78",
      address: "15 Rue du Commerce, Lyon",
      city: "Lyon",
      postalCode: "69001",
      isActive: true,
      createdAt: new Date(Date.now() - 20 * 86400000),
      updatedAt: new Date(),
    },
    {
      id: "3",
      email: "ahmed.livreur@email.com",
      firstName: "Ahmed",
      lastName: "Benali",
      profileImageUrl: null,
      role: "livreur",
      phone: "+33 6 98 76 54 32",
      address: "42 Avenue de la Liberté, Marseille",
      city: "Marseille",
      postalCode: "13001",
      isActive: true,
      createdAt: new Date(Date.now() - 15 * 86400000),
      updatedAt: new Date(),
    },
    {
      id: "4",
      email: "jean.client@gmail.com",
      firstName: "Jean",
      lastName: "Martin",
      profileImageUrl: null,
      role: "client",
      phone: "+33 6 11 22 33 44",
      address: "8 Place de la République, Paris",
      city: "Paris",
      postalCode: "75003",
      isActive: true,
      createdAt: new Date(Date.now() - 10 * 86400000),
      updatedAt: new Date(),
    },
    {
      id: "5",
      email: "tech.store@email.com",
      firstName: "Pierre",
      lastName: "Tech",
      profileImageUrl: null,
      role: "commercant",
      phone: "+33 6 55 66 77 88",
      address: "25 Rue de la Tech, Bordeaux",
      city: "Bordeaux",
      postalCode: "33000",
      isActive: false,
      createdAt: new Date(Date.now() - 5 * 86400000),
      updatedAt: new Date(),
    },
  ];

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin": return Shield;
      case "commercant": return Store;
      case "livreur": return Truck;
      default: return UserIcon;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin": return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20";
      case "commercant": return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
      case "livreur": return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20";
      default: return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20";
    }
  };

  const filteredUsers = mockUsers.filter((user) => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      user.email?.toLowerCase().includes(searchLower) ||
      user.firstName?.toLowerCase().includes(searchLower) ||
      user.lastName?.toLowerCase().includes(searchLower);
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const roles = [
    { value: "all", label: t("common.all") },
    { value: "admin", label: t("role.admin") },
    { value: "commercant", label: t("role.commercant") },
    { value: "livreur", label: t("role.livreur") },
    { value: "client", label: t("role.client") },
  ];

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">{t("nav.users")}</h1>
        <p className="text-muted-foreground mt-1">
          {filteredUsers.length} {language === "fr" ? "utilisateurs" : 
           language === "en" ? "users" : "مستخدمين"}
        </p>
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
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-role">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {roles.map((role) => (
              <SelectItem key={role.value} value={role.value}>
                {role.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredUsers.length === 0 ? (
        <EmptyState
          icon={UsersIcon}
          title={t("common.noResults")}
          description={language === "fr" 
            ? "Aucun utilisateur trouvé" 
            : language === "en"
              ? "No users found"
              : "لم يتم العثور على مستخدمين"
          }
        />
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    {language === "fr" ? "Utilisateur" : language === "en" ? "User" : "المستخدم"}
                  </TableHead>
                  <TableHead>
                    {language === "fr" ? "Rôle" : language === "en" ? "Role" : "الدور"}
                  </TableHead>
                  <TableHead>
                    {language === "fr" ? "Contact" : language === "en" ? "Contact" : "الاتصال"}
                  </TableHead>
                  <TableHead>
                    {language === "fr" ? "Statut" : language === "en" ? "Status" : "الحالة"}
                  </TableHead>
                  <TableHead>
                    {language === "fr" ? "Inscrit le" : language === "en" ? "Joined" : "تاريخ التسجيل"}
                  </TableHead>
                  <TableHead className="text-right">{t("common.actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => {
                  const RoleIcon = getRoleIcon(user.role);
                  return (
                    <TableRow key={user.id} data-testid={`user-row-${user.id}`}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={user.profileImageUrl || undefined} />
                            <AvatarFallback>
                              {user.firstName?.[0]}{user.lastName?.[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.firstName} {user.lastName}</p>
                            <p className="text-sm text-muted-foreground">{user.city}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getRoleColor(user.role)}>
                          <RoleIcon className="h-3 w-3 mr-1" />
                          {t(`role.${user.role}`)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-sm">
                            <Mail className="h-3 w-3 text-muted-foreground" />
                            <span className="truncate max-w-[150px]">{user.email}</span>
                          </div>
                          {user.phone && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Phone className="h-3 w-3" />
                              <span>{user.phone}</span>
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.isActive ? "default" : "secondary"}>
                          {user.isActive 
                            ? (language === "fr" ? "Actif" : language === "en" ? "Active" : "نشط")
                            : (language === "fr" ? "Inactif" : language === "en" ? "Inactive" : "غير نشط")
                          }
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {user.createdAt && format(new Date(user.createdAt), "PP", { locale: getLocale() })}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" data-testid={`button-menu-${user.id}`}>
                          <MoreVertical className="h-4 w-4" />
                        </Button>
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
