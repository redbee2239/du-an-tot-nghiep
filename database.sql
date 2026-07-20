-- ============================================================
-- Music Streaming Database - SQL Server
-- ============================================================

CREATE DATABASE nhacso;
GO
USE nhacso;
GO

-- Drop existing tables
IF OBJECT_ID('payments', 'U') IS NOT NULL DROP TABLE payments;
IF OBJECT_ID('memberships', 'U') IS NOT NULL DROP TABLE memberships;
IF OBJECT_ID('premium_plans', 'U') IS NOT NULL DROP TABLE premium_plans;
IF OBJECT_ID('history', 'U') IS NOT NULL DROP TABLE history;
IF OBJECT_ID('favorites', 'U') IS NOT NULL DROP TABLE favorites;
IF OBJECT_ID('playlist_songs', 'U') IS NOT NULL DROP TABLE playlist_songs;
IF OBJECT_ID('playlists', 'U') IS NOT NULL DROP TABLE playlists;
IF OBJECT_ID('songs', 'U') IS NOT NULL DROP TABLE songs;
IF OBJECT_ID('genres', 'U') IS NOT NULL DROP TABLE genres;
IF OBJECT_ID('albums', 'U') IS NOT NULL DROP TABLE albums;
IF OBJECT_ID('artists', 'U') IS NOT NULL DROP TABLE artists;
IF OBJECT_ID('user_roles', 'U') IS NOT NULL DROP TABLE user_roles;
IF OBJECT_ID('users', 'U') IS NOT NULL DROP TABLE users;
IF OBJECT_ID('roles', 'U') IS NOT NULL DROP TABLE roles;
GO

-- ===================== ROLES =====================
CREATE TABLE roles (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(50) NOT NULL UNIQUE,
    description NVARCHAR(255),
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE()
);

INSERT INTO roles (name, description) VALUES
('ROLE_USER', 'Regular user'),
('ROLE_ADMIN', 'Administrator');

-- ===================== USERS =====================
CREATE TABLE users (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    username NVARCHAR(50) NOT NULL UNIQUE,
    email NVARCHAR(100) NOT NULL UNIQUE,
    password_hash NVARCHAR(255) NOT NULL,
    full_name NVARCHAR(100),
    avatar NVARCHAR(500),
    is_active BIT DEFAULT 1,
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE()
);

-- ===================== USER_ROLES =====================
CREATE TABLE user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);

-- ===================== ARTISTS =====================
CREATE TABLE artists (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    avatar NVARCHAR(500),
    bio NVARCHAR(MAX),
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE()
);

-- ===================== ALBUMS =====================
CREATE TABLE albums (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(200) NOT NULL,
    cover_image NVARCHAR(500),
    artist_id BIGINT NOT NULL,
    release_date DATE,
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE(),
    FOREIGN KEY (artist_id) REFERENCES artists(id) ON DELETE CASCADE
);

-- ===================== GENRES =====================
CREATE TABLE genres (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL UNIQUE,
    description NVARCHAR(255),
    created_at DATETIME2 DEFAULT GETDATE()
);

-- ===================== SONGS =====================
CREATE TABLE songs (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    title NVARCHAR(200) NOT NULL,
    file_url NVARCHAR(500) NOT NULL,
    cover_image NVARCHAR(500),
    duration INT,
    listen_count BIGINT DEFAULT 0,
    album_id BIGINT,
    artist_id BIGINT NOT NULL,
    genre_id BIGINT,
    is_active BIT DEFAULT 1,
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE(),
    FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE SET NULL,
    FOREIGN KEY (artist_id) REFERENCES artists(id) ON DELETE NO ACTION,
    FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE SET NULL
);

-- ===================== PLAYLISTS =====================
CREATE TABLE playlists (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(200) NOT NULL,
    description NVARCHAR(500),
    cover_image NVARCHAR(500),
    user_id BIGINT NOT NULL,
    is_public BIT DEFAULT 1,
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE(),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ===================== PLAYLIST_SONGS =====================
CREATE TABLE playlist_songs (
    playlist_id BIGINT NOT NULL,
    song_id BIGINT NOT NULL,
    position INT DEFAULT 0,
    added_at DATETIME2 DEFAULT GETDATE(),
    PRIMARY KEY (playlist_id, song_id),
    FOREIGN KEY (playlist_id) REFERENCES playlists(id) ON DELETE CASCADE,
    FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
);

-- ===================== FAVORITES =====================
CREATE TABLE favorites (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    song_id BIGINT NOT NULL,
    created_at DATETIME2 DEFAULT GETDATE(),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE,
    CONSTRAINT UQ_favorites UNIQUE (user_id, song_id)
);

-- ===================== HISTORY =====================
CREATE TABLE history (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    song_id BIGINT NOT NULL,
    listened_at DATETIME2 DEFAULT GETDATE(),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
);

CREATE INDEX idx_history_user ON history(user_id, listened_at DESC);

-- ===================== PREMIUM PLANS =====================
CREATE TABLE premium_plans (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    description NVARCHAR(500),
    price DECIMAL(10,2) NOT NULL,
    duration_days INT NOT NULL,
    is_active BIT DEFAULT 1,
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE()
);

-- ===================== MEMBERSHIPS =====================
CREATE TABLE memberships (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    plan_id BIGINT NOT NULL,
    start_date DATETIME2 NOT NULL,
    end_date DATETIME2 NOT NULL,
    is_active BIT DEFAULT 1,
    created_at DATETIME2 DEFAULT GETDATE(),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (plan_id) REFERENCES premium_plans(id) ON DELETE CASCADE
);

CREATE INDEX idx_memberships_user ON memberships(user_id, is_active);

-- ===================== PAYMENTS =====================
CREATE TABLE payments (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    plan_id BIGINT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method NVARCHAR(50) DEFAULT 'VietQR',
    order_id NVARCHAR(100),
    transaction_id NVARCHAR(100),
    qr_code_url NVARCHAR(500),
    bank_account NVARCHAR(100),
    bank_name NVARCHAR(100),
    status NVARCHAR(20) DEFAULT 'PENDING',
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE(),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (plan_id) REFERENCES premium_plans(id) ON DELETE CASCADE
);

CREATE INDEX idx_payments_user ON payments(user_id, created_at DESC);
CREATE INDEX idx_payments_status ON payments(status);

-- ===================== SEED DATA =====================
INSERT INTO premium_plans (name, description, price, duration_days) VALUES
('Basic', 'Basic premium plan', 49000, 30),
('Standard', 'Standard premium plan', 99000, 30),
('Premium', 'Premium plan with all features', 199000, 30);

GO
