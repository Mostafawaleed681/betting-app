# تطبيق المراهنات - Betting App

تطبيق موبايل متقدم للمراهنات الرياضية مبني باستخدام React Native و JavaScript.

## ✨ الميزات الرئيسية

- 🔐 **نظام تسجيل دخول آمن** - مصادقة المستخدمين والتسجيل
- 🎯 **واجهة مراهنة سهلة الاستخدام** - واجهة حدسية وسلسة
- 💰 **إدارة المحفظة المالية** - تتبع الرصيد والعمليات
- 🏆 **نظام المكافآت** - مكافآت يومية وعروض خاصة
- 📊 **لوحة التحكم** - إحصائيات وتقارير مفصلة

## 🚀 المتطلبات

- Node.js (v14 أو أحدث)
- npm أو yarn
- React Native CLI
- Firebase Account (اختياري)

## 📥 التثبيت

```bash
# استنساخ المستودع
git clone https://github.com/Mostafawaleed681/betting-app.git
cd betting-app

# تثبيت الاعتماديات
npm install

# تثبيت اعتماديات iOS (macOS فقط)
cd ios && pod install && cd ..

# تشغيل التطبيق
npm run android    # للأندرويد
npm run ios        # لـ iOS
```

## 📁 هيكل المشروع

```
betting-app/
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── BettingScreen.js
│   │   ├── WalletScreen.js
│   │   ├── RewardsScreen.js
│   │   ├── DashboardScreen.js
│   │   └── ProfileScreen.js
│   ├── components/
│   │   ├── BettingCard.js
│   │   ├── WalletCard.js
│   │   └── RewardItem.js
│   ├── services/
│   │   ├── authService.js
│   │   ├── bettingService.js
│   │   ├── walletService.js
│   │   └── rewardsService.js
│   ├── context/
│   │   └── AppContext.js
│   ├── utils/
│   │   ├── validators.js
│   │   └── constants.js
│   └── App.js
├── package.json
├── app.json
└── README.md
```

## 🔧 المكدس التكنولوجي

- **React Native** - تطوير التطبيق
- **Firebase** - المصادقة وقاعدة البيانات
- **Redux** - إدارة الحالة
- **Axios** - طلبات HTTP
- **React Navigation** - الملاحة بين الشاشات

## 📋 الميزات المفصلة

### نظام المصادقة
- تسجيل حساب جديد
- تسجيل دخول آمن
- استرجاع كلمة المرور
- تحقق من البريد الإلكتروني

### واجهة المراهنة
- عرض الأحداث المتاحة
- اختيار الأرجحيات المختلفة
- وضع الرهانات
- تتبع حالة الرهان (رابح/خاسر/معلق)

### إدارة المحفظة
- عرض الرصيد الحالي
- الإيداع والسحب
- سجل المعاملات
- طرق الدفع المختلفة

### نظام المكافآت
- المكافأة اليومية
- مكافآت الإحالة
- نقاط الولاء
- العروض الترويجية

## 🛠️ التكوين

تحتاج إلى تكوين Firebase:

1. إنشاء مشروع على Firebase Console
2. إضافة بيانات المشروع في `src/config/firebase.js`
3. تفعيل Authentication و Firestore

## 📝 ��لترخيص

MIT License - اطلع على ملف LICENSE للمزيد

## 👨‍💻 المطور

Mostafa Waleed

---

**ملاحظة:** هذا التطبيق بغرض تعليمي فقط. تأكد من الامتثال للقوانين المحلية المتعلقة بالمراهنات.
