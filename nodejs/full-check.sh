#!/bin/bash

echo "=========================================="
echo "  فحص شامل لموقع EcoVent SA"
echo "=========================================="
echo ""

# 1. فحص قاعدة البيانات
echo "1. فحص قاعدة البيانات المباشر:"
mysql -h srv579.hstgr.io -P 3306 -u u381164324_ecovent -pfF*8j0X1t u381164324_ecovent_db -e "
SELECT 'Products' as table_name, COUNT(*) as count FROM products WHERE isActive = 1
UNION ALL
SELECT 'Blog Articles', COUNT(*) FROM blog_articles WHERE isPublished = 1;
" 2>/dev/null

echo ""
echo "2. فحص اتصال قاعدة البيانات من Node.js:"
tail -20 console.log | grep -i "database\|connected\|failed"

echo ""
echo "3. اختبار API المنتجات (مع قياس الوقت):"
time curl -s 'https://ecovent-sa.com/api/trpc/products.list?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%7D%7D%7D' > /tmp/products_response.json
PRODUCTS_COUNT=$(cat /tmp/products_response.json | grep -o '"id":[0-9]*' | wc -l)
echo "عدد المنتجات المرجعة: $PRODUCTS_COUNT"

echo ""
echo "4. اختبار API المدونة (مع قياس الوقت):"
time curl -s 'https://ecovent-sa.com/api/trpc/blog.list?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22isPublished%22%3Atrue%7D%7D%7D' > /tmp/blog_response.json
BLOG_COUNT=$(cat /tmp/blog_response.json | grep -o '"id":[0-9]*' | wc -l)
echo "عدد المقالات المرجعة: $BLOG_COUNT"

echo ""
echo "5. فحص صفحة المنتجات (Frontend):"
time curl -s 'https://ecovent-sa.com/products' > /tmp/products_page.html
PAGE_SIZE=$(wc -c < /tmp/products_page.html)
echo "حجم الصفحة: $PAGE_SIZE bytes"
if [ $PAGE_SIZE -lt 1000 ]; then
    echo "تحذير: الصفحة صغيرة جدا - محتمل خطأ 404"
    head -20 /tmp/products_page.html
fi

echo ""
echo "6. فحص الصفحة الرئيسية:"
time curl -s 'https://ecovent-sa.com/' > /tmp/home_page.html
HOME_SIZE=$(wc -c < /tmp/home_page.html)
echo "حجم الصفحة الرئيسية: $HOME_SIZE bytes"

echo ""
echo "7. فحص الأخطاء الأخيرة في console.log:"
tail -50 console.log | grep -i "error\|warn\|failed" | tail -10

echo ""
echo "8. فحص حالة Node.js:"
ps aux | grep "node index.js" | grep -v grep

echo ""
echo "9. فحص ملف index.js (DATABASE_URL):"
head -5 index.js | grep -i database

echo ""
echo "10. فحص دالة getDb:"
sed -n '350,365p' index.js

echo ""
echo "=========================================="
echo "  ملخص النتائج:"
echo "=========================================="
echo "قاعدة البيانات: انظر القسم 1"
echo "API المنتجات: $PRODUCTS_COUNT منتجات"
echo "API المدونة: $BLOG_COUNT مقالات"
echo "صفحة المنتجات: $PAGE_SIZE bytes"
echo ""
echo "للحصول على تفاصيل الاستجابات:"
echo "cat /tmp/products_response.json | python3 -m json.tool | head -50"
echo "cat /tmp/blog_response.json | python3 -m json.tool | head -50"
echo "=========================================="
