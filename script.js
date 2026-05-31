function sendMessage(){

  const sender =
  document.getElementById("sender").value;

  const input =
  document.getElementById("messageInput");

  const message = input.value;

  if(message === "") return;

  const chatBox =
  document.getElementById("chatBox");

  const msgDiv =
  document.createElement("div");

  msgDiv.classList.add("message");
  msgDiv.classList.add(sender);

  const now = new Date();

  const time =
  now.getHours() + ":" +
  now.getMinutes();

  msgDiv.innerHTML = `
    ${message}
    <div class="time">${time}</div>
  `;

  chatBox.appendChild(msgDiv);

  input.value = "";

  chatBox.scrollTop =
  chatBox.scrollHeight;
}

function clearChat(){

  document.getElementById("chatBox")
  .innerHTML = "";
}