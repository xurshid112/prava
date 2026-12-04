# PRAVA YANGI — Telegram Mini App

Flutter ilovaning Telegram Mini App ko'rinishi. Uni ishlatish uchun server ham, Python ham kerak emas. Bular 3 ta oddiy fayl, ularni bepul hostingga joylashning o'zi yetadi.

```
index.html      — ilovaning o'zi
questions.json  — savollar bazasi (shu faylni to'ldirasiz)
signs.json      — yo'l belgilari katalogi
```

## Ilovada nimalar bor
- Bosh sahifa, toifa tanlash (A1, A, B, C, D, BE, CE, DE)
- Test rejimi: savollar aralashtiriladi, javob tekshiriladi va izoh ko'rsatiladi
- Imtihon rejimi: 20 ta savol, 25 daqiqa. 3-xatoda imtihon to'xtaydi.
- Xato va sevimli savollarni alohida qayta ishlash
- Yo'l belgilari katalogi: guruhlar bo'yicha filtr, sxematik rasmlar
- Natijalar va oxirgi 15 ta urinish tarixi
- PRO sahifasi (to'lov hali ulanmagan)

Natijalar **Telegram CloudStorage**'da saqlanadi. Shuning uchun foydalanuvchi telefon yoki kompyuterdan kirsa ham ma'lumotlari bir xil bo'ladi.

## 1. Bepul joylash (GitHub Pages)
1. github.com saytida ro'yxatdan o'ting va **New repository** tugmasini bosing. Nomini masalan `prava` deb qo'ying, **Public** holatida qoldiring.
2. **Add file → Upload files** orqali 3 ta faylni yuklang va **Commit** tugmasini bosing.
3. **Settings → Pages → Branch: main → Save** ni tanlang.
4. 1–2 daqiqadan keyin ilova shu manzilda ochiladi: `https://LOGIN.github.io/prava/`

## 2. Telegram'ga ulash
1. @BotFather → `/newbot` orqali bot yarating.
2. @BotFather → `/mybots` → botingiz → **Bot Settings → Menu Button → Configure menu button** bo'limiga kiring va GitHub Pages manzilini yuboring.
3. Botni ochsangiz, pastda ilova tugmasi chiqadi.

Xohlasangiz, `/newapp` buyrug'i orqali `t.me/botingiz/prava` ko'rinishidagi to'g'ridan-to'g'ri havola ham olish mumkin.

## Savol qo'shish
`questions.json` faylini GitHub'da ochib ✏️ tugmasini bosing va savollarni shu formatda qo'shing:
```json
{
  "id": 4,
  "category": "B",
  "topic": "Svetofor",
  "question": "Savol matni?",
  "answers": ["1-javob", "2-javob", "3-javob"],
  "correct": 1,
  "explanation": "Nega aynan shu javob to'g'ri.",
  "demo": false
}
```
- `category`: `ALL` bo'lsa, savol barcha toifalarda chiqadi. Boshqa qiymatlar: `A1`, `A`, `B`, `C`, `D`, `BE`, `CE`, `DE`.
- `correct`: to'g'ri javobning tartib raqami, **0 dan boshlanadi**.
- `id` har bir savolda boshqacha bo'lishi shart.
- Imtihon rejimi tanlangan toifada kamida 20 ta savol bo'lganda yoqiladi.

`questions.json` faylni yangilaganingizdan keyin `index.html` ni o'zgartirish shart emas: ilova bazani har ochilishda shu fayldan oladi. `index.html` ichida faqat zaxira nusxa bor. U faylni kompyuterda to'g'ridan-to'g'ri ochganingizda ishlatiladi.

## Muhim
- Hozirgi 3 ta savol faqat namuna. Har bir savol va izohni amaldagi YHQ bilan tekshiring: https://www.lex.uz/uz/docs/-5953883
- Belgi rasmlari sxematik. Nashrdan oldin ularni rasmiy tasvirlar bilan solishtirib chiqing.
- PRO sahifasi pul yechmaydi. Narx belgilangach, to'lovni ulash mumkin. Buning uchun bot server kerak bo'ladi.
