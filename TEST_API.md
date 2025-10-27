# دليل اختبار API - Storefront Backend

## 🚀 تشغيل السيرفر أولاً:

```bash
npm run dev
```

ثم افتح terminal جديد لتنفيذ أوامر الاختبار.

## 📝 أوامر اختبار API:

### 1. اختبار السيرفر الأساسي

```bash
curl http://localhost:3000
```

**المتوقع:** `"Storefront Backend API"`

---

### 2. إنشاء مستخدم جديد

```bash
curl -X POST http://localhost:3000/users `
  -H "Content-Type: application/json" `
  -d "{\"username\":\"testuser\",\"first_name\":\"Test\",\"last_name\":\"User\",\"password_digest\":\"password123\"}"
```

**المتوقع:**

```json
{
  "id": 1,
  "username": "testuser",
  "first_name": "Test",
  "last_name": "User",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**احفظ الـ token** لاستخدامه في الخطوات التالية!

---

### 3. تسجيل الدخول

```bash
curl -X POST http://localhost:3000/users/authenticate `
  -H "Content-Type: application/json" `
  -d "{\"username\":\"testuser\",\"password\":\"password123\"}"
```

**المتوقع:** يعيد token جديد

---

### 4. الحصول على جميع المنتجات (عام - بدون authentication)

```bash
curl http://localhost:3000/products
```

**المتوقع:** `[]` (قائمة فارغة في البداية)

---

### 5. إنشاء منتج جديد (يحتاج token)

استبدل `YOUR_TOKEN_HERE` بالـ token الذي حصلت عليه:

```bash
curl -X POST http://localhost:3000/products `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer YOUR_TOKEN_HERE" `
  -d "{\"name\":\"iPhone 15\",\"price\":999.99,\"category\":\"Electronics\"}"
```

**المتوقع:**

```json
{
  "id": 1,
  "name": "iPhone 15",
  "price": "999.99",
  "category": "Electronics"
}
```

---

### 6. الحصول على منتج محدد

```bash
curl http://localhost:3000/products/1
```

**المتوقع:** تفاصيل المنتج

---

### 7. إنشاء طلب جديد (يحتاج token)

```bash
curl -X POST http://localhost:3000/orders `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer YOUR_TOKEN_HERE" `
  -d "{\"user_id\":1,\"status\":\"active\"}"
```

**المتوقع:**

```json
{
  "id": 1,
  "user_id": 1,
  "status": "active",
  "created_at": "...",
  "updated_at": "..."
}
```

---

### 8. الحصول على جميع الطلبات (محمي)

```bash
curl http://localhost:3000/orders `
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### 9. إضافة منتج للطلب

```bash
curl -X POST http://localhost:3000/order-products `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer YOUR_TOKEN_HERE" `
  -d "{\"order_id\":1,\"product_id\":1,\"quantity\":2}"
```

---

## 🧪 تشغيل الاختبارات التلقائية:

```bash
npm test
```

هذا سيختبر:

- ✅ جميع الـ Models (Create, Read, Update, Delete)
- ✅ جميع الـ API Endpoints
- ✅ Authentication
- ✅ Error handling

---

## 📊 أمثلة سريعة باستخدام PowerShell:

### مثال كامل: من الصفر

```powershell
# 1. إنشاء مستخدم والحصول على token
$response = curl -X POST http://localhost:3000/users `
  -H "Content-Type: application/json" `
  -d '{\"username\":\"admin\",\"first_name\":\"Admin\",\"last_name\":\"User\",\"password_digest\":\"admin123\"}'

# 2. استخراج الـ token (يحتاج parsing JSON)
$token = "YOUR_TOKEN_HERE"

# 3. إنشاء منتج
curl -X POST http://localhost:3000/products `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer $token" `
  -d "{\"name\":\"Laptop\",\"price\":1299.99,\"category\":\"Electronics\"}"
```

---

## 🔧 استكشاف الأخطاء:

### إذا كان السيرفر لا يعمل:

```bash
# تحقق من أن السيرفر يعمل
curl http://localhost:3000

# إذا لم يعمل، شغل السيرفر:
npm run dev
```

### إذا كانت قاعدة البيانات لا تعمل:

```bash
# تحقق من Docker
docker ps

# أو أعد تشغيل Docker
docker-compose restart

# تشغيل migrations
npx db-migrate up
```

### إذا واجهت أخطاء في الاختبارات:

```bash
# تأكد من أن قاعدة البيانات موجودة
npx db-migrate up

# شغل الاختبارات
npm test
```

---

## ✅ قائمة مرجعية:

- [ ] السيرفر يعمل على localhost:3000
- [ ] قاعدة البيانات تعمل
- [ ] تم تشغيل migrations
- [ ] يمكن إنشاء مستخدم جديد
- [ ] يمكن الحصول على token
- [ ] يمكن استخدام token للوصول المحمي
- [ ] يمكن إنشاء منتج
- [ ] يمكن إنشاء طلب
- [ ] يمكن إضافة منتجات للطلب
- [ ] جميع الاختبارات تعمل ✅
