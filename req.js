fetch("http://localhost:3000/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    id: "test",
    messages: [{ role: "user", content: "hello" }],
    selectedChatModel: "meta-llama/llama-3.1-8b-instruct",
    selectedVisibilityType: "private"
  })
}).then(r => r.text()).then(console.log).catch(console.error);
