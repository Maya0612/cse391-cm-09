import { useState } from "react";
import { categories, products, categoryName, inventoryValue } from "./data.js";
import "./index.css";

// 1. Component Header
function Header() {
  return (
    <header className="cm-header">
      <h1 data-testid="cm-brand">CampusMart</h1>
      <nav data-testid="cm-nav">
        <a href="#home">Trang chu</a>
        <a href="#products">San pham</a>
        <a href="#about">Gioi thieu</a>
      </nav>
    </header>
  );
}

// 2. Component FilterBar (Nhiệm vụ C - Tách riêng, Lifting state up)
function FilterBar({ categoryId, keyword, onCategoryChange, onKeywordChange }) {
  return (
    <div className="cm-filter-bar">
      {/* Select Filter Danh Mục */}
      <select
        data-testid="cm-filter-category"
        value={categoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="all">Tat ca</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {/* Input Search Theo Tên */}
      <input
        type="search"
        data-testid="cm-search"
        placeholder="Tim theo ten..."
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
    </div>
  );
}

// 3. Component ProductCard
function ProductCard({ product }) {
  return (
    <article className="cm-card" data-sku={product.sku}>
      <h3>{product.name}</h3>
      <p>Danh muc: {categoryName(product.category_id)}</p>
      <p className="cm-card-price">{product.price}</p>
      <p>So luong: {product.qty}</p>
    </article>
  );
}

// 4. Component ProductGrid
function ProductGrid({ products }) {
  return (
    <div className="cm-grid" data-testid="cm-product-table">
      {products.map((p) => (
        <ProductCard key={p.sku} product={p} />
      ))}
    </div>
  );
}

// 5. Component Stats
function Stats({ totalProducts, totalValue }) {
  return (
    <section data-testid="cm-inventory-total">
      <p>So san pham = {totalProducts}</p>
      <p>Tong gia tri kho = {totalValue}</p>
    </section>
  );
}

// 6. Component chính App
export default function App() {
  // Quản lý State ở Component Cha (App)
  const [categoryId, setCategoryId] = useState("all");
  const [keyword, setKeyword] = useState("");
  const [sortAsc, setSortAsc] = useState(false);

  // DERIVED DATA: Tính toán trực tiếp danh sách hiển thị trong lượt render (Không tạo state dư thừa)
  // Kết hợp điều kiện AND giữa danh mục và từ khóa tìm kiếm
  let visible = products.filter((p) => {
    const matchCategory =
      categoryId === "all" || p.category_id === Number(categoryId);
    const matchKeyword = p.name
      .toLowerCase()
      .includes(keyword.toLowerCase());
    return matchCategory && matchKeyword;
  });

  // Sort giá (Dùng [...visible] để tránh làm mutate mảng gốc)
  if (sortAsc) {
    visible = [...visible].sort((a, b) => a.price - b.price);
  }

  return (
    <main>
      {/* CM_EXPECT filter_counts=8,3,3,2 search_ra=2 first_sorted_sku=MS-03 */}
      <Header />

      <FilterBar
        categoryId={categoryId}
        keyword={keyword}
        onCategoryChange={setCategoryId}
        onKeywordChange={setKeyword}
      />

      {/* Nút Sort Giá & Đếm Số Sản Phẩm Hiển Thị */}
      <div className="cm-actions">
        <button
          data-testid="cm-sort-price"
          onClick={() => setSortAsc(!sortAsc)}
        >
          {sortAsc ? "Bo sap xep" : "Gia tang dan"}
        </button>
        <p data-testid="cm-visible-count">Hien thi: {visible.length} san pham</p>
      </div>

      <ProductGrid products={visible} />
      <Stats totalProducts={products.length} totalValue={inventoryValue} />
    </main>
  );
}