import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "fr" | "en" | "ar";

interface Translations {
  [key: string]: {
    fr: string;
    en: string;
    ar: string;
  };
}

const translations: Translations = {
  // Navigation
  "nav.home": { fr: "Accueil", en: "Home", ar: "الرئيسية" },
  "nav.products": { fr: "Produits", en: "Products", ar: "المنتجات" },
  "nav.orders": { fr: "Commandes", en: "Orders", ar: "الطلبات" },
  "nav.deliveries": { fr: "Livraisons", en: "Deliveries", ar: "التوصيلات" },
  "nav.messages": { fr: "Messages", en: "Messages", ar: "الرسائل" },
  "nav.reviews": { fr: "Avis", en: "Reviews", ar: "التقييمات" },
  "nav.settings": { fr: "Paramètres", en: "Settings", ar: "الإعدادات" },
  "nav.dashboard": { fr: "Tableau de bord", en: "Dashboard", ar: "لوحة التحكم" },
  "nav.cart": { fr: "Panier", en: "Cart", ar: "السلة" },
  "nav.users": { fr: "Utilisateurs", en: "Users", ar: "المستخدمين" },
  "nav.categories": { fr: "Catégories", en: "Categories", ar: "الفئات" },
  "nav.statistics": { fr: "Statistiques", en: "Statistics", ar: "الإحصائيات" },
  
  // Roles
  "role.admin": { fr: "Administrateur", en: "Admin", ar: "مدير" },
  "role.commercant": { fr: "Commerçant", en: "Merchant", ar: "تاجر" },
  "role.livreur": { fr: "Livreur", en: "Delivery Driver", ar: "عامل توصيل" },
  "role.client": { fr: "Client", en: "Client", ar: "عميل" },
  
  // Auth
  "auth.login": { fr: "Se connecter", en: "Login", ar: "تسجيل الدخول" },
  "auth.logout": { fr: "Se déconnecter", en: "Logout", ar: "تسجيل الخروج" },
  "auth.welcome": { fr: "Bienvenue", en: "Welcome", ar: "مرحباً" },
  
  // Products
  "product.add": { fr: "Ajouter un produit", en: "Add Product", ar: "إضافة منتج" },
  "product.edit": { fr: "Modifier le produit", en: "Edit Product", ar: "تعديل المنتج" },
  "product.delete": { fr: "Supprimer", en: "Delete", ar: "حذف" },
  "product.name": { fr: "Nom du produit", en: "Product Name", ar: "اسم المنتج" },
  "product.description": { fr: "Description", en: "Description", ar: "الوصف" },
  "product.price": { fr: "Prix", en: "Price", ar: "السعر" },
  "product.stock": { fr: "Stock", en: "Stock", ar: "المخزون" },
  "product.category": { fr: "Catégorie", en: "Category", ar: "الفئة" },
  "product.size": { fr: "Taille", en: "Size", ar: "المقاس" },
  "product.color": { fr: "Couleur", en: "Color", ar: "اللون" },
  "product.images": { fr: "Images", en: "Images", ar: "الصور" },
  "product.addToCart": { fr: "Ajouter au panier", en: "Add to Cart", ar: "أضف للسلة" },
  "product.outOfStock": { fr: "Rupture de stock", en: "Out of Stock", ar: "غير متوفر" },
  "product.inStock": { fr: "En stock", en: "In Stock", ar: "متوفر" },
  
  // Categories
  "category.clothes": { fr: "Vêtements", en: "Clothes", ar: "ملابس" },
  "category.shoes": { fr: "Chaussures", en: "Shoes", ar: "أحذية" },
  "category.electronics": { fr: "Électronique", en: "Electronics", ar: "إلكترونيات" },
  "category.other": { fr: "Autre", en: "Other", ar: "أخرى" },
  
  // Orders
  "order.create": { fr: "Créer une commande", en: "Create Order", ar: "إنشاء طلب" },
  "order.details": { fr: "Détails de la commande", en: "Order Details", ar: "تفاصيل الطلب" },
  "order.status": { fr: "Statut", en: "Status", ar: "الحالة" },
  "order.total": { fr: "Total", en: "Total", ar: "المجموع" },
  "order.subtotal": { fr: "Sous-total", en: "Subtotal", ar: "المجموع الفرعي" },
  "order.discount": { fr: "Remise", en: "Discount", ar: "خصم" },
  "order.cancel": { fr: "Annuler la commande", en: "Cancel Order", ar: "إلغاء الطلب" },
  "order.invoice": { fr: "Facture", en: "Invoice", ar: "فاتورة" },
  "order.download": { fr: "Télécharger", en: "Download", ar: "تحميل" },
  "order.shipping": { fr: "Livraison", en: "Shipping", ar: "الشحن" },
  "order.address": { fr: "Adresse", en: "Address", ar: "العنوان" },
  
  // Order statuses
  "status.en_preparation": { fr: "En préparation", en: "Preparing", ar: "قيد التحضير" },
  "status.en_cours_de_livraison": { fr: "En cours de livraison", en: "In Delivery", ar: "قيد التوصيل" },
  "status.livre": { fr: "Livré", en: "Delivered", ar: "تم التوصيل" },
  "status.annule": { fr: "Annulé", en: "Cancelled", ar: "ملغى" },
  
  // Delivery statuses
  "delivery.en_attente": { fr: "En attente", en: "Pending", ar: "قيد الانتظار" },
  "delivery.pris_en_charge": { fr: "Pris en charge", en: "Picked Up", ar: "تم الاستلام" },
  "delivery.en_route": { fr: "En route", en: "On the Way", ar: "في الطريق" },
  "delivery.livre": { fr: "Livré", en: "Delivered", ar: "تم التوصيل" },
  
  // Delivery
  "delivery.pickup": { fr: "Point de retrait", en: "Pickup Point", ar: "نقطة الاستلام" },
  "delivery.destination": { fr: "Destination", en: "Destination", ar: "الوجهة" },
  "delivery.distance": { fr: "Distance", en: "Distance", ar: "المسافة" },
  "delivery.proof": { fr: "Preuve de livraison", en: "Proof of Delivery", ar: "إثبات التوصيل" },
  "delivery.uploadPhoto": { fr: "Télécharger une photo", en: "Upload Photo", ar: "رفع صورة" },
  
  // Messages
  "message.send": { fr: "Envoyer", en: "Send", ar: "إرسال" },
  "message.type": { fr: "Tapez un message...", en: "Type a message...", ar: "اكتب رسالة..." },
  "message.new": { fr: "Nouveau message", en: "New Message", ar: "رسالة جديدة" },
  
  // Reviews
  "review.write": { fr: "Écrire un avis", en: "Write a Review", ar: "اكتب تقييم" },
  "review.rating": { fr: "Note", en: "Rating", ar: "التقييم" },
  "review.comment": { fr: "Commentaire", en: "Comment", ar: "تعليق" },
  "review.submit": { fr: "Soumettre", en: "Submit", ar: "إرسال" },
  
  // Cart
  "cart.empty": { fr: "Votre panier est vide", en: "Your cart is empty", ar: "سلتك فارغة" },
  "cart.checkout": { fr: "Passer la commande", en: "Checkout", ar: "إتمام الشراء" },
  "cart.remove": { fr: "Retirer", en: "Remove", ar: "إزالة" },
  "cart.quantity": { fr: "Quantité", en: "Quantity", ar: "الكمية" },
  
  // Dashboard
  "dashboard.revenue": { fr: "Revenu", en: "Revenue", ar: "الإيرادات" },
  "dashboard.orders": { fr: "Commandes", en: "Orders", ar: "الطلبات" },
  "dashboard.products": { fr: "Produits", en: "Products", ar: "المنتجات" },
  "dashboard.users": { fr: "Utilisateurs", en: "Users", ar: "المستخدمين" },
  "dashboard.deliveries": { fr: "Livraisons", en: "Deliveries", ar: "التوصيلات" },
  "dashboard.performance": { fr: "Performance", en: "Performance", ar: "الأداء" },
  "dashboard.bestSellers": { fr: "Meilleures ventes", en: "Best Sellers", ar: "الأكثر مبيعاً" },
  "dashboard.recentOrders": { fr: "Commandes récentes", en: "Recent Orders", ar: "الطلبات الأخيرة" },
  "dashboard.totalUsers": { fr: "Total utilisateurs", en: "Total Users", ar: "إجمالي المستخدمين" },
  "dashboard.totalOrders": { fr: "Total commandes", en: "Total Orders", ar: "إجمالي الطلبات" },
  "dashboard.totalRevenue": { fr: "Revenu total", en: "Total Revenue", ar: "إجمالي الإيرادات" },
  "dashboard.satisfaction": { fr: "Satisfaction", en: "Satisfaction", ar: "الرضا" },
  "dashboard.kmTraveled": { fr: "Km parcourus", en: "Km Traveled", ar: "كم مقطوعة" },
  
  // Payment
  "payment.cashOnDelivery": { fr: "Paiement à la livraison", en: "Cash on Delivery", ar: "الدفع عند الاستلام" },
  "payment.paid": { fr: "Payé", en: "Paid", ar: "مدفوع" },
  "payment.pending": { fr: "En attente", en: "Pending", ar: "قيد الانتظار" },
  "payment.refund": { fr: "Remboursement", en: "Refund", ar: "استرداد" },
  
  // Common
  "common.save": { fr: "Enregistrer", en: "Save", ar: "حفظ" },
  "common.cancel": { fr: "Annuler", en: "Cancel", ar: "إلغاء" },
  "common.edit": { fr: "Modifier", en: "Edit", ar: "تعديل" },
  "common.delete": { fr: "Supprimer", en: "Delete", ar: "حذف" },
  "common.search": { fr: "Rechercher...", en: "Search...", ar: "بحث..." },
  "common.filter": { fr: "Filtrer", en: "Filter", ar: "تصفية" },
  "common.noResults": { fr: "Aucun résultat", en: "No Results", ar: "لا توجد نتائج" },
  "common.loading": { fr: "Chargement...", en: "Loading...", ar: "جار التحميل..." },
  "common.error": { fr: "Erreur", en: "Error", ar: "خطأ" },
  "common.success": { fr: "Succès", en: "Success", ar: "نجاح" },
  "common.confirm": { fr: "Confirmer", en: "Confirm", ar: "تأكيد" },
  "common.view": { fr: "Voir", en: "View", ar: "عرض" },
  "common.viewAll": { fr: "Voir tout", en: "View All", ar: "عرض الكل" },
  "common.actions": { fr: "Actions", en: "Actions", ar: "الإجراءات" },
  "common.date": { fr: "Date", en: "Date", ar: "التاريخ" },
  "common.all": { fr: "Tous", en: "All", ar: "الكل" },
  
  // Landing
  "landing.title": { fr: "Plateforme E-Commerce Multi-Acteurs", en: "Multi-Actor E-Commerce Platform", ar: "منصة التجارة الإلكترونية متعددة الأطراف" },
  "landing.subtitle": { fr: "Connectez commerçants, livreurs et clients", en: "Connect merchants, drivers and customers", ar: "اربط بين التجار وعمال التوصيل والعملاء" },
  "landing.cta": { fr: "Commencer", en: "Get Started", ar: "ابدأ الآن" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "fr";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation.fr || key;
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
