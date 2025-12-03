import { useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import "./ChatMessages.css";

function ChatMessages({ chatMessages }) {
  // Create a reference to the chat messages container.
  // This lets us directly access the <div> in the DOM.
  const chatMessagesRef = useRef(null);

  // useEffect runs AFTER the component renders.
  // It will run every time 'chatMessages' changes.
  useEffect(() => {
    // Get the actual <div> element from the ref
    const containerElem = chatMessagesRef.current;

    // If the element exists (it will after render)
    if (containerElem) {
      // Make the scroll position jump to the bottom.
      // scrollHeight = full scrollable height of the element.
      // scrollTop = where the scroll bar is positioned.
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);
  // Dependency: run effect again ONLY when chatMessages updates
  // (meaning a new message was added)

  return (
    // Attach the ref to the scrollable container
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
}

// default export is used when you want to export one thing from a file
export default ChatMessages;
