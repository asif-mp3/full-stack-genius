# 🧠 Kiwi Business Intelligence - AI-Powered Analytics System

An intelligent business analytics platform that transforms natural language queries into SQL insights. Built with RAG (Retrieval-Augmented Generation) for accurate, context-aware business intelligence.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![Cohere](https://img.shields.io/badge/Cohere-AI-orange)

## 🎯 What This System Does

Transform business questions into actionable insights using natural language:

**Admin asks (Voice or Text):**
- "Show me top 5 selling items this week" (English)
- "இந்த வாரம் அதிகம் விற்பனையான பொருட்கள் எவை?" (Tamil)

**System delivers:**
- ✅ Generates accurate SQL queries
- ✅ Executes safe, read-only database operations
- ✅ Performs real-time analytics (trends, comparisons, correlations)
- ✅ Returns insights in the same language (with voice output)
- ✅ Logs everything for audit trails

## ✨ Key Features

### 🗣️ **Natural Language Interface**
- **Voice Input** - Free browser-based speech recognition (English & Tamil)
- **Text Input** - Type queries in either language
- **Voice Output** - Responses spoken back in the query language
- **Bilingual Support** - Seamless language detection and switching

### 🧠 **RAG-Powered Intelligence**
- **Schema Understanding** - Retrieves relevant database schema documentation
- **Business Rules** - Applies company-specific metrics and calculations
- **Context-Aware** - Understands business terminology and relationships
- **Accurate SQL Generation** - Produces optimized, validated queries

### 📊 **Business Analytics**
Analyzes three core business areas:

1. **Sales Analytics**
   - Item-wise sales trends
   - Week/day comparisons
   - Top sellers identification
   - Revenue analysis
   - Profit calculations

2. **Attendance Tracking**
   - Employee attendance patterns
   - Hours worked analysis
   - Attendance-sales correlations
   - Productivity metrics

3. **Procurement Management**
   - Procurement costs tracking
   - Cost vs sales analysis
   - Inventory insights
   - Supplier performance

### 🔒 **Security & Compliance**
- **Admin-Only Access** - Strict authentication via Supabase
- **Read-Only SQL** - No data modification allowed
- **Query Validation** - SQL injection prevention
- **Audit Logging** - Complete query + result tracking
- **Explainability** - Full transparency of AI decisions

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Admin Interface                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Voice Input  │  │ Text Input   │  │ Voice Output │      │
│  │ (EN/TA)      │  │ (EN/TA)      │  │ (EN/TA)      │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    AI Processing Layer                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ 1. Language Detection (EN/TA)                        │   │
│  │ 2. Intent Understanding (Cohere AI)                  │   │
│  │ 3. RAG Retrieval (Schema + Business Rules)          │   │
│  │ 4. SQL Generation (Validated & Optimized)           │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    Data Processing Layer                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ PostgreSQL   │  │ Pandas       │  │ Analytics    │      │
│  │ Query Exec   │  │ Processing   │  │ Engine       │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    Response Generation                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ 1. Metrics Synthesis (Cohere AI)                     │   │
│  │ 2. Natural Language Response (EN/TA)                 │   │
│  │ 3. Audit Logging (Query + SQL + Results)            │   │
│  │ 4. Voice Output Generation                           │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Web Speech API** - Free voice I/O
- **React Query** - Data fetching

### Backend
- **Node.js + Express** - Server framework
- **TypeScript** - Type safety
- **PostgreSQL** - Database (Excel data imported)
- **Drizzle ORM** - Database toolkit
- **Pandas (via Python bridge)** - Real-time analytics

### AI & RAG
- **Cohere API** - LLM for understanding & generation
- **RAG System** - Schema + business rules retrieval
- **Custom SQL Generator** - Validated query generation
- **Audit Logger** - Complete traceability

### Security
- **Supabase Auth** - Admin authentication
- **SQL Validator** - Injection prevention
- **Read-Only Mode** - No data modification
- **Audit Trails** - Complete logging

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL 14+
- Python 3.9+ (for pandas analytics)
- Cohere API key
- Supabase account

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/kiwi-business-intelligence-rag.git
cd kiwi-business-intelligence-rag
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**

Create a `.env` file:

```env
# Cohere API Key (for AI/RAG)
COHERE_API_KEY=your_cohere_api_key

# Supabase (for authentication)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/kiwi_bi

# Optional: Voice synthesis
MURF_API_KEY=your_murf_api_key
```

4. **Import Excel data to PostgreSQL**
```bash
pnpm run import-data
```

5. **Run the development server**
```bash
pnpm run dev
```

6. **Access the admin dashboard**
```
http://localhost:5000
```

## 📊 Database Schema

### Sales Table (from Excel)
```sql
- id, item_name, category, quantity, price, revenue
- date, week, day_of_week
```

### Attendance Table (from Excel)
```sql
- id, employee_id, employee_name, date
- status, hours_worked
```

### Procurement Table (from Excel)
```sql
- id, item_name, supplier, quantity
- cost_per_unit, total_cost, order_date, delivery_date
```

## 🎯 Example Queries

### English Queries
```
"What are the top 5 selling items this week?"
"Show me attendance trends for the last month"
"Compare procurement costs vs sales revenue"
"Which day of the week has highest sales?"
"Calculate profit margins for each category"
```

### Tamil Queries
```
"இந்த வாரம் அதிகம் விற்பனையான 5 பொருட்கள் எவை?"
"கடந்த மாதத்தின் வருகை போக்குகளை காட்டு"
"கொள்முதல் செலவுகளை விற்பனை வருவாயுடன் ஒப்பிடு"
```

## 🔍 How RAG Works

1. **Query Understanding**
   - Detects language (EN/TA)
   - Extracts intent and entities
   - Identifies required metrics

2. **Schema Retrieval**
   - Fetches relevant table schemas
   - Retrieves business rule documentation
   - Gets metric calculation formulas

3. **SQL Generation**
   - Generates optimized SQL
   - Validates for safety
   - Adds necessary JOINs and aggregations

4. **Analytics Processing**
   - Executes read-only query
   - Processes results with pandas
   - Calculates derived metrics

5. **Response Synthesis**
   - Converts data to natural language
   - Translates to query language
   - Adds voice output

## 📝 Audit Logging

Every query is logged with:
- Original user query (EN/TA)
- Generated SQL
- Execution results
- Response provided
- Timestamp and user ID

Access logs via admin dashboard for full explainability.

## 🔒 Security Features

- ✅ Admin-only authentication
- ✅ Read-only database access
- ✅ SQL injection prevention
- ✅ Query validation
- ✅ Rate limiting
- ✅ Audit trails
- ✅ Secure API keys

## 🤝 Contributing

Contributions welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## 📝 License

MIT License - see [LICENSE](LICENSE) file

## 🙏 Acknowledgments

- [Cohere](https://cohere.com) - AI language model
- [Supabase](https://supabase.com) - Authentication
- [PostgreSQL](https://postgresql.org) - Database
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) - Voice I/O

---

**Built for intelligent business decision-making** 📊🧠
