"use client";
import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export default function ChatbotPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ user: string; bot: string }[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput("");

    try {
      const response = await fetch("http://localhost:5000/chat/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log("Chatbot Response:", data); // Debugging

      const botMessage = data.response || "No response from bot.";

      // Update chat messages
      setMessages((prevMessages) => [
        ...prevMessages,
        { user: userMessage, bot: botMessage },
      ]);
    } catch (error) {
      console.error("Error sending message:", error);

      setMessages((prevMessages) => [
        ...prevMessages,
        { user: userMessage, bot: "Something went wrong. Please try again!" },
      ]);
    }
  };


  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {isOpen && (
        <div className="fixed bottom-16 right-6 w-80 bg-white shadow-lg rounded-xl p-4 border border-gray-300">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-lg font-semibold">Chat Support</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          </div>

          <div className="h-64 overflow-y-auto p-2 space-y-2">
            {messages.map((msg, index) => (
              <div key={index} className="text-sm">
                <p className="text-blue-500 font-bold">You: {msg.user}</p>
                <p className="text-gray-700">Bot: {msg.bot}</p>
              </div>
            ))}
          </div>

          <div className="border-t pt-2 flex">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="w-full p-2 border rounded-l-md focus:outline-none"
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="bg-blue-500 text-white px-3 rounded-r-md hover:bg-blue-600"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
