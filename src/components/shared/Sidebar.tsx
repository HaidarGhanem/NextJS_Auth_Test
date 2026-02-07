"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, Users, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Sidebar() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard }, 
    { name: "Users", href: "/dashboard/users", icon: Users }, 
  ];

  return (
    <div className="w-64 bg-white border-r flex flex-col justify-between p-4">
      <div>
        <h2 className="text-xl font-bold mb-8 px-4 text-primary">Admin Panel</h2>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link key={item.name} href={item.href}>
              <span className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                <item.icon size={20} />
                {item.name}
              </span>
            </Link>
          ))}
        </nav>
      </div>

      <Button 
        variant="ghost" 
        className="justify-start gap-3 text-red-500 hover:text-black-600 hover:bg-black-50"
        onClick={handleLogout} 
      >
        <LogOut size={20} />
        Logout
      </Button>
    </div>
  );
}