import type {
  User,
  InsertUser,
  Message,
  InsertMessage,
  Sales,
  InsertSales,
  Attendance,
  InsertAttendance,
  Procurement,
  InsertProcurement,
  AuditLog,
  InsertAuditLog,
} from "@shared/schema";
import { randomUUID } from "crypto";
import { generateSalesData, generateAttendanceData, generateProcurementData } from "./seed-data";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Chat messages
  getMessages(): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  clearMessages(): Promise<void>;

  // Sales data
  getAllSales(): Promise<Sales[]>;
  createSales(sales: InsertSales): Promise<Sales>;

  // Attendance data
  getAllAttendance(): Promise<Attendance[]>;
  createAttendance(attendance: InsertAttendance): Promise<Attendance>;

  // Procurement data
  getAllProcurement(): Promise<Procurement[]>;
  createProcurement(procurement: InsertProcurement): Promise<Procurement>;

  // Audit logs
  getAuditLogs(): Promise<AuditLog[]>;
  createAuditLog(log: InsertAuditLog): Promise<AuditLog>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private messages: Map<string, Message>;
  private sales: Map<string, Sales>;
  private attendance: Map<string, Attendance>;
  private procurement: Map<string, Procurement>;
  private auditLogs: Map<string, AuditLog>;

  constructor() {
    this.users = new Map();
    this.messages = new Map();
    this.sales = new Map();
    this.attendance = new Map();
    this.procurement = new Map();
    this.auditLogs = new Map();

    this.initializeDefaultUser();
    this.seedData();
  }

  private initializeDefaultUser() {
    const defaultUsername = process.env.DEFAULT_USER || "admin";
    const defaultPassword = process.env.DEFAULT_PASSWORD || "admin123";

    const defaultUser: User = {
      id: "default-user-id",
      username: defaultUsername,
      password: defaultPassword,
    };

    this.users.set(defaultUser.id, defaultUser);
  }

  private seedData() {
    console.log("🌱 Seeding sample data...");

    // Seed sales data
    const salesData = generateSalesData();
    salesData.forEach((sale) => {
      const id = randomUUID();
      this.sales.set(id, { ...sale, id });
    });

    // Seed attendance data
    const attendanceData = generateAttendanceData();
    attendanceData.forEach((att) => {
      const id = randomUUID();
      this.attendance.set(id, { ...att, id });
    });

    // Seed procurement data
    const procurementData = generateProcurementData();
    procurementData.forEach((proc) => {
      const id = randomUUID();
      this.procurement.set(id, { ...proc, id });
    });

    console.log(`✅ Seeded ${this.sales.size} sales records`);
    console.log(`✅ Seeded ${this.attendance.size} attendance records`);
    console.log(`✅ Seeded ${this.procurement.size} procurement records`);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((user) => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMessages(): Promise<Message[]> {
    return Array.from(this.messages.values()).sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async clearMessages(): Promise<void> {
    this.messages.clear();
  }

  // Sales methods
  async getAllSales(): Promise<Sales[]> {
    return Array.from(this.sales.values()).sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async createSales(insertSales: InsertSales): Promise<Sales> {
    const id = randomUUID();
    const sales: Sales = { ...insertSales, id };
    this.sales.set(id, sales);
    return sales;
  }

  // Attendance methods
  async getAllAttendance(): Promise<Attendance[]> {
    return Array.from(this.attendance.values()).sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async createAttendance(insertAttendance: InsertAttendance): Promise<Attendance> {
    const id = randomUUID();
    const attendance: Attendance = { ...insertAttendance, id };
    this.attendance.set(id, attendance);
    return attendance;
  }

  // Procurement methods
  async getAllProcurement(): Promise<Procurement[]> {
    return Array.from(this.procurement.values()).sort(
      (a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
    );
  }

  async createProcurement(insertProcurement: InsertProcurement): Promise<Procurement> {
    const id = randomUUID();
    const procurement: Procurement = { ...insertProcurement, id };
    this.procurement.set(id, procurement);
    return procurement;
  }

  // Audit log methods
  async getAuditLogs(): Promise<AuditLog[]> {
    return Array.from(this.auditLogs.values()).sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  async createAuditLog(insertLog: InsertAuditLog): Promise<AuditLog> {
    const id = randomUUID();
    const log: AuditLog = {
      ...insertLog,
      id,
      timestamp: new Date(),
    };
    this.auditLogs.set(id, log);
    return log;
  }
}

export const storage = new MemStorage();

