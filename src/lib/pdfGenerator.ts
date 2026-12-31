import { jsPDF } from 'jspdf';
import type { ExamScenario, WorksheetItem } from '../types';

const PAGE_W = 1240; // ~150 DPI A4 width
const PAGE_H = 1754; // ~150 DPI A4 height
const MARGIN_X = 78;
const MARGIN_TOP = 72;
const MARGIN_BOTTOM = 84;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const COLOR_INK = '#0F172A';
const COLOR_SECONDARY = '#475569';
const COLOR_MUTED = '#64748B';
const COLOR_ACCENT = '#0B5D6B';
const COLOR_LINE = '#CBD5E1';
const COLOR_SURFACE = '#F4F7F8';

function createPageCanvas(): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);
  return { canvas, ctx };
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push('');
      continue;
    }
    const words = para.split(' ');
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

class PaginatedCanvasDoc {
  pages: HTMLCanvasElement[] = [];
  ctx: CanvasRenderingContext2D;
  y = MARGIN_TOP;
  footerLabel: string;

  constructor(footerLabel: string) {
    this.footerLabel = footerLabel;
    const first = createPageCanvas();
    this.pages.push(first.canvas);
    this.ctx = first.ctx;
  }

  newPage(): void {
    const next = createPageCanvas();
    this.pages.push(next.canvas);
    this.ctx = next.ctx;
    this.y = MARGIN_TOP;
    // Small top accent line on continuation pages
    this.ctx.fillStyle = COLOR_ACCENT;
    this.ctx.fillRect(MARGIN_X, 42, 48, 4);
    this.ctx.fillStyle = COLOR_MUTED;
    this.ctx.font = '500 18px "DM Sans", system-ui, sans-serif';
    this.ctx.fillText('İzzet Hoca  ·  İnteraktif Dil Platformu', MARGIN_X + 64, 50);
    this.y = 94;
  }

  ensureSpace(needed: number): void {
    if (this.y + needed > PAGE_H - MARGIN_BOTTOM) {
      this.newPage();
    }
  }

  drawTextBlock(
    text: string,
    x: number,
    maxWidth: number,
    font: string,
    color: string,
    lineHeight: number
  ): number {
    this.ctx.font = font;
    this.ctx.fillStyle = color;
    const lines = wrapText(this.ctx, text, maxWidth);
    for (const line of lines) {
      this.ensureSpace(lineHeight);
      if (line) {
        this.ctx.fillText(line, x, this.y);
      }
      this.y += lineHeight;
    }
    return lines.length;
  }

  drawHeader(kicker: string, title: string, subtitle: string, metaLine: string): void {
    this.ctx.fillStyle = COLOR_ACCENT;
    this.ctx.fillRect(MARGIN_X, this.y, CONTENT_W, 5);
    this.y += 30;

    this.ctx.font = '600 19px "DM Sans", system-ui, sans-serif';
    this.ctx.fillStyle = COLOR_ACCENT;
    this.ctx.fillText(`İzzet Hoca  ·  ${kicker}`, MARGIN_X, this.y);
    this.y += 42;

    this.drawTextBlock(title, MARGIN_X, CONTENT_W, '700 34px "Plus Jakarta Sans", system-ui, sans-serif', COLOR_INK, 44);
    this.y += 4;
    this.drawTextBlock(subtitle, MARGIN_X, CONTENT_W, '400 22px "DM Sans", system-ui, sans-serif', COLOR_SECONDARY, 32);
    this.y += 6;
    this.ctx.font = '500 19px "IBM Plex Mono", monospace';
    this.ctx.fillStyle = COLOR_MUTED;
    this.ctx.fillText(metaLine, MARGIN_X, this.y);
    this.y += 28;

    // Student info box
    this.ctx.fillStyle = COLOR_SURFACE;
    this.ctx.fillRect(MARGIN_X, this.y, CONTENT_W, 74);
    this.ctx.strokeStyle = COLOR_LINE;
    this.ctx.lineWidth = 1.5;
    this.ctx.strokeRect(MARGIN_X, this.y, CONTENT_W, 74);

    this.ctx.font = '600 19px "DM Sans", system-ui, sans-serif';
    this.ctx.fillStyle = COLOR_INK;
    this.ctx.fillText('Adı Soyadı: ........................................', MARGIN_X + 24, this.y + 44);
    this.ctx.fillText('Sınıf / No: ......................', MARGIN_X + 570, this.y + 44);
    this.ctx.fillText('Tarih: .... / .... / 202..', MARGIN_X + 860, this.y + 44);
    this.y += 108;
  }

