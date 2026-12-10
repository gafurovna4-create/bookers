# BOOKERS — Salon Bronlarini Boshqarish Paneli

Go‘zallik saloni administratorlari uchun mijozlar bronlarini kuzatish, filtrlash, holatini boshqarish va yangi bron qo‘shish imkonini beruvchi zamonaviy frontend boshqaruv paneli.

## Asosiy imkoniyatlar

- **Dashboard:** Umumiy statistika (Jami, Kutilmoqda, Tasdiqlangan, Bekor qilingan bronlar), tezkor qidiruv va holat bo‘yicha filtrlash.
- **Bronlar boshqaruvi:** Bron holatini o‘zgartirish (`Kutilmoqda`, `Tasdiqlangan`, `Bekor qilingan`), master bo‘yicha saralash, qidirish va bronni o‘chirish.
- **Yangi bron qo‘shish (Modal):** `React Hook Form` va `Zod` yordamida validatsiya qilingan qulay forma.
- **Masterlar va Xizmatlar bo‘limlari:** Mutaxassislar ro‘yxati, bandlik holati, xizmat toifalari, narxlar va har bir master/xizmatga tegishli faol bronlar soni.
- **Bildirishnomalar va Qidiruv:** Header qismida tezkor qidiruv va kutilayotgan bronlar bo‘yicha bildirishnomalar paneli.
- **To‘liq moslashuvchan (Responsive) dizayn:** Desktop va mobil qurilmalar uchun alohida moslashtirilgan jadval va kartalar ko‘rinishi.

## Texnologiyalar va qo‘shimcha kutubxonalar

- **React 19** & **TypeScript** — komponentlar arxitekturasi va qat'iy tiplashtirish uchun.
- **Vite** — tezkor yig‘ish va ishlab chiqish muhiti uchun.
- **Tailwind CSS** — zamonaviy va moslashuvchan stillar uchun.
- **Lucide React** (`lucide-react`) — interfeys ikonkalarini chizish uchun.
- **React Hook Form** (`react-hook-form`) — yangi bron formasining holatini boshqarish uchun.
- **Zod** (`zod`) & **@hookform/resolvers** — forma maydonlarini validatsiya qilish uchun.

## Loyihani o‘rnatish va ishga tushirish

1. **Repository’ni klonlang:**
   ```bash
   git clone [https://github.com/gafurovna4-create/booker.git](https://github.com/gafurovna4-create/booker.git)
   cd booker