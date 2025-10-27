# سكريبت اختبار API - Storefront Backend

Write-Host "=== اختبار API - Storefront Backend ===" -ForegroundColor Green
Write-Host ""

# 1. اختبار السيرفر
Write-Host "1. اختبار السيرفر..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000" -Method GET
    Write-Host "   ✅ السيرفر يعمل: $($response.Content)" -ForegroundColor Green
} catch {
    Write-Host "   ❌ السيرفر لا يعمل!" -ForegroundColor Red
    Write-Host "   تأكد من تشغيل: npm run dev" -ForegroundColor Yellow
    exit
}

# 2. إنشاء مستخدم جديد
Write-Host ""
Write-Host "2. إنشاء مستخدم جديد..." -ForegroundColor Yellow
$userData = @{
    username = "ahmed"
    first_name = "Ahmed"
    last_name = "Ali"
    password_digest = "password123"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/users" -Method POST `
        -ContentType "application/json" `
        -Body $userData
    $user = $response.Content | ConvertFrom-Json
    Write-Host "   ✅ تم إنشاء المستخدم بنجاح!" -ForegroundColor Green
    Write-Host "   المستخدم: $($user.username)" -ForegroundColor Cyan
    Write-Host "   الـ Token: $($user.token.Substring(0, 30))..." -ForegroundColor Cyan
    
    $global:token = $user.token
    $global:userId = $user.id
} catch {
    Write-Host "   ❌ فشل إنشاء المستخدم: $_" -ForegroundColor Red
}

# 3. تسجيل الدخول
Write-Host ""
Write-Host "3. تسجيل الدخول..." -ForegroundColor Yellow
$loginData = @{
    username = "ahmed"
    password = "password123"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/users/authenticate" -Method POST `
        -ContentType "application/json" `
        -Body $loginData
    Write-Host "   ✅ تم تسجيل الدخول بنجاح!" -ForegroundColor Green
} catch {
    Write-Host "   ❌ فشل تسجيل الدخول: $_" -ForegroundColor Red
}

# 4. إنشاء منتج
Write-Host ""
Write-Host "4. إنشاء منتج جديد..." -ForegroundColor Yellow
$productData = @{
    name = "iPhone 15"
    price = 999.99
    category = "Electronics"
} | ConvertTo-Json

try {
    $headers = @{
        "Authorization" = "Bearer $global:token"
    }
    $response = Invoke-WebRequest -Uri "http://localhost:3000/products" -Method POST `
        -ContentType "application/json" `
        -Headers $headers `
        -Body $productData
    $product = $response.Content | ConvertFrom-Json
    Write-Host "   ✅ تم إنشاء المنتج بنجاح!" -ForegroundColor Green
    Write-Host "   المنتج: $($product.name) - السعر: $($product.price)" -ForegroundColor Cyan
    $global:productId = $product.id
} catch {
    Write-Host "   ❌ فشل إنشاء المنتج: $_" -ForegroundColor Red
}

# 5. الحصول على جميع المنتجات
Write-Host ""
Write-Host "5. الحصول على جميع المنتجات..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/products" -Method GET
    $products = $response.Content | ConvertFrom-Json
    Write-Host "   ✅ عدد المنتجات: $($products.Count)" -ForegroundColor Green
} catch {
    Write-Host "   ❌ فشل جلب المنتجات: $_" -ForegroundColor Red
}

# 6. إنشاء طلب
Write-Host ""
Write-Host "6. إنشاء طلب جديد..." -ForegroundColor Yellow
$orderData = @{
    user_id = $global:userId
    status = "active"
} | ConvertTo-Json

try {
    $headers = @{
        "Authorization" = "Bearer $global:token"
    }
    $response = Invoke-WebRequest -Uri "http://localhost:3000/orders" -Method POST `
        -ContentType "application/json" `
        -Headers $headers `
        -Body $orderData
    $order = $response.Content | ConvertFrom-Json
    Write-Host "   ✅ تم إنشاء الطلب بنجاح!" -ForegroundColor Green
    Write-Host "   الطلب: #$($order.id) - الحالة: $($order.status)" -ForegroundColor Cyan
    $global:orderId = $order.id
} catch {
    Write-Host "   ❌ فشل إنشاء الطلب: $_" -ForegroundColor Red
}

# 7. إضافة منتج للطلب
Write-Host ""
Write-Host "7. إضافة منتج للطلب..." -ForegroundColor Yellow
$orderProductData = @{
    order_id = $global:orderId
    product_id = $global:productId
    quantity = 2
} | ConvertTo-Json

try {
    $headers = @{
        "Authorization" = "Bearer $global:token"
    }
    $response = Invoke-WebRequest -Uri "http://localhost:3000/order-products" -Method POST `
        -ContentType "application/json" `
        -Headers $headers `
        -Body $orderProductData
    Write-Host "   ✅ تم إضافة المنتج للطلب بنجاح!" -ForegroundColor Green
} catch {
    Write-Host "   ❌ فشل إضافة المنتج للطلب: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== انتهى الاختبار ===" -ForegroundColor Green
Write-Host ""
Write-Host "لتشغيل الاختبارات التلقائية: npm test" -ForegroundColor Yellow
