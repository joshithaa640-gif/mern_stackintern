import ai from "../config/gemini.js"
import sanitizeOutput from "../utils/sanitizeOutput.js";
export const askGemini = async (req,res) => {
    try {
        //get question from frontend
        const {question} = req.body;

        //check question
        if(!question || typeof question !=="string" || !question.trim()){
            return res.status(400).json({
                message:"please enter a question"
            });
        }
        //send question to gemini
        const response = await ai.models.generateContent({
            model:"gemini-3.5-flash-lite",
            contents:question.trim()
        });

        //get AI answer
        const answer = sanitizeOutput(response.text||"");
        //send answer to frontend
        return res.status(200).json({
            success:true,
            answer
        });
    }
    catch(error){
        console.error("Gemini error:",error.message);
        return res.status(500).json({
            success:false,
            message:"unable to generate AI response"
        });
    }
};