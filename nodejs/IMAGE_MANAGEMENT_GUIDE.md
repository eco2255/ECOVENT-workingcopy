## نظام إدارة الصور الديناميكية

### الميزات الجديدة:
✅ **صور ديناميكية**: يمكنك تغيير صور المنتجات والمشاريع والخدمات من الـ hosting بدون تعديل الكود
✅ **API للتحميل**: endpoint لتحميل الصور مباشرة
✅ **تخزين محلي**: الصور تُحفظ محلياً في مجلدات منظمة
✅ **إدارة بسيطة**: أسهل طريقة لإدارة الصور

### البنية:
```
client/public/images/
├── products/      # صور المنتجات
├── projects/      # صور المشاريع
└── services/      # صور الخدمات
```

### API Endpoints:

#### 1. تحميل صورة
```javascript
// استخدام tRPC Client
const uploadImage = trpc.admin.images.upload.useMutation();

uploadImage.mutate({
  file: base64String,        // الصورة بصيغة Base64
  fileName: "product.jpg",   // اسم الملف
  type: "product"            // نوع الصورة (product, project, service)
});
```

**الرد:**
```json
{
  "success": true,
  "imageUrl": "/images/products/uniqueId.jpg"
}
```

#### 2. حذف صورة
```javascript
deleteImage.mutate({
  imageUrl: "/images/products/uniqueId.jpg"
});
```

#### 3. تحديث بيانات المنتج/المشروع بالصورة الجديدة
```javascript
// بعد التحميل الناجح، حدث بيانات المنتج
updateProduct.mutate({
  id: 1,
  imageUrl: "/images/products/uniqueId.jpg"
});
```

### مثال عملي - تحميل صورة منتج:

```typescript
// في صفحة إدارة المنتجات
const handleImageUpload = async (file: File) => {
  // 1. تحويل الملف إلى Base64
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = async () => {
    const base64 = reader.result?.toString().split(',')[1];
    
    // 2. تحميل الصورة
    const { imageUrl } = await uploadImageMutation.mutateAsync({
      file: base64,
      fileName: file.name,
      type: "product"
    });
    
    // 3. تحديث المنتج بالصورة الجديدة
    await updateProductMutation.mutateAsync({
      id: productId,
      imageUrl: imageUrl
    });
  };
};
```

### مثال HTML - فورم تحميل الصور:

```html
<form onSubmit={handleSubmit}>
  <input 
    type="file" 
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files?.[0];
      if (file) handleImageUpload(file);
    }}
  />
  <button type="submit">حمل الصورة وحدث المنتج</button>
</form>
```

### الإجراءات اليدوية (بدون الكود):

#### الطريقة 1: تحميل الصور مباشرة في المجلدات
1. افتح `client/public/images/products/` (أو projects/services/)
2. انسخ الصور الجديدة هناك
3. احصل على المسارات: `/images/products/image-name.jpg`
4. حدث قاعدة البيانات بالمسارات الجديدة

#### الطريقة 2: استخدام SQL لتحديث البيانات
```sql
UPDATE products 
SET imageUrl = '/images/products/new-image.jpg' 
WHERE id = 1;

UPDATE projects 
SET imageUrl = '/images/projects/new-image.jpg' 
WHERE id = 1;
```

#### الطريقة 3: استخدام Admin Panel (قريباً)
سيتم إضافة واجهة تحكم لتحميل وإدارة الصور بسهولة

### نصائح مهمة:
- ✅ الصور تُحفظ بأسماء فريدة عشوائية (nanoid)
- ✅ معدد أنواع الصور: `.jpg`, `.png`, `.webp`, إلخ
- ✅ الصور المحذوفة تُحذف من التخزين تلقائياً
- ✅ جميع الصور متاحة علناً عبر `/images/...`

### تحديث البيانات الثابتة (Static Data):
يمكنك تحديث `client/src/lib/staticData.ts` بالمسارات الجديدة:

```typescript
export const staticProducts = [
  {
    id: 1,
    nameAr: 'مراوح الطرد المركزي',
    imageUrl: '/images/products/centrifugal-fan.jpg',  // ← المسار الجديد
    // ...
  }
];
```

### الملفات ذات الصلة:
- `server/imageManagement.ts` - دالات إدارة الصور
- `server/routers.ts` - API endpoints
- `client/public/images/` - مجلدات التخزين
