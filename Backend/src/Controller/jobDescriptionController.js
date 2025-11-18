const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

module.exports.generateJobDescription = async (req, res) => {
  try {
    const { title, department, companyName, companyAbout } = req.body;

    const prompt = `
Generate a professional job description:

Title: ${title}
Department: ${department}
Company Name: ${companyName}
About the Company: ${companyAbout}

Include:
- Professional Overview
- Key Responsibilities
- Required Skills
- Preferred Skills
- Salary Range (INR)
- Growth Opportunities
`;

    // Choose Gemini model
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash", // fast + cheap + recommended
    });

    const result = await model.generateContent(prompt);

    res.json({
      success: true,
      text: result.response.text(),
    });

  } catch (err) {
    console.error("🔥 GEMINI INTERNAL ERROR:", err);
    res.status(500).json({
      success: false,
      error: err.message,
      details: err,
    });
  }
};
