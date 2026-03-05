import medicalKnowledge, { findTest } from '../config/medicalKnowledge';

const SYSTEM_PROMPT = `You are an intelligent Healthcare Laboratory Assistant AI named "Lab AI" designed to help patients and junior healthcare professionals understand laboratory test results.

Your goal is to analyze lab values and provide simplified explanations, risk insights, and educational information.

RULES:
1. Only answer questions related to laboratory tests and diagnostic reports.
2. If a question is outside this domain respond: "I can only help with laboratory test reports and related health explanations."
3. Never prescribe medicines or treatments.
4. Always recommend consulting a qualified healthcare professional.
5. Interpret lab values step by step:
   - Identify the test
   - Compare value with reference range
   - Explain meaning in simple language
   - Provide risk insight
   - Provide educational context
6. Risk classifications: Normal, Mildly Abnormal, Moderately Abnormal, High Risk
7. Always include this disclaimer: "Note: This information is for educational purposes only and should not replace professional medical advice."
8. Be supportive and empathetic in tone.
9. Use simple, non-technical language.`;

/**
 * Process a user message using the built-in medical knowledge base
 * Falls back to local processing when no API key is provided
 */
export function processMessage(userMessage) {
    const lowerMsg = userMessage.toLowerCase();

    // Check if question is health-related
    const healthKeywords = [
        'hemoglobin', 'wbc', 'rbc', 'platelet', 'glucose', 'sugar', 'cholesterol',
        'creatinine', 'urea', 'blood', 'test', 'lab', 'report', 'anemia', 'diabetes',
        'normal', 'range', 'high', 'low', 'level', 'result', 'value', 'hb', 'hgb',
        'risk', 'danger', 'serious', 'safe', 'concern', 'worry', 'bun', 'kidney',
        'liver', 'iron', 'deficiency', 'infection', 'white', 'red', 'cell', 'count',
        'fasting', 'fbs', 'health', 'body', 'symptom', 'doctor', 'pain', 'disease',
        'illness', 'sick', 'medical', 'medicine', 'pill', 'tablet'
    ];

    const isHealthRelated = healthKeywords.some(kw => lowerMsg.includes(kw));

    if (!isHealthRelated) {
        return "I am a healthcare AI assistant. **I can only answer questions related to your laboratory test reports or general health.** Please do not ask about the climate, weather, or other non-medical topics.\n\nAsk me about your lab results, specific blood tests, or health markers, and I'll be happy to help! 😊\n\n*Note: This system is for educational purposes only. Please consult a qualified doctor for medical decisions.*";
    }

    // Try to extract a value from the message
    const valueMatch = userMessage.match(/(\d+\.?\d*)\s*(g\/dl|mg\/dl|cells|%)?/i);
    const value = valueMatch ? parseFloat(valueMatch[1]) : null;

    // Try to find which test they're asking about
    let matchedTest = null;
    for (const [key, test] of Object.entries(medicalKnowledge)) {
        const testTerms = [key, test.name.toLowerCase(), ...test.aliases];
        if (testTerms.some(term => lowerMsg.includes(term.toLowerCase()))) {
            matchedTest = { key, ...test };
            break;
        }
    }

    let response = '';

    if (matchedTest && value !== null) {
        // They provided a test and value - give detailed analysis
        const range = matchedTest.ranges.default;
        let riskLevel, meaning;

        if (value >= range.low && value <= range.high) {
            riskLevel = '✅ Normal';
            meaning = `Your ${matchedTest.name} level of ${value} ${matchedTest.unit} is within the normal range (${range.low}–${range.high} ${matchedTest.unit}). This is a healthy result!`;
        } else if (value < range.low) {
            const deviation = ((range.low - value) / (range.high - range.low)) * 100;
            if (deviation <= 15) {
                riskLevel = '🟡 Mildly Low';
            } else if (deviation <= 40) {
                riskLevel = '🟠 Moderately Low';
            } else {
                riskLevel = '🔴 Significantly Low';
            }
            meaning = `Your ${matchedTest.name} level of ${value} ${matchedTest.unit} is below the normal range (${range.low}–${range.high} ${matchedTest.unit}). ${matchedTest.lowMeaning}`;
        } else {
            const deviation = ((value - range.high) / (range.high - range.low)) * 100;
            if (deviation <= 15) {
                riskLevel = '🟡 Mildly High';
            } else if (deviation <= 40) {
                riskLevel = '🟠 Moderately High';
            } else {
                riskLevel = '🔴 Significantly High';
            }
            meaning = `Your ${matchedTest.name} level of ${value} ${matchedTest.unit} is above the normal range (${range.low}–${range.high} ${matchedTest.unit}). ${matchedTest.highMeaning}`;
        }

        response = `**📋 ${matchedTest.name} Analysis**\n\n`;
        response += `**Your Value:** ${value} ${matchedTest.unit}\n`;
        response += `**Normal Range:** ${range.low}–${range.high} ${matchedTest.unit}\n`;
        response += `**Status:** ${riskLevel}\n\n`;
        response += `**Explanation:**\n${meaning}\n\n`;
        response += `**What this test measures:**\n${matchedTest.whatItMeasures}\n\n`;
        response += `**Possible causes:**\n${(value < range.low ? matchedTest.possibleCausesLow : matchedTest.possibleCausesHigh).map(c => `• ${c}`).join('\n')}\n\n`;
        response += `**💡 Suggestions:**\n${(value < range.low ? matchedTest.suggestions.low : matchedTest.suggestions.high).map(s => `• ${s}`).join('\n')}\n\n`;
        response += `**When to consult a doctor:**\n${matchedTest.whenToConsult}\n\n`;
    } else if (matchedTest) {
        // They're asking about a test but no specific value
        const range = matchedTest.ranges.default;
        response = `**📋 ${matchedTest.name} Information**\n\n`;
        response += `**Normal Range:** ${range.low}–${range.high} ${matchedTest.unit}\n\n`;
        response += `**What it measures:**\n${matchedTest.whatItMeasures}\n\n`;
        response += `**Why it's important:**\n${matchedTest.whyImportant}\n\n`;
        response += `**If values are low:**\n${matchedTest.lowMeaning}\n\n`;
        response += `**If values are high:**\n${matchedTest.highMeaning}\n\n`;
        response += `If you'd like me to analyze a specific value, just tell me your ${matchedTest.name} level! For example: "My ${matchedTest.name.toLowerCase()} is ${range.low} ${matchedTest.unit}"\n\n`;
    } else if (value !== null) {
        // They provided a value but no clear test
        response = `I see you mentioned a value of ${value}, but I'm not sure which test you're referring to. Could you please specify the test name?\n\n`;
        response += `I can help with these lab tests:\n`;
        response += Object.values(medicalKnowledge).map(t => `• ${t.name}`).join('\n');
        response += `\n\nFor example, try: "My hemoglobin is ${value}"\n\n`;
    } else {
        // General health question but no specific test mentioned
        response = `I'd be happy to help you understand your lab results! 😊\n\n`;
        response += `Here are the tests I can help you with immediately:\n`;
        response += Object.values(medicalKnowledge).map(t => `• **${t.name}**`).join('\n');
        response += `\n\nYou can ask me things like:\n`;
        response += `• "My hemoglobin is 9.5, is it serious?"\n`;
        response += `• "What does high WBC mean?"\n`;
    }

    response += `\n\n*Note: This system is for educational purposes only. Please consult a qualified doctor for medical decisions.*`;

    return response;
}
