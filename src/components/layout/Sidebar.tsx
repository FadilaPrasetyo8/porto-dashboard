import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  CheckSquare,
  Cpu,
  Activity,
  Users,
  Settings,
} from "lucide-react";

export function Sidebar() {
  const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Inventory", href: "/inventory", icon: Package },
    { name: "Approval Center", href: "/approvals", icon: CheckSquare },
    { name: "Automation Jobs", href: "/automations", icon: Cpu },
    { name: "Activity Logs", href: "/activity", icon: Activity },
    { name: "User Management", href: "/users", icon: Users },
  ];

  return (
    <div className="flex flex-col w-64 bg-white border-r h-screen sticky top-0">
      <div className="flex items-center justify-center h-16 border-b">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">
          Ware<span className="text-blue-600">Sync</span>
        </h1>
      </div>
      <nav className="flex-1 px-4 mt-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center px-2 py-2.5 text-sm font-medium rounded-md text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <item.icon className="w-5 h-5 mr-3 text-slate-400" />
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t">
        <Link
          href="/settings"
          className="flex items-center px-2 py-2.5 text-sm font-medium rounded-md text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors"
        >
          <Settings className="w-5 h-5 mr-3 text-slate-400" />
          Settings
        </Link>
      </div>
    </div>
  );
}
