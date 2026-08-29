# إعداد تسجيل الدخول باستخدام Google — Lurnova

هذه النسخة تستخدم **Google OAuth من الـBackend مباشرة**. بعد نجاح Google يتم إنشاء جلسة HttpOnly في الخادم ثم يتم توجيه المستخدم تلقائيًا حسب الدور:

- المدرس → `/teacher`
- الطالب → `/student`

## 1) Google Cloud Console

من Google Cloud Console → APIs & Services → Credentials → OAuth 2.0 Client IDs، افتح **Web client** المستخدم في `server/.env`.

### Authorized JavaScript origins
أضف:
```text
http://localhost:5173
```

### Authorized redirect URIs
يجب أن يكون موجودًا **بالضبط**:
```text
http://localhost:5000/api/auth/google/callback
```

> عنوان Firebase القديم `https://lurnova-bd661.firebaseapp.com/__/auth/handler` ليس هو مسار تسجيل Google في هذه النسخة. يمكن تركه إذا كانت هناك أجزاء أخرى من مشروع Firebase تحتاجه، لكن زر Google الحالي لا يعتمد عليه.

## 2) server/.env

تأكد أن القيم الأساسية هي:
```text
FRONTEND_URL=http://localhost:5173
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback
```

واستخدم `GOOGLE_CLIENT_ID` و`GOOGLE_CLIENT_SECRET` لنفس Web OAuth Client الموجود في Google Cloud.

## 3) التشغيل

```powershell
npm install
cd server
npm install
cd ..
npm run dev
```

ثم افتح:
```text
http://localhost:5173/login
```

## 4) المسار الصحيح لتسجيل Google

```text
Login
  → Backend /api/auth/google
  → Google
  → /api/auth/google/callback
  → PostgreSQL user + HttpOnly session
  → /teacher أو /student
```

## 5) الكورسات والاختبارات

صفحات المدرس تستخدم طبقة Entity الخاصة بـPostgreSQL، والخادم يفلتر المحتوى حسب المدرس الحالي. بعد الحفظ يتم تحديث القائمة وإعادة تحميلها.

## 6) الصور

رفع الصور يستخدم اسم ملف فريد لكل عملية رفع (`UUID` + timestamp)، لذلك يمكن رفع نفس الصورة أكثر من مرة أو استخدامها في أكثر من مكان بدون الكتابة فوق الملف السابق.
