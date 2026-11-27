(() => {
  const data = window.portfolioChatbotData;
  if (!Array.isArray(data)) throw new Error("Chatbot data did not load.");
  const panel = document.querySelector("#chat-panel");
  const launcher = document.querySelector("#chat-launcher");
  const closeButton = document.querySelector("#chat-close");
  const messages = document.querySelector("#chat-messages");
  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#chat-input");

  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matchesWholeKeyword = (question, keyword) => {
    const pattern = new RegExp(`(^|[^\\p{L}\\p{N}_])${escapeRegExp(keyword)}(?=$|[^\\p{L}\\p{N}_])`, "iu");
    return pattern.test(question);
  };

  const appendMessage = (text, sender, topics = []) => {
    const message = document.createElement("div");
    message.className = `chat-message chat-message-${sender}`;
    const content = document.createElement("p");
    content.textContent = text;
    message.append(content);

    if (topics.length) {
      const buttons = document.createElement("div");
      buttons.className = "chat-quick-buttons";
      buttons.setAttribute("aria-label", "Quick questions");
      topics.forEach((topic) => {
        const button = document.createElement("button");
        button.className = "chat-quick-button";
        button.type = "button";
        button.textContent = topic.topic;
        button.addEventListener("click", () => answerTopic(topic));
        buttons.append(button);
      });
      message.append(buttons);
    }

    messages.append(message);
    messages.scrollTop = messages.scrollHeight;
  };

  const quickTopics = data.filter((topic) => ["About", "Skills", "Projects", "Internship", "Education", "Contact"].includes(topic.topic));
  const answerTopic = (topic) => {
    appendMessage(topic.topic, "user");
    appendMessage(topic.answer, "assistant");
  };

  const answerQuestion = (question) => {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      appendMessage("Please type a question or choose a topic.", "assistant", quickTopics);
      return;
    }

    appendMessage(trimmedQuestion, "user");
    const matchesQuestion = (topic) => topic.keywords.some((keyword) => matchesWholeKeyword(trimmedQuestion, keyword));
    const matchedTopic = data.find((topic) => !quickTopics.includes(topic) && matchesQuestion(topic))
      || quickTopics.find(matchesQuestion);
    if (matchedTopic) {
      appendMessage(matchedTopic.answer, "assistant");
      return;
    }

    appendMessage("I don’t have that information in the portfolio. Try one of these topics:", "assistant", quickTopics);
  };

  const openChat = () => {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    input.focus();
  };

  const closeChat = () => {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  };

  launcher.addEventListener("click", openChat);
  closeButton.addEventListener("click", closeChat);
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeChat();
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    answerQuestion(input.value);
    input.value = "";
    input.focus();
  });

  appendMessage("Hi! Ask me about Akshita’s portfolio, or choose a topic.", "assistant", quickTopics);
})();
