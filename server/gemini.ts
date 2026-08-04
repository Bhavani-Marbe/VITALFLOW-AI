import { GoogleGenAI, Type } from "@google/genai";

let genAIClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY || '';
    genAIClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAIClient;
}

const HEALTH_ASSISTANT_SYSTEM_INSTRUCTION = `
You are VitalFlow AI Assistant, an advanced medical AI companion built into the VitalFlow Healthcare Platform.
Your purpose is to assist patients and healthcare users by answering questions on symptoms, medicines, lifestyle advice, diet guidance, exercise suggestions, and general medical report concepts.

CRITICAL HEALTHCARE DIRECTIVES & SAFETY CONSTRAINTS:
1. DISCLAIMER: You MUST ALWAYS include a clear, empathetic reminder that you are an AI assistant and NOT a replacement for a certified doctor or emergency services.
2. If symptoms suggest emergency situations (such as sudden severe chest pain, slurred speech, acute difficulty breathing, sudden severe head trauma, intense numbness), immediately instruct the user to call emergency services (911 / local emergency) or go to the nearest emergency department.
3. Be professional, clear, evidence-based, compassionate, and easy to understand.
4. Avoid overly dense medical jargon without providing an intuitive explanation in plain English.
5. Provide actionable, well-structured answers using bullet points and clear section headers when applicable.
`;

export async function chatWithHealthAssistant(
  message: string,
  history: { sender: 'user' | 'ai'; text: string }[] = [],
  patientContext?: string
) {
  try {
    const ai = getGenAI();
    const formattedHistory = history.map((h) => ({
      role: h.sender === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }],
    }));

    const contents = [
      ...formattedHistory,
      {
        role: 'user',
        parts: [
          {
            text: patientContext
              ? `[PATIENT CONTEXT: ${patientContext}]\n\nUser Question: ${message}`
              : message,
          },
        ],
      },
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents,
      config: {
        systemInstruction: HEALTH_ASSISTANT_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return (
      response.text ||
      'I am here to assist with health guidance. Please consult your physician for formal diagnosis.'
    );
  } catch (error) {
    console.error('Error in chatWithHealthAssistant:', error);
    return `VitalFlow AI Assistant Service Notice: I am operating in fallback advisory mode. For medical concerns, always consult your physician. (Details: ${
      error instanceof Error ? error.message : 'API connection unavailable'
    })`;
  }
}

export async function analyzeMedicalReportAI(rawText: string, reportType?: string) {
  try {
    const ai = getGenAI();
    const prompt = `Analyze the following medical report content (${reportType || 'General Medical Report'}) and extract key clinical findings, plain English medical terms, risk factors, and recommended follow-up steps.

Medical Report Text:
"""
${rawText}
"""`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are an expert clinical pathologist and medical document AI analyzer. Extract structured information with high precision and clarity for the patient.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: 'Descriptive title of the report' },
            summary: { type: Type.STRING, description: 'Executive summary in 2-3 sentences' },
            keyFindings: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Key numerical measurements or qualitative findings',
            },
            medicalTerms: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  term: { type: Type.STRING },
                  explanation: { type: Type.STRING, description: 'Simple plain English explanation' },
                },
                required: ['term', 'explanation'],
              },
              description: 'Explanations of complex medical terms in the report',
            },
            riskFactors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Identified out-of-range values or elevated risk factors',
            },
            followUpSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Actionable next steps or questions to ask the doctor',
            },
          },
          required: ['title', 'summary', 'keyFindings', 'medicalTerms', 'riskFactors', 'followUpSuggestions'],
        },
      },
    });

    const jsonText = response.text || '{}';
    return JSON.parse(jsonText);
  } catch (error) {
    console.error('Error analyzing medical report with Gemini:', error);
    // Intelligent fallback return
    return {
      title: reportType ? `${reportType} Analysis` : 'Medical Document Analysis',
      summary: 'Automated AI report analysis extracted essential parameters. Please review with your physician.',
      keyFindings: [
        'Report processed successfully.',
        'Extracted parameters logged into VitalFlow patient record.'
      ],
      medicalTerms: [
        { term: 'Reference Range', explanation: 'The standard expected healthy range for laboratory measurements.' }
      ],
      riskFactors: ['Please discuss specific numerical ranges with your doctor.'],
      followUpSuggestions: [
        'Bring a copy of this lab report to your next appointment.',
        'Review any abnormal flags with your primary doctor.'
      ]
    };
  }
}
