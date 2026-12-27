# Hướng dẫn chia sẻ & tự động cập nhật bằng Packwiz + GitHub

## Bước 1: Tạo GitHub repo (chủ pack làm 1 lần)
1. Tạo 1 repository mới trên GitHub (ví dụ: `my-modpack-1.20.1`), để chế độ **Public** để bạn bè không cần đăng nhập khi tự động tải.
2. Cài công cụ **packwiz** (trên Windows có thể tải file `.exe` từ trang releases của Packwiz trên GitHub).

## Bước 2: Khởi tạo Packwiz trong thư mục `minecraft/`
Mở PowerShell tại `d:\minecraft\instance\1.20.1\minecraft` và chạy:
```powershell
packwiz init
```
Chọn:
- Minecraft version: `1.20.1`
- Mod loader: `neoforge` (hoặc `forge` — phiên bản `47.1.106`)

Sau đó để quản lý mod tự động, thêm các mod từ Modrinth/CurseForge bằng `packwiz modrinth add <slug>` (hoặc `packwiz curseforge add <slug>`), rồi chạy:
```powershell
packwiz refresh
```
> Với **FTB Quests** (`config/ftbquests/`) và **KubeJS** (`kubejs/`), chỉ cần giữ chúng trong repo — `packwiz refresh` sẽ tự đưa vào `index.toml`.

## Bước 3: Đẩy lên GitHub
Mở PowerShell tại `d:\minecraft\instance\1.20.1`:
```powershell
git init
git add .
git commit -m "Initial modpack"
git branch -M main
git remote add origin https://github.com/<TEN_GITHUB>/<TEN_REPO>.git
git push -u origin main
```

## Bước 4: Thiết lập tự động cập nhật cho bạn bè (Prism Launcher)
1. Bạn bè tạo instance **Minecraft 1.20.1 (NeoForge 47.1.106)** trong Prism Launcher.
2. Tải file `packwiz-installer-bootstrap.jar` bỏ vào thư mục `minecraft/` của instance đó.
3. Chuột phải vào instance → **Edit** → **Settings** → **Custom commands** → tích **Custom Commands** và điền vào ô **Pre-launch command**:
   ```text
   "$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://raw.githubusercontent.com/<TEN_GITHUB>/<TEN_REPO>/main/minecraft/pack.toml
   ```
4. Xong! Từ giờ mỗi khi bạn bè bấm **Launch**, Prism Launcher sẽ **tự tải đúng mod, quest FTB Quests và script KubeJS mới nhất** trước khi vào game.

## Khi bạn cập nhật modpack
1. Sửa quest / script KubeJS hoặc thêm/bớt mod.
2. Chạy `packwiz refresh` trong thư mục `minecraft/`.
3. Đẩy lên GitHub:
   ```powershell
   git add .
   git commit -m "Cap nhat modpack"
   git push
   ```
4. Bạn bè chỉ cần **mở game lại** là tự đồng bộ!
