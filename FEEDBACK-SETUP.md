# راه‌اندازی بازخورد تلگرام (کاربر فقط اپ را می‌بیند)

## مقادیر شما
- Chat ID ادمین: 2108746889
- Bot Token: فقط در Cloudflare Secrets (در GitHub نگذارید)

## مراحل Cloudflare (حدود ۱۰ دقیقه)

1. بروید به https://dash.cloudflare.com و حساب رایگان بسازید
2. Workers & Pages → Create Worker → نام مثلاً `rahnaward-feedback`
3. محتوای فایل `cloudflare-worker-feedback.js` را جای کد پیش‌فرض بگذارید و Deploy
4. Settings → Variables:
   - Secret `BOT_TOKEN` = توکن ربات
   - Secret `ADMIN_CHAT_ID` = 2108746889
   - Secret `ADMIN_KEY` = یک رمز دلخواه برای صفحه ادمین (مثلاً یک پسورد قوی)
5. Settings → KV Namespace Bindings:
   - ایجاد KV به نام مثلاً `rahnaward-fb`
   - Binding variable name باید دقیقاً: `FB`
6. یک‌بار در مرورگر باز کنید:
   `https://NAMEDAR-WORKER.workers.dev/setup-webhook`
   باید ok:true بدهد
7. در تلگرام به ربات /start بزنید

## اتصال به اپ
در `index.html` مقدار زیر را با آدرس Worker خود عوض کنید:
`window.FB_API = "https://NAMEDAR-WORKER.workers.dev";`

## جواب دادن به کاربران
- روی پیام کاربر در تلگرام **Reply** بزنید و متن جواب را بنویسید  
  یا  
- بفرستید: `/reply USERID متن جواب`

کاربر همان جواب را داخل چت اپ می‌بیند (بدون دیدن نام تلگرام).

## امنیت
اگر Token را جایی عمومی فرستاده‌اید، از BotFather توکن را Revoke/Regenerate کنید و Secret جدید را در Cloudflare بگذارید.
