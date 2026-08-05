/**
 * Excel → CSV → senadores.json (sin backend).
 *
 * 1. Abrí tu Excel y guardá/exportá como CSV (UTF-8)
 * 2. Reemplazá src/data/senadores.csv
 * 3. Corré: npm run sync-senadores
 *
 * Columnas esperadas: provincia, nombre, email, voto
 * (también acepta Provincia, Nombre, Email, Voto)
 * Votos: "A favor" | "En contra" | "Indeciso" (case-insensitive)
 */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const csvPath = join(root, "src/data/senadores.csv");
const jsonPath = join(root, "src/data/senadores.json");

const VOTOS = new Set(["A favor", "En contra", "Indeciso"]);

function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeVoto(raw) {
  const t = raw.trim().replace(/\s+/g, " ");
  const lower = t.toLowerCase();
  if (lower === "a favor") return "A favor";
  if (lower === "en contra") return "En contra";
  if (lower === "indeciso") return "Indeciso";
  return t;
}

function parseCsv(text) {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    throw new Error("El CSV está vacío o solo tiene encabezado.");
  }

  const headers = splitCsvLine(lines[0]).map((h) =>
    h.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, ""),
  );

  const idx = {
    provincia: headers.findIndex((h) => h === "provincia"),
    nombre: headers.findIndex((h) => h === "nombre"),
    email: headers.findIndex((h) => h === "email"),
    voto: headers.findIndex((h) => h === "voto"),
  };

  for (const [key, i] of Object.entries(idx)) {
    if (i < 0) {
      throw new Error(
        `Falta la columna "${key}". Encabezados: ${headers.join(", ")}`,
      );
    }
  }

  return lines.slice(1).map((line, row) => {
    const cols = splitCsvLine(line);
    const provincia = cols[idx.provincia]?.trim() ?? "";
    const nombre = cols[idx.nombre]?.trim() ?? "";
    const email = cols[idx.email]?.trim().toLowerCase() ?? "";
    const voto = normalizeVoto(cols[idx.voto] ?? "");

    if (!provincia || !nombre || !email || !voto) {
      throw new Error(`Fila ${row + 2} incompleta: ${line}`);
    }
    if (!VOTOS.has(voto)) {
      throw new Error(
        `Fila ${row + 2}: voto inválido "${voto}". Usá: A favor | En contra | Indeciso`,
      );
    }

    return { provincia, nombre, email, voto };
  });
}

/** Split CSV line respecting quoted fields. */
function splitCsvLine(line) {
  const out = [];
  let cur = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if ((c === "," || c === ";") && !inQuotes) {
      out.push(cur);
      cur = "";
    } else {
      cur += c;
    }
  }
  out.push(cur);
  return out;
}

function apellidoFromNombre(nombre) {
  const parts = nombre.trim().split(/\s+/);
  return parts[parts.length - 1] ?? nombre;
}

function main() {
  let existing = [];
  try {
    existing = JSON.parse(readFileSync(jsonPath, "utf8"));
  } catch {
    // first run
  }

  const byEmail = new Map(existing.map((s) => [s.email.toLowerCase(), s]));
  const rows = parseCsv(readFileSync(csvPath, "utf8"));

  const seenEmails = new Set();
  const senadores = rows.map((row, i) => {
    if (seenEmails.has(row.email)) {
      throw new Error(`Email duplicado: ${row.email}`);
    }
    seenEmails.add(row.email);

    const prev = byEmail.get(row.email);
    const apellido = prev?.apellido ?? apellidoFromNombre(row.nombre);
    const id = prev?.id ?? `${slugify(apellido)}-${i}`;

    return {
      id,
      provincia: row.provincia,
      nombre: row.nombre,
      apellido,
      email: row.email,
      voto: row.voto,
      ...(prev?.bloque ? { bloque: prev.bloque } : {}),
      ...(prev?.mandatoInicio ? { mandatoInicio: prev.mandatoInicio } : {}),
      ...(prev?.mandatoFin ? { mandatoFin: prev.mandatoFin } : {}),
      ...(prev?.telefono ? { telefono: prev.telefono } : {}),
      ...(prev?.internos ? { internos: prev.internos } : {}),
      ...(prev?.redes ? { redes: prev.redes } : {}),
    };
  });

  writeFileSync(jsonPath, `${JSON.stringify(senadores, null, 2)}\n`, "utf8");

  const tally = { "A favor": 0, Indeciso: 0, "En contra": 0 };
  for (const s of senadores) tally[s.voto]++;

  console.log(`OK · ${senadores.length} senadores → src/data/senadores.json`);
  console.log(
    `   A favor ${tally["A favor"]} · Indeciso ${tally.Indeciso} · En contra ${tally["En contra"]}`,
  );
}

main();
