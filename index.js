import express from "express";
import main from "./src/aicomm/ai.model.js";

const app = express();
app.use(express.json());




const chatdatabase ={}



app.post("/chat", async (req, res) => {
  try {
    const { id , msg } = req.body;

    if (!msg || !id) {
      return res.status(400).json({ error: "Message is required or id is missing" });
    }


    //if user not exist create new chat
    if(!chatdatabase[id]){
      chatdatabase[id] = []
    }

    // we want summary so we have extract history of chat with id
    const history = chatdatabase[id];

    // add current message + history in form of array 
 
    const promptmessage = [
      ...history,
      { role: "user", parts: [{ text: msg }] }
    ];

    // push to history
    const answer = await main(promptmessage);
    history.push({ role: "user", parts: [{ text: msg }] });
    history.push({ role: "model", parts: [{ text: answer }] });



    res.status(200).json({ answer });
  } catch (error) {
    console.error("Error processing request to model:", error);
    res.status(500).json({ error: "Failed to process request" });
  }
});

// start server
const PORT =  3000;
app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});
