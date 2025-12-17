const functions = require("firebase-functions");
const admin = require("firebase-admin");
const { GoogleGenerativeAI } = require("@google/generative-ai");

admin.initializeApp();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.generateQuiz = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "The function must be called while authenticated."
    );
  }

  const { topic } = data;

  if (!topic) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "The function must be called with a 'topic' argument."
    );
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `Generate a multiple-choice quiz with 4 options about ${topic}. Provide the question, options, and the correct answer in JSON format.`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const quiz = JSON.parse(text);

    return { quiz };
  } catch (error) {
    console.error(error);
    throw new functions.https.HttpsError(
      "internal",
      "An error occurred while generating the quiz."
    );
  }
});
