# Lurnova — Google + PostgreSQL

هذه النسخة تستخدم Firebase Authentication لتسجيل الدخول، ثم تنشئ جلسة آمنة على Backend/PostgreSQL. زر Google يعمل عبر Firebase Popup ثم يرسل Firebase ID token إلى Backend لإنشاء جلسة PostgreSQL.

إذا ظهرت رسالة Google `redirect_uri_mismatch`، راجع `GOOGLE_LOGIN_SETUP.md` واضبط Firebase Auth handler في Google Cloud.

## التشغيل

1. من مجلد المشروع: `npm install`
2. من مجلد `server`: انسخ `.env.example` إلى `.env` وضع بيانات PostgreSQL و`JWT_SECRET`.
3. من جذر المشروع شغّل `npm run dev`؛ هذا الأمر يشغّل Backend والواجهة معًا.
   ويمكنك بدلًا منه تشغيل Backend والواجهة كل واحد في نافذة منفصلة.

> يجب أن يكون Backend شغالًا على `http://localhost:5000` لأن الكورسات والبيانات والجلسة تعتمد عليه.

## Google Login

- فعّل Google في Firebase Console → Authentication → Sign-in method → Google.
- أضف `localhost` إلى Authorized domains في Firebase Authentication.
- لا تحتاج إلى إدخال Google Client Secret في الواجهة.
- زر Google يفتح نافذة Google، ثم يرسل Firebase ID token إلى `/api/auth/firebase` لإنشاء جلسة PostgreSQL.

## فحص سريع

افتح `http://localhost:5000/api/health`. إذا ظهر JSON فيه `ok: true` فـ Backend يعمل. ثم افتح `http://localhost:5173/login`.

## ملاحظة

المسار القديم `/api/auth/google/callback` موجود للتوافق، لكن تسجيل الدخول من واجهة Login لم يعد يعتمد عليه.
