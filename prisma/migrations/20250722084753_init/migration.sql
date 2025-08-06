-- CreateTable
CREATE TABLE "ServiceRequest" (
    "id" TEXT NOT NULL,
    "service_id" TEXT NOT NULL,
    "industry_id" TEXT NOT NULL,
    "industry_name" TEXT NOT NULL,
    "issue_type" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "contact_name" TEXT NOT NULL,
    "contact_number" TEXT NOT NULL,
    "contact_info" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServiceRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ServiceRequest_service_id_key" ON "ServiceRequest"("service_id");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceRequest_industry_id_key" ON "ServiceRequest"("industry_id");

-- CreateIndex
CREATE INDEX "ServiceRequest_service_id_idx" ON "ServiceRequest"("service_id");
