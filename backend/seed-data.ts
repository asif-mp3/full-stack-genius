import type { InsertSales, InsertAttendance, InsertProcurement } from "@shared/schema";

// Generate realistic sample data for sales
export function generateSalesData(): InsertSales[] {
  const items = [
    { name: "Laptop", category: "Electronics", price: 45000 },
    { name: "Mouse", category: "Electronics", price: 500 },
    { name: "Keyboard", category: "Electronics", price: 1500 },
    { name: "Monitor", category: "Electronics", price: 12000 },
    { name: "Desk Chair", category: "Furniture", price: 8000 },
    { name: "Desk", category: "Furniture", price: 15000 },
    { name: "Notebook", category: "Stationery", price: 50 },
    { name: "Pen Set", category: "Stationery", price: 200 },
    { name: "Headphones", category: "Electronics", price: 2500 },
    { name: "Webcam", category: "Electronics", price: 3500 },
  ];

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const salesData: InsertSales[] = [];

  // Generate 90 days of sales data
  for (let i = 0; i < 90; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dayOfWeek = days[date.getDay()];
    const week = Math.floor(i / 7) + 1;

    // Random number of sales per day (3-8)
    const numSales = Math.floor(Math.random() * 6) + 3;

    for (let j = 0; j < numSales; j++) {
      const item = items[Math.floor(Math.random() * items.length)];
      const quantity = Math.floor(Math.random() * 5) + 1;
      const revenue = item.price * quantity;

      salesData.push({
        itemName: item.name,
        category: item.category,
        quantity: quantity.toString(),
        price: item.price.toString(),
        revenue: revenue.toString(),
        date,
        week: week.toString(),
        dayOfWeek,
      });
    }
  }

  return salesData;
}

// Generate realistic attendance data
export function generateAttendanceData(): InsertAttendance[] {
  const employees = [
    { id: "EMP001", name: "Rajesh Kumar" },
    { id: "EMP002", name: "Priya Sharma" },
    { id: "EMP003", name: "Amit Patel" },
    { id: "EMP004", name: "Sneha Reddy" },
    { id: "EMP005", name: "Vikram Singh" },
    { id: "EMP006", name: "Anjali Gupta" },
    { id: "EMP007", name: "Karthik Iyer" },
    { id: "EMP008", name: "Divya Nair" },
  ];

  const statuses = ["present", "absent", "leave"];
  const attendanceData: InsertAttendance[] = [];

  // Generate 60 days of attendance data
  for (let i = 0; i < 60; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue;

    for (const employee of employees) {
      // 85% present, 10% leave, 5% absent
      const rand = Math.random();
      let status: string;
      let hoursWorked: string | null = null;

      if (rand < 0.85) {
        status = "present";
        hoursWorked = (Math.random() * 2 + 7).toFixed(1); // 7-9 hours
      } else if (rand < 0.95) {
        status = "leave";
      } else {
        status = "absent";
      }

      attendanceData.push({
        employeeId: employee.id,
        employeeName: employee.name,
        date,
        status,
        hoursWorked,
      });
    }
  }

  return attendanceData;
}

// Generate realistic procurement data
export function generateProcurementData(): InsertProcurement[] {
  const items = [
    { name: "Laptop", supplier: "Tech Suppliers Ltd", cost: 42000 },
    { name: "Mouse", supplier: "Tech Suppliers Ltd", cost: 350 },
    { name: "Keyboard", supplier: "Tech Suppliers Ltd", cost: 1200 },
    { name: "Monitor", supplier: "Display Corp", cost: 10000 },
    { name: "Desk Chair", supplier: "Furniture World", cost: 6500 },
    { name: "Desk", supplier: "Furniture World", cost: 12000 },
    { name: "Notebook", supplier: "Stationery Hub", cost: 30 },
    { name: "Pen Set", supplier: "Stationery Hub", cost: 150 },
    { name: "Headphones", supplier: "Audio Solutions", cost: 2000 },
    { name: "Webcam", supplier: "Tech Suppliers Ltd", cost: 3000 },
  ];

  const procurementData: InsertProcurement[] = [];

  // Generate 30 procurement orders
  for (let i = 0; i < 30; i++) {
    const item = items[Math.floor(Math.random() * items.length)];
    const quantity = Math.floor(Math.random() * 20) + 5;
    const totalCost = item.cost * quantity;

    const orderDate = new Date();
    orderDate.setDate(orderDate.getDate() - Math.floor(Math.random() * 90));

    const deliveryDate = new Date(orderDate);
    deliveryDate.setDate(deliveryDate.getDate() + Math.floor(Math.random() * 14) + 3);

    procurementData.push({
      itemName: item.name,
      supplier: item.supplier,
      quantity: quantity.toString(),
      costPerUnit: item.cost.toString(),
      totalCost: totalCost.toString(),
      orderDate,
      deliveryDate,
    });
  }

  return procurementData;
}
