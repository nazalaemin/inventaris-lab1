# Inventaris Barang Lab (Tugas Terstruktur 5)

Praktikum Web, Modul 5: Next.js + Prisma ORM + Supabase.

## Cara menjalankan

1. Buat proyek di https://supabase.com, lalu ambil connection string (tombol **Connect** > ORMs > Prisma).
2. Salin `.env.example` menjadi `.env`, isi dengan connection string Anda.
3. Jalankan:

```bash
npm install
npx prisma db push
npm run dev
```

4. Buka http://localhost:3000

## Alur kode

- `prisma/schema.prisma`: model `Barang` dengan tipe `Int`, `String`, `Boolean`, `DateTime`.
- `src/lib/prisma.ts`: satu instans Prisma Client (singleton).
- `src/app/actions.ts`: Server Actions untuk Create, Read, Update, Delete, validasi input, dan pencarian `contains`.
- `src/app/page.tsx`: Server Component yang menampilkan formulir, pencarian (`?q=`), dan daftar barang.

Alurnya: formulir dikirim > Server Action memvalidasi > Prisma menulis ke Supabase > `revalidatePath("/")` memperbarui tampilan.
