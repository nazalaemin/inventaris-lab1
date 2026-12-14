"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Membaca dan memvalidasi isi formulir. Mengembalikan null jika tidak valid.
function readForm(formData: FormData) {
  const nama = String(formData.get("nama") || "").trim();
  const lokasi = String(formData.get("lokasi") || "").trim();
  const jumlahText = String(formData.get("jumlah") || "").trim();
  const jumlah = Number(jumlahText);
  const tersedia = formData.get("tersedia") === "on";

  if (!nama || !lokasi || !jumlahText) return null;
  if (!Number.isInteger(jumlah) || jumlah < 0 || jumlah > 1_000_000) return null;

  return { nama, lokasi, jumlah, tersedia };
}

// 1. READ + pencarian berdasarkan nama atau lokasi
export async function getBarang(keyword = "") {
  return await prisma.barang.findMany({
    where: keyword
      ? {
          OR: [
            { nama: { contains: keyword, mode: "insensitive" } },
            { lokasi: { contains: keyword, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

// 2. CREATE
export async function createBarang(formData: FormData) {
  const data = readForm(formData);
  if (!data) return;

  await prisma.barang.create({ data });
  revalidatePath("/");
}

// 3. UPDATE
export async function updateBarang(formData: FormData) {
  const id = Number(formData.get("id"));
  const data = readForm(formData);
  if (!id || !data) return;

  await prisma.barang.update({ where: { id }, data });
  revalidatePath("/");
}

// 4. DELETE
export async function deleteBarang(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.barang.delete({ where: { id } });
  revalidatePath("/");
}
