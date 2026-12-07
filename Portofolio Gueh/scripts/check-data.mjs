// Cek integritas data. Jalankan: node scripts/check-data.mjs
import assert from "node:assert/strict";
import { profile } from "../src/data/profile.js";
import { certificates } from "../src/data/certificates.js";
import { projects } from "../src/data/projects.js";

assert.match(profile.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, "email invalid");
assert.match(profile.whatsappIntl, /^62\d{8,}$/, "whatsappIntl harus 62xxx");
assert.notEqual(profile.whatsappIntl[0], "0", "whatsappIntl tak boleh mulai 0");

for (const c of certificates) {
  assert.ok(c.id && c.title && c.issuer, `sertifikat ${c.id}: field wajib kosong`);
  assert.ok(["pdf", "image"].includes(c.type), `sertifikat ${c.id}: type harus pdf|image`);
  assert.ok(c.file?.startsWith("/"), `sertifikat ${c.id}: file harus path absolut dari public/`);
}

for (const p of projects) {
  assert.ok(p.id && p.title && p.description, `proyek ${p.id}: field wajib kosong`);
  assert.ok(Array.isArray(p.tech), `proyek ${p.id}: tech harus array`);
}

console.log(`OK — ${certificates.length} sertifikat, ${projects.length} proyek valid`);
