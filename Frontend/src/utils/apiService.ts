import axios from "axios";

interface JobDescriptionParams {
  title?: string;
  department?: string;
  companyName?: string;
  companyAbout?: string;
  responsibilities?: string;
}

export const generateJobDescription = async (params: JobDescriptionParams) => {
  try {
    const response = await axios.post(
      "http://localhost:8080/api/gemini/generate-description",
      params
    );

    return response.data.text;  // SAME structure as before
  } catch (error) {
    console.error("Frontend error generating description:", error);
    throw new Error("Failed to generate job description");
  }
};