  saveAsPdf(filename: string): void {
    const totalPages = this.pages.length;
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    this.pages.forEach((canvas, idx) => {
      const ctx = canvas.getContext('2d')!;
      ctx.strokeStyle = COLOR_LINE;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X, PAGE_H - 58);
      ctx.lineTo(PAGE_W - MARGIN_X, PAGE_H - 58);
      ctx.stroke();

      ctx.font = '400 17px "DM Sans", system-ui, sans-serif';
      ctx.fillStyle = COLOR_MUTED;
      ctx.fillText(this.footerLabel, MARGIN_X, PAGE_H - 30);

      const pageText = `Sayfa ${idx + 1} / ${totalPages}`;
      const w = ctx.measureText(pageText).width;
      ctx.fillText(pageText, PAGE_W - MARGIN_X - w, PAGE_H - 30);

      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      if (idx > 0) pdf.addPage();
      pdf.addImage(dataUrl, 'JPEG', 0, 0, 210, 297);
    });

    pdf.save(filename);
  }
}

export async function downloadWorksheetPdf(
  worksheet: WorksheetItem,
  includeAnswerKey = true
): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  const isGerman = worksheet.lang === 'de';
  const langLabel = isGerman ? 'Almanca' : 'İngilizce';
  const levelLabel = worksheet.cefrLevel
    ? `${worksheet.cefrLevel} Kuru`
    : `${worksheet.grade ?? 5}. Sınıf`;
  const doc = new PaginatedCanvasDoc(
    `İzzet Hoca  ·  ${levelLabel} ${langLabel} Çalışma Kağıdı  ·  Üyeliksiz Açık Materyal`
  );

  doc.drawHeader(
    `${levelLabel} ${langLabel} Çalışma Kağıdı`,
    worksheet.title,
    worksheet.summary ?? '',
    `${worksheet.themeLabel ?? ''}  |  Beceri: ${worksheet.skillFocus ?? 'Genel'}  |  Düzey: ${worksheet.difficulty ?? 'Orta'}  |  Süre: ${worksheet.estimatedMinutes ?? 15} dk`
  );

  worksheet.questions.forEach((q, idx) => {
    doc.ensureSpace(140);
    doc.ctx.strokeStyle = COLOR_LINE;
    doc.ctx.lineWidth = 1.5;
    doc.ctx.beginPath();
    doc.ctx.moveTo(MARGIN_X, doc.y - 12);
    doc.ctx.lineTo(MARGIN_X + CONTENT_W, doc.y - 12);
    doc.ctx.stroke();

    doc.y += 14;
    doc.drawTextBlock(
      `${idx + 1}. ${q.instructionTr ?? ''}`,
      MARGIN_X,
      CONTENT_W,
      '700 22px "Plus Jakarta Sans", system-ui, sans-serif',
      COLOR_ACCENT,
      30
    );
    doc.y += 4;

    if (q.prompt) {
      doc.drawTextBlock(
        q.prompt,
        MARGIN_X + 12,
        CONTENT_W - 24,
        '500 22px "DM Sans", system-ui, sans-serif',
        COLOR_INK,
        32
      );
      doc.y += 8;
    }

    if (q.type === 'mcq' && q.options) {
      const letters = ['A', 'B', 'C', 'D', 'E'];
      q.options.forEach((opt, oi) => {
        doc.drawTextBlock(
          `(   )  ${letters[oi] || ''})  ${opt}`,
          MARGIN_X + 26,
          CONTENT_W - 40,
          '400 21px "DM Sans", system-ui, sans-serif',
          COLOR_SECONDARY,
          30
        );
        doc.y += 4;
      });
    } else if (q.type === 'fill') {
      doc.ensureSpace(44);
      doc.ctx.font = '400 20px "DM Sans", system-ui, sans-serif';
      doc.ctx.fillStyle = COLOR_MUTED;
      doc.ctx.fillText('Cevap: ____________________________________________', MARGIN_X + 24, doc.y + 8);
      doc.y += 40;
    } else if (q.type === 'match' && q.pairs) {
      const leftItems = q.pairs.map((p, i) => `${i + 1}. ${p.left}`);
      const rightItems = [...q.pairs]
        .reverse()
        .map((p, i) => `${String.fromCharCode(65 + i)}) ${p.right}`);
      doc.ensureSpace(leftItems.length * 40 + 20);
      leftItems.forEach((left, i) => {
        doc.ctx.font = '500 20px "DM Sans", system-ui, sans-serif';
        const leftLines = wrapText(doc.ctx, `${left}  [ .... ]`, 490);
        const rightLines = wrapText(doc.ctx, rightItems[i] || '', 500);
        const rowLines = Math.max(leftLines.length, rightLines.length, 1);
        doc.ensureSpace(rowLines * 28 + 12);
        for (let r = 0; r < rowLines; r++) {
          if (leftLines[r]) {
            doc.ctx.fillStyle = COLOR_INK;
            doc.ctx.fillText(leftLines[r], MARGIN_X + 24, doc.y);
          }
          if (rightLines[r]) {
            doc.ctx.fillStyle = COLOR_SECONDARY;
            doc.ctx.fillText(rightLines[r], MARGIN_X + 550, doc.y);
          }
          doc.y += 28;
        }
        doc.y += 8;
      });
    }
    doc.y += 18;
  });

  if (includeAnswerKey) {
    doc.newPage();
    doc.drawTextBlock(
      'Cevap Anahtarı ve Açıklamalar',
      MARGIN_X,
      CONTENT_W,
      '700 28px "Plus Jakarta Sans", system-ui, sans-serif',
      COLOR_ACCENT,
      40
    );
    doc.y += 10;
    worksheet.questions.forEach((q, idx) => {
      doc.drawTextBlock(
        `${idx + 1}. Doğru Cevap: ${q.answer}`,
        MARGIN_X,
        CONTENT_W,
        '700 20px "DM Sans", system-ui, sans-serif',
        COLOR_INK,
        28
      );
      doc.drawTextBlock(
        `Açıklama: ${q.explanationTr ?? ''}`,
        MARGIN_X + 18,
        CONTENT_W - 18,
        '400 19px "DM Sans", system-ui, sans-serif',
        COLOR_SECONDARY,
        27
      );
      doc.y += 14;
    });
  }

  const langSlug = isGerman ? 'almanca' : 'ingilizce';
  const levelSlug = worksheet.cefrLevel
    ? worksheet.cefrLevel.toLowerCase()
    : `${worksheet.grade ?? 5}-sinif`;
  doc.saveAsPdf(`izzet-hoca-${langSlug}-${levelSlug}-${worksheet.id}.pdf`);
}

