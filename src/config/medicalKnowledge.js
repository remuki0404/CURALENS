const medicalKnowledge = {
    hemoglobin: {
        name: "Hemoglobin",
        aliases: ["hb", "hgb", "haemoglobin"],
        unit: "g/dL",
        ranges: {
            male: { low: 13, high: 17 },
            female: { low: 12, high: 15 },
            default: { low: 12, high: 17 }
        },
        whatItMeasures: "Hemoglobin is a protein in your red blood cells that carries oxygen from your lungs to the rest of your body and returns carbon dioxide back to your lungs.",
        whyImportant: "It helps determine if you have anemia (too few red blood cells) or polycythemia (too many red blood cells), both of which can cause health problems.",
        lowMeaning: "Your hemoglobin is lower than normal, which may indicate anemia. This means your blood may not carry enough oxygen to your body's tissues. You might feel tired, weak, or short of breath.",
        highMeaning: "Your hemoglobin is higher than normal, which could indicate dehydration, lung disease, or polycythemia vera. Your blood may be thicker than normal.",
        possibleCausesLow: ["Iron deficiency", "Vitamin B12 deficiency", "Chronic diseases", "Blood loss", "Bone marrow problems"],
        possibleCausesHigh: ["Dehydration", "Smoking", "Living at high altitude", "Lung disease", "Polycythemia vera"],
        whenToConsult: "Consult a doctor if your hemoglobin is significantly above or below the normal range, or if you experience symptoms like fatigue, weakness, dizziness, or shortness of breath.",
        suggestions: {
            low: ["Eat iron-rich foods like spinach, red meat, and lentils", "Include vitamin C-rich foods to help iron absorption", "Stay hydrated", "Get regular checkups", "Consider iron supplements after consulting a doctor"],
            high: ["Stay well hydrated", "Avoid smoking", "Reduce red meat intake", "Get regular exercise", "Follow up with your doctor"]
        }
    },
    wbc: {
        name: "White Blood Cells (WBC)",
        aliases: ["white blood cell", "leukocytes", "leukocyte count", "total wbc", "wbc count", "total leucocyte count", "tlc"],
        unit: "cells/µL",
        ranges: {
            default: { low: 4000, high: 11000 }
        },
        whatItMeasures: "White blood cells are part of your immune system. They help fight infections, diseases, and foreign invaders in your body.",
        whyImportant: "WBC count helps detect infections, immune system disorders, allergies, and even blood cancers like leukemia.",
        lowMeaning: "A low WBC count (leukopenia) means your body may have difficulty fighting infections. Your immune system might be weakened.",
        highMeaning: "A high WBC count (leukocytosis) usually indicates your body is fighting an infection or inflammation. In rare cases, it could indicate more serious conditions.",
        possibleCausesLow: ["Viral infections", "Bone marrow disorders", "Autoimmune conditions", "Certain medications", "Severe infections"],
        possibleCausesHigh: ["Bacterial infections", "Inflammation", "Allergic reactions", "Stress", "Leukemia"],
        whenToConsult: "If your WBC count is very high or very low, or if you have frequent infections, fever, or unexplained fatigue.",
        suggestions: {
            low: ["Maintain good hygiene to prevent infections", "Eat a balanced diet rich in fruits and vegetables", "Get adequate sleep", "Avoid crowded places when sick", "Consult your doctor about immune support"],
            high: ["Complete any prescribed antibiotic courses", "Rest and recover properly", "Stay hydrated", "Manage stress levels", "Follow up if counts remain elevated"]
        }
    },
    rbc: {
        name: "Red Blood Cells (RBC)",
        aliases: ["red blood cell", "erythrocytes", "rbc count", "erythrocyte count"],
        unit: "million cells/µL",
        ranges: {
            male: { low: 4.7, high: 6.1 },
            female: { low: 4.2, high: 5.4 },
            default: { low: 4.2, high: 6.1 }
        },
        whatItMeasures: "Red blood cells carry oxygen throughout your body and remove carbon dioxide. They contain hemoglobin, the protein that binds oxygen.",
        whyImportant: "RBC count helps diagnose conditions like anemia, dehydration, and bone marrow disorders.",
        lowMeaning: "A low RBC count may indicate anemia, meaning your body isn't getting enough oxygen. You may feel tired or weak.",
        highMeaning: "A high RBC count could indicate dehydration, heart disease, or a condition where your body makes too many red blood cells.",
        possibleCausesLow: ["Iron deficiency", "Blood loss", "Chronic disease", "Kidney problems", "Nutritional deficiencies"],
        possibleCausesHigh: ["Dehydration", "Heart disease", "Pulmonary fibrosis", "Smoking", "Living at high altitude"],
        whenToConsult: "If your RBC count is outside the normal range and you experience symptoms like fatigue, shortness of breath, or dizziness.",
        suggestions: {
            low: ["Eat iron-rich foods", "Include folate-rich foods like leafy greens", "Stay hydrated", "Avoid excessive tea or coffee with meals", "Get regular blood tests"],
            high: ["Drink plenty of water", "Quit smoking if applicable", "Exercise moderately", "Follow up with your doctor", "Avoid iron supplements unless prescribed"]
        }
    },
    platelets: {
        name: "Platelets",
        aliases: ["platelet count", "thrombocytes", "plt"],
        unit: "cells/µL",
        ranges: {
            default: { low: 150000, high: 400000 }
        },
        whatItMeasures: "Platelets are tiny cell fragments that help your blood clot. They stick together to seal cuts and wounds.",
        whyImportant: "Platelet count helps detect bleeding disorders, bone marrow problems, and certain diseases.",
        lowMeaning: "A low platelet count (thrombocytopenia) means your blood may not clot properly. You may bruise easily or bleed more than usual.",
        highMeaning: "A high platelet count (thrombocytosis) means you may be at increased risk of blood clots, which can lead to stroke or heart attack.",
        possibleCausesLow: ["Viral infections", "Certain medications", "Autoimmune diseases", "Liver disease", "Bone marrow problems"],
        possibleCausesHigh: ["Inflammation", "Infection", "Iron deficiency", "Certain cancers", "Post-surgery recovery"],
        whenToConsult: "If you have unexplained bruising, prolonged bleeding from cuts, or blood clots.",
        suggestions: {
            low: ["Avoid activities that could cause injury", "Avoid blood-thinning medications unless prescribed", "Eat foods rich in vitamin K", "Stay hydrated", "Get regular checkups"],
            high: ["Stay active with regular exercise", "Maintain a healthy weight", "Stay well hydrated", "Eat anti-inflammatory foods", "Follow up regularly with your doctor"]
        }
    },
    glucose: {
        name: "Blood Glucose (Fasting)",
        aliases: ["blood sugar", "fasting glucose", "fbs", "fasting blood sugar", "glucose fasting", "blood glucose"],
        unit: "mg/dL",
        ranges: {
            default: { low: 70, high: 100 }
        },
        whatItMeasures: "Blood glucose measures the amount of sugar in your blood. Glucose is your body's main source of energy.",
        whyImportant: "It helps detect diabetes and pre-diabetes. Managing blood sugar is crucial for preventing complications.",
        lowMeaning: "Low blood sugar (hypoglycemia) means your body doesn't have enough glucose for energy. You may feel shaky, dizzy, or confused.",
        highMeaning: "High blood sugar (hyperglycemia) may indicate diabetes or pre-diabetes. Over time, high blood sugar can damage your organs.",
        possibleCausesLow: ["Skipping meals", "Too much insulin", "Excessive exercise", "Alcohol consumption", "Certain medications"],
        possibleCausesHigh: ["Diabetes", "Pre-diabetes", "Stress", "Certain medications", "Pancreatic issues"],
        whenToConsult: "If your fasting glucose is above 100 mg/dL or below 70 mg/dL, especially if you have symptoms.",
        suggestions: {
            low: ["Eat regular, balanced meals", "Carry glucose tablets or juice", "Monitor blood sugar regularly", "Avoid skipping meals", "Talk to your doctor about medication adjustments"],
            high: ["Reduce sugar and refined carb intake", "Exercise regularly (30 min/day)", "Maintain a healthy weight", "Monitor blood sugar regularly", "Increase fiber intake"]
        }
    },
    cholesterol: {
        name: "Total Cholesterol",
        aliases: ["cholesterol", "total cholesterol", "tc"],
        unit: "mg/dL",
        ranges: {
            default: { low: 0, high: 200 }
        },
        whatItMeasures: "Cholesterol is a waxy substance in your blood. Your body needs it to build cells, but too much can increase your risk of heart disease.",
        whyImportant: "High cholesterol can lead to plaque buildup in arteries, increasing risk of heart attack and stroke.",
        lowMeaning: "Very low cholesterol is uncommon but may be associated with certain health conditions. Generally, lower cholesterol is better.",
        highMeaning: "High cholesterol increases your risk of heart disease and stroke. Plaque can build up in your arteries, restricting blood flow.",
        possibleCausesLow: ["Hyperthyroidism", "Liver disease", "Malnutrition", "Certain genetic conditions"],
        possibleCausesHigh: ["Poor diet", "Lack of exercise", "Obesity", "Smoking", "Genetics", "Diabetes"],
        whenToConsult: "If your total cholesterol is above 200 mg/dL, especially if you have other risk factors for heart disease.",
        suggestions: {
            low: ["Eat a balanced diet", "Include healthy fats like nuts and olive oil", "Regular health checkups", "Discuss with your doctor"],
            high: ["Reduce saturated and trans fats", "Exercise regularly (at least 150 min/week)", "Increase fiber intake", "Eat more fruits, vegetables, and whole grains", "Maintain a healthy weight", "Quit smoking"]
        }
    },
    creatinine: {
        name: "Creatinine",
        aliases: ["serum creatinine", "creat"],
        unit: "mg/dL",
        ranges: {
            male: { low: 0.7, high: 1.3 },
            female: { low: 0.6, high: 1.1 },
            default: { low: 0.6, high: 1.3 }
        },
        whatItMeasures: "Creatinine is a waste product produced by your muscles during normal activity. Your kidneys filter it out of your blood.",
        whyImportant: "It's one of the best indicators of kidney function. High levels may suggest your kidneys aren't working properly.",
        lowMeaning: "Low creatinine is usually not a concern but may indicate reduced muscle mass or certain liver conditions.",
        highMeaning: "High creatinine may indicate kidney disease or kidney damage. Your kidneys may not be filtering waste effectively.",
        possibleCausesLow: ["Low muscle mass", "Aging", "Certain liver conditions", "Very low protein diet"],
        possibleCausesHigh: ["Kidney disease", "Dehydration", "High protein diet", "Intense exercise", "Certain medications"],
        whenToConsult: "If your creatinine is elevated, especially if you have symptoms like swelling, fatigue, or changes in urination.",
        suggestions: {
            low: ["Maintain healthy muscle mass through exercise", "Eat adequate protein", "Stay hydrated", "Regular health checkups"],
            high: ["Stay well hydrated", "Reduce excessive protein intake", "Avoid NSAIDs (pain relievers)", "Monitor blood pressure", "Follow up with kidney function tests"]
        }
    },
    urea: {
        name: "Blood Urea",
        aliases: ["bun", "blood urea nitrogen", "urea nitrogen"],
        unit: "mg/dL",
        ranges: {
            default: { low: 7, high: 20 }
        },
        whatItMeasures: "Urea is a waste product formed when your body breaks down protein. It's filtered by your kidneys and removed in urine.",
        whyImportant: "Blood urea levels help assess kidney function and can indicate dehydration or protein intake issues.",
        lowMeaning: "Low urea may indicate liver disease, malnutrition, or overhydration.",
        highMeaning: "High urea may indicate kidney problems, dehydration, or high protein diet. Your kidneys may not be filtering waste effectively.",
        possibleCausesLow: ["Liver disease", "Low protein diet", "Overhydration", "Malnutrition"],
        possibleCausesHigh: ["Kidney disease", "Dehydration", "High protein diet", "Heart failure", "Urinary tract obstruction"],
        whenToConsult: "If your urea levels are significantly outside the normal range, especially with symptoms like fatigue or swelling.",
        suggestions: {
            low: ["Eat adequate protein", "Stay properly hydrated", "Maintain liver health", "Regular health checkups"],
            high: ["Drink plenty of water", "Moderate protein intake", "Avoid excessive red meat", "Monitor kidney function", "Reduce salt intake"]
        }
    }
};

// Helper to find a test by name or alias  
export function findTest(testName) {
    const normalized = testName.toLowerCase().trim();
    for (const [key, test] of Object.entries(medicalKnowledge)) {
        if (key === normalized || test.name.toLowerCase() === normalized ||
            test.aliases.some(a => normalized.includes(a) || a.includes(normalized))) {
            return { key, ...test };
        }
    }
    return null;
}

export default medicalKnowledge;
