import * as XLSX from 'xlsx';
import { imagePaths } from './catalog';
import type { Perfume } from './types';

function text(cell: unknown): string {
  return String(cell ?? '').trim();
}

function rowToPerfume(row: Record<string, unknown>): Perfume {
  const name = text(row['Perfume name']) || 'Unknown';
  return {
    name,
    brand: text(row['Brand']) || 'Unknown',
    price2ml: Number(row['2ml']) || 0,
    price6ml: Number(row['6ml']) || 0,
    price8ml: Number(row['8ml']) || 0,
    price30ml: Number(row['30ml']) || 0,
    retailPrice: Number(row['Retail pack']) || 0,
    inspiration: text(row['inspiration']),
    ...imagePaths(name),
  };
}

/** Reads the first sheet of an .xlsx or .xls workbook. */
export async function parsePerfumeExcel(file: Blob): Promise<Perfume[]> {
  const workbook = XLSX.read(await file.arrayBuffer(), { type: 'array' });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  return XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet).map(rowToPerfume);
}
