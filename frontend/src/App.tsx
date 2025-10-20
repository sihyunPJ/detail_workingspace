import React, { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { ProductList } from "./components/ProductList";
import { ProductForm } from "./components/ProductForm";

export default function App() {
  const [currentView, setCurrentView] = useState<"list" | "form">("list");
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string>("1");
  const [isBulkRegister, setIsBulkRegister] = useState<boolean>(false);
  const [bulkProducts, setBulkProducts] = useState<
    Array<{ id: string; name: string; formData: any }>
  >([]);
  const [selectedBulkProductId, setSelectedBulkProductId] = useState<
    string | null
  >(null);
  const [workspaces, setWorkspaces] = useState([
    {
      id: "1",
      title: "2025_F/W_test1",
      isExpanded: true,
      products: ["WHTMF2251F", "WHTMF2251F", "test"],
    },
    {
      id: "2",
      title: "2025_F/W_test2",
      isExpanded: false,
      products: [],
    },
  ]);

  const addWorkspace = () => {
    const newWorkspace = {
      id: Date.now().toString(),
      title: "새 워킹스페이스",
      isExpanded: true,
      products: [],
    };
    setWorkspaces([...workspaces, newWorkspace]);
  };

  const updateWorkspace = (
    id: string,
    updates: Partial<(typeof workspaces)[0]>
  ) => {
    setWorkspaces(
      workspaces.map((ws) => (ws.id === id ? { ...ws, ...updates } : ws))
    );
  };

  const updateWorkspaceTitle = (newTitle: string) => {
    updateWorkspace(selectedWorkspaceId, { title: newTitle });
  };

  const deleteWorkspace = (id: string) => {
    setWorkspaces(workspaces.filter((ws) => ws.id !== id));
  };

  const toggleWorkspace = (id: string) => {
    setSelectedWorkspaceId(id); // 워킹스페이스 선택
    setCurrentView("list"); // 목록으로 돌아가기
    setWorkspaces(
      workspaces.map((ws) =>
        ws.id === id ? { ...ws, isExpanded: !ws.isExpanded } : ws
      )
    );
  };

  const getSelectedWorkspaceTitle = () => {
    const selectedWorkspace = workspaces.find(
      (ws) => ws.id === selectedWorkspaceId
    );
    return selectedWorkspace?.title || "워킹스페이스를 선택하세요";
  };

  const getSelectedWorkspaceProducts = () => {
    const selectedWorkspace = workspaces.find(
      (ws) => ws.id === selectedWorkspaceId
    );
    return selectedWorkspace?.products || [];
  };

  // 대량등록 관련 함수들
  const addBulkProduct = () => {
    const newProduct = {
      id: Date.now().toString(),
      name: `상품 ${bulkProducts.length + 1}`,
      formData: {
        productCode: "",
        productName: "",
        color: "",
        material: "",
        features: "",
        washingInstructions: "",
      },
    };
    setBulkProducts([...bulkProducts, newProduct]);
    setSelectedBulkProductId(newProduct.id);
    setCurrentView("form");
  };

  const deleteBulkProduct = (id: string) => {
    setBulkProducts(bulkProducts.filter((product) => product.id !== id));
    if (selectedBulkProductId === id) {
      setSelectedBulkProductId(null);
      setCurrentView("list");
    }
  };

  const updateBulkProductName = (id: string, name: string) => {
    setBulkProducts(
      bulkProducts.map((product) =>
        product.id === id ? { ...product, name } : product
      )
    );
  };

  const updateBulkProductFormData = (id: string, formData: any) => {
    setBulkProducts(
      bulkProducts.map((product) =>
        product.id === id ? { ...product, formData } : product
      )
    );
  };

  const getSelectedBulkProduct = () => {
    return bulkProducts.find((product) => product.id === selectedBulkProductId);
  };

  return (
    <div className="h-screen bg-slate-900 flex">
      <Sidebar
        workspaces={workspaces}
        onCreateDetailPage={() => setCurrentView("form")}
        onAddWorkspace={addWorkspace}
        onUpdateWorkspace={updateWorkspace}
        onDeleteWorkspace={deleteWorkspace}
        onToggleWorkspace={toggleWorkspace}
      />

      <main className="flex-1 bg-slate-900">
        {currentView === "list" ? (
          <ProductList
            onBackToList={() => setCurrentView("list")}
            title={getSelectedWorkspaceTitle()}
            productCodes={getSelectedWorkspaceProducts()}
            onTitleChange={updateWorkspaceTitle}
          />
        ) : (
          <ProductForm
            onBackToList={() => setCurrentView("list")}
            title={getSelectedWorkspaceTitle()}
            isBulkRegister={isBulkRegister}
            selectedBulkProduct={getSelectedBulkProduct()}
            onUpdateBulkProductName={updateBulkProductName}
            onUpdateBulkProductFormData={updateBulkProductFormData}
            onToggleBulkRegister={() => setIsBulkRegister(!isBulkRegister)}
            bulkProducts={bulkProducts}
            selectedBulkProductId={selectedBulkProductId}
            onAddBulkProduct={addBulkProduct}
            onDeleteBulkProduct={deleteBulkProduct}
            onSelectBulkProduct={(id) => {
              setSelectedBulkProductId(id);
              console.log("Selected bulk product:", id);
            }}
          />
        )}
      </main>
    </div>
  );
}
