import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  throw new Error("⚠️  GEMINI_API_KEY not found in environment variables. Please add it to your .env file.");
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Database schema context for RAG
const DATABASE_SCHEMA = `
You are an intelligent SQL query generator for a business analytics system.

AVAILABLE TABLES:

1. sales (Item-wise sales data)
   - id: unique identifier
   - item_name: product name
   - category: product category (Electronics, Furniture, Stationery)
   - quantity: number of units sold (stored as text)
   - price: price per unit in INR (stored as text)
   - revenue: total revenue (quantity * price) in INR (stored as text)
   - date: sale date (timestamp)
   - week: week number (stored as text)
   - day_of_week: day name (Monday, Tuesday, etc.)

2. attendance (Employee attendance records)
   - id: unique identifier
   - employee_id: employee ID (EMP001, EMP002, etc.)
   - employee_name: full name
   - date: attendance date (timestamp)
   - status: present, absent, or leave
   - hours_worked: hours worked if present (stored as text, nullable)

3. procurement (Purchase orders and procurement)
   - id: unique identifier
   - item_name: item purchased
   - supplier: supplier name
   - quantity: units ordered (stored as text)
   - cost_per_unit: cost per unit in INR (stored as text)
   - total_cost: total order cost in INR (stored as text)
   - order_date: when order was placed (timestamp)
   - delivery_date: when delivered (timestamp, nullable)

IMPORTANT NOTES:
- Numeric fields (quantity, price, revenue, hours_worked, cost_per_unit, total_cost) are stored as VARCHAR/TEXT
- You MUST cast them to numeric types for calculations: CAST(quantity AS INTEGER), CAST(price AS DECIMAL), etc.
- Use PostgreSQL syntax
- Always use read-only SELECT queries only
- Use proper date functions for date comparisons
- For "this week", "last week", use EXTRACT(WEEK FROM date)
- For "today", "yesterday", use CURRENT_DATE
`;

export interface AnalyticsQuery {
  userQuery: string;
  language: "en" | "ta";
}

export interface AnalyticsResponse {
  sqlQuery: string;
  explanation: string;
  language: "en" | "ta";
}

/**
 * Detect language from user query
 */
export function detectLanguage(text: string): "en" | "ta" {
  // Simple Tamil detection - check for Tamil Unicode characters
  const tamilRegex = /[\u0B80-\u0BFF]/;
  return tamilRegex.test(text) ? "ta" : "en";
}

/**
 * Generate SQL query from natural language using Gemini
 */
export async function generateSQLQuery(query: AnalyticsQuery): Promise<AnalyticsResponse> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `${DATABASE_SCHEMA}

USER QUERY (${query.language === "ta" ? "Tamil" : "English"}): "${query.userQuery}"

TASK:
1. Understand the user's intent
2. Generate a safe, read-only PostgreSQL SELECT query
3. Remember to CAST numeric fields (quantity, price, revenue, hours_worked, cost_per_unit, total_cost) to appropriate types
4. Return ONLY valid SQL - no explanations, no markdown, no code blocks
5. Use proper date functions and aggregations as needed

GENERATE SQL QUERY:`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    let sqlQuery = response.text().trim();

    // Clean up the response - remove markdown code blocks if present
    sqlQuery = sqlQuery.replace(/```sql\n?/g, "").replace(/```\n?/g, "").trim();

    // Validate it's a SELECT query
    if (!sqlQuery.toUpperCase().startsWith("SELECT")) {
      throw new Error("Generated query is not a SELECT statement");
    }

    // Generate explanation
    const explanation = await generateExplanation(query.userQuery, sqlQuery, query.language);

    return {
      sqlQuery,
      explanation,
      language: query.language,
    };
  } catch (error) {
    console.error("Error generating SQL query:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    throw new Error(`Failed to generate SQL query: ${errorMessage}`);
  }
}

/**
 * Generate natural language explanation of results
 */
async function generateExplanation(
  userQuery: string,
  sqlQuery: string,
  language: "en" | "ta"
): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `You are a helpful business analytics assistant.

USER ASKED: "${userQuery}"
SQL QUERY GENERATED: ${sqlQuery}

Provide a brief, friendly explanation of what this query will analyze.
${language === "ta" ? "Respond in Tamil language." : "Respond in English."}
Keep it concise (2-3 sentences max).`;

    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (error) {
    console.error("Error generating explanation:", error);
    return language === "ta"
      ? "உங்கள் கேள்விக்கான தரவை பகுப்பாய்வு செய்கிறேன்."
      : "Analyzing data for your query.";
  }
}

/**
 * Synthesize natural language response from query results
 */
export async function synthesizeResponse(
  userQuery: string,
  sqlQuery: string,
  results: any[],
  language: "en" | "ta"
): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `You are a helpful business analytics assistant providing insights.

USER QUERY: "${userQuery}"
SQL EXECUTED: ${sqlQuery}
RESULTS: ${JSON.stringify(results, null, 2)}

TASK:
1. Analyze the results
2. Provide a clear, insightful answer to the user's question
3. Include specific numbers and trends from the data
4. ${language === "ta" ? "Respond in Tamil language" : "Respond in English"}
5. Be conversational and helpful
6. If results are empty, explain that no data was found

RESPONSE:`;

    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (error) {
    console.error("Error synthesizing response:", error);
    return language === "ta"
      ? "மன்னிக்கவும், பதிலை உருவாக்குவதில் சிக்கல் ஏற்பட்டது."
      : "Sorry, I encountered an issue generating the response.";
  }
}
