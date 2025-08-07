import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/header";
import { Server, Building, TrainTrack, Briefcase, Users, HardDrive } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();

  const navigationCards = [
    {
      title: "服务器管理",
      description: "管理所有服务器资产",
      icon: Server,
      path: "/servers",
      color: "text-blue-600 bg-blue-100"
    },
    {
      title: "IDC管理",
      description: "管理机房资产",
      icon: Building,
      path: "/idcs",
      color: "text-green-600 bg-green-100"
    },
    {
      title: "机架管理",
      description: "管理机架资产",
      icon: TrainTrack,
      path: "/racks",
      color: "text-purple-600 bg-purple-100"
    },
    {
      title: "公司管理",
      description: "管理公司信息",
      icon: Briefcase,
      path: "/companies",
      color: "text-orange-600 bg-orange-100"
    },
    {
      title: "部门管理",
      description: "管理部门信息",
      icon: Users,
      path: "/departments",
      color: "text-indigo-600 bg-indigo-100"
    }
  ];

  return (
    <>
      <Header title="总览" />
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">欢迎使用资产管理系统</h1>
          <p className="text-gray-600">管理您的IT资产，包括服务器、IDC、机架等</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {navigationCards.map((card) => {
            const Icon = card.icon;
            return (
              <Card key={card.title} className="hover:shadow-lg transition-shadow cursor-pointer" 
                    onClick={() => setLocation(card.path)}>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className={`p-3 rounded-full ${card.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 ml-3">{card.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{card.description}</p>
                  <Button variant="outline" className="w-full">
                    进入管理
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </>
  );
}
