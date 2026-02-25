# 🛒 NVBM: Hệ Thống Bán Lẻ Thực Phẩm (Frontend Web App)

**NVBM Frontend** là giao diện người dùng chính của giải pháp quản lý bán lẻ, được định cấu hình bằng công nghệ thiết kế Web hiện đại. Dự án tập trung mang lại một giao diện sắc nét, tốc độ tải trang nhanh và khả năng tương tác mượt mà.

---

## 💻 Các Thành Phần Công Nghệ (Technology Stack)

Hệ sinh thái Frontend được tuyển chọn dựa trên các tiêu chí về tốc độ và khả năng duy trì mã nguồn lớn:

- **React 18 & Vite (với SWC):** Tận dụng React 18 (Concurrency rendering) và Vite để mang lại tốc độ Compile dự án gần như tức thời. Compiler SWC (viết bằng Rust) chạy nhanh hơn nhiều so với các compiler truyền thống.
- **TypeScript Strict Mode:** Toàn bộ dự án tuân thủ hệ thống kiểu dữ liệu động, giảm thiểu tối đa lỗi runtime crash và tăng tính dự báo của code.
- **TanStack Query (React Query v5):** Quản lý trạng thái dữ liệu phía Server (Server-state). Hoàn toàn tự động hóa việc caching dữ liệu, background fetching, deduplication requests (ngăn chặn gởi trùng lặp request), và xử lý phân trang (Pagination/Infinite Roll).
- **Zustand:** Giải pháp quản lý trạng thái máy khách (Client-state) nhẹ và hiệu suất cao thay thế hoàn toàn cho Redux cồng kềnh. Hoàn hảo để lưu trữ cấu hình UI, phiên làm việc người dùng hiện tại và giỏ hàng (Cart).
- **Tailwind CSS & Thiết kế Component Định Hướng:** Sử dụng Tailwind cùng thư viện *framer-motion* tạo hiệu ứng chuyển động tương tác (Micro-animations).
- **Shadcn UI & Radix Primitives:** Hệ thống UI Component không có CSS đính kèm (Headless UI) giúp đảm bảo 100% khả năng tùy biến nâng cao (Accessibility - a11y) với giao diện Premium, không bị gò bó framework.
- **React Hook Form + Zod:** Kết hợp hoàn hảo để xử lý validate dữ liệu Form phức tạp trực tiếp trên trình duyệt mà không cần wait API phản hồi, giảm tải cho Server.

---

## 🎨 Bố Cục UI & Giao Diện Người Dùng (User Interface)

Giao diện được thiết kế xoay quanh tính "**Premium & Dynamic**", ưu tiên trải nghiệm thị giác và điều hướng thông minh:

- **Bố cục dạng Dashboard (Layout System):** Giao diện chia Sidebar linh hoạt và Topbar với tính năng tìm kiếm (Omnibar) cho phép truy cập sâu vào từng tính năng chỉ trong 1-2 lần click.
- **Trải nghiệm Responsive:** UI phản ứng tự động, từ màn hiển thị trên máy bán hàng (POS touch monitor) lên đến thiết bị di động (Mobile Admin) vẫn hiển thị sắc nét, gọn gàng.
- **Micro-Animations:** Chuyển đổi trạng thái, hiệu ứng Hover, Popover Modal, các Feedback của ứng dụng (Toast Notifications) đều được hoạt ảnh hóa mượt mà để phản hồi sinh động đến thao tác của người dùng.
- **Chủ đề Màu sắc / System Token:** Tính nhất quán cao về Typography (Phông chữ hiện đại), màu chủ đạo tương phản tốt (hỗ trợ nền tinh tế). 

---

## 🚀 Tối Ưu Hiệu Suất (Performance & Optimization)

Frontend được cấu hình đặc biệt để tránh Re-rendering vô ích gây gánh nặng lên CPU của hệ thống Client máy tính:

- **Virtual DOM Tối ưu:** Hooks như `useMemo` & `useCallback` kết hợp Zustand Selector giúp Component chỉ Re-render khi dữ liệu thực sự được sử dụng bị tác động thay đổi, không lan truyền ra các thành phần cha xung quanh.
- **Code Splitting / Lazy Loading:** Giao diện được chẻ nhỏ thành các route-based chunks. Người dùng vào chức năng nào thì tải mã Code của chức năng đó thay vì chờ đợi tải cục bộ mảng lớn Javascript. (Thiết lập ranh giới Lazy Load ở React Router Element).
- **Deduplication API:** Năng lực của React-Query cho phép nhiều components đồng thời gọi API lấy số dư Tồn Kho (Inventory) thì trình duyệt chỉ thực sự bắn đúng 1 HTTP Request kết nối Gateway/Backend (Cơ chế Sharing Cache).

---

## 📂 Cấu Trúc Dự Án (Project Structure)

Dự án Frontend được tổ chức theo kiến trúc **Feature-Sliced Design / Module-based** (Tách tính năng) thay vì cấu trúc truyền thống chia thư mục theo file types. Giúp duy trì dễ dàng khi dự án ngày càng lớn lên.

```text
src/
├── features/          # Nơi chứa MỌI THỨ thuộc về một phân hệ chức năng
│   ├── pos/           # VD: POS (Bán hàng) - Chứa UI, Hooks, Services riêng cho POS
│   ├── catalog/       # VD: Trưng bày hàng hoá & Danh mục
│   └── shift/         # VD: Mở / báo cáo Ca thu ngân
├── layouts/           # Các vỏ bọc UI toàn hệ thống (Main Layout, Auth Layout)
├── lib/               # Các file tiện ích tái sử dụng toàn cấu trúc (Axios Instance, Utils, Shadcn Utils)
├── store/             # Global Store cấu hình Zustand (Client AppState / Carts)
├── App.tsx            # Trái tim quản lý Routing và Provider Layers
└── main.tsx           # Entry file khởi tạo React Tree DOM
```


---

## 🚦 Hướng Dẫn Khởi Chạy

### Cài đặt thư viện
Yêu cầu hệ thống đã cài Node.js v18+. Tại thư mục `Projects_FE`:

```bash
npm install
```

### Chạy Môi Trường Phát Triển
```bash
npm run dev
```

App sẽ chạy trên trình duyệt với đường dẫn **http://localhost:3000**. Hãy đảm bảo *hệ thống .NET Aspire Backend AppHost* đã chạy trước để giao diện có thể kéo API dữ liệu chính xác.
Cấu hình lại đường dẫn đến API Gateway của BackEnd trong file .env/.env.development.
