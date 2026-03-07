# دليل النشر على Vercel

## ✅ متطلبات مسبقة

- حساب على [Vercel](https://vercel.com)
- مستودع GitHub يحتوي على المشروع

## 📋 خطوات النشر

### الطريقة 1: من خلال موقع Vercel (الأسهل)

1. **رفع المشروع على GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **الربط مع Vercel**
   - اذهب إلى https://vercel.com/new
   - سجل الدخول بحسابك
   - انقر على **"Add New Project"**
   - اختر **"Import Git Repository"**
   - اختر مستودع المشروع
   - انقر على **"Deploy"**

3. **تم!** 🎉
   - سيتم نشر المشروع تلقائياً
   - ستحصل على رابط مثل: `https://your-project.vercel.app`

### الطريقة 2: استخدام Vercel CLI

```bash
# 1. تثبيت Vercel CLI
npm install -g vercel

# 2. تسجيل الدخول
vercel login

# 3. رفع المشروع
vercel

# 4. النشر للإنتاج
vercel --prod
```

## ⚙️ إعدادات Vercel التلقائية

الملف `vercel.json` يحتوي على الإعدادات التالية:
- إعادة توجيه جميع المسارات إلى `index.html` (مهم لتطبيقات React ذات الصفحة الواحدة)
- البناء التلقائي باستخدام `npm run build`
- مجلد الإخراج: `dist`

## 🔄 النشر التلقائي

عند الربط مع GitHub:
- أي `push` على فرع `main` → نشر تلقائي على **Production**
- أي `push` على فرع آخر → نشر تلقائي على **Preview**

## 🌐 النطاق المخصص

بعد النشر:
1. اذهب إلى إعدادات المشروع في Vercel
2. اختر **"Domains"**
3. أضف النطاق المخصص الخاص بك

## 📊 الميزات المتاحة على Vercel

- ✅ استضافة مجانية للمشاريع الشخصية
- ✅ شهادة SSL تلقائية
- ✅ CDN عالمي سريع
- ✅ معاينة قبل النشر (Preview Deployments)
- ✅ التراجع عن النشر (Rollback)
- ✅ تحليلات الأداء

## 🐛 حل المشاكل الشائعة

### المشكلة: البناء يفشل
```bash
# جرب البناء محلياً أولاً
npm run build

# تأكد من تثبيت جميع المكتبات
npm install
```

### المشكلة: الصفحة البيضاء بعد النشر
- تأكد من أن المسارات في التطبيق نسبية وليست مطلقة
- تحقق من Console في المتصفح للأخطاء

### المشكلة: الصور لا تظهر
- تأكد من استخدام روابط خارجية للصور أو رفعها مع المشروع

## 📞 الدعم

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Community](https://github.com/vercel/vercel/discussions)
