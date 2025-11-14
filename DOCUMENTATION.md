# Saints Strokes - Project Dokumentasi

## 📋 Overview
Saints Strokes adalah sebuah **web bengkel modern** yang dibangun dengan **Nuxt.js 4**, **Tailwind CSS**, dan **Pinia** untuk manajemen state. Project ini dirancang dengan fitur-fitur lengkap mulai dari halaman publik hingga admin dashboard.

## 🚀 Status Project
✅ **Server berjalan di**: http://localhost:3000
✅ **Dependencies**: Sudah terinstall
✅ **Tailwind CSS**: Sudah terintegrasi

## 📁 Struktur Project

```
my-project/
├── pages/                          # Route pages (otomatis jadi routing)
│   ├── index.vue                  # Home page
│   ├── about.vue                  # About page
│   ├── services.vue               # Services page
│   ├── gallery.vue                # Gallery page
│   ├── contact.vue                # Contact page
│   ├── booking.vue                # Booking page
│   └── admin/                     # Admin pages
│       ├── login.vue              # Admin login
│       ├── dashboard.vue          # Admin dashboard
│       ├── bookings.vue           # Manage bookings
│       ├── services.vue           # Manage services
│       ├── gallery.vue            # Manage gallery
│       └── testimonials.vue       # Manage testimonials
│
├── components/                    # Reusable components
│   ├── common/
│   │   ├── Header.vue            # Navigation header
│   │   └── Footer.vue            # Footer
│   ├── home/
│   │   ├── Hero.vue              # Hero section
│   │   ├── Services.vue          # Services showcase
│   │   ├── Gallery.vue           # Gallery preview
│   │   └── Testimonials.vue      # Customer testimonials
│   ├── forms/                    # Form components
│   └── ui/                       # UI utility components
│
├── layouts/
│   ├── default.vue               # Main layout (Header + Footer)
│   └── admin.vue                 # Admin layout (Sidebar + Content)
│
├── stores/                       # Pinia stores
│   ├── auth.ts                   # Authentication store
│   └── bookings.ts               # Bookings store
│
├── server/api/                   # Server endpoints (Nitro)
│   ├── auth/
│   │   └── login.post.ts        # Login endpoint
│   └── (akan dikembangkan lebih lanjut)
│
├── utils/
│   └── helpers.ts               # Helper functions
│
├── assets/
│   ├── css/
│   │   └── main.css            # Global styles
│   └── images/                 # Image assets
│
├── nuxt.config.ts              # Nuxt configuration
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
└── app.vue                     # Root component
```

## 🎨 Halaman-Halaman yang Sudah Ada

### Halaman Publik:
1. **Home** (`/`) - Beranda dengan Hero, Services, Gallery, Testimonials
2. **About** (`/about`) - Tentang bengkel, visi & misi
3. **Services** (`/services`) - Daftar layanan dengan harga
4. **Gallery** (`/gallery`) - Galeri pekerjaan
5. **Contact** (`/contact`) - Form kontak dan info bengkel
6. **Booking** (`/booking`) - Form pemesanan layanan

### Admin Pages:
1. **Login** (`/admin/login`) - Halaman login admin
2. **Dashboard** (`/admin/dashboard`) - Dashboard overview
3. **Bookings** (`/admin/bookings`) - Kelola semua booking
4. **Services** (`/admin/services`) - Kelola layanan
5. **Gallery** (`/admin/gallery`) - Kelola galeri foto
6. **Testimonials** (`/admin/testimonials`) - Kelola testimoni

## 🛠️ Tech Stack

- **Frontend**: Vue 3 (Composition API) + TypeScript
- **Framework**: Nuxt 4
- **Styling**: Tailwind CSS v3
- **State Management**: Pinia
- **Backend**: Nitro (Built-in Nuxt server)
- **Package Manager**: NPM

## 📦 Dependencies Utama

```json
{
  "@nuxtjs/tailwindcss": "^6.11.0",
  "@pinia/nuxt": "^0.5.1",
  "nuxt": "^4.2.1",
  "pinia": "^2.1.7",
  "vue": "^3.5.24",
  "vue-router": "^4.6.3"
}
```

## 🚀 Perintah Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build untuk production
npm build

# Preview production build
npm run preview

# Generate static site
npm run generate
```

## 📌 TODO List - Yang Perlu Dikembangkan

### High Priority:
- [ ] Koneksi Database (Supabase / Firebase / MongoDB)
- [ ] API Authentication & Login functionality
- [ ] Tambahkan validasi form (Vee-validate)
- [ ] Integrasi email (nodemailer / sendgrid)
- [ ] Upload foto ke Cloud Storage
- [ ] Middleware untuk protected admin routes

### Medium Priority:
- [ ] Payment gateway integration (Stripe / Midtrans)
- [ ] Booking confirmation email
- [ ] WhatsApp integration untuk notifications
- [ ] Search & filter di gallery
- [ ] User profile page
- [ ] Booking history for users

### Low Priority:
- [ ] Multi-language support (i18n)
- [ ] Dark mode
- [ ] PWA support
- [ ] Analytics integration
- [ ] SEO optimization
- [ ] Blog/News section

## 🔧 Setup Database (Recommended: Supabase)

1. Create Supabase project di https://supabase.com
2. Create tables:
   - `users` - User accounts
   - `services` - Layanan bengkel
   - `bookings` - Booking kendaraan
   - `gallery` - Foto galeri
   - `testimonials` - Review pelanggan

3. Install Supabase client:
```bash
npm install @supabase/supabase-js
```

4. Setup `.env.local`:
```
NUXT_PUBLIC_SUPABASE_URL=your_supabase_url
NUXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## 📧 Important Notes

- Halaman `/admin` masih dummy, perlu implementasi autentikasi
- Form kontak tidak punya backend, perlu integrasi email
- Tidak ada validasi form yang proper, install `@vee-validate/nuxt`
- Semua data sekarang hanya hardcoded

## 🎯 Next Steps Untuk Development

1. Setup database dengan schema
2. Buat API endpoints di `/server/api`
3. Implementasi authentication untuk admin
4. Hubungkan form dengan database
5. Setup payment gateway jika diperlukan
6. Deploy ke Vercel atau Netlify

## 📱 Responsive Design
Project ini sudah fully responsive menggunakan Tailwind CSS grid system (mobile-first approach).

---

**Created**: November 14, 2025
**Project Name**: Saints Strokes Bengkel
**Status**: 🚀 Development
