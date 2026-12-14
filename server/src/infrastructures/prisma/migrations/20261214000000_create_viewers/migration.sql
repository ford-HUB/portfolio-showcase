-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "viewers" (
    "id" SERIAL NOT NULL,
    "fingerprint" CHAR(64) NOT NULL,
    "visits" INTEGER NOT NULL DEFAULT 1,
    "first_seen_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_seen_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "viewers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "viewers_fingerprint_key" ON "viewers"("fingerprint");

-- CreateIndex
CREATE INDEX "viewers_last_seen_at_idx" ON "viewers"("last_seen_at" DESC);

