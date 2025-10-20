import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import {
  Upload,
  Image,
  Plus,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { BulkRegisterSidebar } from "./BulkRegisterSidebar";

interface ProductFormProps {
  onBackToList: () => void;
  title: string;
  isBulkRegister?: boolean;
  selectedBulkProduct?: any;
  onUpdateBulkProductName?: (id: string, name: string) => void;
  onUpdateBulkProductFormData?: (id: string, formData: any) => void;
  onToggleBulkRegister?: () => void;
  bulkProducts?: Array<{ id: string; name: string; formData: any }>;
  selectedBulkProductId?: string | null;
  onAddBulkProduct?: () => void;
  onDeleteBulkProduct?: (id: string) => void;
  onSelectBulkProduct?: (id: string) => void;
}

export function ProductForm({
  onBackToList,
  title: workspaceTitle,
  isBulkRegister = false,
  selectedBulkProduct,
  onUpdateBulkProductName,
  onUpdateBulkProductFormData,
  onToggleBulkRegister,
  bulkProducts = [],
  selectedBulkProductId,
  onAddBulkProduct,
  onDeleteBulkProduct,
  onSelectBulkProduct,
}: ProductFormProps) {
  const [title, setTitle] = useState("상품등록");
  const [isEditing, setIsEditing] = useState(false);
  const [isBulkUpload, setIsBulkUpload] = useState(false);
  const [formData, setFormData] = useState({
    productCode: "",
    productName: "",
    color: "",
    features: "",
    washingInstructions: "",
  });
  const [selectedWashingMethod, setSelectedWashingMethod] =
    useState<string>("");
  const [customWashingMethod, setCustomWashingMethod] = useState<string>("");
  const [fabricData, setFabricData] = useState<{ [key: string]: number }>({});
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");

  // 대량등록 모드에서 초기 데이터 설정
  React.useEffect(() => {
    console.log("useEffect triggered:", {
      isBulkRegister,
      selectedBulkProduct,
    });
    if (isBulkRegister && selectedBulkProduct) {
      console.log("Loading form data for product:", selectedBulkProduct);
      setFormData(
        selectedBulkProduct.formData || {
          productCode: "",
          productName: "",
          color: "",
          material: "",
          features: "",
          washingInstructions: "",
        }
      );
    }
  }, [isBulkRegister, selectedBulkProduct]);
  const [clothingType, setClothingType] = useState("");
  const [sizeColumns, setSizeColumns] = useState([
    "(a)",
    "(b)",
    "(c)",
    "(d)",
    "(e)",
  ]);
  const [sizeRows, setSizeRows] = useState(["90", "95", "100", "105"]);
  const [sizeData, setSizeData] = useState<{ [key: string]: string }>({});
  const [productAttributes, setProductAttributes] = useState({
    세탁방법: "",
    안감: "",
    두께감: "",
    비침: "",
    신축성: "",
    핏: "",
  });
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  // 대량등록 모드가 변경될 때 사이드바 상태 초기화
  React.useEffect(() => {
    if (isBulkRegister) {
      setIsSidebarCollapsed(false); // 대량등록 활성화 시 사이드바 열기
    }
  }, [isBulkRegister]);

  const handleTitleEdit = () => {
    setIsEditing(true);
  };

  const handleTitleSave = () => {
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    const newFormData = {
      ...formData,
      [field]: value,
    };
    setFormData(newFormData);

    // 대량등록 모드에서 제품 코드가 변경되면 사이드바의 상품명도 업데이트
    if (
      isBulkRegister &&
      field === "productCode" &&
      selectedBulkProduct &&
      onUpdateBulkProductName
    ) {
      const newName = value.trim() || `상품 ${selectedBulkProduct.id}`;
      console.log("Updating product name:", selectedBulkProduct.id, newName);
      onUpdateBulkProductName(selectedBulkProduct.id, newName);
    }

    // 대량등록 모드에서 폼 데이터 업데이트
    if (isBulkRegister && selectedBulkProduct && onUpdateBulkProductFormData) {
      onUpdateBulkProductFormData(selectedBulkProduct.id, newFormData);
    }
  };

  const addColumn = () => {
    const nextLetter = String.fromCharCode(97 + sizeColumns.length); // a, b, c, ...
    setSizeColumns([...sizeColumns, `(${nextLetter})`]);
  };

  const removeColumn = (index: number) => {
    if (sizeColumns.length > 1) {
      setSizeColumns(sizeColumns.filter((_, i) => i !== index));
    }
  };

  const addRow = () => {
    const lastSize = parseInt(sizeRows[sizeRows.length - 1]);
    const newSize = (lastSize + 5).toString();
    setSizeRows([...sizeRows, newSize]);
  };

  const removeRow = (index: number) => {
    if (sizeRows.length > 1) {
      setSizeRows(sizeRows.filter((_, i) => i !== index));
    }
  };

  const updateSizeData = (row: string, col: string, value: string) => {
    setSizeData({ ...sizeData, [`${row}-${col}`]: value });
  };

  const getSizeData = (row: string, col: string) => {
    return sizeData[`${row}-${col}`] || "";
  };

  const handleAttributeSelect = (attribute: string, value: string) => {
    setProductAttributes((prev) => {
      // 이미 선택된 값과 같으면 선택 해제
      if (prev[attribute] === value) {
        return {
          ...prev,
          [attribute]: "",
        };
      }
      // 다른 값이면 선택
      return {
        ...prev,
        [attribute]: value,
      };
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        if (file.size <= 10 * 1024 * 1024) {
          // 10MB 제한
          const reader = new FileReader();
          reader.onloadend = () => {
            setUploadedImages((prev) => [...prev, reader.result as string]);
          };
          reader.readAsDataURL(file);
        } else {
          alert(`${file.name}은(는) 10MB를 초과합니다.`);
        }
      });
    }
  };

  const removeImage = (index: number) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index));
  };

  return (
    <div className="h-full flex flex-col bg-slate-900">
      {/* 헤더 */}
      <div className="bg-slate-800 text-white p-6">
        <div className="flex items-center gap-2">
          <span className="text-sm">WHO.A.U</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          {isEditing ? (
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleTitleSave();
                if (e.key === "Escape") setIsEditing(false);
              }}
              onBlur={handleTitleSave}
              className="bg-slate-700 text-white text-xl border-slate-600"
              autoFocus
            />
          ) : (
            <h1
              className="text-xl cursor-pointer hover:text-gray-300"
              onClick={handleTitleEdit}
            >
              {workspaceTitle} ✏️
            </h1>
          )}
        </div>
      </div>

      {/* 컨트롤 바 */}
      <div className="bg-slate-800 p-4 border-b border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-200">대량 등록</span>
              <Switch
                checked={isBulkRegister}
                onCheckedChange={onToggleBulkRegister}
              />
            </div>
            <Button
              variant="outline"
              className="flex items-center gap-2"
              disabled={!isBulkRegister}
            >
              <Upload className="w-4 h-4" />
              엑셀 업로드
            </Button>
          </div>
          <Button onClick={onBackToList} variant="outline">
            목록으로
          </Button>
        </div>
      </div>

      {/* 메인 컨텐츠 영역 */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* 대량등록 사이드바 */}
        {isBulkRegister && !isSidebarCollapsed && (
          <div className="absolute top-0 left-0 w-80 h-full bg-slate-700 border-r border-slate-600 z-10 transform transition-all duration-300 ease-in-out animate-slide-in shadow-xl">
            <BulkRegisterSidebar
              products={bulkProducts}
              selectedProductId={selectedBulkProductId || null}
              onAddProduct={onAddBulkProduct || (() => {})}
              onDeleteProduct={onDeleteBulkProduct || (() => {})}
              onSelectProduct={onSelectBulkProduct || (() => {})}
            />
            {/* 사이드바 토글 버튼 */}
            <button
              onClick={() => setIsSidebarCollapsed(true)}
              className="absolute top-1/2 -right-3 w-6 h-12 bg-slate-600 hover:bg-slate-500 border border-slate-500 border-l-0 rounded-r-lg flex items-center justify-center transition-colors z-20"
              title="사이드바 접기"
            >
              <ChevronLeft className="w-4 h-4 text-white" />
            </button>
          </div>
        )}

        {/* 접힌 상태에서 사이드바 열기 버튼 */}
        {isBulkRegister && isSidebarCollapsed && (
          <button
            onClick={() => setIsSidebarCollapsed(false)}
            className="absolute top-1/2 left-0 w-6 h-12 bg-slate-600 hover:bg-slate-500 border border-slate-500 border-l-0 rounded-r-lg flex items-center justify-center transition-colors z-20"
            title="사이드바 열기"
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </button>
        )}

        {/* 폼 컨텐츠 */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-2xl mx-auto bg-slate-800 rounded-lg shadow p-6">
            <div className="space-y-6">
              {/* 템플릿 선택 */}
              <div>
                <label className="block text-sm mb-2 text-slate-200">
                  템플릿
                </label>
                <select
                  className="w-full p-2 border border-slate-600 bg-slate-700 text-white rounded-lg"
                  value={selectedTemplate}
                  onChange={(e) => setSelectedTemplate(e.target.value)}
                >
                  <option value="">선택</option>
                  <option value="whoau-official">Whoau - 공홈</option>
                  <option value="spao-official">Spao - 공홈</option>
                </select>
              </div>

              {/* 이미지 업로드 */}
              <div>
                <label className="block text-sm mb-2 text-slate-200">
                  제품 이미지 ({uploadedImages.length}개)
                </label>

                {uploadedImages.length > 0 && (
                  <div className="grid grid-cols-5 gap-3 mb-4">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={image}
                          alt={`상품 이미지 ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <label
                  htmlFor="image-upload"
                  className="block w-full cursor-pointer"
                >
                  <div className="w-full h-32 bg-slate-700 border-2 border-dashed border-slate-500 rounded-lg flex items-center justify-center hover:border-slate-400 transition-colors">
                    <div className="text-center">
                      <Image className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                      <p className="text-sm text-slate-300">
                        이미지 등록 (클릭)
                      </p>
                    </div>
                  </div>
                </label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <p className="text-xs text-slate-400 mt-2">
                  동일 환경에서 직접 찍은 제품 이미지를 등록해주세요
                  <br />
                  (파일당 10MB 이하)
                </p>
              </div>

              {/* 상품 정보 */}
              <div>
                <label className="block text-sm mb-2 text-slate-200">
                  상품코드
                </label>
                <Input
                  value={formData.productCode}
                  onChange={(e) =>
                    handleInputChange("productCode", e.target.value)
                  }
                  placeholder="상품 코드를 입력하세요"
                  className="w-full"
                />
                <p className="text-xs text-slate-400 mt-1">
                  제품 코드는 반드시 영어와 숫자로만 구성해야 합니다.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2 text-slate-200">
                    제품명
                  </label>
                  <Input
                    value={formData.productName}
                    onChange={(e) =>
                      handleInputChange("productName", e.target.value)
                    }
                    placeholder="제품명"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-slate-200">
                    색상
                  </label>
                  <Input
                    value={formData.color}
                    onChange={(e) => handleInputChange("color", e.target.value)}
                    placeholder="예: 블랙, 아이보리, 레드"
                    className="w-full"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-slate-200">
                  의류 특징
                </label>
                <p className="text-xs text-slate-400 mb-2">
                  콤마(,)로 구분하여 입력해주세요
                </p>
                <Input
                  value={formData.features}
                  onChange={(e) =>
                    handleInputChange("features", e.target.value)
                  }
                  placeholder="예: 착근감, 남녀공용"
                  className="w-full"
                />
              </div>

              {/* 세탁법 - Whoau 템플릿에서만 표시 */}
              {selectedTemplate === "whoau-official" && (
                <div>
                  <label className="block text-sm mb-2 text-slate-200">
                    세탁법
                  </label>
                  <select
                    className="w-full p-2 border border-slate-600 bg-slate-700 text-white rounded-lg"
                    value={selectedWashingMethod}
                    onChange={(e) => setSelectedWashingMethod(e.target.value)}
                  >
                    <option value="">선택</option>
                    <option value="machine-washable">MACHINE WASHABLE</option>
                    <option value="dry-recommend">DRY RECOMMEND</option>
                    <option value="hand-wash-recommended">
                      HAND WASH RECOMMENDED
                    </option>
                    <option value="turn-inside-out">
                      TURN INSIDE OUT BEFORE WASHING
                    </option>
                    <option value="custom">직접입력</option>
                  </select>
                  {selectedWashingMethod === "custom" && (
                    <input
                      type="text"
                      placeholder="세탁법을 직접 입력하세요"
                      value={customWashingMethod}
                      onChange={(e) => setCustomWashingMethod(e.target.value)}
                      className="w-full mt-2 p-2 border border-slate-600 bg-slate-700 text-white rounded-lg placeholder-slate-400"
                    />
                  )}
                </div>
              )}

              {/* FABRIC 정보 - Whoau 템플릿 */}
              {selectedTemplate === "whoau-official" && (
                <div>
                  <label className="block text-sm mb-2 text-slate-200">
                    FABRIC
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      "ACRYLIC",
                      "NYLON",
                      "WOOL",
                      "ALPACA",
                      "POLYURETHANE",
                      "MOHAIR",
                      "COTTON",
                      "POLYESTER",
                      "RAYON",
                    ].map((fabric) => (
                      <div key={fabric} className="w-full">
                        {fabricData[fabric] !== undefined ? (
                          <div
                            onClick={() => {
                              const newFabricData = { ...fabricData };
                              delete newFabricData[fabric];
                              setFabricData(newFabricData);
                            }}
                            className="flex items-center w-full px-2 py-1.5 rounded text-xs font-medium bg-blue-600 text-white cursor-pointer hover:bg-blue-700 transition-colors"
                          >
                            <span className="flex-1 text-left">{fabric}</span>
                            <div className="flex items-center gap-1">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                value={
                                  fabricData[fabric] === 0
                                    ? ""
                                    : fabricData[fabric]
                                }
                                onChange={(e) => {
                                  const value = parseInt(e.target.value) || 0;
                                  setFabricData({
                                    ...fabricData,
                                    [fabric]: value,
                                  });
                                }}
                                onFocus={(e) => {
                                  if (fabricData[fabric] === 0) {
                                    e.target.value = "";
                                  }
                                }}
                                onBlur={(e) => {
                                  if (e.target.value === "") {
                                    setFabricData({
                                      ...fabricData,
                                      [fabric]: 0,
                                    });
                                  }
                                }}
                                onClick={(e) => e.stopPropagation()}
                                className="w-12 px-1 py-0.5 text-xs border border-blue-500 bg-blue-700 text-white rounded"
                                placeholder="0"
                              />
                              <span className="text-xs">%</span>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setFabricData({
                                ...fabricData,
                                [fabric]: 0,
                              });
                            }}
                            className="w-full px-2 py-1.5 rounded text-xs font-medium bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors"
                          >
                            {fabric}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FABRIC 정보 - Spao 템플릿 */}
              {selectedTemplate === "spao-official" && (
                <div>
                  <label className="block text-sm mb-2 text-slate-200">
                    FABRIC
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      "아크릴",
                      "나일론",
                      "울",
                      "알파카",
                      "폴리우레탄",
                      "모헤어",
                      "면",
                      "폴리에스터",
                      "레이온",
                    ].map((fabric) => (
                      <div key={fabric} className="w-full">
                        {fabricData[fabric] !== undefined ? (
                          <div
                            onClick={() => {
                              const newFabricData = { ...fabricData };
                              delete newFabricData[fabric];
                              setFabricData(newFabricData);
                            }}
                            className="flex items-center w-full px-2 py-1.5 rounded text-xs font-medium bg-blue-600 text-white cursor-pointer hover:bg-blue-700 transition-colors"
                          >
                            <span className="flex-1 text-left">{fabric}</span>
                            <div className="flex items-center gap-1">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                value={
                                  fabricData[fabric] === 0
                                    ? ""
                                    : fabricData[fabric]
                                }
                                onChange={(e) => {
                                  const value = parseInt(e.target.value) || 0;
                                  setFabricData({
                                    ...fabricData,
                                    [fabric]: value,
                                  });
                                }}
                                onFocus={(e) => {
                                  if (fabricData[fabric] === 0) {
                                    e.target.value = "";
                                  }
                                }}
                                onBlur={(e) => {
                                  if (e.target.value === "") {
                                    setFabricData({
                                      ...fabricData,
                                      [fabric]: 0,
                                    });
                                  }
                                }}
                                onClick={(e) => e.stopPropagation()}
                                className="w-12 px-1 py-0.5 text-xs border border-blue-500 bg-blue-700 text-white rounded"
                                placeholder="0"
                              />
                              <span className="text-xs">%</span>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setFabricData({
                                ...fabricData,
                                [fabric]: 0,
                              });
                            }}
                            className="w-full px-2 py-1.5 rounded text-xs font-medium bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors"
                          >
                            {fabric}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 사이즈 정보 */}
              <div>
                <label className="block text-sm mb-2 text-slate-200">
                  사이즈 정보
                </label>
                <select
                  className="w-full p-2 border border-slate-600 bg-slate-700 text-white rounded-lg mb-4"
                  value={clothingType}
                  onChange={(e) => setClothingType(e.target.value)}
                >
                  <option value="">의류 종류 선택</option>
                  <option value="반팔티">반팔티</option>
                  <option value="긴팔티">긴팔티</option>
                  <option value="셔츠">셔츠</option>
                  <option value="바지">바지</option>
                  <option value="반바지">반바지</option>
                  <option value="치마">치마</option>
                </select>

                {clothingType && (
                  <div className="bg-slate-700 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm text-slate-300">
                        {clothingType} 사이즈표
                      </span>
                      <div className="flex gap-2">
                        <Button
                          onClick={addColumn}
                          size="sm"
                          variant="outline"
                          className="flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" />열 추가
                        </Button>
                        <Button
                          onClick={addRow}
                          size="sm"
                          variant="outline"
                          className="flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" />행 추가
                        </Button>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr>
                            <th className="border border-slate-600 bg-slate-600 p-2 text-slate-200 text-sm">
                              사이즈
                            </th>
                            {sizeColumns.map((col, index) => (
                              <th
                                key={col}
                                className="border border-slate-600 bg-slate-600 p-2 text-slate-200 text-sm relative"
                              >
                                <div className="flex items-center justify-center">
                                  <span>{col}</span>
                                  {sizeColumns.length > 1 && (
                                    <button
                                      onClick={() => removeColumn(index)}
                                      className="text-red-400 hover:text-red-300 ml-2 absolute right-1"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  )}
                                </div>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sizeRows.map((row, rowIndex) => (
                            <tr key={row}>
                              <td className="border border-slate-600 bg-slate-600 p-2 text-slate-200 text-sm text-center">
                                <div className="flex items-center justify-between">
                                  <span>{row}</span>
                                  {sizeRows.length > 1 && (
                                    <button
                                      onClick={() => removeRow(rowIndex)}
                                      className="text-red-400 hover:text-red-300 ml-2"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  )}
                                </div>
                              </td>
                              {sizeColumns.map((col) => (
                                <td
                                  key={`${row}-${col}`}
                                  className="border border-slate-600 p-1"
                                >
                                  <input
                                    type="text"
                                    value={getSizeData(row, col)}
                                    onChange={(e) =>
                                      updateSizeData(row, col, e.target.value)
                                    }
                                    placeholder="cm"
                                    className="w-full bg-slate-800 text-white text-sm p-1 text-center focus:outline-none focus:bg-slate-700"
                                  />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* 상품 속성 선택 - Whoau 템플릿 */}
              {selectedTemplate === "whoau-official" && (
                <div>
                  <label className="block text-sm mb-2 text-slate-200">
                    상품 속성
                  </label>
                  <div className="bg-slate-700 p-4 rounded-lg">
                    <table className="w-full border-collapse">
                      <tbody>
                        {/* 안감 */}
                        <tr>
                          <td className="border border-slate-600 bg-slate-600 p-3 text-slate-200 text-sm font-medium w-24">
                            안감
                          </td>
                          {["있음", "없음", "기모"].map((option) => (
                            <td
                              key={option}
                              onClick={() =>
                                handleAttributeSelect("안감", option)
                              }
                              className={`border border-slate-600 p-3 text-sm text-center cursor-pointer transition-colors ${
                                productAttributes.안감 === option
                                  ? "bg-blue-600 text-white"
                                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                              }`}
                            >
                              {option}
                            </td>
                          ))}
                        </tr>

                        {/* 두께감 */}
                        <tr>
                          <td className="border border-slate-600 bg-slate-600 p-3 text-slate-200 text-sm font-medium w-24">
                            두께감
                          </td>
                          {["두꺼움", "보통", "얇음"].map((option) => (
                            <td
                              key={option}
                              onClick={() =>
                                handleAttributeSelect("두께감", option)
                              }
                              className={`border border-slate-600 p-3 text-sm text-center cursor-pointer transition-colors ${
                                productAttributes.두께감 === option
                                  ? "bg-blue-600 text-white"
                                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                              }`}
                            >
                              {option}
                            </td>
                          ))}
                        </tr>

                        {/* 비침 */}
                        <tr>
                          <td className="border border-slate-600 bg-slate-600 p-3 text-slate-200 text-sm font-medium w-24">
                            비침
                          </td>
                          {["비침", "보통", "없음"].map((option) => (
                            <td
                              key={option}
                              onClick={() =>
                                handleAttributeSelect("비침", option)
                              }
                              className={`border border-slate-600 p-3 text-sm text-center cursor-pointer transition-colors ${
                                productAttributes.비침 === option
                                  ? "bg-blue-600 text-white"
                                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                              }`}
                            >
                              {option}
                            </td>
                          ))}
                        </tr>

                        {/* 신축성 */}
                        <tr>
                          <td className="border border-slate-600 bg-slate-600 p-3 text-slate-200 text-sm font-medium w-24">
                            신축성
                          </td>
                          {["좋음", "약간", "없음"].map((option) => (
                            <td
                              key={option}
                              onClick={() =>
                                handleAttributeSelect("신축성", option)
                              }
                              className={`border border-slate-600 p-3 text-sm text-center cursor-pointer transition-colors ${
                                productAttributes.신축성 === option
                                  ? "bg-blue-600 text-white"
                                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                              }`}
                            >
                              {option}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 상품 속성 선택 - Spao 템플릿 */}
              {selectedTemplate === "spao-official" && (
                <div>
                  <label className="block text-sm mb-2 text-slate-200">
                    상품 속성
                  </label>
                  <div className="bg-slate-700 p-4 rounded-lg">
                    <table className="w-full border-collapse">
                      <tbody>
                        {/* 세탁방법 */}
                        <tr>
                          <td className="border border-slate-600 bg-slate-600 p-3 text-slate-200 text-sm font-medium w-24">
                            세탁방법
                          </td>
                          {[
                            "드라이클리닝",
                            "일반세탁",
                            "단독세탁",
                            "손세탁",
                          ].map((option) => (
                            <td
                              key={option}
                              onClick={() =>
                                handleAttributeSelect("세탁방법", option)
                              }
                              className={`border border-slate-600 p-3 text-sm text-center cursor-pointer transition-colors ${
                                productAttributes.세탁방법 === option
                                  ? "bg-blue-600 text-white"
                                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                              }`}
                            >
                              {option}
                            </td>
                          ))}
                        </tr>

                        {/* 안감 */}
                        <tr>
                          <td className="border border-slate-600 bg-slate-600 p-3 text-slate-200 text-sm font-medium w-24">
                            안감
                          </td>
                          {["없음", "전체안감", "부분안감", "기모"].map(
                            (option) => (
                              <td
                                key={option}
                                onClick={() =>
                                  handleAttributeSelect("안감", option)
                                }
                                className={`border border-slate-600 p-3 text-sm text-center cursor-pointer transition-colors ${
                                  productAttributes.안감 === option
                                    ? "bg-blue-600 text-white"
                                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                                }`}
                              >
                                {option}
                              </td>
                            )
                          )}
                        </tr>

                        {/* 두께감 */}
                        <tr>
                          <td className="border border-slate-600 bg-slate-600 p-3 text-slate-200 text-sm font-medium w-24">
                            두께감
                          </td>
                          {["두꺼움", "보통", "얇음", "-"].map((option) => (
                            <td
                              key={option}
                              onClick={() =>
                                handleAttributeSelect("두께감", option)
                              }
                              className={`border border-slate-600 p-3 text-sm text-center cursor-pointer transition-colors ${
                                productAttributes.두께감 === option
                                  ? "bg-blue-600 text-white"
                                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                              }`}
                            >
                              {option}
                            </td>
                          ))}
                        </tr>

                        {/* 비침 */}
                        <tr>
                          <td className="border border-slate-600 bg-slate-600 p-3 text-slate-200 text-sm font-medium w-24">
                            비침
                          </td>
                          {["비침", "보통", "없음", "밝은 색만 비침"].map(
                            (option) => (
                              <td
                                key={option}
                                onClick={() =>
                                  handleAttributeSelect("비침", option)
                                }
                                className={`border border-slate-600 p-3 text-sm text-center cursor-pointer transition-colors ${
                                  productAttributes.비침 === option
                                    ? "bg-blue-600 text-white"
                                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                                }`}
                              >
                                {option}
                              </td>
                            )
                          )}
                        </tr>

                        {/* 신축성 */}
                        <tr>
                          <td className="border border-slate-600 bg-slate-600 p-3 text-slate-200 text-sm font-medium w-24">
                            신축성
                          </td>
                          {["좋음", "약간", "없음", "-"].map((option) => (
                            <td
                              key={option}
                              onClick={() =>
                                handleAttributeSelect("신축성", option)
                              }
                              className={`border border-slate-600 p-3 text-sm text-center cursor-pointer transition-colors ${
                                productAttributes.신축성 === option
                                  ? "bg-blue-600 text-white"
                                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                              }`}
                            >
                              {option}
                            </td>
                          ))}
                        </tr>

                        {/* 핏 */}
                        <tr>
                          <td className="border border-slate-600 bg-slate-600 p-3 text-slate-200 text-sm font-medium w-24">
                            핏
                          </td>
                          {[
                            "슬림핏",
                            "기본핏",
                            "루즈핏/오버핏",
                            "와이드핏",
                          ].map((option) => (
                            <td
                              key={option}
                              onClick={() =>
                                handleAttributeSelect("핏", option)
                              }
                              className={`border border-slate-600 p-3 text-sm text-center cursor-pointer transition-colors ${
                                productAttributes.핏 === option
                                  ? "bg-blue-600 text-white"
                                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                              }`}
                            >
                              {option}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 저장 버튼 */}
              <div className="flex justify-end pt-6">
                <Button className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white">
                  생성하기
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
