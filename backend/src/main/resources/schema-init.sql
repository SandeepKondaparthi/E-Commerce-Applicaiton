-- OneStore Database Initialization Script
-- Run this if createDatabaseIfNotExist does not work, or for a clean setup.

CREATE DATABASE IF NOT EXISTS onestore_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE onestore_db;

-- Tables will be auto-created by Hibernate (ddl-auto=update) in Phase 3.
-- This script only ensures the database exists.
