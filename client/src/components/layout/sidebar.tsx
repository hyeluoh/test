import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Server, Home, Building, TrainTrack, Briefcase, Users } from "lucide-react";

const navigation = [
  { name: "总览", href: "/", icon: Home },
  { name: "服务器管理", href: "/servers", icon: Server },
  { name: "IDC管理", href: "/idcs", icon: Building },
  { name: "机架管理", href: "/racks", icon: TrainTrack },
  { name: "公司管理", href: "/companies", icon: Briefcase },
  { name: "部门管理", href: "/departments", icon: Users },
];

export default function Sidebar() {
  const [location, setLocation] = useLocation();

  return (
    <div className="w-64 bg-white shadow-lg">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900 flex items-center">
          <Server className="mr-2 h-6 w-6 text-blue-600" />
          资产管理系统
        </h1>
      </div>
      
      <nav className="mt-6">
        <div className="px-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            return (
              <button
                key={item.name}
                onClick={() => setLocation(item.href)}
                className={cn(
                  "flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                  isActive 
                    ? "text-white bg-blue-600" 
                    : "text-gray-600 hover:bg-gray-50"
                )}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
