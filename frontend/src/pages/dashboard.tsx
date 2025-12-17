"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, TrendingUp, Users, Package, BarChart3, Calendar } from "lucide-react"
import { useLocation } from "wouter"

const queryTemplates = [
  {
    title: "Sales Trends",
    query: "Show me sales trends for the last 7 days",
    icon: TrendingUp,
    color: "text-blue-500",
  },
  {
    title: "Top Sellers",
    query: "What are the top 10 selling items this month?",
    icon: BarChart3,
    color: "text-green-500",
  },
  {
    title: "Attendance Summary",
    query: "Show attendance summary for this week",
    icon: Users,
    color: "text-purple-500",
  },
  {
    title: "Procurement Analysis",
    query: "Compare procurement costs vs sales revenue",
    icon: Package,
    color: "text-orange-500",
  },
]

const quickStats = [
  {
    title: "Analytics Queries",
    value: "Ready",
    description: "Ask questions in English or Tamil",
    icon: MessageSquare,
    color: "text-blue-500",
  },
  {
    title: "Data Sources",
    value: "3 Tables",
    description: "Sales, Attendance, Procurement",
    icon: BarChart3,
    color: "text-green-500",
  },
  {
    title: "Language Support",
    value: "Bilingual",
    description: "English & Tamil responses",
    icon: Calendar,
    color: "text-purple-500",
  },
]

export default function Dashboard() {
  const [, setLocation] = useLocation()

  const handleQueryClick = (query: string) => {
    // Navigate to chat with pre-filled query
    setLocation("/chat?query=" + encodeURIComponent(query))
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Navbar />
      <div className="flex-1 overflow-hidden pt-4">
        <main className="h-full w-full max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-y-auto">
            <div className="p-6 md:p-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h2>
                  <p className="text-muted-foreground mt-2">
                    Ask questions about your business data in English or Tamil
                  </p>
                </div>

                {/* Quick Stats */}
                <div className="grid gap-4 md:grid-cols-3 mb-8">
                  {quickStats.map((stat, index) => (
                    <motion.div
                      key={stat.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                          <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{stat.value}</div>
                          <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Query Templates */}
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>Quick Query Templates</CardTitle>
                    <CardDescription>Click any template to start analyzing your data</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      {queryTemplates.map((template, index) => (
                        <motion.div
                          key={template.title}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <Button
                            variant="outline"
                            className="w-full justify-start h-auto py-4 px-4"
                            onClick={() => handleQueryClick(template.query)}
                          >
                            <div className="flex items-start gap-3 w-full">
                              <template.icon className={`h-5 w-5 mt-0.5 ${template.color}`} />
                              <div className="text-left flex-1">
                                <div className="font-semibold">{template.title}</div>
                                <div className="text-sm text-muted-foreground mt-1">{template.query}</div>
                              </div>
                            </div>
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Get Started */}
                <Card>
                  <CardHeader>
                    <CardTitle>Get Started with Analytics</CardTitle>
                    <CardDescription>How to use the bilingual analytics chatbot</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Badge className="mt-1">1</Badge>
                      <div>
                        <p className="font-medium">Go to Chat</p>
                        <p className="text-sm text-muted-foreground">
                          Click on "Chat" in the navigation or use a quick template above
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="mt-1">2</Badge>
                      <div>
                        <p className="font-medium">Ask Your Question</p>
                        <p className="text-sm text-muted-foreground">
                          Type your question in English or Tamil (தமிழ்)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="mt-1">3</Badge>
                      <div>
                        <p className="font-medium">Get Insights</p>
                        <p className="text-sm text-muted-foreground">
                          Receive AI-powered analysis with data visualizations
                        </p>
                      </div>
                    </div>
                    <div className="pt-4">
                      <Button onClick={() => setLocation("/chat")} size="lg" className="w-full md:w-auto">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Start Analyzing Data
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
