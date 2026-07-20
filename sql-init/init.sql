-- ============================================================
-- Inicializacion de bases de datos para el Sistema Consolidado
-- Crea las BDs, tablas PRODUCTO_CONSOLIDADO (con VERSION y
-- Soft Delete), OUTBOX, y las tablas de origen.
-- ============================================================

IF DB_ID('CASTILLONV2')                            IS NULL CREATE DATABASE CASTILLONV2;
IF DB_ID('BD_CASTILLON_VETERINARIA')               IS NULL CREATE DATABASE BD_CASTILLON_VETERINARIA;
IF DB_ID('BD_CONSOLIDADO')                         IS NULL CREATE DATABASE BD_CONSOLIDADO;
GO

-- ------------------------------------------------------------
-- CASTILLONV2.PRODUCTO
-- ------------------------------------------------------------
USE CASTILLONV2;
GO
IF OBJECT_ID('dbo.PRODUCTO','U') IS NULL
BEGIN
  CREATE TABLE dbo.PRODUCTO(
    IDPRODUCTO   INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    IDCATEGORIA  INT NULL,
    NOMPRODUCTO  NVARCHAR(100) NULL,
    DESCRIPCION  NVARCHAR(100) NULL,
    PRECIO       DECIMAL(10,2) NULL,
    MARCA        NVARCHAR(50)  NULL,
    ESTADO       CHAR(1)       NULL
  );
END
GO

-- ------------------------------------------------------------
-- BD_CASTILLON_VETERINARIA.PRODUCTO
-- ------------------------------------------------------------
USE BD_CASTILLON_VETERINARIA;
GO
IF OBJECT_ID('dbo.PRODUCTO','U') IS NULL
BEGIN
  CREATE TABLE dbo.PRODUCTO(
    IDPRODUCTO       INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    IDUNIDAD_MEDIDA  INT NULL,
    IDCATEGORIA      INT NULL,
    NOMPRODUCTO      VARCHAR(100) NOT NULL,
    DESCRIPCION      NVARCHAR(250) NULL,
    PRECIO_UNITARIO  DECIMAL(10,2) NOT NULL,
    STOCK_ACTUAL     INT NULL,
    USUCRE           VARCHAR(30) NULL,
    PCCRE            VARCHAR(30) NULL,
    FECCRE           DATETIME NULL,
    USUMOD           VARCHAR(30) NULL,
    PCMOD            VARCHAR(30) NULL,
    FECMOD           DATETIME NULL,
    ESTADO           CHAR(1) NULL
  );
END
GO

-- ------------------------------------------------------------
-- BD_CONSOLIDADO.PRODUCTO_CONSOLIDADO
-- INCLUYE VERSION (Optimistic Locking) y ESTADO para Soft Delete
-- ------------------------------------------------------------
USE BD_CONSOLIDADO;
GO
IF OBJECT_ID('dbo.PRODUCTO_CONSOLIDADO','U') IS NULL
BEGIN
  CREATE TABLE dbo.PRODUCTO_CONSOLIDADO(
    ID_REGISTRO      INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    ID_PRODUCTO      VARCHAR(30)   NULL,
    NOMPRODUCTO      VARCHAR(100)  NULL,
    DESCRIPCION      VARCHAR(250)  NULL,
    CATEGORIA        VARCHAR(80)   NULL,
    PRECIO_UNITARIO  DECIMAL(10,2) NULL,
    COSTO_UNITARIO   VARCHAR(20)   NULL,
    STOCK_ACTUAL     VARCHAR(20)   NULL,
    ESTADO           VARCHAR(20)   NULL DEFAULT 'A',
    VERSION          INT           NOT NULL DEFAULT 0,
    BD_ORIGEN        NVARCHAR(50)  NULL,
    FECH_CARGA       DATETIME      NULL DEFAULT GETDATE(),
    USUCRE           VARCHAR(30)   NULL,
    PCCRE            VARCHAR(30)   NULL,
    FECCRE           VARCHAR(30)   NULL,
    USUMOD           VARCHAR(30)   NULL,
    PCMOD            VARCHAR(30)   NULL,
    FECMOD           VARCHAR(30)   NULL
  );
END
GO

-- ------------------------------------------------------------
-- BD_CONSOLIDADO.OUTBOX
-- Tabla para mensajeria asincrona (Polling con UPDLOCK/READPAST)
-- ------------------------------------------------------------
IF OBJECT_ID('dbo.OUTBOX','U') IS NULL
BEGIN
  CREATE TABLE dbo.OUTBOX(
    ID_OUTBOX       BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    TABLA_DESTINO   VARCHAR(100)  NOT NULL,
    ID_REGISTRO     INT           NOT NULL,
    OPERACION       VARCHAR(10)   NOT NULL,
    PAYLOAD         VARCHAR(MAX)  NULL,
    ESTADO_SYNC     VARCHAR(20)   NOT NULL DEFAULT 'PENDIENTE',
    INTENTOS        INT           NOT NULL DEFAULT 0,
    BD_DESTINO      VARCHAR(100)  NOT NULL,
    FECHA_CREACION  DATETIME      NOT NULL DEFAULT GETDATE(),
    FECHA_PROCESO   DATETIME      NULL,
    MENSAJE_ERROR   VARCHAR(500)  NULL
  );
  CREATE INDEX IX_OUTBOX_ESTADO ON dbo.OUTBOX(ESTADO_SYNC, FECHA_CREACION)
    INCLUDE (ID_REGISTRO, TABLA_DESTINO, PAYLOAD, BD_DESTINO);
END
GO

-- ------------------------------------------------------------
-- BD_CONSOLIDADO.USUARIO
-- ------------------------------------------------------------
USE BD_CONSOLIDADO;
GO
IF OBJECT_ID('dbo.USUARIO','U') IS NULL
BEGIN
  CREATE TABLE dbo.USUARIO(
    ID_USUARIO     INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    USERNAME       VARCHAR(50)  NOT NULL UNIQUE,
    PASSWORD_HASH  VARCHAR(255) NOT NULL,
    ROL            VARCHAR(20)  NOT NULL DEFAULT 'USER',
    ESTADO         CHAR(1)      NULL DEFAULT 'A'
  );
END
GO
IF NOT EXISTS (SELECT 1 FROM USUARIO WHERE USERNAME='admin')
  INSERT INTO USUARIO (USERNAME, PASSWORD_HASH, ROL)
  VALUES ('admin', '$2a$10$IarQ6uhziQQWLo8gpHse4OcMTb37gjrGo0EPmuHFj7bWA027Fu0Qu', 'ADMIN');
GO
IF NOT EXISTS (SELECT 1 FROM USUARIO WHERE USERNAME='user')
  INSERT INTO USUARIO (USERNAME, PASSWORD_HASH, ROL)
  VALUES ('user', '$2a$10$IarQ6uhziQQWLo8gpHse4OcMTb37gjrGo0EPmuHFj7bWA027Fu0Qu', 'USER');
GO

PRINT 'Bases y tablas listas.';
GO