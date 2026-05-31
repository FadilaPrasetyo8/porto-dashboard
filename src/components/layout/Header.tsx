import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Header() {
  return (
    <header className="flex items-center justify-between px-6 h-16 bg-white border-b sticky top-0 z-10">
      <div className="flex-1 flex items-center">
        <div className="relative w-96">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            type="search"
            placeholder="Search SKUs, requests, or users..."
            className="w-full pl-9 bg-slate-50 border-transparent focus-visible:ring-slate-300 rounded-full h-9"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-50">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center gap-3 border-l pl-4">
          <div className="flex flex-col text-right">
            <span className="text-sm font-medium text-slate-900 leading-none">Admin User</span>
            <span className="text-xs text-slate-500 mt-1">Super Admin</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
            AU
          </div>
        </div>
      </div>
    </header>
  );
}
