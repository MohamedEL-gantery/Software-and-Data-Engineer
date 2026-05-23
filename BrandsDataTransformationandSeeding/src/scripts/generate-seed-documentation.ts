import { SEED_CASES } from "../seed/seed-cases";
import * as XLSX from "xlsx";
import path from "path";
import fs from "fs";

const OUTPUT_PATH = path.resolve(__dirname, "../../docs/seed-data-cases.xlsx");

function generateSeedDocumentation(): void {
  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  const rows = SEED_CASES.map((seedCase) => ({
    "Case ID": seedCase.caseId,
    "Case Name": seedCase.caseName,
    Description: seedCase.description,
    Differentiator: seedCase.differentiator,
    "Brand Name": seedCase.data.brandName,
    "Year Founded": seedCase.data.yearFounded,
    Headquarters: seedCase.data.headquarters,
    "Number of Locations": seedCase.data.numberOfLocations,
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet["!cols"] = [
    { wch: 8 },
    { wch: 28 },
    { wch: 42 },
    { wch: 48 },
    { wch: 50 },
    { wch: 14 },
    { wch: 28 },
    { wch: 20 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Seed Cases");
  XLSX.writeFile(workbook, OUTPUT_PATH);
}

generateSeedDocumentation();
