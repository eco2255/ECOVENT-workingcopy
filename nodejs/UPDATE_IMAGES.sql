-- دليل تحديث الصور في قاعدة البيانات
-- ===================================

-- خطوات سهلة:
-- 1. ضع الصور في المجلدات المناسبة:
--    - client/public/images/products/
--    - client/public/images/projects/
--    - client/public/images/services/

-- 2. استخدم الـ SQL queries التالية لتحديث قاعدة البيانات:

-- ============ تحديث صور المنتجات ============
UPDATE products SET imageUrl = '/images/products/centrifugal-fans.jpg' WHERE id = 1;
UPDATE products SET imageUrl = '/images/products/axial-fans.jpg' WHERE id = 2;
UPDATE products SET imageUrl = '/images/products/air-handling-units.jpg' WHERE id = 3;
UPDATE products SET imageUrl = '/images/products/roof-fans.jpg' WHERE id = 4;
UPDATE products SET imageUrl = '/images/products/smoke-extraction.jpg' WHERE id = 5;
UPDATE products SET imageUrl = '/images/products/air-filters.jpg' WHERE id = 6;

-- ============ تحديث صور المشاريع ============
UPDATE projects SET imageUrl = '/images/projects/dairy-factory.jpg' WHERE id = 1;
UPDATE projects SET imageUrl = '/images/projects/data-center.jpg' WHERE id = 2;
UPDATE projects SET imageUrl = '/images/projects/hospital.jpg' WHERE id = 3;
UPDATE projects SET imageUrl = '/images/projects/petrochemical-plant.jpg' WHERE id = 4;
UPDATE projects SET imageUrl = '/images/projects/shopping-mall.jpg' WHERE id = 5;

-- ============ تحديث صور الخدمات ============
-- (إذا كانت هناك خدمات)
UPDATE services SET imageUrl = '/images/services/service-1.jpg' WHERE id = 1;

-- ============ التحقق من النتائج ============
-- اطبع كل الصور المحدثة:
SELECT id, nameAr, imageUrl FROM products WHERE imageUrl IS NOT NULL;
SELECT id, titleAr, imageUrl FROM projects WHERE imageUrl IS NOT NULL;
SELECT id, titleAr, imageUrl FROM services WHERE imageUrl IS NOT NULL;

-- ============ حذف صور قديمة (اختياري) ============
UPDATE products SET imageUrl = NULL WHERE id IN (1,2,3,4,5,6);
UPDATE projects SET imageUrl = NULL WHERE id IN (1,2,3,4,5);
