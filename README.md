# BOOKERS — Salon Boshqaruv Paneli

**BOOKERS** go‘zallik salonini bronlar, masterlar, xizmatlar va mijozlar orqali boshqarishga mo‘ljallangan zamonaviy admin paneli. Loyihada mehmon ko‘rinishi, login va ro‘yxatdan o‘tish, rol asosida kirish hamda bron qilish oqimi mavjud.

## Asosiy imkoniyatlar

### Mehmon foydalanuvchi

- Dashboard, bronlar, masterlar va xizmatlar sahifalari bilan tanishish.
- “Bron qilish” tugmalarini bosganda login/ro‘yxatdan o‘tish oynasiga yo‘naltirish.
- Ro‘yxatdan o‘tish yoki login tugagach, bron formasi avtomatik ochilishi.
- Tizimdan qaytish uchun mehmon profilidan “Kirish” tugmasidan foydalanish.

### Login va ro‘yxatdan o‘tish

- Admin, Master va Mijoz rollarini tanlash.
- Parolni ko‘rsatish/yashirish.
- Ma’lumotlarni brauzerning `localStorage` xotirasida saqlash.
- `bookers-users` ichida foydalanuvchilar, `bookers-session` ichida esa joriy sessiya saqlanishi.
- Role bo‘yicha login qilingan foydalanuvchi uchun mos sahifani ochish.

### Admin

- Barcha bronlar, masterlar va xizmatlarni boshqarish.
- Dashboard statistikasi: jami, kutilayotgan, tasdiqlangan va bekor qilingan bronlar.
- Bron holatini o‘zgartirish.
- Kerakli bronni o‘chirish.
- Master va holat bo‘yicha bronlarni saralash.
- Sidebar va headerda tizimga kirgan administrator ma’lumotlarini ko‘rsatish.

### Master

- Login qilingandan so‘ng faqat o‘ziga tegishli bronlar sahifasi ochiladi.
- O‘zi bilan bog‘liq bronlarni ko‘rish.
- Bron holatini yangilash.
- Mijoz va boshqa master ma’lumotlari bilan ishlashga ixtiyoriy emas.

### Mijoz

- O‘z bronlarini ko‘rish.
- Xizmatlar va masterlar sahifasi bilan tanishish.
- Yangi bron qo‘shish.
- Boshqa mijoz yoki master bronlarini ko‘ra olmaydi.

## Sahifalar

- **Dashboard** — umumiy statistika, bronlar jadvali/kartalari va tezkor qidiruv.
- **Bronlar** — bronlarni holat va master bo‘yicha filtrlash, statusni o‘zgartirish.
- **Masterlar** — masterlar ro‘yxati, mutaxassislik, reyting, tajriba, ish holati va telefon.
- **Xizmatlar** — toifalar, narxlar, davomiylik va tavsiflar.
- **Login/Register** — role tanlash, akkaunt yaratish va tizimga kirish.

## Bronlardan foydalanish oqimi

1. Mehmon “Bron qilish” tugmalaridan birini bosadi.
2. Tizim login/ro‘yxatdan o‘tish sahifasini ochadi.
3. Foydalanuvchi Admin, Master yoki Mijoz sifatida kiradi/yangi akkaunt yaratadi.
4. Muvaffaqiyatli autentifikatsiyadan keyin bron qo‘shish modal oynasi ochiladi.
5. Forma maydonlari to‘ldiriladi va bron qo‘shiladi.

> Eslatma: Bu loyihaning joriy versiyasida autentifikatsiya va ma’lumotlar brauzerning `localStorage` xotirasida saqlanadi. Backend va real serverdagi login qismi keyingi bosqichda ulanishi mumkin.

## Texnologiyalar

- **React 19** — UI komponentlari.
- **TypeScript** — type-safe dasturlash.
- **Vite** — dev server va build tooling.
- **Tailwind CSS 4** — responsive dizayn va utility classlar.
- **Lucide React** — interfeys ikonkalar.
- **React Hook Form** — forma holatini boshqarish.
- **Zod** va **@hookform/resolvers** — forma validatsiyasi.

## Loyihani ishga tushirish

```bash
npm install
npm run dev
```

Loyiha odatda quyidagi manzilda ochiladi:

```text
http://localhost:5173
```

## Build qilish

```bash
npm run build
```

Production fayllari `dist/` papkasida hosil bo‘ladi.

## Lint tekshirish

```bash
npm run lint
```

## Asosiy papkalar

```text
src/
├── App.tsx
├── main.tsx
├── index.css
└── components/
    ├── AuthPage.tsx
    ├── Header.tsx
    ├── Sidebar.tsx
    ├── Dashboard.tsx
    ├── BookingsPage.tsx
    ├── MastersPage.tsx
    ├── ServicesPage.tsx
    ├── AddBookingModal.tsx
    └── dashboard/
        ├── services/
        └── types/
```

## Repository

- GitHub: https://github.com/gafurovna4-create/booker