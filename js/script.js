

//   document.addEventListener("DOMContentLoaded", () => {
//     const heartIcon = document.getElementsByClassName("heart-icon");
//     const loveCount = document.getElementById("love-count");

//     heartIcon.addEventListener("click", () => {
//       loveCount.innerHTML++;
//     });
//   });



  document.addEventListener("DOMContentLoaded", () => {
    const heartIcons = document.querySelectorAll(".heart-icon");
    const loveCount = document.getElementById("love-count");

    heartIcons.forEach(icon => {
      icon.addEventListener("click", () => {
        loveCount.textContent = parseInt(loveCount.textContent, 10) + 1;
      });
    });
  });

      /* copy count function */

  document.addEventListener("DOMContentLoaded", () => {
    const copyButtons = document.querySelectorAll(".copy-btn");
    const copyCountEl = document.getElementById("copy-count");

    let copyCount = 0;

    copyButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        copyCount++;
        copyCountEl.textContent = copyCount;
        console.log("Copied! Total count:", copyCount);
      });
    });
  });



//  call btn and coin count


  document.addEventListener("DOMContentLoaded", () => {
    const callButtons = document.querySelectorAll(".call-btn");
    const coinCountEl = document.getElementById("coin-count");

    callButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        let coins = parseInt(coinCountEl.textContent, 10);

        if (coins >= 20) {
          coins -= 20;
          coinCountEl.textContent = coins;
          alert("call placed what for some time")
          console.log("Call placed! Remaining coins:", coins);
          // you can also add your call logic here
        } else {
          alert("Insufficient coins!");
        }
      });
    });
  });

      // call history 


document.addEventListener("DOMContentLoaded", () => {
  const callButtons = document.querySelectorAll(".call-btn");
  const callInfo = document.getElementById("call-info");
  const callName = document.getElementById("call-name");
  const callNumber = document.getElementById("call-number");
  const clearCall = document.getElementById("clear-call");

  callButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      let name = btn.closest(".border").querySelector("h1").innerText;
      let number = btn.closest(".border").querySelector(".text-3xl").innerText;

      callName.textContent = name;
      callNumber.textContent = number;
      callInfo.classList.remove(""); // Show box
    });
  });

  clearCall.addEventListener("click", () => {
    callName.textContent = "";
    callNumber.textContent = "";
    callInfo.classList.add(""); // Hide box
  });
});




document.addEventListener("DOMContentLoaded", () => {
  const callButtons = document.querySelectorAll(".call-btn");
  const historyList = document.getElementById("call-history-list");
  const clearBtn = document.getElementById("clear-history");
  let callCount = 0;

  callButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Get the name and number from the card
      const card = btn.closest(".border");
      const name = card.querySelector("h1").innerText;
      const number = card.querySelector(".text-3xl").innerText;

      callCount++;
      const li = document.createElement("li");
      li.textContent = `${callCount}. ${name} - ${number}`;
      
      historyList.appendChild(li);
    });
  });

  // Clear history
  clearBtn.addEventListener("click", () => {
    historyList.innerHTML = "";
    callCount = 0;
  });
});





