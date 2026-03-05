import medicalKnowledge, { findTest } from '../config/medicalKnowledge';

/**
 * Analyze a single lab result against medical knowledge base.
 * @param {string} testName 
 * @param {number|string} patientValue 
 * @param {string} gender 'male', 'female', or 'unknown'
 * @param {object} customRefRange 
 * @returns {object} analyzed result
 */
export function analyzeLabResult(testName, patientValue, gender = 'unknown', customRefRange = null) {
    const test = findTest(testName);
    if (!test) {
        return {
            testName,
            patientValue,
            riskLevel: 'unknown',
            explanation: `Unable to find information for "${testName}" in our database.`,
            suggestions: ['Consult your healthcare provider for interpretation.']
        };
    }

    const value = parseFloat(patientValue);
    if (isNaN(value)) {
        return {
            testName: test.name,
            patientValue,
            riskLevel: 'unknown',
            explanation: 'Could not parse the test value.',
            suggestions: []
        };
    }

    // Determine the appropriate reference range based on gender
    let range;
    let rangeLabel = '';

    if (customRefRange) {
        range = customRefRange;
        rangeLabel = 'Selected Range (From Report)';
    } else if (gender === 'male' && test.ranges.male) {
        range = test.ranges.male;
        rangeLabel = 'Selected Range (Male)';
    } else if (gender === 'female' && test.ranges.female) {
        range = test.ranges.female;
        rangeLabel = 'Selected Range (Female)';
    } else {
        range = test.ranges.default;
        rangeLabel = 'Selected Range (General)';
    }

    const low = range.low;
    const high = range.high;
    const rangeSpan = high - low;

    // Formatting all ranges for display when gender is unknown and both are available
    let allRangesDisplay = '';
    if (gender === 'unknown' && test.ranges.male && test.ranges.female) {
        allRangesDisplay = `Male: ${test.ranges.male.low} – ${test.ranges.male.high} ${test.unit}\nFemale: ${test.ranges.female.low} – ${test.ranges.female.high} ${test.unit}`;
    } else {
        allRangesDisplay = `${low} – ${high} ${test.unit}`;
    }

    let riskLevel, riskDisplay, explanation, isLow;

    if (value >= low && value <= high) {
        riskLevel = 'normal';
        riskDisplay = 'Normal';
        explanation = `Your ${test.name.toLowerCase()} level is within the normal range. This is a healthy result.`;
        isLow = false;
    } else if (value < low) {
        isLow = true;
        const deviation = ((low - value) / rangeSpan) * 100;

        if (deviation <= 15) {
            riskLevel = 'mild';
            riskDisplay = 'Mild Risk';
            explanation = `Your ${test.name.toLowerCase()} level is slightly lower than the normal range${gender !== 'unknown' && test.ranges[gender] ? ` for ${gender}s` : ''}. ${test.lowMeaning}`;
        } else if (deviation <= 40) {
            riskLevel = 'moderate';
            riskDisplay = 'Moderate Risk';
            explanation = `Your ${test.name.toLowerCase()} level is moderately lower than the normal range${gender !== 'unknown' && test.ranges[gender] ? ` for ${gender}s` : ''}. ${test.lowMeaning}`;
        } else {
            riskLevel = 'high';
            riskDisplay = 'High Risk';
            explanation = `Your ${test.name.toLowerCase()} level is significantly lower than the normal range${gender !== 'unknown' && test.ranges[gender] ? ` for ${gender}s` : ''}. ${test.lowMeaning} This requires medical attention.`;
        }
    } else {
        isLow = false;
        const deviation = ((value - high) / rangeSpan) * 100;

        if (deviation <= 15) {
            riskLevel = 'mild';
            riskDisplay = 'Mild Risk';
            explanation = `Your ${test.name.toLowerCase()} level is slightly higher than the normal range${gender !== 'unknown' && test.ranges[gender] ? ` for ${gender}s` : ''}. ${test.highMeaning}`;
        } else if (deviation <= 40) {
            riskLevel = 'moderate';
            riskDisplay = 'Moderate Risk';
            explanation = `Your ${test.name.toLowerCase()} level is moderately higher than the normal range${gender !== 'unknown' && test.ranges[gender] ? ` for ${gender}s` : ''}. ${test.highMeaning}`;
        } else {
            riskLevel = 'high';
            riskDisplay = 'High Risk';
            explanation = `Your ${test.name.toLowerCase()} level is significantly higher than the normal range${gender !== 'unknown' && test.ranges[gender] ? ` for ${gender}s` : ''}. ${test.highMeaning} This requires immediate medical attention.`;
        }
    }

    return {
        testName: test.name,
        testKey: test.key,
        patientValue: value,
        unit: test.unit,
        computedRange: `${low} – ${high} ${test.unit}`,
        allRangesDisplay,
        rangeLabel,
        riskLevel,
        riskDisplay,
        explanation,
        whatItMeasures: test.whatItMeasures,
        whyImportant: test.whyImportant,
        possibleCauses: isLow ? test.possibleCausesLow : test.possibleCausesHigh,
        whenToConsult: test.whenToConsult,
        suggestions: isLow ? test.suggestions.low : test.suggestions.high,
        isLow
    };
}

/**
 * Analyze all extracted lab results
 */
export function analyzeAllResults(extractedResults, patientInfo = {}) {
    const gender = patientInfo.gender || 'unknown';

    return extractedResults.map(result => {
        const refRange = result.refLow !== undefined && result.refHigh !== undefined
            ? { low: result.refLow, high: result.refHigh }
            : null;
        return analyzeLabResult(result.testName, result.value, gender, refRange);
    });
}

/**
 * Get overall health summary from analyzed results
 */
export function getHealthSummary(analyzedResults) {
    const total = analyzedResults.length;
    const normal = analyzedResults.filter(r => r.riskLevel === 'normal').length;
    const mild = analyzedResults.filter(r => r.riskLevel === 'mild').length;
    const moderate = analyzedResults.filter(r => r.riskLevel === 'moderate').length;
    const high = analyzedResults.filter(r => r.riskLevel === 'high').length;

    let overallStatus;
    if (high > 0) overallStatus = 'Needs Attention';
    else if (moderate > 0) overallStatus = 'Some Concerns';
    else if (mild > 0) overallStatus = 'Mostly Normal';
    else overallStatus = 'All Normal';

    return { total, normal, mild, moderate, high, overallStatus };
}
