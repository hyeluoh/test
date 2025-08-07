import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertServerSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // 获取所有公司
  app.get("/api/companies", async (req, res) => {
    try {
      const companies = await storage.getAllCompanies();
      res.json(companies);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch companies" });
    }
  });

  // 根据公司获取部门
  app.get("/api/companies/:companyId/departments", async (req, res) => {
    try {
      const departments = await storage.getDepartmentsByCompany(req.params.companyId);
      res.json(departments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch departments" });
    }
  });

  // 获取所有IDC
  app.get("/api/idcs", async (req, res) => {
    try {
      const idcs = await storage.getAllIdcs();
      res.json(idcs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch IDCs" });
    }
  });

  // 根据IDC获取机架
  app.get("/api/idcs/:idcId/racks", async (req, res) => {
    try {
      const racks = await storage.getRacksByIdc(req.params.idcId);
      res.json(racks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch racks" });
    }
  });

  // 获取所有机架
  app.get("/api/racks", async (req, res) => {
    try {
      const racks = await storage.getAllRacks();
      res.json(racks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch racks" });
    }
  });

  // 获取所有部门
  app.get("/api/departments", async (req, res) => {
    try {
      const departments = await storage.getAllDepartments();
      res.json(departments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch departments" });
    }
  });

  // 获取所有服务器（包含关联信息）
  app.get("/api/servers", async (req, res) => {
    try {
      const servers = await storage.getAllServersWithRelations();
      res.json(servers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch servers" });
    }
  });

  // 获取单个服务器（包含关联信息）
  app.get("/api/servers/:id", async (req, res) => {
    try {
      const server = await storage.getServerWithRelations(req.params.id);
      if (!server) {
        return res.status(404).json({ message: "Server not found" });
      }
      res.json(server);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch server" });
    }
  });

  // 创建服务器
  app.post("/api/servers", async (req, res) => {
    try {
      const validatedData = insertServerSchema.parse(req.body);
      const server = await storage.createServer(validatedData);
      res.status(201).json(server);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create server" });
    }
  });

  // 更新服务器
  app.put("/api/servers/:id", async (req, res) => {
    try {
      const updateSchema = insertServerSchema.partial();
      const validatedData = updateSchema.parse(req.body);
      const server = await storage.updateServer(req.params.id, validatedData);
      if (!server) {
        return res.status(404).json({ message: "Server not found" });
      }
      res.json(server);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update server" });
    }
  });

  // 删除服务器
  app.delete("/api/servers/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteServer(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Server not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete server" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
