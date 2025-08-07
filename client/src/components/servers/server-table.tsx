import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Eye, Edit, Trash2, Server as ServerIcon } from "lucide-react";

interface ServerTableProps {
  servers: any[];
  isLoading: boolean;
  onEdit: (server: any) => void;
  onDelete: (server: any) => void;
}

export default function ServerTable({ servers, isLoading, onEdit, onDelete }: ServerTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [companyFilter, setCompanyFilter] = useState("");

  const filteredServers = servers.filter(server => {
    const matchesSearch = server.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         server.ip.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || statusFilter === "all" || server.status === statusFilter;
    const matchesCompany = !companyFilter || companyFilter === "all" || server.company?.name === companyFilter;
    
    return matchesSearch && matchesStatus && matchesCompany;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'running':
        return <Badge className="bg-green-100 text-green-800">运行中</Badge>;
      case 'maintenance':
        return <Badge className="bg-yellow-100 text-yellow-800">维护中</Badge>;
      case 'offline':
        return <Badge className="bg-red-100 text-red-800">离线</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="搜索服务器..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex space-x-3">
            <Select value={companyFilter} onValueChange={setCompanyFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="所有公司" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">所有公司</SelectItem>
                {Array.from(new Set(servers.map(s => s.company?.name).filter(Boolean))).map(company => (
                  <SelectItem key={company} value={company!}>{company}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="所有状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">所有状态</SelectItem>
                <SelectItem value="running">运行中</SelectItem>
                <SelectItem value="maintenance">维护中</SelectItem>
                <SelectItem value="offline">离线</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>服务器</TableHead>
                <TableHead>公司/部门</TableHead>
                <TableHead>IDC/机架</TableHead>
                <TableHead>规格</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServers.map((server) => (
                <TableRow key={server.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center">
                      <ServerIcon className="text-gray-400 mr-3 h-5 w-5" />
                      <div>
                        <div className="font-medium text-gray-900">{server.name}</div>
                        <div className="text-sm text-gray-500">{server.ip}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-900">{server.company?.name || '-'}</div>
                    <div className="text-sm text-gray-500">{server.department?.name || '-'}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-900">{server.idc?.name || '-'}</div>
                    <div className="text-sm text-gray-500">{server.rack?.name || '-'}</div>
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">
                    <div>{server.cpu || '-'}</div>
                    <div>{server.memory && server.storage ? `${server.memory}, ${server.storage}` : '-'}</div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(server.status)}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onEdit(server)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onDelete(server)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredServers.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">暂无服务器数据</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
