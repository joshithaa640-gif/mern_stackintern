import React, { useState } from "react";

const AIassistant = () => {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hello! I am your AI Assistant. How can I help you today?"
    }
  ]);

  const [loading, setLoading] = useState(false);

  const handleSend = async () => {

    if (!question.trim() || loading) return;

    const userQuestion = question.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userQuestion }
    ]);

    setQuestion("");
    setLoading(true);

    try {

      const response = await fetch(
        "http://localhost:5000/api/ai/ask",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            question: userQuestion
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: data.answer
        }
      ]);

    } catch (error) {

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Sorry, unable to get a response. Please try again."
        }
      ]);

      console.error(error);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-blue-900">
            AI Assistant
          </h1>

          <p className="text-gray-500 mt-1">
            Ask questions and get instant AI-powered responses.
          </p>
        </div>

        {/* Chat Container */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">

          {/* Chat Header */}
          <div className="bg-blue-900 text-white p-5 flex items-center gap-3">

            <div className="bg-white text-blue-900 rounded-full p-3">
              🤖
            </div>

            <div>
              <h2 className="font-semibold text-lg">
                Student AI Assistant
              </h2>

              <p className="text-sm text-blue-200">
                Online • Powered by Gemini
              </p>
            </div>

          </div>

          {/* Messages */}
          <div className="h-[450px] overflow-y-auto p-6 space-y-5">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`flex ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`max-w-[75%] p-4 rounded-xl ${
                    msg.role === "user"
                      ? "bg-blue-900 text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >

                  <p className="text-xs font-semibold mb-2">
                    {msg.role === "user" ? "You" : "AI Assistant"}
                  </p>

                  <p className="text-sm whitespace-pre-wrap">
                    {msg.text}
                  </p>

                </div>

              </div>

            ))}

            {loading && (
              <div className="text-gray-500 text-sm">
                AI is thinking...
              </div>
            )}

          </div>

          {/* Input Area */}
          <div className="border-t p-5">

            <div className="flex gap-3">

              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSend();
                }}
                placeholder="Type your question here..."
                className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                onClick={handleSend}
                disabled={loading || !question.trim()}
                className="bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 disabled:opacity-50"
              >
                Send
              </button>

            </div>

            <p className="text-xs text-gray-400 mt-3 text-center">
              AI-generated responses may not always be accurate.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AIassistant;