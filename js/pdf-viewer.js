const pdfPicker = document.getElementById('pdf-file');
const pdfStatus = document.getElementById('pdf-status');
const pdfFrame = document.getElementById('pdf-frame');
const pdfStage = document.getElementById('pdf-stage');
const pdfDownload = document.getElementById('pdf-download');
const fullscreenButton = document.getElementById('pdf-fullscreen');
const maxPdfBytes = 200 * 1024 * 1024;
let currentPdfUrl = null;

fullscreenButton.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement === pdfStage) {
      await document.exitFullscreen();
    } else {
      await pdfStage.requestFullscreen();
    }
  } catch {
    pdfStatus.textContent = 'Full screen is not available in this browser.';
  }
});

document.addEventListener('fullscreenchange', () => {
  const isFullscreen = document.fullscreenElement === pdfStage;
  fullscreenButton.setAttribute('aria-pressed', String(isFullscreen));
  fullscreenButton.querySelector('span').textContent = isFullscreen ? 'Exit full screen' : 'Full screen';
  fullscreenButton.setAttribute('aria-label', isFullscreen ? 'Exit full screen' : 'View PDF full screen');
});

pdfPicker.addEventListener('change', () => {
  const file = pdfPicker.files[0];
  if (!file) return;
  if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
    pdfStatus.textContent = 'Please choose a PDF file.';
    pdfPicker.value = '';
    return;
  }
  if (file.size > maxPdfBytes) {
    pdfStatus.textContent = 'This file is larger than the 200 MB limit. Choose a smaller PDF.';
    pdfPicker.value = '';
    return;
  }
  if (currentPdfUrl) URL.revokeObjectURL(currentPdfUrl);
  currentPdfUrl = URL.createObjectURL(file);
  pdfFrame.src = currentPdfUrl;
  pdfStage.hidden = false;
  pdfDownload.href = currentPdfUrl;
  pdfDownload.download = file.name;
  pdfDownload.hidden = false;
  pdfStatus.textContent = `Opened ${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB). Use the PDF controls in the viewer to browse, zoom, or print.`;
});

window.addEventListener('beforeunload', () => {
  if (currentPdfUrl) URL.revokeObjectURL(currentPdfUrl);
});
