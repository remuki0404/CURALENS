/**
 * Generate health suggestions based on abnormal lab results
 */

const suggestions = {
    hemoglobin: {
        low: {
            title: "Iron-Boosting Routine",
            tips: [
                "🥬 Eat iron-rich foods: spinach, lentils, red meat, beans",
                "🍊 Pair iron-rich foods with Vitamin C for better absorption",
                "💧 Stay well hydrated throughout the day",
                "🩺 Schedule regular blood checkups",
                "💊 Consider iron supplements (consult doctor first)",
                "🚫 Avoid tea/coffee immediately after meals",
                "😴 Get 7-8 hours of quality sleep"
            ]
        },
        high: {
            title: "Blood Health Routine",
            tips: [
                "💧 Drink at least 8-10 glasses of water daily",
                "🚭 Avoid smoking",
                "🥩 Reduce red meat consumption",
                "🏃 Get regular moderate exercise",
                "🩺 Follow up with your doctor regularly",
                "🧘 Practice stress management"
            ]
        }
    },
    glucose: {
        low: {
            title: "Blood Sugar Management",
            tips: [
                "🍎 Eat small, frequent meals throughout the day",
                "🍌 Keep healthy snacks available",
                "📊 Monitor blood sugar regularly",
                "🚫 Don't skip meals",
                "🏋️ Exercise moderately",
                "💊 Review medications with your doctor"
            ]
        },
        high: {
            title: "Sugar Control Routine",
            tips: [
                "🥗 Follow a balanced, low-sugar diet",
                "🚶 Exercise for 30 minutes daily",
                "🥬 Increase fiber intake (vegetables, whole grains)",
                "🚫 Reduce processed and sugary foods",
                "📊 Monitor blood sugar regularly",
                "💧 Stay well hydrated",
                "⚖️ Maintain a healthy body weight"
            ]
        }
    },
    cholesterol: {
        low: {
            title: "Balanced Nutrition Routine",
            tips: [
                "🥜 Include healthy fats (nuts, olive oil, avocado)",
                "🥩 Eat adequate protein",
                "🩺 Regular health screenings",
                "🧑‍⚕️ Discuss with your doctor"
            ]
        },
        high: {
            title: "Heart-Healthy Routine",
            tips: [
                "🥗 Reduce saturated and trans fats",
                "🏃 Exercise at least 150 minutes per week",
                "🍎 Eat more fruits, vegetables, and whole grains",
                "🐟 Choose lean proteins and fish",
                "🚭 Quit smoking",
                "⚖️ Maintain a healthy weight",
                "🫒 Use olive oil instead of butter"
            ]
        }
    },
    creatinine: {
        low: {
            title: "Muscle Health Routine",
            tips: [
                "🏋️ Include strength training exercises",
                "🥩 Eat adequate protein",
                "💧 Stay hydrated",
                "🩺 Regular health checkups"
            ]
        },
        high: {
            title: "Kidney Care Routine",
            tips: [
                "💧 Drink plenty of water daily",
                "🥗 Moderate protein intake",
                "🚫 Avoid excessive use of pain relievers (NSAIDs)",
                "📊 Monitor blood pressure regularly",
                "🧂 Reduce salt intake",
                "🩺 Follow up with kidney function tests"
            ]
        }
    },
    wbc: {
        low: {
            title: "Immune Boosting Routine",
            tips: [
                "🍊 Eat foods rich in vitamins (C, D, E)",
                "😴 Get adequate sleep (7-8 hours)",
                "🧼 Practice good hygiene",
                "🏃 Exercise regularly but moderately",
                "😊 Manage stress through relaxation",
                "🩺 Stay up to date on vaccinations"
            ]
        },
        high: {
            title: "Recovery Routine",
            tips: [
                "😴 Get plenty of rest",
                "💧 Stay well hydrated",
                "💊 Complete any prescribed medications",
                "😊 Manage stress",
                "🩺 Follow up if counts stay elevated",
                "🍎 Eat a nutritious, balanced diet"
            ]
        }
    }
};

/**
 * Get suggestions for a specific test result
 * @param {string} testKey - The test key (e.g., 'hemoglobin')
 * @param {string} riskLevel - The risk level ('normal', 'mild', 'moderate', 'high')
 * @param {boolean} isLow - Whether the value is below normal
 * @returns {object|null} Suggestion object with title and tips
 */
export function getSuggestions(testKey, riskLevel, isLow) {
    if (riskLevel === 'normal' || riskLevel === 'unknown') return null;

    const testSuggestions = suggestions[testKey];
    if (!testSuggestions) return null;

    return isLow ? testSuggestions.low : testSuggestions.high;
}

/**
 * Get all suggestions for analyzed results
 */
export function getAllSuggestions(analyzedResults) {
    return analyzedResults
        .filter(r => r.riskLevel !== 'normal' && r.riskLevel !== 'unknown')
        .map(r => ({
            testName: r.testName,
            riskLevel: r.riskLevel,
            ...(getSuggestions(r.testKey, r.riskLevel, r.isLow) || { title: 'General Health', tips: r.suggestions || [] })
        }))
        .filter(s => s.tips && s.tips.length > 0);
}

/**
 * Get general daily health suggestions
 */
export function getDailyHealthTips() {
    return [
        "💧 Drink at least 8 glasses of water today",
        "🥗 Include fruits and vegetables in every meal",
        "🏃 Take a 30-minute walk or exercise",
        "😴 Aim for 7-8 hours of quality sleep tonight",
        "🧘 Practice 10 minutes of mindfulness or meditation",
        "📊 Track your health metrics regularly",
        "🩺 Don't skip your regular health checkups"
    ];
}
