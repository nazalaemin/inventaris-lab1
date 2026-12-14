import Link from "next/link";
import { createBarang, deleteBarang, getBarang, updateBarang } from "./actions";

const input = "w-full border border-gray-300 rounded p-2 text-sm";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const keyword = typeof q === "string" ? q.trim() : "";
  const items = await getBarang(keyword);

  return (
    <main className="w-full max-w-2xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Inventaris Barang Lab</h1>

      {/* CREATE */}
      <form action={createBarang} className="space-y-3 border rounded p-4">
        <h2 className="font-semibold">Tambah Barang</h2>
        <input name="nama" placeholder="Nama barang" required className={input} />
        <input name="lokasi" placeholder="Lokasi (mis. Lab RPL, Rak A)" required className={input} />
        <input name="jumlah" type="number" min={0} max={1000000} placeholder="Jumlah" required className={input} />
        <label className="flex items-center gap-2 text-sm">
          <input name="tersedia" type="checkbox" defaultChecked /> Tersedia
        </label>
        <button type="submit" className="bg-black text-white px-4 py-2 rounded text-sm">Simpan Barang</button>
      </form>

      {/* PENCARIAN */}
      <form key={keyword} action="/" className="flex gap-2 items-center">
        <input name="q" defaultValue={keyword} placeholder="Cari nama atau lokasi..." className={input} />
        <button type="submit" className="bg-gray-800 text-white px-4 py-2 rounded text-sm">Cari</button>
        {keyword && <Link href="/" className="text-sm underline">Reset</Link>}
      </form>

      {/* READ, UPDATE, DELETE */}
      <section className="space-y-3">
        <h2 className="font-semibold">
          {keyword ? `Hasil pencarian "${keyword}"` : "Daftar Barang"} ({items.length})
        </h2>

        {items.length === 0 && (
          <p className="text-sm text-gray-500">
            {keyword ? "Tidak ada barang yang cocok." : "Belum ada barang di database."}
          </p>
        )}

        {items.map((b) => (
          <div key={b.id} className="border rounded p-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className={`px-2 py-1 rounded ${b.tersedia ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                {b.tersedia ? "Tersedia" : "Tidak tersedia"}
              </span>
              <span className="text-gray-500">
                Ditambahkan {b.createdAt.toLocaleDateString("id-ID", { dateStyle: "medium", timeZone: "Asia/Jakarta" })}
              </span>
            </div>

            <form key={`${b.nama}|${b.lokasi}|${b.jumlah}|${b.tersedia}`} action={updateBarang} className="space-y-2">
              <input type="hidden" name="id" value={b.id} />
              <label className="block text-xs">Nama<input name="nama" defaultValue={b.nama} required className={input} /></label>
              <label className="block text-xs">Lokasi<input name="lokasi" defaultValue={b.lokasi} required className={input} /></label>
              <label className="block text-xs">Jumlah<input name="jumlah" type="number" min={0} max={1000000} defaultValue={b.jumlah} required className={input} /></label>
              <label className="flex items-center gap-2 text-sm">
                <input name="tersedia" type="checkbox" defaultChecked={b.tersedia} /> Tersedia
              </label>
              <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded text-xs">Simpan Perubahan</button>
            </form>

            <form action={deleteBarang}>
              <input type="hidden" name="id" value={b.id} />
              <button type="submit" className="text-red-600 text-xs underline">Hapus Barang</button>
            </form>
          </div>
        ))}
      </section>
    </main>
  );
}
