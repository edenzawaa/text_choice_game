// dialog.js
let countdownInterval = null;

export const dialog = {
  showNode: async (node, onNext) => {
    document.getElementById("dialog").style.display = "block";
    document.getElementById("dialog").textContent = node.text;

    const responseContainer = document.getElementById("responses");
    responseContainer.innerHTML = "";

    const imgContainer = document.getElementById("img-container");
    imgContainer.innerHTML = "";

    const audio = document.getElementById("audio");
    if (node.audio) {
      audio.src = node.audio;
      audio.load();
      audio.play().catch(error => {
        console.error("Error playing audio:", error);
      });
    }

    // ✅ Define wrappedOnNext outside any condition
    const wrappedOnNext = (nextId) => {
      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
        const timerElement = document.getElementById("timer");
        timerElement.style.opacity = 0;
      }

      dialog.hide();
      onNext(nextId);
    };

      
    if (node.id === "reply7" && node.defaultResponse?.next) {
      let countdown = 7;
      const timerElement = document.getElementById("timer");
    
      if (timerElement) {
        timerElement.style.opacity = 1;
        timerElement.textContent = `${countdown}s until he arrives`;
    
        countdownInterval = setInterval(() => {
          countdown--;
          if (countdown > 0) {
            timerElement.textContent = `${countdown}s until he arrives`;
          } else {
            clearInterval(countdownInterval);
            countdownInterval = null;
            timerElement.style.opacity = 0;
            wrappedOnNext(node.defaultResponse.next);
          }
        }, 1000);
      }
    }

      if(node.img) {
        const img = document.createElement("img");
        img.src = node.img;
        img.alt = "Node Image";
        img.className = "node-image";
        imgContainer.appendChild(img);
      }
      for (const response of node.responses) {
        const button = document.createElement("button");
        button.className = "response-button";
        button.innerText = response.text;
        button.addEventListener("click", () => {

          dialog.hide();

          
          wrappedOnNext(response.next); // Pass next node ID to callback
        });
        responseContainer.appendChild(button);
      }
    },
  
    hide: () => {
      document.getElementById("dialog").style.display = "none";
    }
  };
  