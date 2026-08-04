export const categories = [
  { id: 1, name: "Ban phim" },
  { id: 2, name: "Chuot" },
  { id: 3, name: "Man hinh" }
];

export const products = [
  { sku: "KB-01", name: "Keychron K2", category_id: 1, price: 1890000, qty: 10 },
  { sku: "KB-02", name: "Akko 3068B", category_id: 1, price: 1250000, qty: 3 },
  { sku: "MS-01", name: "Logitech MX Master 3S", category_id: 2, price: 2490000, qty: 8 },
  { sku: "MS-02", name: "Razer DeathAdder V2", category_id: 2, price: 890000, qty: 1 },
  { sku: "MS-03", name: "Logitech G102", category_id: 2, price: 400000, qty: 12 },
  { sku: "MS-04", name: "Xiaomi Silent", category_id: 2, price: 250000, qty: 0 },
  { sku: "MN-01", name: "Dell UltraSharp U2723QE", category_id: 3, price: 11500000, qty: 2 },
  { sku: "MN-02", name: "LG 27UP850", category_id: 3, price: 9200000, qty: 4 }
];

// Helper lấy tên danh mục bằng chữ từ category_id
export function categoryName(id) {
  return categories.find((c) => c.id === id)?.name ?? "?";
}

// Tổng giá trị kho = tổng (giá * số lượng) của tất cả sản phẩm
export const inventoryValue = products.reduce(
  (sum, p) => sum + p.price * p.qty,
  0
);