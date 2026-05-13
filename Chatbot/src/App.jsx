import { useState, useEffect, useRef } from "react";
import "./Message.css";
import "./App.css";
import Header from "./Header";
import MessageList from "./MessageList";
import Input from "./Input";

function App() {
  let msg_data = [];

  let [msgs, setmsgs] = useState(msg_data);
  let [inputData, setInputData] = useState("");
  let [isTyping, setIsTyping] = useState(false);
  let [errorMsg, setErrorMsg] = useState("");
  const sendMessageToAI = async (message, history) => {
    try {
      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_KEY}`,
            "Content-Type": "application/json",
            "HTTP-Referer": "http://localhost:5173",
            "X-Title": "Chatbot App",
          },
          body: JSON.stringify({
            model: "openrouter/auto",
            messages: [
              ...history.map((m) => ({
                role: m.sender === "bot" ? "assistant" : "user",
                content: m.msg,
              })),
              { role: "user", content: message },
            ],
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        console.error("OpenRouter Error:", data);
        setErrorMsg("Network Error");
        return "Error 😢";
      }

      return data.choices?.[0]?.message?.content || "No response 😢";
    } catch (error) {
      console.error("Fetch Error:", error);
      setErrorMsg("API Error");
      return "Error 😢";
    }
  };

  const deleteMsg = (id) => {
    setmsgs((prev) => prev.filter((m) => m.id !== id))
  }
  let endRef = useRef(null);
  useEffect(() => {
    endRef?.current.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);
  const handleInputChange = (e) => {
    setInputData(e.target.value);
  };

    useEffect(()=>{
   const saved = localStorage.getItem("messages"); // string to array
   if(saved){
    setmsgs(JSON.parse(saved));
   }
  },[]); //Empty brackets -> it 'll run one time

  useEffect(()=>{
    localStorage.setItem("messages" , JSON.stringify(msgs)); //array to string
  },[msgs])

  const handleSubmit = async () => {
    if (inputData.trim() === "" || isTyping) {
      return;
    }
    const newUserMsg = {
      id: crypto.randomUUID(),
      msg: inputData.toLowerCase(),
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setmsgs((prev) => [...prev, newUserMsg]);
    setIsTyping(true);
    setInputData("");
    
     const updatedHistory = [...msgs, newUserMsg];
    const reply = await sendMessageToAI(newUserMsg.msg,  updatedHistory);

    const newBotMsg = {
      id: crypto.randomUUID(),
      msg: reply,
      sender: "bot",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

   setmsgs((prev) => [...prev, newBotMsg]);
    setIsTyping(false);
  };

  return (
    <div className="main-container">
      <Header />
      {msgs.length === 0 && (
        <div className="welcome">
          <h1>Welcome 👋</h1>
          <p>Start the conversation</p>
        </div>
      )}
      <MessageList
        msgs={msgs}
        isTyping={isTyping}
        endRef={endRef}
        errorMsg={errorMsg}
        deleteMsg={deleteMsg}
      />
      <Input
        inputData={inputData}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
      />
    </div>
  );
}

export default App;
