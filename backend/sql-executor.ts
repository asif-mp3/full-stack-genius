/**
 * Safe SQL execution layer with read-only enforcement
 */

export interface QueryResult {
  rows: any[];
  rowCount: number;
}

/**
 * Validate that SQL query is read-only (SELECT only)
 */
export function validateReadOnlyQuery(sql: string): void {
  const normalizedSQL = sql.trim().toUpperCase();

  // Check if it starts with SELECT
  if (!normalizedSQL.startsWith("SELECT")) {
    throw new Error("Only SELECT queries are allowed");
  }

  // Check for dangerous keywords
  const dangerousKeywords = [
    "INSERT",
    "UPDATE",
    "DELETE",
    "DROP",
    "CREATE",
    "ALTER",
    "TRUNCATE",
    "GRANT",
    "REVOKE",
    "EXEC",
    "EXECUTE",
  ];

  for (const keyword of dangerousKeywords) {
    if (normalizedSQL.includes(keyword)) {
      throw new Error(`Dangerous keyword detected: ${keyword}`);
    }
  }

  // Check for semicolons (prevent query chaining)
  const semicolonCount = (sql.match(/;/g) || []).length;
  if (semicolonCount > 1 || (semicolonCount === 1 && !sql.trim().endsWith(";"))) {
    throw new Error("Multiple statements or query chaining not allowed");
  }
}

/**
 * Execute SQL query safely (in-memory simulation)
 * In production, this would connect to actual database
 */
export async function executeSQLQuery(sql: string, storage: any): Promise<QueryResult> {
  // Validate query is read-only
  validateReadOnlyQuery(sql);

  try {
    // For now, we'll simulate query execution using in-memory data
    // In production, use actual database connection with read-only user

    const normalizedSQL = sql.toLowerCase();

    // Simple query parser for in-memory data
    if (normalizedSQL.includes("from sales")) {
      return await executeOnSales(sql, storage);
    } else if (normalizedSQL.includes("from attendance")) {
      return await executeOnAttendance(sql, storage);
    } else if (normalizedSQL.includes("from procurement")) {
      return await executeOnProcurement(sql, storage);
    } else {
      throw new Error("Unsupported table in query");
    }
  } catch (error: any) {
    console.error("SQL execution error:", error);
    throw new Error(`Query execution failed: ${error.message}`);
  }
}

/**
 * Execute query on sales data
 */
async function executeOnSales(sql: string, storage: any): Promise<QueryResult> {
  const salesData = await storage.getAllSales();

  // Simple aggregation support
  if (sql.toLowerCase().includes("count(*)")) {
    return { rows: [{ count: salesData.length }], rowCount: 1 };
  }

  if (sql.toLowerCase().includes("sum(cast(revenue")) {
    const total = salesData.reduce((sum: number, sale: any) => sum + parseFloat(sale.revenue), 0);
    return { rows: [{ sum: total.toFixed(2) }], rowCount: 1 };
  }

  // For complex queries, return filtered data
  let filteredData = [...salesData];

  // Simple WHERE clause parsing for dates
  if (sql.toLowerCase().includes("where")) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (sql.toLowerCase().includes("current_date")) {
      filteredData = filteredData.filter((sale: any) => {
        const saleDate = new Date(sale.date);
        saleDate.setHours(0, 0, 0, 0);
        return saleDate.getTime() === today.getTime();
      });
    }

    if (sql.toLowerCase().includes("date >= current_date - interval '7 day'")) {
      const weekAgo = new Date(today);
      weekAgo.setDate(weekAgo.getDate() - 7);
      filteredData = filteredData.filter((sale: any) => new Date(sale.date) >= weekAgo);
    }
  }

  // Limit results
  const limit = sql.match(/limit (\d+)/i);
  if (limit) {
    filteredData = filteredData.slice(0, parseInt(limit[1]));
  }

  return { rows: filteredData, rowCount: filteredData.length };
}

/**
 * Execute query on attendance data
 */
async function executeOnAttendance(sql: string, storage: any): Promise<QueryResult> {
  const attendanceData = await storage.getAllAttendance();

  if (sql.toLowerCase().includes("count(*)")) {
    return { rows: [{ count: attendanceData.length }], rowCount: 1 };
  }

  let filteredData = [...attendanceData];

  // Simple filtering
  if (sql.toLowerCase().includes("where status = 'present'")) {
    filteredData = filteredData.filter((att: any) => att.status === "present");
  }

  const limit = sql.match(/limit (\d+)/i);
  if (limit) {
    filteredData = filteredData.slice(0, parseInt(limit[1]));
  }

  return { rows: filteredData, rowCount: filteredData.length };
}

/**
 * Execute query on procurement data
 */
async function executeOnProcurement(sql: string, storage: any): Promise<QueryResult> {
  const procurementData = await storage.getAllProcurement();

  if (sql.toLowerCase().includes("count(*)")) {
    return { rows: [{ count: procurementData.length }], rowCount: 1 };
  }

  let filteredData = [...procurementData];

  const limit = sql.match(/limit (\d+)/i);
  if (limit) {
    filteredData = filteredData.slice(0, parseInt(limit[1]));
  }

  return { rows: filteredData, rowCount: filteredData.length };
}
