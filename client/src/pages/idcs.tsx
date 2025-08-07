import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Building, MapPin } from "lucide-react";

export default function Idcs() {
  const { data: idcs = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/idcs"],
  });

  if (isLoading) {
    return (
      <>
        <Header title="IDC管理" />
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
      <Header title="IDC管理" />
      <div className="p-6">
        <Card>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>IDC名称</TableHead>
                    <TableHead>位置</TableHead>
                    <TableHead>地址</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {idcs.map((idc) => (
                    <TableRow key={idc.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center">
                          <Building className="text-gray-400 mr-3 h-5 w-5" />
                          <div className="font-medium text-gray-900">{idc.name}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <MapPin className="text-gray-400 mr-2 h-4 w-4" />
                          <span className="text-sm text-gray-900">{idc.location}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {idc.address || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {idcs.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">暂无IDC数据</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}