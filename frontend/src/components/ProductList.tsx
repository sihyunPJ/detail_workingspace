import React, { useState, useEffect } from "react";
import { Edit2, Check, X, ArrowUpDown } from "lucide-react";

interface ProductListProps {
  onBackToList: () => void;
  title: string;
  productCodes: string[];
  onTitleChange: (newTitle: string) => void;
}

export function ProductList({
  onBackToList,
  title,
  productCodes,
  onTitleChange,
}: ProductListProps) {
  const [editingMemoId, setEditingMemoId] = useState<string | null>(null);
  const [memoValues, setMemoValues] = useState<{ [key: string]: string }>({});
  const [tempMemoValue, setTempMemoValue] = useState<string>("");
  const [statusValues, setStatusValues] = useState<{ [key: string]: string }>(
    {}
  );
  const [showStatusDropdown, setShowStatusDropdown] = useState<string | null>(
    null
  );
  const [statusFilter, setStatusFilter] = useState<string>("전체");
  const [sortBy, setSortBy] = useState<string>("최종수정일");
  const [isEditingTitle, setIsEditingTitle] = useState<boolean>(false);
  const [tempTitle, setTempTitle] = useState<string>(title);

  // title prop이 변경될 때 tempTitle도 업데이트
  useEffect(() => {
    setTempTitle(title);
  }, [title]);

  const startEditingMemo = (productId: string, currentMemo: string) => {
    setEditingMemoId(productId);
    setTempMemoValue(
      memoValues[productId] !== undefined ? memoValues[productId] : currentMemo
    );
  };

  const saveMemo = (productId: string) => {
    setMemoValues({ ...memoValues, [productId]: tempMemoValue });
    setEditingMemoId(null);
    // 여기서 실제로 데이터베이스에 저장하는 로직 추가 가능
  };

  const cancelEditingMemo = () => {
    setEditingMemoId(null);
    setTempMemoValue("");
  };

  const getMemoValue = (productId: string, defaultMemo: string) => {
    return memoValues[productId] !== undefined
      ? memoValues[productId]
      : defaultMemo;
  };

  const getStatusValue = (productId: string, defaultStatus: string) => {
    return statusValues[productId] !== undefined
      ? statusValues[productId]
      : defaultStatus;
  };

  const changeStatus = (productId: string, newStatus: string) => {
    setStatusValues({ ...statusValues, [productId]: newStatus });
    setShowStatusDropdown(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "대기":
        return "bg-yellow-600 text-yellow-100";
      case "진행중":
        return "bg-blue-600 text-blue-100";
      case "승인":
        return "bg-green-600 text-green-100";
      default:
        return "bg-gray-600 text-gray-100";
    }
  };

  // 상태 필터링 및 정렬 함수들
  const filterProductsByStatus = (products: any[]) => {
    if (statusFilter === "전체") return products;
    return products.filter(
      (product) => getStatusValue(product.id, product.status) === statusFilter
    );
  };

  const sortProducts = (products: any[]) => {
    return [...products].sort((a, b) => {
      // 실제 구현에서는 날짜 비교 로직 필요
      // 현재는 기본 정렬만 적용
      return 0;
    });
  };

  const handleSortChange = () => {
    setSortBy(sortBy === "최종수정일" ? "등록일" : "최종수정일");
  };

  // 제목 수정 관련 함수들
  const startEditingTitle = () => {
    setIsEditingTitle(true);
    setTempTitle(title);
  };

  const saveTitle = () => {
    if (tempTitle.trim() && tempTitle !== title) {
      onTitleChange(tempTitle.trim());
    }
    setIsEditingTitle(false);
  };

  const cancelEditingTitle = () => {
    setTempTitle(title);
    setIsEditingTitle(false);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      saveTitle();
    } else if (e.key === "Escape") {
      cancelEditingTitle();
    }
  };

  // 상품 코드에 따라 동적으로 상품 데이터 생성
  const products = productCodes.map((code, index) => {
    // 실제 상품명 매핑 (나중에 데이터베이스에서 가져올 수 있음)
    const productNames: { [key: string]: string } = {
      WHTMF2251F: "스웨터소재 베스트",
      test: "스웨터 ㅇㅇㅇㅇ",
    };

    return {
      id: `${code}_${index}`,
      image: "/placeholder.jpg",
      name: productNames[code] || `상품 ${code}`,
      code: code,
      date: "2024.07.08",
      status: "승인",
      memo: "승인완료",
    };
  });

  // 필터링 및 정렬된 상품 목록
  const filteredAndSortedProducts = sortProducts(
    filterProductsByStatus(products)
  );

  return (
    <div className="h-full flex flex-col bg-slate-900">
      {/* 헤더 */}
      <div className="bg-slate-800 text-white p-6">
        <div className="flex items-center gap-2">
          <span className="text-sm">WHO.A.U</span>
        </div>
        <div className="mt-2">
          {isEditingTitle ? (
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
                onKeyDown={handleTitleKeyDown}
                onBlur={(e) => {
                  // blur 시에는 원래 값으로 되돌리고 수정 모드 종료
                  setTempTitle(title);
                  setIsEditingTitle(false);
                }}
                className="text-xl bg-slate-700 border border-slate-600 text-white px-2 py-1 rounded focus:outline-none focus:border-blue-500"
                autoFocus
              />
              <button
                onClick={saveTitle}
                className="text-green-400 hover:text-green-300 transition-colors"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={cancelEditingTitle}
                className="text-red-400 hover:text-red-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <h1
              className="text-xl cursor-pointer hover:text-blue-400 transition-colors"
              onClick={startEditingTitle}
            >
              {title}
            </h1>
          )}
        </div>
      </div>

      {/* 검색 및 필터 */}
      <div className="bg-slate-800 p-4 border-b border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="상품 검색"
                className="pl-8 pr-4 py-2 border border-slate-600 bg-slate-700 text-white rounded-lg w-64 placeholder-slate-400"
              />
              <span className="absolute left-2 top-2.5 text-slate-400">🔍</span>
            </div>
            <select
              className="border border-slate-600 bg-slate-700 text-white rounded-lg px-3 py-2"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="전체">전체</option>
              <option value="대기">대기</option>
              <option value="진행중">진행중</option>
              <option value="승인">승인</option>
            </select>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleSortChange}
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
            >
              <ArrowUpDown className="w-4 h-4" />
              {sortBy} 기준 정렬
            </button>
            <span className="text-sm text-slate-300">
              {statusFilter === "전체"
                ? `전체: ${products.length}개`
                : `${statusFilter}: ${filteredAndSortedProducts.length}개`}
            </span>
          </div>
        </div>
      </div>

      {/* 포토카드 그리드 */}
      <div className="flex-1 overflow-auto p-6">
        {filteredAndSortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            {filteredAndSortedProducts.map((product, index) => (
              <div
                key={product.id}
                className="bg-slate-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-slate-700"
              >
                {/* 상품 이미지 */}
                <div className="relative">
                  <div className="w-full h-60 bg-slate-600 rounded-t-lg flex items-center justify-center">
                    <span className="text-slate-400 text-sm">상품 이미지</span>
                  </div>

                  {/* 상태 배지 */}
                  <div className="absolute top-3 right-3">
                    <div className="relative">
                      <button
                        onClick={() =>
                          setShowStatusDropdown(
                            showStatusDropdown === product.id
                              ? null
                              : product.id
                          )
                        }
                        className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer hover:opacity-80 transition-opacity shadow-lg ${getStatusColor(
                          getStatusValue(product.id, product.status)
                        )}`}
                      >
                        {getStatusValue(product.id, product.status)}
                      </button>
                      {showStatusDropdown === product.id && (
                        <div className="absolute top-full right-0 mt-1 bg-slate-700 rounded shadow-lg z-20 overflow-hidden min-w-[80px]">
                          {["대기", "진행중", "승인"].map((status) => (
                            <button
                              key={status}
                              onClick={() => changeStatus(product.id, status)}
                              className={`block w-full text-left px-3 py-2 text-xs hover:bg-slate-600 transition-colors ${getStatusColor(
                                status
                              )}`}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 상품 정보 */}
                <div className="p-3 space-y-2">
                  {/* 상품명 */}
                  <div>
                    <h3 className="text-lg font-semibold text-white truncate">
                      {product.name}
                    </h3>
                    <p className="text-sm text-slate-400">
                      상품코드: {product.code}
                    </p>
                  </div>

                  {/* 날짜 정보 */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                    <div>
                      <span className="block text-slate-500">등록일</span>
                      <span className="text-white">{product.date}</span>
                    </div>
                    <div>
                      <span className="block text-slate-500">수정일</span>
                      <span className="text-white">{product.date}</span>
                    </div>
                  </div>

                  {/* 메모 */}
                  <div className="border-t border-slate-700 pt-3">
                    <div className="flex items-center gap-2 group relative">
                      <span className="text-xs text-slate-500">메모</span>
                      {editingMemoId === product.id ? (
                        <div className="flex items-center gap-2 flex-1">
                          <input
                            type="text"
                            value={tempMemoValue}
                            onChange={(e) => setTempMemoValue(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") saveMemo(product.id);
                              if (e.key === "Escape") cancelEditingMemo();
                            }}
                            className="bg-slate-700 text-white px-2 py-1 rounded text-xs border border-slate-600 focus:outline-none focus:border-blue-500 flex-1"
                            autoFocus
                          />
                          <button
                            onClick={() => saveMemo(product.id)}
                            className="text-green-400 hover:text-green-300"
                          >
                            <Check className="w-3 h-3" />
                          </button>
                          <button
                            onClick={cancelEditingMemo}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <span
                            className="text-xs text-white truncate flex-1 min-w-0"
                            title={getMemoValue(product.id, product.memo)}
                            style={{
                              maxWidth: "calc(100% - 24px)",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {getMemoValue(product.id, product.memo)}
                          </span>
                          <button
                            onClick={() =>
                              startEditingMemo(product.id, product.memo)
                            }
                            className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-blue-400 transition-opacity flex-shrink-0"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-64">
            <div className="text-center text-slate-400">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-lg">
                {statusFilter === "전체"
                  ? "등록된 상품이 없습니다"
                  : `${statusFilter} 상태의 상품이 없습니다`}
              </p>
              <p className="text-sm mt-2">
                {statusFilter === "전체"
                  ? "상세페이지 생성하기를 통해 상품을 추가해보세요"
                  : "다른 상태 필터를 선택해보세요"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
