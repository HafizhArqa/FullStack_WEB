-- CreateTable
CREATE TABLE "products" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "edition_badge" TEXT NOT NULL DEFAULT 'Official Release',
    "description" TEXT NOT NULL,
    "icon" TEXT NOT NULL DEFAULT 'disc',
    "theme_color" TEXT NOT NULL DEFAULT 'cyan',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);
