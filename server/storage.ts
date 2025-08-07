import { 
  type Company, type InsertCompany,
  type Department, type InsertDepartment,
  type Idc, type InsertIdc,
  type Rack, type InsertRack,
  type Server, type InsertServer
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Company methods
  getCompany(id: string): Promise<Company | undefined>;
  getAllCompanies(): Promise<Company[]>;
  createCompany(company: InsertCompany): Promise<Company>;

  // Department methods
  getDepartment(id: string): Promise<Department | undefined>;
  getAllDepartments(): Promise<Department[]>;
  getDepartmentsByCompany(companyId: string): Promise<Department[]>;
  createDepartment(department: InsertDepartment): Promise<Department>;

  // IDC methods
  getIdc(id: string): Promise<Idc | undefined>;
  getAllIdcs(): Promise<Idc[]>;
  createIdc(idc: InsertIdc): Promise<Idc>;

  // Rack methods
  getRack(id: string): Promise<Rack | undefined>;
  getAllRacks(): Promise<Rack[]>;
  getRacksByIdc(idcId: string): Promise<Rack[]>;
  createRack(rack: InsertRack): Promise<Rack>;

  // Server methods
  getServer(id: string): Promise<Server | undefined>;
  getAllServers(): Promise<Server[]>;
  createServer(server: InsertServer): Promise<Server>;
  updateServer(id: string, server: Partial<InsertServer>): Promise<Server | undefined>;
  deleteServer(id: string): Promise<boolean>;
  
  // Server with relationships
  getServerWithRelations(id: string): Promise<any>;
  getAllServersWithRelations(): Promise<any[]>;
}

export class MemStorage implements IStorage {
  private companies: Map<string, Company>;
  private departments: Map<string, Department>;
  private idcs: Map<string, Idc>;
  private racks: Map<string, Rack>;
  private servers: Map<string, Server>;

  constructor() {
    this.companies = new Map();
    this.departments = new Map();
    this.idcs = new Map();
    this.racks = new Map();
    this.servers = new Map();

    // 初始化一些基础数据
    this.initializeData();
  }

  private async initializeData() {
    // 创建一些基础公司
    const tencent = await this.createCompany({ name: "腾讯科技", description: "互联网科技公司" });
    const alibaba = await this.createCompany({ name: "阿里巴巴", description: "电商科技公司" });
    const bytedance = await this.createCompany({ name: "字节跳动", description: "短视频科技公司" });

    // 创建部门
    await this.createDepartment({ name: "云计算部", companyId: tencent.id, description: "负责云计算业务" });
    await this.createDepartment({ name: "数据库部", companyId: alibaba.id, description: "负责数据库业务" });
    await this.createDepartment({ name: "应用服务部", companyId: bytedance.id, description: "负责应用服务" });

    // 创建IDC
    const beijingIdc = await this.createIdc({ name: "北京IDC-A", location: "北京", address: "北京市朝阳区" });
    const shanghaiIdc = await this.createIdc({ name: "上海IDC-B", location: "上海", address: "上海市浦东新区" });
    const shenzhenIdc = await this.createIdc({ name: "深圳IDC-C", location: "深圳", address: "深圳市南山区" });

    // 创建机架
    await this.createRack({ name: "机架A-01", idcId: beijingIdc.id, capacity: 42 });
    await this.createRack({ name: "机架B-03", idcId: shanghaiIdc.id, capacity: 42 });
    await this.createRack({ name: "机架C-05", idcId: shenzhenIdc.id, capacity: 42 });
  }

  // Company methods
  async getCompany(id: string): Promise<Company | undefined> {
    return this.companies.get(id);
  }

  async getAllCompanies(): Promise<Company[]> {
    return Array.from(this.companies.values());
  }

  async createCompany(insertCompany: InsertCompany): Promise<Company> {
    const id = randomUUID();
    const company: Company = { 
      ...insertCompany, 
      id,
      description: insertCompany.description ?? null 
    };
    this.companies.set(id, company);
    return company;
  }