export async function downloadExamPdf(
  exam: ExamScenario,
  includeAnswerKey = true
): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  const doc = new PaginatedCanvasDoc(
    `İzzet Hoca  ·  ${exam.grade}. Sınıf ${exam.term}  ·  Senaryo ${exam.scenario}`
  );

  const outcomes = exam.outcomes ?? [];
  doc.drawHeader(
    `${exam.grade}. Sınıf ${exam.term} — Senaryo ${exam.scenario}`,
    exam.title,
    exam.subtitle ?? '',
    `Toplam Puan: ${exam.totalPoints}  |  Önerilen Süre: ${exam.durationMinutes} dk  |  Güncelleme: ${exam.updatedDateLabel ?? 'Güncel'}`
  );

  // Outcomes summary
  doc.ensureSpace(90);
  doc.ctx.fillStyle = COLOR_SURFACE;
  doc.ctx.fillRect(MARGIN_X, doc.y, CONTENT_W, 18 + outcomes.length * 28 + 18);
  const boxY = doc.y;
  doc.y += 28;
  doc.drawTextBlock(
    'Ölçülen Kazanımlar:',
    MARGIN_X + 20,
    CONTENT_W - 40,
    '700 19px "Plus Jakarta Sans", system-ui, sans-serif',
    COLOR_ACCENT,
    26
  );
  outcomes.forEach((out) => {
    doc.drawTextBlock(
      `• ${out}`,
      MARGIN_X + 24,
      CONTENT_W - 48,
      '400 18px "DM Sans", system-ui, sans-serif',
      COLOR_SECONDARY,
      26
    );
  });
  doc.y = Math.max(doc.y + 24, boxY + 18 + outcomes.length * 28 + 38);

  exam.questions.forEach((q, idx) => {
    doc.ensureSpace(170);
    doc.ctx.strokeStyle = COLOR_LINE;
    doc.ctx.lineWidth = 1.5;
    doc.ctx.beginPath();
    doc.ctx.moveTo(MARGIN_X, doc.y - 10);
    doc.ctx.lineTo(MARGIN_X + CONTENT_W, doc.y - 10);
    doc.ctx.stroke();

    doc.y += 14;
    doc.ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
    doc.ctx.fillStyle = COLOR_INK;
    doc.ctx.fillText(`Soru ${idx + 1}  —  ${q.sectionTitle}`, MARGIN_X, doc.y);

    const ptsLabel = `${q.points} Puan`;
    doc.ctx.font = '600 19px "IBM Plex Mono", monospace';
    doc.ctx.fillStyle = COLOR_ACCENT;
    const ptsW = doc.ctx.measureText(ptsLabel).width;
    doc.ctx.fillText(ptsLabel, MARGIN_X + CONTENT_W - ptsW, doc.y);
    doc.y += 30;

    if (q.readingPassage) {
      doc.ctx.font = '400 20px "DM Sans", system-ui, sans-serif';
      const passageLines = wrapText(doc.ctx, q.readingPassage, CONTENT_W - 44);
      const boxH = passageLines.length * 29 + 28;
      doc.ensureSpace(boxH + 20);
      doc.ctx.fillStyle = COLOR_SURFACE;
      doc.ctx.fillRect(MARGIN_X, doc.y - 12, CONTENT_W, boxH);
      doc.y += 14;
      doc.drawTextBlock(q.readingPassage, MARGIN_X + 22, CONTENT_W - 44, '400 20px "DM Sans", system-ui, sans-serif', COLOR_INK, 29);
      doc.y += 18;
    }

    if (q.listeningScript) {
      doc.drawTextBlock(
        `(Dinleme Metni Notu: Öğretmen sesli okur veya sitedeki Dinle butonunu kullanınız.)`,
        MARGIN_X + 8,
        CONTENT_W - 16,
        'italic 18px "DM Sans", system-ui, sans-serif',
        COLOR_MUTED,
        26
      );
      doc.y += 4;
    }

    doc.drawTextBlock(
      q.prompt,
      MARGIN_X + 8,
      CONTENT_W - 16,
      '500 21px "DM Sans", system-ui, sans-serif',
      COLOR_INK,
      30
    );
    doc.y += 8;

    if ((q.type === 'mcq' || q.type === 'listening_mcq') && q.options) {
      const letters = ['A', 'B', 'C', 'D'];
      q.options.forEach((opt, oi) => {
        doc.ensureSpace(34);
        doc.ctx.font = '400 20px "DM Sans", system-ui, sans-serif';
        doc.ctx.fillStyle = COLOR_SECONDARY;
        doc.ctx.fillText(`(   )  ${letters[oi] || ''})  ${opt}`, MARGIN_X + 24, doc.y);
        doc.y += 32;
      });
    } else if (q.type === 'fill') {
      doc.ensureSpace(44);
      doc.ctx.font = '400 20px "DM Sans", system-ui, sans-serif';
      doc.ctx.fillStyle = COLOR_MUTED;
      doc.ctx.fillText('Cevap: _______________________________________________________', MARGIN_X + 20, doc.y + 8);
      doc.y += 44;
    } else {
      // Open-ended writing lines
      for (let line = 0; line < 3; line++) {
        doc.ensureSpace(42);
        doc.ctx.strokeStyle = '#94A3B8';
        doc.ctx.lineWidth = 1;
        doc.ctx.beginPath();
        doc.ctx.moveTo(MARGIN_X + 20, doc.y + 22);
        doc.ctx.lineTo(MARGIN_X + CONTENT_W - 20, doc.y + 22);
        doc.ctx.stroke();
        doc.y += 38;
      }
    }
    doc.y += 18;
  });

  if (includeAnswerKey) {
    doc.newPage();
    doc.drawTextBlock(
      `Puan Baremi ve Cevap Anahtarı — Senaryo ${exam.scenario}`,
      MARGIN_X,
      CONTENT_W,
      '700 28px "Plus Jakarta Sans", system-ui, sans-serif',
      COLOR_ACCENT,
      40
    );
    doc.y += 8;
    exam.questions.forEach((q, idx) => {
      doc.drawTextBlock(
        `Soru ${idx + 1} (${q.points} Puan) — Örnek/Doğru Cevap: ${q.correctAnswer}`,
        MARGIN_X,
        CONTENT_W,
        '700 20px "DM Sans", system-ui, sans-serif',
        COLOR_INK,
        28
      );
      doc.drawTextBlock(
        `Değerlendirme Ölçütü: ${q.rubricHintTr}`,
        MARGIN_X + 18,
        CONTENT_W - 18,
        '400 19px "DM Sans", system-ui, sans-serif',
        COLOR_SECONDARY,
        27
      );
      if (q.listeningScript) {
        doc.drawTextBlock(
          `Dinleme Metni: "${q.listeningScript}"`,
          MARGIN_X + 18,
          CONTENT_W - 18,
          'italic 18px "DM Sans", system-ui, sans-serif',
          COLOR_MUTED,
          25
        );
      }
      doc.y += 16;
    });
  }

  doc.saveAsPdf(`izzet-hoca-${exam.grade}-sinif-senaryo-${exam.scenario}-${exam.id}.pdf`);
}

