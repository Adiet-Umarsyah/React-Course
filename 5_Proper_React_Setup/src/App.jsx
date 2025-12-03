import { useState } from "react"; // this import that don't have "./" or "/" meant for the computer to look insde the node module folder for the package
// and we don't need to import the entire library just what we need like just the useState

import { ChatInput } from "./components/ChatInput";
// without the curly bracket it is for default export, while the one with the curly bracket is called named export
import ChatMessages from "./components/ChatMessages";
// vite allow us to import any file, example the css file we use
import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState([]);
  // const [chatMessages, setChatMessages] = array;
  // const chatMessages = array[0];
  // const setChatMessages = array[1];

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
