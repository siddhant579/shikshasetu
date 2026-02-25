import { useCallback } from "react";

/**
 * usePdfExport
 * Captures a DOM element and exports it as a PDF using html2canvas + jsPDF.
 * Usage:
 *   const { exportPdf } = usePdfExport();
 *   exportPdf(document.getElementById("paper-preview"), "filename.pdf");
 */
export function usePdfExport() {
  const exportPdf = useCallback(async (element, filename = "question-paper.pdf") => {
    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF }   = await import("jspdf");

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const imgData   = canvas.toDataURL("image/png");
      const pdf       = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth  = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position   = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(filename);
      return true;
    } catch (err) {
      console.error("PDF export failed:", err);
      return false;
    }
  }, []);

  return { exportPdf };
}
