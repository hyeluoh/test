import { Button } from "@/components/ui/button";
import { Plus, UserCircle } from "lucide-react";

interface HeaderProps {
  title: string;
  onAddClick?: () => void;
}

export default function Header({ title, onAddClick }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
        <div className="flex items-center space-x-4">
          {onAddClick && (
            <Button onClick={onAddClick}>
              <Plus className="mr-2 h-4 w-4" />
              添加服务器
            </Button>
          )}
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <UserCircle className="h-5 w-5" />
            <span>管理员</span>
          </div>
        </div>
      </div>
    </header>
  );
}
