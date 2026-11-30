/**
 * Generates a valid minimal PDF 1.4 prototype attachment on demand so PDF links
 * download a real, inspectable sample PDF file clearly marked as a configurable
 * CMS prototype document (no fabricated official government directives).
 */

export interface PrototypePdfPayload {
  fileName: string;
  referenceNumber: string;
  title: string;
  category: string;
  announcementDate: string;
  expiryDate?: string;
  issuingOffice: string;
  summary: string;
}

function escapePdfText(input: string): string {
  // Normalize non-ASCII characters to safe ASCII fallback for Helvetica Type1 PDF stream
  const asciiSafe = input
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return asciiSafe.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function buildPrototypePdfBlob(payload: PrototypePdfPayload): Blob {
  const lines: Array<{ text: string; size: number; bold?: boolean; gap?: number }> = [
    {
      text: 'TELANGANA STATE URDU ACADEMY - DIGITAL PORTAL PROTOTYPE',
      size: 13,
      bold: true,
      gap: 22,
    },
    {
      text: '[PROTOTYPE SAMPLE ATTACHMENT - NOT AN OFFICIAL GOVERNMENT NOTIFICATION]',
      size: 10,
      bold: true,
      gap: 24,
    },
    { text: `Reference No.: ${payload.referenceNumber}`, size: 10, gap: 16 },
    { text: `Category: ${payload.category}`, size: 10, gap: 16 },
    { text: `Issuing Wing: ${payload.issuingOffice}`, size: 10, gap: 16 },
    { text: `Announcement Date: ${payload.announcementDate}`, size: 10, gap: 16 },
    {
      text: `Valid Until: ${payload.expiryDate ?? 'Until Further Notice [Configurable]'}`,
      size: 10,
      gap: 24,
    },
    { text: 'Subject / Notice Title:', size: 10, bold: true, gap: 16 },
    ...wrapLines(payload.title, 76).map((line) => ({ text: line, size: 11, gap: 15 })),
    { text: '', size: 10, gap: 10 },
    { text: 'Notice Summary (Prototype Sample):', size: 10, bold: true, gap: 16 },
    ...wrapLines(payload.summary, 80).map((line) => ({ text: line, size: 10, gap: 14 })),
    { text: '', size: 10, gap: 16 },
    {
      text: 'CMS Integration Note: In production, authorized PDF circulars are served from',
      size: 9,
      gap: 13,
    },
    {
      text: 'the Spring Boot Media Service (/api/media) after editorial workflow approval.',
      size: 9,
      gap: 13,
    },
    { text: `File Identifier: ${payload.fileName}`, size: 9, gap: 14 },
  ];

  let y = 760;
  const contentOps: string[] = [];
  contentOps.push('0.08 0.33 0.18 rg');
  contentOps.push('50 792 495 3 re f');
  contentOps.push('0 0 0 rg');

  for (const line of lines) {
    if (line.text) {
      const fontKey = line.bold ? '/F2' : '/F1';
      contentOps.push(`BT ${fontKey} ${line.size} Tf 50 ${y} Td (${escapePdfText(line.text)}) Tj ET`);
    }
    y -= line.gap ?? 15;
    if (y < 60) break;
  }

  const streamContent = contentOps.join('\n');
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent).length;

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytes} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerPrototypePdfDownload(payload: PrototypePdfPayload): void {
  const blob = buildPrototypePdfBlob(payload);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = payload.fileName;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export interface PublicationPdfPayload {
  fileName: string;
  catalogNumber: string;
  title: string;
  author: string;
  publisher: string;
  publicationYear: number;
  category: string;
  bookLanguage: string;
  pagesCount: number;
  summary: string;
}

export function buildPublicationPrototypePdfBlob(payload: PublicationPdfPayload): Blob {
  const lines: Array<{ text: string; size: number; bold?: boolean; gap?: number }> = [
    {
      text: 'TELANGANA STATE URDU ACADEMY - PUBLICATIONS CATALOGUE',
      size: 13,
      bold: true,
      gap: 22,
    },
    {
      text: '[AUTHORIZED DIGITAL EXCERPT PROTOTYPE - NON-COMMERCIAL READING COPY]',
      size: 9.5,
      bold: true,
      gap: 24,
    },
    { text: `Catalog / Reference No.: ${payload.catalogNumber}`, size: 10, gap: 16 },
    { text: `Category: ${payload.category}`, size: 10, gap: 16 },
    { text: `Author / Editor: ${payload.author}`, size: 10, gap: 16 },
    { text: `Publisher: ${payload.publisher}`, size: 10, gap: 16 },
    {
      text: `Publication Year: ${payload.publicationYear}   |   Language: ${payload.bookLanguage}   |   Pages: ${payload.pagesCount}`,
      size: 10,
      gap: 24,
    },
    { text: 'Publication Title (Configurable Sample Record):', size: 10, bold: true, gap: 16 },
    ...wrapLines(payload.title, 76).map((line) => ({ text: line, size: 11, gap: 15 })),
    { text: '', size: 10, gap: 10 },
    { text: 'Catalogue Synopsis:', size: 10, bold: true, gap: 16 },
    ...wrapLines(payload.summary, 80).map((line) => ({ text: line, size: 10, gap: 14 })),
    { text: '', size: 10, gap: 16 },
    {
      text: 'Distribution & Access Policy: Provided strictly for non-commercial scholarly reading',
      size: 9,
      gap: 13,
    },
    {
      text: 'and reference. In production, authorized PDF editions are served from /api/media.',
      size: 9,
      gap: 13,
    },
    { text: `File Identifier: ${payload.fileName}`, size: 9, gap: 14 },
  ];

  let y = 760;
  const contentOps: string[] = [];
  contentOps.push('0.08 0.33 0.18 rg');
  contentOps.push('50 792 495 3 re f');
  contentOps.push('0.77 0.64 0.43 rg');
  contentOps.push('50 786 495 1.5 re f');
  contentOps.push('0 0 0 rg');

  for (const line of lines) {
    if (line.text) {
      const fontKey = line.bold ? '/F2' : '/F1';
      contentOps.push(`BT ${fontKey} ${line.size} Tf 50 ${y} Td (${escapePdfText(line.text)}) Tj ET`);
    }
    y -= line.gap ?? 15;
    if (y < 60) break;
  }

  const streamContent = contentOps.join('\n');
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent).length;

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytes} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerPublicationPrototypePdfDownload(payload: PublicationPdfPayload): void {
  const blob = buildPublicationPrototypePdfBlob(payload);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = payload.fileName;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
