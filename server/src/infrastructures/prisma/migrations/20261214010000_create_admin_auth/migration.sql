-- CreateTable
CREATE TABLE "admin_passcodes" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "salt" CHAR(32) NOT NULL,
    "hash" CHAR(128) NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admin_passcodes_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "admin_passcodes_single_row" CHECK ("id" = 1)
);

-- CreateTable
CREATE TABLE "admin_sessions" (
    "id" SERIAL NOT NULL,
    "token_hash" CHAR(64) NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "admin_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "admin_sessions_token_hash_key" ON "admin_sessions"("token_hash");

-- CreateIndex
CREATE INDEX "admin_sessions_expires_at_idx" ON "admin_sessions"("expires_at");