export async function downloadVocabListPdf(
  grade: number,
  headingEn: string,
  items: { word: string; phonetic: string; tr: string; exampleEn: string; themeLabel: string }[]
): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  const doc = new PaginatedCanvasDoc(
    `İzzet Hoca  ·  ${grade}. Sınıf Kelime Listesi  ·  Üyeliksiz Açık Materyal`
  );

  doc.ctx.fillStyle = COLOR_ACCENT;
  doc.ctx.fillRect(MARGIN_X, doc.y, CONTENT_W, 5);
  doc.y += 34;

  doc.ctx.font = '600 19px "DM Sans", system-ui, sans-serif';
  doc.ctx.fillStyle = COLOR_ACCENT;
  doc.ctx.fillText(`İzzet Hoca  ·  ${grade}. Sınıf Vocabulary List`, MARGIN_X, doc.y);
  doc.y += 44;

  doc.drawTextBlock(
    headingEn,
    MARGIN_X,
    CONTENT_W,
    '700 32px "Plus Jakarta Sans", system-ui, sans-serif',
    COLOR_INK,
    42
  );
  doc.ctx.font = '500 18px "IBM Plex Mono", monospace';
  doc.ctx.fillStyle = COLOR_MUTED;
  doc.ctx.fillText(`${items.length} kelime  |  Telaffuz  |  Türkçe Anlam  |  Örnek Cümle`, MARGIN_X, doc.y);
  doc.y += 36;

  // Column header
  doc.ctx.fillStyle = COLOR_SURFACE;
  doc.ctx.fillRect(MARGIN_X, doc.y - 24, CONTENT_W, 40);
  doc.ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
  doc.ctx.fillStyle = COLOR_INK;
  doc.ctx.fillText('English Word', MARGIN_X + 16, doc.y + 3);
  doc.ctx.fillText('Pronunciation', MARGIN_X + 270, doc.y + 3);
  doc.ctx.fillText('Türkçe Anlamı', MARGIN_X + 490, doc.y + 3);
  doc.ctx.fillText('Theme / Unit', MARGIN_X + 830, doc.y + 3);
  doc.y += 40;

  items.forEach((item, idx) => {
    doc.ensureSpace(78);
    if (idx % 2 === 1) {
      doc.ctx.fillStyle = '#FAFCFD';
      doc.ctx.fillRect(MARGIN_X, doc.y - 24, CONTENT_W, 66);
    }
    doc.ctx.font = '700 19px "DM Sans", system-ui, sans-serif';
    doc.ctx.fillStyle = COLOR_ACCENT;
    doc.ctx.fillText(item.word, MARGIN_X + 16, doc.y);

    doc.ctx.font = '400 17px "IBM Plex Mono", monospace';
    doc.ctx.fillStyle = COLOR_MUTED;
    doc.ctx.fillText(`/${item.phonetic}/`, MARGIN_X + 270, doc.y);

    doc.ctx.font = '600 19px "DM Sans", system-ui, sans-serif';
    doc.ctx.fillStyle = COLOR_INK;
    doc.ctx.fillText(item.tr, MARGIN_X + 490, doc.y);

    doc.ctx.font = '400 16px "DM Sans", system-ui, sans-serif';
    doc.ctx.fillStyle = COLOR_SECONDARY;
    doc.ctx.fillText(item.themeLabel, MARGIN_X + 830, doc.y);

    doc.ctx.font = 'italic 16px "DM Sans", system-ui, sans-serif';
    doc.ctx.fillStyle = COLOR_SECONDARY;
    doc.ctx.fillText(`"${item.exampleEn}"`, MARGIN_X + 16, doc.y + 26);

    doc.ctx.strokeStyle = '#E2E8F0';
    doc.ctx.lineWidth = 1;
    doc.ctx.beginPath();
    doc.ctx.moveTo(MARGIN_X, doc.y + 42);
    doc.ctx.lineTo(MARGIN_X + CONTENT_W, doc.y + 42);
    doc.ctx.stroke();

    doc.y += 66;
  });

  const safeSlug = headingEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  doc.saveAsPdf(`izzet-hoca-${grade}-sinif-vocab-${safeSlug || 'all'}.pdf`);
}

