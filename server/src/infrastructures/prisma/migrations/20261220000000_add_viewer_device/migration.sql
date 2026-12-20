-- AlterTable
ALTER TABLE "viewers" ADD COLUMN     "user_agent" VARCHAR(512),
ADD COLUMN     "browser" VARCHAR(32),
ADD COLUMN     "os" VARCHAR(32),
ADD COLUMN     "device_type" VARCHAR(16);
