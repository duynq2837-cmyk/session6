# Bài tập buổi 6: Register, Login, Logout

Node.js, Express, Mongoose, JWT; dùng ES Modules như giáo trình.
Không có giao diện. Chỉ dùng `.trim()` cho email và password, không kiểm tra định dạng, độ dài hay trường bắt buộc. Gửi hai trường dưới dạng chuỗi trong JSON.
Mật khẩu lưu dạng văn bản thuần (plain text, không hash) theo yêu cầu bài tập.
Email phân biệt chữ hoa/chữ thường vì chỉ dùng `.trim()`.

## Chạy bằng terminal

Mở PowerShell:

```powershell
cd "D:\Users\ADMIN\Documents\Aptech\NodeJS\bvn\buổi 6"
npm install
npm start
```

Cần Node.js từ 20.19 trở lên và MongoDB đang chạy. File `.env` đã có sẵn, kết nối đến database `bvn_buoi6` trên MongoDB local, cổng 27017. Có thể sửa `MONGODB_URI` nếu dùng MongoDB khác. Database và collection được tạo khi đăng ký tài khoản đầu tiên. Giữ nguyên `JWT_SECRET` giữa các lần chạy.

Nếu chép project sang máy khác mà thiếu `.env`, copy `.env.example` thành `.env` rồi điền `JWT_SECRET`.

## Test bằng Postman

Import file `Buoi6.postman_collection.json`. Chạy lần lượt Register → Login → Me → Logout → Me.
Collection tự lưu token sau Login và xóa token sau Logout.

| Request | Method | URL | Kết quả |
| --- | --- | --- | --- |
| Register | POST | `http://localhost:3000/api/auth/register` | 201 |
| Login | POST | `http://localhost:3000/api/auth/login` | 200, trả token |
| Me | GET | `http://localhost:3000/api/auth/me` | 200 nếu có token hợp lệ |
| Logout | POST | `http://localhost:3000/api/auth/logout` | 204, body rỗng |

Nếu tạo request thủ công: Register và Login chọn Body → raw → JSON, điền:

```json
{
  "email": "  an@example.com  ",
  "password": "  123  "
}
```

Me và Logout chọn Authorization → Bearer Token, dán token lấy từ Login.
Sau Logout, xóa token ở client. Gọi Me khi không có token sẽ nhận 401.

Logout làm theo giáo trình: server trả 204, client xóa token. Nếu vẫn giữ bản sao token thì vẫn gọi được Me cho đến khi token hết hạn (1 giờ). Postman collection xóa biến token tự động; khi tạo request thủ công phải tự xóa token.

Các tình huống kiểm tra thêm:

- Register trùng email sau khi trim: 409.
- Login sai email hoặc password: 401.
- Me/Logout thiếu token, token sai hoặc hết hạn: 401.
- Register gửi thêm `role: "admin"`: tài khoản vẫn có role `member`.
- Restart server: tài khoản vẫn được lưu trong MongoDB.

## Cấu trúc

```text
app.js                         Khởi động Express, kết nối MongoDB
config/database.js             Kết nối database
models/User.js                 Schema và model User
services/authService.js        Tạo user, so sánh mật khẩu, cấp JWT
controllers/authController.js  Trim dữ liệu, trả response
middlewares/requireUser.js     Kiểm tra JWT trước khi vào route
routes/authRoutes.js           Đăng ký các đường dẫn API
```

Giáo trình tham khảo: https://hackmd.io/LE_DuiG9QTyIU37H3sNjqA?view
Phạm vi bài này chỉ gồm tài khoản; không có CRUD sách hoặc phân quyền.

Khi nộp bài, giữ source, README, collection, package.json và package-lock.json. Có thể bỏ thư mục `node_modules`; máy nhận dùng `npm install` để cài lại.
