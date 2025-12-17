"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { useAuth } from "@/contexts/AuthContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, Mail, Shield, Calendar, MessageSquare, Database, BarChart3 } from "lucide-react"

interface ProfileStats {
  totalMessages: number
  totalQueries: number
  dataRecords: number
}

export default function Profile() {
  const { user } = useAuth()
  const [stats, setStats] = useState<ProfileStats>({
    totalMessages: 0,
    totalQueries: 0,
    dataRecords: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        // Fetch messages count
        const messagesRes = await fetch("/api/messages")
        const messages = await messagesRes.json()

        // Fetch audit logs count
        const auditRes = await fetch("/api/audit-logs")
        const auditLogs = await auditRes.json()

        setStats({
          totalMessages: messages.length,
          totalQueries: auditLogs.length,
          dataRecords: 780, // Sales + Attendance + Procurement (approximate from seeding)
        })
      } catch (error) {
        console.error("Failed to fetch stats:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const formatDate = () => {
    const now = new Date()
    return now.toLocaleDateString("en-US", { month: "long", year: "numeric" })
  }

  const statCards = [
    {
      label: "Chat Messages",
      value: loading ? "..." : stats.totalMessages.toString(),
      icon: MessageSquare,
      description: "Total messages sent"
    },
    {
      label: "Analytics Queries",
      value: loading ? "..." : stats.totalQueries.toString(),
      icon: BarChart3,
      description: "SQL queries generated"
    },
    {
      label: "Data Records",
      value: loading ? "..." : stats.dataRecords.toString(),
      icon: Database,
      description: "Across all tables"
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-bold tracking-tight mb-8">Profile</h2>

          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                    {user?.username.charAt(0).toUpperCase() || "A"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-2xl">{user?.username || "Admin"}</CardTitle>
                  <CardDescription className="mt-1">
                    {user?.email || `${user?.username}@fullstackgenius.com`}
                  </CardDescription>
                  <Badge className="mt-2">
                    <Shield className="mr-1 h-3 w-3" />
                    {user?.role || "Administrator"}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Separator className="mb-4" />
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Username</p>
                    <p className="text-sm text-muted-foreground">{user?.username || "admin"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">
                      {user?.email || `${user?.username}@fullstackgenius.com`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Role</p>
                    <p className="text-sm text-muted-foreground">{user?.role || "Administrator"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Member Since</p>
                    <p className="text-sm text-muted-foreground">{formatDate()}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            {statCards.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center gap-2">
                      <stat.icon className="h-8 w-8 text-primary" />
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm font-medium">{stat.label}</p>
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Analytics System Info */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>About Analytics System</CardTitle>
              <CardDescription>Bilingual business intelligence chatbot</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold mb-2">Features</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Natural language queries in English & Tamil</li>
                    <li>✓ Real-time SQL generation using Gemini AI</li>
                    <li>✓ Safe, read-only database access</li>
                    <li>✓ Comprehensive audit logging</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Data Sources</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>📊 Sales data (items, revenue, trends)</li>
                    <li>👥 Attendance records (employees, hours)</li>
                    <li>📦 Procurement data (orders, costs)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
