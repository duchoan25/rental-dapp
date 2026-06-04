# 🏠 Blockchain Rental Platform

## 📌 Giới thiệu

**Blockchain Rental Platform** là hệ thống cho thuê tài sản phi tập trung (Decentralized Rental Platform) được xây dựng trên nền tảng **Ethereum Blockchain**. Hệ thống cho phép chủ sở hữu đăng ký tài sản cho thuê, khách hàng thực hiện giao dịch thuê bằng ETH và toàn bộ quá trình được xử lý tự động thông qua **Smart Contract**.

Khác với các nền tảng cho thuê truyền thống, hệ thống không phụ thuộc vào máy chủ trung gian để quản lý thanh toán. Mọi giao dịch đều được ghi nhận trên Blockchain, đảm bảo tính minh bạch, bảo mật và không thể bị chỉnh sửa trái phép.


# 🎯 Mục tiêu đề tài

* Xây dựng nền tảng cho thuê tài sản dựa trên công nghệ Blockchain.
* Ứng dụng Smart Contract để tự động hóa quy trình thuê và thanh toán.
* Loại bỏ sự phụ thuộc vào bên trung gian.
* Đảm bảo tính minh bạch và an toàn cho các giao dịch.
* Tạo môi trường giao dịch phi tập trung giữa chủ tài sản và khách thuê.


# 🛠 Công nghệ sử dụng

### Blockchain & Smart Contract

* Solidity
* Ethereum Blockchain
* Hardhat
* Ganache

### Frontend

* ReactJS
* Bootstrap
* Ethers.js

### Wallet

* MetaMask


# 🏗 Kiến trúc hệ thống

```text
ReactJS Frontend
        │
        ▼
     Ethers.js
        │
        ▼
     MetaMask
        │
        ▼
 Smart Contract
   (Solidity)
        │
        ▼
 Ethereum Blockchain
      (Ganache)
```


# 👤 Chức năng dành cho chủ tài sản

### Kết nối ví Blockchain

* Kết nối MetaMask.
* Xác thực người dùng thông qua địa chỉ ví Ethereum.

### Quản lý tài sản

* Thêm tài sản mới.
* Cập nhật thông tin tài sản.
* Xem danh sách tài sản đang cho thuê.

### Quản lý doanh thu

* Theo dõi doanh thu từ các giao dịch thuê.
* Xem lịch sử thuê tài sản.
* Rút tiền từ Smart Contract về ví cá nhân.


# 👥 Chức năng dành cho khách thuê

### Kết nối ví MetaMask

* Đăng nhập bằng ví Ethereum.

### Thuê tài sản

* Xem danh sách tài sản khả dụng.
* Xem thông tin chi tiết tài sản.
* Thực hiện thanh toán bằng ETH.

### Trả tài sản

* Trả tài sản sau khi sử dụng.
* Cập nhật trạng thái tài sản trên Blockchain.


# 🔐 Vai trò của Blockchain

Blockchain đóng vai trò trung tâm trong toàn bộ hệ thống:

* Lưu trữ thông tin tài sản.
* Lưu trữ lịch sử thuê.
* Quản lý thanh toán ETH.
* Tự động phân phối doanh thu.
* Đảm bảo dữ liệu không thể bị chỉnh sửa.
* Tăng tính minh bạch cho giao dịch.
* Loại bỏ bên trung gian.

Mọi giao dịch đều được xác thực bởi mạng Blockchain trước khi ghi nhận vào hệ thống.


# 📋 Smart Contract

Smart Contract được phát triển bằng Solidity và triển khai trên mạng Ethereum cục bộ thông qua Ganache.

Các chức năng chính:

* Đăng ký tài sản.
* Thuê tài sản.
* Trả tài sản.
* Theo dõi doanh thu.
* Rút tiền.
* Lưu lịch sử giao dịch.

Smart Contract giúp tự động hóa toàn bộ quy trình mà không cần sự can thiệp của bên thứ ba.


# ✅ Chức năng đã hoàn thành

 ✅ Kết nối MetaMask
 ✅ Đăng ký tài sản
 ✅ Hiển thị danh sách tài sản
 ✅ Thuê tài sản bằng ETH
 ✅ Trả tài sản
 ✅ Quản lý doanh thu
 ✅ Rút tiền từ Smart Contract
 ✅ Lưu lịch sử thuê
 ✅ Dashboard thống kê
 ✅ Tích hợp Ethereum Blockchain
 ✅ Tích hợp ReactJS Frontend


# 📊 Kết quả đạt được

Hệ thống đã xây dựng thành công nền tảng cho thuê tài sản trên Blockchain với các chức năng cốt lõi hoạt động ổn định.

Người dùng có thể:

* Kết nối ví MetaMask.
* Thực hiện giao dịch thuê tài sản bằng ETH.
* Theo dõi lịch sử giao dịch.
* Quản lý doanh thu thông qua Smart Contract.

Toàn bộ dữ liệu được lưu trữ trên Blockchain, giúp tăng tính minh bạch, an toàn và hạn chế gian lận trong quá trình giao dịch.


# 🚀 Hướng phát triển

Trong tương lai, hệ thống có thể được mở rộng với các tính năng:

* Tích hợp IPFS để lưu trữ hình ảnh tài sản.
* Triển khai lên mạng Sepolia Testnet.
* Triển khai trên Ethereum Mainnet.
* Ứng dụng NFT đại diện quyền sở hữu tài sản.
* Xây dựng ứng dụng Mobile.
* Hệ thống đánh giá người dùng.
* Hợp đồng thuê thông minh nâng cao.
* Hỗ trợ nhiều loại tài sản khác nhau.

# 👨‍💻 Tác giả

**Nguyễn Đức Hoàn**
Khoa Công Nghệ Thông Tin
Trường Đại Học Đại Nam


# 📄 Giấy phép

Dự án được phát triển phục vụ mục đích học tập, nghiên cứu và ứng dụng công nghệ Blockchain trong lĩnh vực quản lý tài sản và giao dịch phi tập trung.

## Poster Đề Tài

## 📌 Poster Đề Tài

![Poster](poster.png)
