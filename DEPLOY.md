# Hướng dẫn Deploy HA THANH AGRI lên Hostinger

Website này là ứng dụng **Next.js 16 (Node.js)**. Gói **Hostinger Cloud / Business hosting** hỗ trợ Node.js qua tính năng **"Node.js App"** trong hPanel (dựa trên Phusion Passenger). Lưu ý: **Shared hosting cơ bản không chạy được Node.js** — bạn cần gói Cloud Startup/Professional/Business hoặc cao hơn.

## Bước 1 — Trỏ domain về Hostinger

1. Nếu domain đã mua tại Hostinger: vào **hPanel → Domains**, domain sẽ tự liên kết với hosting.
2. Nếu domain mua ở nơi khác: cập nhật **Nameservers** sang Hostinger (`ns1.dns-parking.com`, `ns2.dns-parking.com` hoặc nameserver hPanel cung cấp), hoặc thêm bản ghi **A record** trỏ về IP hosting.

## Bước 2 — Tạo Node.js App trong hPanel

1. Đăng nhập **hPanel** → chọn website → **Advanced → Node.js**.
2. Bấm **Create Application**:
   - **Node.js version**: 20.x (hoặc mới nhất có sẵn)
   - **Application mode**: Production
   - **Application root**: ví dụ `domains/hathanhagri.vn/agri` (thư mục chứa code)
   - **Application URL**: chọn domain `hathanhagri.vn`
   - **Application startup file**: `server.js`
3. Bấm **Create**. Hostinger sẽ tạo virtual environment Node riêng cho app.

## Bước 3 — Đưa code lên server

### Cách A — Deploy thủ công qua Git (nhanh, không cần CI/CD)

```bash
# SSH vào Hostinger (lấy thông tin SSH ở hPanel → Advanced → SSH Access)
ssh -p <port> <user>@<host>

cd domains/hathanhagri.vn/agri
git clone https://github.com/lethanhha1984/agri.git .
source ~/nodevenv/domains/hathanhagri.vn/agri/20/bin/activate
npm ci
npm run build
# Trong hPanel → Node.js App → bấm "Restart"
```

### Cách B — Tự động deploy qua GitHub Actions (đã có sẵn `.github/workflows/deploy.yml`)

1. Vào repo GitHub → **Settings → Secrets and variables → Actions** → thêm các secret:
   | Secret | Giá trị |
   |---|---|
   | `HOSTINGER_HOST` | IP hoặc hostname SSH (hPanel → SSH Access) |
   | `HOSTINGER_PORT` | Cổng SSH (thường 65002) |
   | `HOSTINGER_USER` | Username SSH |
   | `HOSTINGER_SSH_KEY` | Private key SSH (tạo cặp key, thêm public key vào hPanel → SSH Access → Manage SSH Keys) |
   | `HOSTINGER_TARGET_DIR` | Đường dẫn tuyệt đối tới Application root, ví dụ `/home/<user>/domains/hathanhagri.vn/agri` |
   | `HOSTINGER_APP_DIR_NAME` | Tên thư mục app dùng trong path `nodevenv`, khớp với Application root đã tạo ở Bước 2 |
2. Mỗi lần `git push` lên nhánh `main`, workflow sẽ: build, lint, rsync code lên Hostinger qua SSH, cài dependency production và build lại trên server, rồi restart app.

## Bước 4 — Cấu hình SSL/HTTPS

1. hPanel → **Security → SSL** → bật **Free SSL** (Let's Encrypt) cho domain. Tự động gia hạn.
2. Sau khi SSL active, vào **Node.js App** → đảm bảo Application URL dùng `https://`.

## Bước 5 — Email doanh nghiệp (@hathanhagri.vn)

1. hPanel → **Emails → Email Accounts** → **Create** → nhập ví dụ `info@hathanhagri.vn`.
2. Cấu hình email client (Outlook/Gmail) theo thông tin IMAP/SMTP hiển thị trong hPanel, hoặc dùng Webmail trực tiếp.

## Lưu ý vận hành

- Đơn hàng/báo giá/liên hệ hiện được lưu vào file JSON tại `.data/` trên server (không commit vào Git). Định kỳ backup thư mục này hoặc nâng cấp sang database/email thật khi cần.
- Sau mỗi lần đổi nội dung sản phẩm (`src/data/products.ts`) hoặc bản dịch (`messages/*.json`), cần `npm run build` lại rồi restart app.
- Kiểm tra log lỗi tại hPanel → Node.js App → **Logs** nếu site không khởi động được.
