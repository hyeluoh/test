import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Briefcase } from "lucide-react";

export default function Companies() {
  const { data: companies = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/companies"],
  });

  if (isLoading) {
    return (
      <>
        <Header title="公司管理" />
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
      <Header title="公司管理" />
      <div className="p-6">
        <Card>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>公司名称</TableHead>
                    <TableHead>描述</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {companies.map((company) => (
                    <TableRow key={company.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center">
                          <Briefcase className="text-gray-400 mr-3 h-5 w-5" />
                          <div className="font-medium text-gray-900">{company.name}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {company.description || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {companies.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">暂无公司数据</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}