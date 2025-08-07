import { Card, CardContent } from "@/components/ui/card";
import { Server, CheckCircle, AlertTriangle, XCircle } from "lucide-react";

interface StatsCardsProps {
  servers: any[];
}

export default function StatsCards({ servers }: StatsCardsProps) {
  const stats = {
    total: servers.length,
    running: servers.filter(s => s.status === 'running').length,
    maintenance: servers.filter(s => s.status === 'maintenance').length,
    offline: servers.filter(s => s.status === 'offline').length,
  };

  const statsData = [
    {
      title: "总服务器数",
      value: stats.total,
      icon: Server,
      color: "text-blue-600 bg-blue-100"
    },
    {
      title: "运行中",
      value: stats.running,
      icon: CheckCircle,
      color: "text-green-600 bg-green-100"
    },
    {
      title: "维护中",
      value: stats.maintenance,
      icon: AlertTriangle,
      color: "text-yellow-600 bg-yellow-100"
    },
    {
      title: "离线",
      value: stats.offline,
      icon: XCircle,
      color: "text-red-600 bg-red-100"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {statsData.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-500">{stat.title}</h3>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
