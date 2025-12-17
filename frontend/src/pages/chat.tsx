import { Navbar } from "@/components/layout/Navbar"
import { ChatShell } from "@/components/chat/ChatShell"

export default function Chat() {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Navbar />
      <div className="flex-1 overflow-hidden pt-4">
        <ChatShell />
      </div>
    </div>
  )
}
