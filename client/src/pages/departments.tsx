import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Briefcase } from "lucide-react";

export default function Departments() {
  const { data: departments = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/departments"],
  });

  const { data: companies = [] } = useQuery<any[]>({
    queryKey: ["/api/companies"],
  });

  // Create a map for quick company lookup
  const companyMap = companies.reduce((acc, company) => {
    acc[company.id] = company;
    return acc;
  }, {} as Record<string, any>);

  if (isLoading) {
    return (
      <>
        <Header title="部门管理" />
        <div className="p-6">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <Header title="部门管理" />
      <div className="p-6">
        <Card>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>部门名称</TableHead>
                    <TableHead>所属公司</TableHead>
                    <TableHead>描述</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {departments.map((department) => (
                    <TableRow key={department.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center">
                          <Users className="text-gray-400 mr-3 h-5 w-5" />
                          <div className="font-medium text-gray-900">{department.name}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Briefcase className="text-gray-400 mr-2 h-4 w-4" />
                          <span className="text-sm text-gray-900">
                            {companyMap[department.companyId]?.name || '-'}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {department.description || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {departments.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">暂无部门数据</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}