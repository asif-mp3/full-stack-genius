import { Navbar } from "@/components/layout/Navbar"
import { BarChart3 } from "lucide-react"

export default function Infographics() {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Navbar />
      <div className="flex-1 overflow-hidden pt-4">
        <main className="h-full w-full max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-y-auto">
            <div className="p-6 md:p-8">
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <div className="w-16 h-16 mb-6 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Infographics</h2>
                <p className="text-muted-foreground max-w-md">
                  Visual data representations and analytics dashboards will appear here.
                </p>
                <p className="text-sm text-muted-foreground mt-4">
                  Coming soon...
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