  // Department methods
  async getDepartment(id: string): Promise<Department | undefined> {
    return this.departments.get(id);
  }

  async getAllDepartments(): Promise<Department[]> {
    return Array.from(this.departments.values());
  }

  async getDepartmentsByCompany(companyId: string): Promise<Department[]> {
    return Array.from(this.departments.values()).filter(dept => dept.companyId === companyId);
  }

  async createDepartment(insertDepartment: InsertDepartment): Promise<Department> {
    const id = randomUUID();
    const department: Department = { 
      ...insertDepartment, 
      id,
      description: insertDepartment.description ?? null 
    };
    this.departments.set(id, department);
    return department;
  }

  // IDC methods
  async getIdc(id: string): Promise<Idc | undefined> {
    return this.idcs.get(id);
  }

  async getAllIdcs(): Promise<Idc[]> {
    return Array.from(this.idcs.values());
  }

  async createIdc(insertIdc: InsertIdc): Promise<Idc> {
    const id = randomUUID();
    const idc: Idc = { 
      ...insertIdc, 
      id,
      address: insertIdc.address ?? null 
    };
    this.idcs.set(id, idc);
    return idc;
  }

  // Rack methods
  async getRack(id: string): Promise<Rack | undefined> {
    return this.racks.get(id);
  }

  async getAllRacks(): Promise<Rack[]> {
    return Array.from(this.racks.values());
  }

  async getRacksByIdc(idcId: string): Promise<Rack[]> {
    return Array.from(this.racks.values()).filter(rack => rack.idcId === idcId);
  }

  async createRack(insertRack: InsertRack): Promise<Rack> {
    const id = randomUUID();
    const rack: Rack = { 
      ...insertRack, 
      id,
      description: insertRack.description ?? null,
      capacity: insertRack.capacity ?? 42 
    };
    this.racks.set(id, rack);
    return rack;
  }

  // Server methods
  async getServer(id: string): Promise<Server | undefined> {
    return this.servers.get(id);
  }

  async getAllServers(): Promise<Server[]> {
    return Array.from(this.servers.values());
  }

  async createServer(insertServer: InsertServer): Promise<Server> {
    const id = randomUUID();
    const server: Server = { 
      ...insertServer, 
      id,
      cpu: insertServer.cpu ?? null,
      memory: insertServer.memory ?? null,
      storage: insertServer.storage ?? null,
      notes: insertServer.notes ?? null,
      status: insertServer.status ?? "running"
    };
    this.servers.set(id, server);
    return server;
  }

  async updateServer(id: string, updateData: Partial<InsertServer>): Promise<Server | undefined> {
    const server = this.servers.get(id);
    if (!server) return undefined;
    
    const updatedServer = { ...server, ...updateData };
    this.servers.set(id, updatedServer);
    return updatedServer;
  }

  async deleteServer(id: string): Promise<boolean> {
    return this.servers.delete(id);
  }

  async getServerWithRelations(id: string): Promise<any> {
    const server = this.servers.get(id);
    if (!server) return undefined;

    const company = this.companies.get(server.companyId);
    const department = this.departments.get(server.departmentId);
    const idc = this.idcs.get(server.idcId);
    const rack = this.racks.get(server.rackId);

    return {
      ...server,
      company,
      department,
      idc,
      rack
    };
  }

  async getAllServersWithRelations(): Promise<any[]> {
    const servers = Array.from(this.servers.values());
    
    return servers.map(server => {
      const company = this.companies.get(server.companyId);
      const department = this.departments.get(server.departmentId);
      const idc = this.idcs.get(server.idcId);
      const rack = this.racks.get(server.rackId);

      return {
        ...server,
        company,
        department,
        idc,
        rack
      };
    });
  }
}

export const storage = new MemStorage();
