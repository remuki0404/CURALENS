/**
 * OCR Service using Tesseract.js
 * Handles both image and PDF file processing
 */

let Tesseract = null;

async function loadTesseract() {
    if (!Tesseract) {
        Tesseract = await import('tesseract.js');
    }
    return Tesseract;
}

/**
 * Perform OCR on an image file
 * @param {File|Blob|string} image - Image file, blob, or URL
 * @param {function} onProgress - Progress callback (0-100)
 * @returns {string} Extracted text
 */
export async function performOCR(image, onProgress = () => { }) {
    const { createWorker } = await loadTesseract();

    const worker = await createWorker('eng', 1, {
        logger: m => {
            if (m.status === 'recognizing text') {
                onProgress(Math.round(m.progress * 100));
            }
        }
    });

    const { data: { text } } = await worker.recognize(image);
    await worker.terminate();

    return text;
}

/**
 * Convert PDF page to image using canvas
 * @param {File} pdfFile - PDF file
 * @returns {string[]} Array of data URLs for each page
 */
export async function pdfToImages(pdfFile) {
    const pdfjsLib = await import('pdfjs-dist');

    // Set the worker source
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

    const arrayBuffer = await pdfFile.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const images = [];

    for (let i = 1; i <= Math.min(pdf.numPages, 5); i++) {
        const page = await pdf.getPage(i);
        const scale = 2;
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({ canvasContext: context, viewport }).promise;
        images.push(canvas.toDataURL('image/png'));
    }

    return images;
}

/**
 * Process a file (PDF or Image) and return extracted text
 * @param {File} file - The file to process
 * @param {function} onProgress - Progress callback
 * @returns {string} Extracted text from all pages/images
 */
export async function processFile(file, onProgress = () => { }) {
    const isPDF = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

    if (isPDF) {
        onProgress(10);
        const images = await pdfToImages(file);
        let allText = '';

        for (let i = 0; i < images.length; i++) {
            const pageProgress = (progress) => {
                const base = ((i / images.length) * 80) + 10;
                const increment = (progress / 100) * (80 / images.length);
                onProgress(Math.round(base + increment));
            };
            const text = await performOCR(images[i], pageProgress);
            allText += text + '\n';
        }

        onProgress(100);
        return allText;
    } else {
        // Direct image OCR
        const text = await performOCR(file, (p) => onProgress(Math.round(p * 0.9 + 10)));
        onProgress(100);
        return text;
    }
}
