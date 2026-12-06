import { PrismaClient, Role, ArchiveType, IncomingStatus, OutgoingStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const accounts = [
    { name: "Administrator", email: process.env.SEED_ADMIN_EMAIL ?? "admin@earsip.local", password: process.env.SEED_ADMIN_PASSWORD ?? "Admin123!", role: Role.ADMIN },
    { name: "Staf Arsip", email: process.env.SEED_STAF_EMAIL ?? "staf@earsip.local", password: process.env.SEED_STAF_PASSWORD ?? "Staf123!", role: Role.STAF },
    { name: "Pimpinan", email: process.env.SEED_PIMPINAN_EMAIL ?? "pimpinan@earsip.local", password: process.env.SEED_PIMPINAN_PASSWORD ?? "Pimpinan123!", role: Role.PIMPINAN }
  ];
  const users = {} as Record<Role, { id: string }>;
  for (const account of accounts) {
    const passwordHash = await bcrypt.hash(account.password, 12);
    users[account.role] = await prisma.user.upsert({
      where: { email: account.email },
      update: { name: account.name, role: account.role, passwordHash, isActive: true, deletedAt: null },
      create: { name: account.name, email: account.email, role: account.role, passwordHash }
    });
  }

  const root = await prisma.category.upsert({ where: { code: "UM" }, update: { name: "Umum", deletedAt: null }, create: { name: "Umum", code: "UM", description: "Kategori surat dan dokumen umum" } });
  const correspondence = await prisma.category.upsert({ where: { code: "UM-SURAT" }, update: { name: "Persuratan", parentId: root.id, deletedAt: null }, create: { name: "Persuratan", code: "UM-SURAT", parentId: root.id } });
  const finance = await prisma.category.upsert({ where: { code: "KEU" }, update: { name: "Keuangan", deletedAt: null }, create: { name: "Keuangan", code: "KEU", description: "Dokumen dan korespondensi keuangan" } });

  const existingArchive = await prisma.archive.findFirst({ where: { title: "Contoh Arsip Surat Masuk", deletedAt: null } });
  const archive = existingArchive ?? await prisma.archive.create({ data: {
    title: "Contoh Arsip Surat Masuk", description: "Contoh data awal untuk pengembangan.", type: ArchiveType.SURAT_MASUK,
    categoryId: correspondence.id, createdById: users[Role.STAF].id, tags: ["contoh", "surat-masuk"]
  } });
  await prisma.suratMasuk.upsert({
    where: { agendaNumber: "AG-2026-0001" },
    update: { subject: "Undangan rapat koordinasi", deletedAt: null },
    create: { agendaNumber: "AG-2026-0001", letterNumber: "005/UND/VI/2026", sender: "Sekretariat Daerah", subject: "Undangan rapat koordinasi", summary: "Contoh surat masuk untuk tahap pengembangan.", receivedAt: new Date("2026-06-01T09:00:00.000Z"), status: IncomingStatus.DITERIMA, archiveId: archive.id, createdById: users[Role.STAF].id }
  });

  const template = await prisma.template.upsert({ where: { id: "seed-template-surat-resmi" }, update: {}, create: {
    id: "seed-template-surat-resmi", name: "Surat Resmi", description: "Template awal dengan variabel surat.",
    content: "Nomor: {{nomor}}\nTanggal: {{tanggal}}\nPerihal: {{perihal}}\n\nKepada {{penerima}},\n\n{{isi}}"
  } });
  await prisma.suratKeluar.upsert({
    where: { letterNumber: "001/UM/VI/2026" },
    update: { subject: "Pemberitahuan kegiatan", deletedAt: null },
    create: { letterNumber: "001/UM/VI/2026", recipient: "Mitra Kerja", subject: "Pemberitahuan kegiatan", body: "Contoh surat keluar untuk tahap pengembangan.", status: OutgoingStatus.DRAFT, templateId: template.id, createdById: users[Role.STAF].id }
  });

  const existingFinance = await prisma.archive.findFirst({ where: { title: "Contoh Arsip Dokumen Keuangan", deletedAt: null } });
  if (!existingFinance) await prisma.archive.create({ data: { title: "Contoh Arsip Dokumen Keuangan", description: "Contoh klasifikasi arsip.", type: ArchiveType.DOKUMEN, categoryId: finance.id, createdById: users[Role.ADMIN].id, tags: ["contoh", "keuangan"] } });
  console.info("Seed selesai: 3 pengguna, kategori, template, surat contoh, dan arsip.");
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => { await prisma.$disconnect(); });
