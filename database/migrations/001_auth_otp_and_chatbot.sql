USE [MultiBranchPOS];
GO

-- 1. Bổ sung Email và thông tin đăng nhập bên thứ 3 (Google) cho bảng Users
ALTER TABLE dbo.Users
ADD Email NVARCHAR(150) NULL,
    AuthProvider NVARCHAR(20) NOT NULL CONSTRAINT DF_Users_AuthProvider DEFAULT (N'LOCAL'),
    GoogleID NVARCHAR(100) NULL;
GO

-- Tạo Filtered Unique Index để cho phép nhiều dòng NULL nhưng Email/GoogleID đã có thì không được trùng
CREATE UNIQUE INDEX UX_Users_Email ON dbo.Users(Email) WHERE Email IS NOT NULL;
CREATE UNIQUE INDEX UX_Users_GoogleID ON dbo.Users(GoogleID) WHERE GoogleID IS NOT NULL;
GO

-- 2. Tạo bảng lưu mã xác nhận OTP (Đăng ký & Quên mật khẩu)
CREATE TABLE dbo.OtpVerifications (
    OtpID INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_OtpVerifications PRIMARY KEY,
    Email NVARCHAR(150) NOT NULL,
    OtpHash NVARCHAR(100) NOT NULL,
    Purpose NVARCHAR(20) NOT NULL, -- 'REGISTER' hoặc 'RESET_PASSWORD'
    ExpiresAt DATETIME2 NOT NULL,
    Attempts INT NOT NULL CONSTRAINT DF_Otp_Attempts DEFAULT (0),
    IsUsed BIT NOT NULL CONSTRAINT DF_Otp_IsUsed DEFAULT (0),
    CreatedAt DATETIME2 NOT NULL CONSTRAINT DF_Otp_CreatedAt DEFAULT (SYSUTCDATETIME()),
    CONSTRAINT CK_Otp_Purpose CHECK (Purpose IN (N'REGISTER', N'RESET_PASSWORD'))
);
GO

CREATE INDEX IX_Otp_Email_Purpose ON dbo.OtpVerifications (Email, Purpose, IsUsed, CreatedAt DESC);
GO

-- 3. Bổ sung thông tin thực đơn để AI Chatbot tư vấn chính xác, không tự bịa thành phần
ALTER TABLE dbo.Products
ADD Description NVARCHAR(500) NULL,
    Ingredients NVARCHAR(500) NULL,
    DietaryTag NVARCHAR(30) NOT NULL CONSTRAINT DF_Products_DietaryTag DEFAULT (N'NONE'), -- 'NONE', 'VEGETARIAN', 'VEGAN'
    SpiceLevel TINYINT NOT NULL CONSTRAINT DF_Products_SpiceLevel DEFAULT (0), -- 0: Không cay -> 3: Rất cay
    Allergens NVARCHAR(255) NULL; -- VD: N'Đậu phộng, Hải sản, Sữa' (NULL = chưa xác minh)
GO