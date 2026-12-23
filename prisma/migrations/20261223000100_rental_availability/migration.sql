BEGIN;
ALTER TABLE "Rental" ALTER COLUMN "dueDate" DROP NOT NULL;
CREATE UNIQUE INDEX "Rental_one_active_per_car"
    ON "Rental" ("carId") WHERE "endDate" IS NULL;
COMMIT;
