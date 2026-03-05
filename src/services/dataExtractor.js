import { findTest } from '../config/medicalKnowledge';

/**
 * Extract lab values from OCR text using pattern matching
 */
export function extractLabValues(ocrText) {
    const results = [];
    const lines = ocrText.split('\n');

    // Common lab test patterns
    const testPatterns = [
        { regex: /hemoglobin|haemoglobin|hgb|hb\b/i, key: 'hemoglobin' },
        { regex: /\bwbc\b|white\s*blood\s*cell|leucocyte|leukocyte|total\s*wbc|tlc/i, key: 'wbc' },
        { regex: /\brbc\b|red\s*blood\s*cell|erythrocyte/i, key: 'rbc' },
        { regex: /platelet|plt\b|thrombocyte/i, key: 'platelets' },
        { regex: /glucose|blood\s*sugar|fbs|fasting\s*blood\s*sugar/i, key: 'glucose' },
        { regex: /cholesterol|total\s*cholesterol/i, key: 'cholesterol' },
        { regex: /creatinine|creat\b/i, key: 'creatinine' },
        { regex: /\burea\b|bun\b|blood\s*urea/i, key: 'urea' },
    ];

    // Value extraction patterns (more lenient)
    // Matches numbers with optional decimals, followed by optional common units
    const valuePattern = /(\d+(?:\.\d+)?)\s*(g\/dl|mg\/dl|cells\/[uµ]l|million\s*cells\/[uµ]l|x\s*10[\^³]\/[uµ]l|%|thou\/[uµ]l|lac\/[uµ]l|u\/l|iu\/l)?/gi;
    const rangePattern = /(\d+(?:\.\d+)?)\s*[-–—to]+\s*(\d+(?:\.\d+)?)/;

    for (let i = 0; i < lines.length; i++) {
        // Clean up common OCR artifacts
        let line = lines[i].replace(/[|]/g, 'I').replace(/[\[\]]/g, '');
        let nextLine = i + 1 < lines.length ? lines[i + 1].replace(/[|]/g, 'I').replace(/[\[\]]/g, '') : '';
        const combinedText = line + ' ' + nextLine;

        for (const pattern of testPatterns) {
            // Only check if we haven't already found this test to prevent duplicates overriding with worse data
            if (!results.some(r => r.testKey === pattern.key) && pattern.regex.test(line)) {

                // Try to find numeric values in the line or combined text
                const valuMatches = [...combinedText.matchAll(valuePattern)];

                if (valuMatches.length > 0) {
                    // Filter out numbers that look like dates or are clearly not lab values (like age, patient ID)
                    const validValues = valuMatches.filter(m => {
                        const val = parseFloat(m[1]);
                        // Basic heuristic: lab values are rarely exactly like years (e.g. 2023, 1990)
                        return val > 0 && !(val > 1900 && val < 2100 && !m[1].includes('.'));
                    });

                    if (validValues.length > 0) {
                        // The first valid number after the test name is most likely the patient value
                        const patientValStr = validValues[0][1];
                        const patientVal = parseFloat(patientValStr);

                        // Check for reference range
                        let refLow, refHigh;
                        const rangeMatch = combinedText.match(rangePattern);
                        if (rangeMatch) {
                            // Ensure the range matched isn't just the patient value matched again
                            if (rangeMatch[1] !== patientValStr && rangeMatch[2] !== patientValStr) {
                                refLow = parseFloat(rangeMatch[1]);
                                refHigh = parseFloat(rangeMatch[2]);
                            }
                        }

                        results.push({
                            testName: pattern.key,
                            testKey: pattern.key,
                            value: patientVal,
                            refLow,
                            refHigh,
                            rawLine: line.trim()
                        });
                    }
                }
            }
        }
    }

    return results;
}

/**
 * Parse patient info from OCR text
 */
export function extractPatientInfo(ocrText) {
    const info = {};

    // More lenient regex for name: Name :, Patient Name:, etc.
    const nameMatch = ocrText.match(/(?:patient\s*name|name|pt\.?\s*name)\s*[:\-\s]\s*([A-Za-z\s.]+)/i);
    if (nameMatch) {
        const namePart = nameMatch[1].replace(/[\n\r]/g, ' ').trim();
        // Ignore if it just says 'Age' or 'Sex' on same line
        info.name = namePart.split(/\s+(?:Age|Sex|Gender|Date)/i)[0].trim();
    }

    const ageMatch = ocrText.match(/(?:age|years|yrs)\s*[:\-\s]\s*(\d+)/i);
    if (ageMatch) info.age = parseInt(ageMatch[1]);

    const genderMatch = ocrText.match(/(?:gender|sex)\s*[:\-\s]\s*(male|female|m|f)/i);
    if (genderMatch) {
        const g = genderMatch[1].toLowerCase();
        info.gender = (g === 'male' || g === 'm') ? 'male' : 'female';
    }

    const dateMatch = ocrText.match(/(?:date|report\s*date|collection\s*date)\s*[:\-\s]\s*([\d\/\-\.]+)/i);
    if (dateMatch) info.reportDate = dateMatch[1].trim();

    return info;
}
