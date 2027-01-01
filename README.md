# Làng Chợ Nổi (giai đoạn 1)

## Đưa lên GitHub
1. Tạo repository mới, chọn **Public**.
2. Add file → Upload files: tải lên mọi file (trừ thư mục `.github`), rồi Commit.
3. Add file → Create new file, đặt tên đúng là `.github/workflows/apk.yml`, dán nội dung file `apk.yml` vào, Commit.

## Chơi trên web
Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
Đợi vài phút, mở link hiện ra, rồi chọn "Thêm vào màn hình chính".

## Lấy file APK (Android)
Tab Actions → Tao APK → lần chạy có dấu xanh → mục Artifacts → tải `LangChoNoi-apk`, giải nén và cài.

Lưu ý: đây là bản APK thử. Mỗi lần build có chữ ký khác, nên muốn cài bản mới phải gỡ bản cũ (mất dữ liệu lưu).
