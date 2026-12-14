import { jsPDF } from 'jspdf';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { TRANSLATIONS } from '../i18n/translations';

/**
 * Generates and automatically downloads a pure monochrome SKM PLAY TECH product & tech profile PDF.
 */
export function downloadPortfolioResumePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const en = TRANSLATIONS.en;
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  const ensureSpace = (needed: number) => {
    if (y + needed > 280) {
      doc.addPage();
      y = 20;
    }
  };

  // Top solid black accent bar
  doc.setFillColor(0, 0, 0);
  doc.rect(margin, y - 6, 28, 1.8, 'F');

  // Company Name Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(0, 0, 0);
  doc.text(PORTFOLIO_CONFIG.company.name, margin, y + 4);
  y += 10;

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(82, 82, 82);
  doc.text(en.hero.identities.slice(1).join('  |  '), margin, y);
  y += 6;

  // Contact & Location line
  doc.setFontSize(9.5);
  doc.setTextColor(64, 64, 64);
  doc.text(
    `Location: ${PORTFOLIO_CONFIG.site.location}    |    Email: ${PORTFOLIO_CONFIG.contact.email}    |    WhatsApp: ${PORTFOLIO_CONFIG.contact.whatsappNumber}`,
    margin,
    y
  );
  y += 6;

  // Divider
  doc.setDrawColor(212, 212, 212);
  doc.setLineWidth(0.35);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  const addSectionTitle = (title: string) => {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(title.toUpperCase(), margin, y);
    y += 5.5;
  };

  // Featured Products First
  addSectionTitle('SKM PLAY TECH Products');
  for (const project of PORTFOLIO_CONFIG.projects) {
    ensureSpace(24);
    const pCopy = en.projects.items[project.id];
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(`${pCopy.name}  —  ${pCopy.category} (${pCopy.status})`, margin, y);
    y += 4.8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(64, 64, 64);
    const descLines = doc.splitTextToSize(pCopy.shortDescription, contentWidth);
    doc.text(descLines, margin, y);
    y += descLines.length * 4.4 + 1.5;

    doc.setFontSize(8.8);
    doc.setTextColor(115, 115, 115);
    const metaLine = project.liveUrl && project.liveUrlConfirmed
      ? `Tech: ${project.technologies.join(', ')}  |  Website: ${project.liveUrl}`
      : `Tech: ${project.technologies.join(', ')}`;
    doc.text(metaLine, margin, y);
    y += 6.5;
  }

  // Technical Skills & Tools
  addSectionTitle('Technology & Tools');
  for (const cat of PORTFOLIO_CONFIG.skills) {
    ensureSpace(11);
    const catTitle = en.skills.categories[cat.id].title;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(0, 0, 0);
    doc.text(`${catTitle}:`, margin, y);
    y += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(64, 64, 64);
    const skillText = doc.splitTextToSize(cat.items.join('  ·  '), contentWidth);
    doc.text(skillText, margin, y);
    y += skillText.length * 4.5 + 3;
  }
  y += 3;

  // About SKM PLAY TECH
  addSectionTitle('About SKM PLAY TECH');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.8);
  doc.setTextColor(50, 50, 50);
  const summaryLines = doc.splitTextToSize(
    `${en.about.paragraphs[0]} ${en.about.paragraphs[1]}`,
    contentWidth
  );
  doc.text(summaryLines, margin, y);

  doc.save(PORTFOLIO_CONFIG.resume.fileName);
}
