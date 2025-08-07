import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import StatsCards from "@/components/servers/stats-cards";
import ServerTable from "@/components/servers/server-table";
import ServerForm from "@/components/servers/server-form";
import DeleteConfirmDialog from "@/components/servers/delete-confirm-dialog";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function Servers() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingServer, setEditingServer] = useState<any>(null);
  const [deletingServer, setDeletingServer] = useState<any>(null);

  const { data: servers = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/servers"],
  });

  const handleAddServer = () => {
    setIsAddModalOpen(true);
  };

  const handleEditServer = (server: any) => {
    setEditingServer(server);
  };

  const handleDeleteServer = (server: any) => {
    setDeletingServer(server);
  };

  const handleCloseModal = () => {
    setIsAddModalOpen(false);
    setEditingServer(null);
  };

  return (
    <>
      <Header title="服务器管理" onAddClick={handleAddServer} />
      <div className="p-6">
        <StatsCards servers={servers} />
        <ServerTable 
          servers={servers}
          isLoading={isLoading}
          onEdit={handleEditServer}
          onDelete={handleDeleteServer}
        />
      </div>

      <Dialog open={isAddModalOpen || !!editingServer} onOpenChange={handleCloseModal}>
        <DialogContent className="max-w-2xl">
          <ServerForm 
            server={editingServer}
            onClose={handleCloseModal}
          />
        </DialogContent>
      </Dialog>

      <DeleteConfirmDialog
        server={deletingServer}
        onClose={() => setDeletingServer(null)}
      />
    </>
  );
}
