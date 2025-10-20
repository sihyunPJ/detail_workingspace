import React from "react";
import { Button } from "./ui/button";
import { Plus, Trash2 } from "lucide-react";

interface BulkProduct {
  id: string;
  name: string;
  formData: any;
}

interface BulkRegisterSidebarProps {
  products: BulkProduct[];
  selectedProductId: string | null;
  onAddProduct: () => void;
  onDeleteProduct: (id: string) => void;
  onSelectProduct: (id: string) => void;
}

export function BulkRegisterSidebar({
  products,
  selectedProductId,
  onAddProduct,
  onDeleteProduct,
  onSelectProduct,
}: BulkRegisterSidebarProps) {
  return (
    <div className="bg-slate-800 text-white h-full flex flex-col">
      {/* 상품 추가 버튼 */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between">
          <Button
            onClick={onAddProduct}
            className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            상품 추가
          </Button>
          <div className="text-sm text-slate-400">총 {products.length}개</div>
        </div>
      </div>

      {/* 상품 목록 (세로 스크롤) */}
      <div className="flex-1 overflow-y-auto">
        {products.length === 0 ? (
          <div className="text-center text-slate-400 py-8 px-4">
            <p className="text-sm">등록된 상품이 없습니다</p>
            <p className="text-xs mt-1">위의 '상품 추가' 버튼을 클릭하세요</p>
          </div>
        ) : (
          <div className="space-y-2 p-4">
            {products.map((product) => (
              <div
                key={product.id}
                className={`group flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                  selectedProductId === product.id
                    ? "bg-blue-600 border-blue-500"
                    : "bg-slate-700 border-slate-600 hover:bg-slate-600"
                }`}
                onClick={() => onSelectProduct(product.id)}
              >
                <span className="text-sm font-medium truncate flex-1">
                  {product.name}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteProduct(product.id);
                  }}
                  className="text-slate-400 hover:text-red-400 transition-colors ml-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
