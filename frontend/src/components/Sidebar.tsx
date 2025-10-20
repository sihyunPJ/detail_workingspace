import React, { useState } from "react";
import { Button } from "./ui/button";
import { ChevronDown, ChevronRight, Trash2, Edit, Folder } from "lucide-react";
import { Input } from "./ui/input";

interface Workspace {
  id: string;
  title: string;
  isExpanded: boolean;
  products: string[];
}

interface SidebarProps {
  workspaces: Workspace[];
  onCreateDetailPage: () => void;
  onAddWorkspace: () => void;
  onUpdateWorkspace: (id: string, updates: Partial<Workspace>) => void;
  onDeleteWorkspace: (id: string) => void;
  onToggleWorkspace: (id: string) => void;
}

export function Sidebar({
  workspaces,
  onCreateDetailPage,
  onAddWorkspace,
  onUpdateWorkspace,
  onDeleteWorkspace,
  onToggleWorkspace,
}: SidebarProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");

  const startEditing = (workspace: Workspace) => {
    setEditingId(workspace.id);
    setEditingTitle(workspace.title);
  };

  const saveEditing = () => {
    if (editingId) {
      onUpdateWorkspace(editingId, { title: editingTitle });
      setEditingId(null);
      setEditingTitle("");
    }
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingTitle("");
  };

  return (
    <div className="w-72 bg-slate-800 text-white flex flex-col">
      {/* 로고 */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <img
            src="/picasso_logo.png"
            alt="PICASSO AI"
            className="h-8 w-auto"
          />
        </div>
      </div>

      {/* 상세 페이지 생성하기 버튼 */}
      <div className="p-4">
        <Button
          onClick={onCreateDetailPage}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          상세페이지 생성하기
        </Button>
      </div>

      {/* 워킹 스페이스 섹션 */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <div className="border-t border-slate-700 mb-4"></div>
          <button
            onClick={onAddWorkspace}
            className="text-slate-300 hover:text-white text-sm mb-4 block w-full text-left"
          >
            <Folder className="w-4 h-4 inline mr-2" />
            워킹 스페이스 추가하기
          </button>
          <div className="border-b border-slate-700 mb-4"></div>

          {/* 워킹스페이스 목록 */}
          <div className="space-y-2">
            {workspaces.map((workspace) => (
              <div key={workspace.id}>
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-2 flex-1">
                    <button
                      onClick={() => onToggleWorkspace(workspace.id)}
                      className="text-slate-400 hover:text-white"
                    >
                      {workspace.isExpanded ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>

                    {editingId === workspace.id ? (
                      <Input
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveEditing();
                          if (e.key === "Escape") cancelEditing();
                        }}
                        onBlur={saveEditing}
                        className="bg-slate-700 text-white text-sm h-6 px-2"
                        autoFocus
                      />
                    ) : (
                      <span
                        className="text-sm cursor-pointer hover:text-blue-400"
                        onClick={() => onToggleWorkspace(workspace.id)}
                      >
                        {workspace.title}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
                    <button
                      onClick={() => startEditing(workspace)}
                      className="text-slate-400 hover:text-white p-1"
                    >
                      <Edit className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => onDeleteWorkspace(workspace.id)}
                      className="text-slate-400 hover:text-red-400 p-1"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* 상품 목록 */}
                {workspace.isExpanded && (
                  <div className="ml-6 mt-1 space-y-1">
                    {workspace.products.map((product, index) => (
                      <div key={index} className="text-xs text-slate-400 py-1">
                        {product}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 하단 사용자 정보 */}
      <div className="p-4 border-t border-slate-700">
        <div className="text-sm text-slate-400">Team. 후아유 - 김시현</div>
      </div>
    </div>
  );
}
