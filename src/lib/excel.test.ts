import { describe, expect, it } from 'vitest';
import * as XLSX from 'xlsx';
import { parsePerfumeExcel } from './excel';

function workbook(rows: object[]) {
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, XLSX.utils.json_to_sheet(rows), 'Sheet1');
  return new Blob([XLSX.write(book, { type: 'array', bookType: 'xlsx' })]);
}

describe('parsePerfumeExcel', () => {
  it('maps spreadsheet columns to perfumes', async () => {
    const [perfume] = await parsePerfumeExcel(
      workbook([{ 'Perfume name': ' Oud ', Brand: 'Acme', '2ml': '12', 'Retail pack': 'n/a' }]),
    );
    expect(perfume).toMatchObject({
      name: 'Oud',
      brand: 'Acme',
      price2ml: 12,
      retailPrice: 0,
      bottleImage: '/perfume_data/bottle/Oud.png',
    });
  });

  it('accepts numeric cells where text is expected', async () => {
    const [perfume] = await parsePerfumeExcel(workbook([{ 'Perfume name': 212, Brand: 7 }]));
    expect(perfume).toMatchObject({ name: '212', brand: '7' });
  });
});
