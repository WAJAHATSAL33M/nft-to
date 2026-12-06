CREATE TABLE IF NOT EXISTS sessions (
 token VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
 expires BIGINT NOT NULL,
 state JSON NOT NULL,
 INDEX idx_expires (expires)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS settings (
 name VARCHAR(100) PRIMARY KEY,
 value JSON NOT NULL
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS schema_migrations (
 version INT PRIMARY KEY,
 applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS accounts (
 id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
 username VARCHAR(64) NOT NULL UNIQUE,
 email VARCHAR(254) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL,
 email_verified_at DATETIME NULL,
 status ENUM('pending','active','suspended') NOT NULL DEFAULT 'pending',
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT IGNORE INTO schema_migrations(version) VALUES (1);

CREATE TABLE IF NOT EXISTS development_account_sessions (token CHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,account_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,expires BIGINT NOT NULL, INDEX idx_dev_expiry(expires), FOREIGN KEY(account_id) REFERENCES accounts(id) ON DELETE CASCADE) ENGINE=InnoDB;
INSERT IGNORE INTO schema_migrations(version) VALUES (2);

CREATE TABLE IF NOT EXISTS signup_email_codes (
 email VARCHAR(254) NOT NULL PRIMARY KEY,
 digest BINARY(32) NULL,
 issued_at BIGINT NOT NULL DEFAULT 0,
 expires_at BIGINT NOT NULL DEFAULT 0,
 attempts INT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS account_contact (
 account_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
 phone VARCHAR(16) CHARACTER SET ascii NOT NULL,
 FOREIGN KEY(account_id) REFERENCES accounts(id) ON DELETE CASCADE
) ENGINE=InnoDB;

INSERT IGNORE INTO schema_migrations(version) VALUES (3);

CREATE TABLE IF NOT EXISTS account_public_uids (
 account_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
 public_uid CHAR(10) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
 FOREIGN KEY(account_id) REFERENCES accounts(id) ON DELETE CASCADE
) ENGINE=InnoDB;

INSERT IGNORE INTO schema_migrations(version) VALUES (4);

CREATE TABLE IF NOT EXISTS account_mission_days (
 account_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
 mission ENUM('login','check-in') NOT NULL,
 mission_day CHAR(10) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
 points SMALLINT UNSIGNED NOT NULL,
 PRIMARY KEY (account_id,mission,mission_day),
 FOREIGN KEY(account_id) REFERENCES accounts(id) ON DELETE CASCADE
) ENGINE=InnoDB;

INSERT IGNORE INTO schema_migrations(version) VALUES (5);
