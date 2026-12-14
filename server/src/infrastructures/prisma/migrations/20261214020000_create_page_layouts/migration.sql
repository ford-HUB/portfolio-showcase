-- CreateTable
CREATE TABLE "page_layouts" (
    "slug" VARCHAR(32) NOT NULL,
    "document" JSONB NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "page_layouts_pkey" PRIMARY KEY ("slug")
);
