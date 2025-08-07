import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { TrainTrack, Building } from "lucide-react";

export default function Racks() {
  const { data: racks = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/racks"],
  });

  const { data: idcs = [] } = useQuery<any[]>({
    queryKey: ["/api/idcs"],
  });

  // Create a map for quick IDC lookup
  const idcMap = idcs.reduce((acc, idc) => {
    acc[idc.id] = idc;
    return acc;
  }, {} as Record<string, any>);

  if (isLoading) {
    return (
      <>
        <Header title="机架管理" />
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
      <Header title="机架管理" />
      <div className="p-6">
        <Card>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>机架名称</TableHead>
                    <TableHead>所属IDC</TableHead>
                    <TableHead>容量</TableHead>
                    <TableHead>描述</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {racks.map((rack) => (
                    <TableRow key={rack.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center">
                          <TrainTrack className="text-gray-400 mr-3 h-5 w-5" />
                          <div className="font-medium text-gray-900">{rack.name}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Building className="text-gray-400 mr-2 h-4 w-4" />
                          <span className="text-sm text-gray-900">
                            {idcMap[rack.idcId]?.name || '-'}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-gray-900">
                        {rack.capacity ? `${rack.capacity}U` : '-'}
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {rack.description || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {racks.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">暂无机架数据</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}