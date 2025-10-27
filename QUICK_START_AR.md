# دليل البدء السريع - Storefront Backend

## ✅ تم إصلاح جميع الأخطاء!

## 📋 ما يحتاجه جهازك قبل البدء:

### 1. تثبيت البرامج الأساسية:

- **Node.js** - من https://nodejs.org/
- **PostgreSQL** - من https://www.postgresql.org/download/
  - أو استخدم Docker من https://www.docker.com/

## 🚀 خطوات التشغيل:

### الخطوة 1: تثبيت الحزم

```bash
npm install
```

### الخطوة 2: إعداد قاعدة البيانات

**الخيار أ: استخدام Docker (الأسهل)**

```bash
docker-compose up -d
```

**الخيار ب: استخدام PostgreSQL محلي**

```bash
createdb storefront_dev
createdb storefront_test
```

### الخطوة 3: تشغيل migrations

```bash
npx db-migrate up
```

### الخطوة 4: تشغيل السيرفر

**في وضع التطوير (Development):**

```bash
npm run dev
```

**أو في وضع الإنتاج (Production):**

```bash
npm run build
npm start
```

### الخطوة 5: اختبار السيرفر

افتح المتصفح على: `http://localhost:3000`

أو استخدم curl:

```bash
curl http://localhost:3000
```

يجب أن ترى: `"Storefront Backend API"`

## 🧪 تشغيل الاختبارات:

```bash
npm test
```

## 📝 نقاط النهاية المتاحة:

### المستخدمين:

- `POST /users` - إنشاء مستخدم جديد
- `POST /users/authenticate` - تسجيل الدخول
- `GET /users` - الحصول على جميع المستخدمين (محمي)
- `GET /users/:id` - الحصول على مستخدم محدد (محمي)

### المنتجات:

- `GET /products` - الحصول على جميع المنتجات (عام)
- `GET /products/:id` - الحصول على منتج محدد (عام)
- `POST /products` - إنشاء منتج جديد (محمي)
- `PUT /products/:id` - تحديث منتج (محمي)
- `DELETE /products/:id` - حذف منتج (محمي)

### الطلبات:

- `GET /orders` - الحصول على جميع الطلبات (محمي)
- `GET /orders/:id` - الحصول على طلب محدد (محمي)
- `POST /orders` - إنشاء طلب جديد (محمي)

## 🔐 كيفية الحصول على Token:

### 1. إنشاء مستخدم جديد:

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "first_name": "Test",
    "last_name": "User",
    "password_digest": "password123"
  }'
```

ستحصل على token في الرد.

### 2. استخدام الـ Token:

```bash
curl http://localhost:3000/products \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## ✅ ملخص سريع:

1. ✅ npm install
2. ✅ docker-compose up -d (أو صمم PostgreSQL محلياً)
3. ✅ npx db-migrate up
4. ✅ npm run dev
5. ✅ افتح http://localhost:3000

**المشروع جاهز للاستخدام! 🎉**
