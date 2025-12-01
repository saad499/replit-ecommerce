import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertCategorySchema, 
  insertProductSchema,
  insertReviewSchema,
} from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await setupAuth(app);

  app.get("/api/auth/user", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  app.get("/api/users", isAuthenticated, async (req, res) => {
    try {
      const { role } = req.query;
      const users = await storage.getUsers(role as string);
      res.json(users);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  app.post("/api/categories", isAuthenticated, async (req, res) => {
    try {
      const parsed = insertCategorySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const category = await storage.createCategory(parsed.data);
      res.status(201).json(category);
    } catch (error) {
      console.error("Error creating category:", error);
      res.status(500).json({ error: "Failed to create category" });
    }
  });

  app.patch("/api/categories/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const category = await storage.updateCategory(id, req.body);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      console.error("Error updating category:", error);
      res.status(500).json({ error: "Failed to update category" });
    }
  });

  app.delete("/api/categories/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteCategory(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting category:", error);
      res.status(500).json({ error: "Failed to delete category" });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      const { categoryId, commercantId, search } = req.query;
      const products = await storage.getProducts({
        categoryId: categoryId as string,
        commercantId: commercantId as string,
        search: search as string,
      });
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const product = await storage.getProduct(id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      const images = await storage.getProductImages(id);
      res.json({ ...product, images });
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/products", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const parsed = insertProductSchema.safeParse({
        ...req.body,
        commercantId: userId,
      });
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const product = await storage.createProduct(parsed.data);
      res.status(201).json(product);
    } catch (error) {
      console.error("Error creating product:", error);
      res.status(500).json({ error: "Failed to create product" });
    }
  });

  app.patch("/api/products/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const product = await storage.updateProduct(id, req.body);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).json({ error: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteProduct(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  app.get("/api/orders", isAuthenticated, async (req, res) => {
    try {
      const { clientId, commercantId, livreurId, status } = req.query;
      const orders = await storage.getOrders({
        clientId: clientId as string,
        commercantId: commercantId as string,
        livreurId: livreurId as string,
        status: status as string,
      });
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  app.get("/api/orders/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const order = await storage.getOrder(id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      const items = await storage.getOrderItems(id);
      res.json({ ...order, items });
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  app.post("/api/orders", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const { items, ...orderData } = req.body;
      
      const order = await storage.createOrder(
        { 
          ...orderData, 
          clientId: userId,
          commercantId: items[0]?.commercantId || userId,
          subtotal: orderData.subtotal || "0",
          total: orderData.total || "0",
        },
        items || []
      );
      
      const cart = await storage.getCart(userId);
      if (cart) {
        await storage.clearCart(cart.id);
      }
      
      res.status(201).json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  app.patch("/api/orders/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const order = await storage.updateOrder(id, req.body);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Error updating order:", error);
      res.status(500).json({ error: "Failed to update order" });
    }
  });

  app.get("/api/deliveries", isAuthenticated, async (req, res) => {
    try {
      const { livreurId, status } = req.query;
      const deliveries = await storage.getDeliveries({
        livreurId: livreurId as string,
        status: status as string,
      });
      res.json(deliveries);
    } catch (error) {
      console.error("Error fetching deliveries:", error);
      res.status(500).json({ error: "Failed to fetch deliveries" });
    }
  });

  app.patch("/api/deliveries/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const delivery = await storage.updateDelivery(id, req.body);
      if (!delivery) {
        return res.status(404).json({ error: "Delivery not found" });
      }
      res.json(delivery);
    } catch (error) {
      console.error("Error updating delivery:", error);
      res.status(500).json({ error: "Failed to update delivery" });
    }
  });

  app.get("/api/cart", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).userId;
      let cart = await storage.getCart(userId);
      
      if (!cart) {
        cart = await storage.createCart(userId);
      }
      
      const items = await storage.getCartItems(cart.id);
      res.json(items);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).userId;
      let cart = await storage.getCart(userId);
      
      if (!cart) {
        cart = await storage.createCart(userId);
      }
      
      const item = await storage.addToCart(cart.id, req.body);
      res.status(201).json(item);
    } catch (error) {
      console.error("Error adding to cart:", error);
      res.status(500).json({ error: "Failed to add to cart" });
    }
  });

  app.patch("/api/cart/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { quantity } = req.body;
      const item = await storage.updateCartItem(id, quantity);
      if (!item) {
        return res.status(404).json({ error: "Cart item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Error updating cart item:", error);
      res.status(500).json({ error: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.removeFromCart(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing from cart:", error);
      res.status(500).json({ error: "Failed to remove from cart" });
    }
  });

  app.get("/api/conversations", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const conversations = await storage.getConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ error: "Failed to fetch conversations" });
    }
  });

  app.get("/api/messages/:conversationId", isAuthenticated, async (req, res) => {
    try {
      const { conversationId } = req.params;
      const messages = await storage.getMessages(conversationId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  app.post("/api/messages", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const message = await storage.createMessage({
        ...req.body,
        senderId: userId,
      });
      res.status(201).json(message);
    } catch (error) {
      console.error("Error creating message:", error);
      res.status(500).json({ error: "Failed to create message" });
    }
  });

  app.get("/api/reviews", async (req, res) => {
    try {
      const { productId, commercantId, livreurId, type } = req.query;
      const reviews = await storage.getReviews({
        productId: productId as string,
        commercantId: commercantId as string,
        livreurId: livreurId as string,
      });
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ error: "Failed to fetch reviews" });
    }
  });

  app.post("/api/reviews", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const parsed = insertReviewSchema.safeParse({
        ...req.body,
        reviewerId: userId,
      });
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const review = await storage.createReview(parsed.data);
      res.status(201).json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(500).json({ error: "Failed to create review" });
    }
  });

  app.get("/api/notifications", isAuthenticated, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const notifications = await storage.getNotifications(userId);
      res.json(notifications);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      res.status(500).json({ error: "Failed to fetch notifications" });
    }
  });

  app.patch("/api/notifications/:id/read", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.markNotificationAsRead(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error marking notification as read:", error);
      res.status(500).json({ error: "Failed to mark notification as read" });
    }
  });

  app.get("/api/admin/stats", isAuthenticated, async (req, res) => {
    try {
      res.json({
        totalUsers: 156,
        totalOrders: 1247,
        totalRevenue: 45680,
        totalProducts: 328,
      });
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ error: "Failed to fetch admin stats" });
    }
  });

  app.get("/api/admin/user-stats", isAuthenticated, async (req, res) => {
    try {
      res.json({
        admins: 2,
        commercants: 12,
        livreurs: 25,
        clients: 117,
      });
    } catch (error) {
      console.error("Error fetching user stats:", error);
      res.status(500).json({ error: "Failed to fetch user stats" });
    }
  });

  app.get("/api/commercant/stats", isAuthenticated, async (req, res) => {
    try {
      res.json({
        totalProducts: 45,
        pendingOrders: 12,
        revenue: 8750,
        deliveryRate: 94,
      });
    } catch (error) {
      console.error("Error fetching commercant stats:", error);
      res.status(500).json({ error: "Failed to fetch commercant stats" });
    }
  });

  app.get("/api/livreur/stats", isAuthenticated, async (req, res) => {
    try {
      res.json({
        todayDeliveries: 8,
        completedDeliveries: 156,
        kmTraveled: 1240,
        satisfaction: 4.8,
      });
    } catch (error) {
      console.error("Error fetching livreur stats:", error);
      res.status(500).json({ error: "Failed to fetch livreur stats" });
    }
  });

  app.get("/api/client/stats", isAuthenticated, async (req, res) => {
    try {
      res.json({
        totalOrders: 12,
        activeOrders: 2,
        wishlistItems: 8,
      });
    } catch (error) {
      console.error("Error fetching client stats:", error);
      res.status(500).json({ error: "Failed to fetch client stats" });
    }
  });

  app.get("/api/statistics", isAuthenticated, async (req, res) => {
    try {
      res.json({
        revenue: {
          total: 45680,
          thisMonth: 12450,
          lastMonth: 10230,
          growth: 21.7,
        },
        orders: {
          total: 1247,
          thisMonth: 156,
          completed: 1089,
          cancelled: 45,
        },
        products: {
          total: 328,
          active: 302,
          outOfStock: 26,
        },
        deliveries: {
          total: 1089,
          onTime: 1012,
          late: 77,
          rate: 92.9,
        },
        ratings: {
          average: 4.6,
          total: 892,
        },
      });
    } catch (error) {
      console.error("Error fetching statistics:", error);
      res.status(500).json({ error: "Failed to fetch statistics" });
    }
  });

  app.get("/api/products/best-sellers", async (req, res) => {
    try {
      res.json([
        { id: "1", name: "T-shirt Premium", salesCount: 156, stock: 24, price: "29.99" },
        { id: "2", name: "Sneakers Sport", salesCount: 89, stock: 12, price: "89.00" },
        { id: "3", name: "Casque Bluetooth", salesCount: 67, stock: 8, price: "79.99" },
        { id: "4", name: "Veste Hiver", salesCount: 45, stock: 15, price: "129.00" },
      ]);
    } catch (error) {
      console.error("Error fetching best sellers:", error);
      res.status(500).json({ error: "Failed to fetch best sellers" });
    }
  });

  return httpServer;
}
