import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportBriefingAsPDF = async (briefing) => {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - 2 * margin;
  let yPosition = margin;

  // Title
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.text('NexusMind Briefing', margin, yPosition);
  yPosition += 10;

  // Meeting Title
  pdf.setFontSize(16);
  pdf.text(briefing.meetingTitle || 'Untitled Meeting', margin, yPosition);
  yPosition += 8;

  // Meeting Time
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  const meetingDate = new Date(briefing.meetingTime).toLocaleString();
  pdf.text(`Meeting Time: ${meetingDate}`, margin, yPosition);
  yPosition += 6;

  // Generated Time
  const generatedDate = new Date(briefing.createAt || briefing.createdAt).toLocaleString();
  pdf.text(`Generated: ${generatedDate}`, margin, yPosition);
  yPosition += 10;

  // Divider
  pdf.setDrawColor(200, 200, 200);
  pdf.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += 8;

  // Briefing Content
  pdf.setFontSize(11);
  const lines = pdf.splitTextToSize(briefing.briefing || 'No content', contentWidth);
  
  lines.forEach(line => {
    if (yPosition > pageHeight - margin) {
      pdf.addPage();
      yPosition = margin;
    }
    pdf.text(line, margin, yPosition);
    yPosition += 6;
  });

  // Save
  const fileName = `${briefing.meetingTitle?.replace(/[^a-z0-9]/gi, '_') || 'briefing'}_${Date.now()}.pdf`;
  pdf.save(fileName);
};

export const exportElementAsPDF = async (elementId, fileName = 'export.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save(fileName);
};
