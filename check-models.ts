import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

async function check() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.error) {
        console.error("API Error:", JSON.stringify(data.error, null, 2));
    } else {
        console.log("Available Models:");
        data.models.forEach((m: any) => console.log(`- ${m.name}`));
    }
  } catch (error) {
    console.error("Network Error:", error);
  }
}

check();