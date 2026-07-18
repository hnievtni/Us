let score = 0;

// Increase score and update UI
function increaseScore() {
  const scoreCount = document.getElementById("score-count");

  score++;
  scoreCount.textContent = score;
  showScore();
}

// Show the score box
function showScore() {
  const scoreElement = document.getElementById("score");
  scoreElement.style.display = "flex";
}

// Hide the score box
function hideScore() {
  const scoreElement = document.getElementById("score");
  scoreElement.style.display = "none";
}

// Fade transition function
  function fadeTransition(callback) {
    const overlay = document.getElementById("transition-overlay");

    overlay.style.transition = "opacity 1.2s ease";
    overlay.style.opacity = "1"; 

    setTimeout(() => {
      callback();
      overlay.style.opacity = "0"; 
    }, 1200);
}

// Parsa's speech
function parsaSays(text) {
  const bubble = document.getElementById("speech-bubble");
  const bubbleText = document.getElementById("speech-text");

  bubbleText.textContent = text;
  bubble.style.display = "flex";
  bubble.style.opacity = "1";

  setTimeout(() => {
    bubble.style.display = "none";
    bubble.style.opacity = "0";
  }, 2500);
}

// Chnage characters to love eyes
function ShowLoveEyesCharacter(levelNumber) {
  const normalCharacters = document.getElementById(`characters-${levelNumber}`);
  const loveEyesCharacters = document.getElementById(`characters-love-eyes-${levelNumber}`);
  
  if (normalCharacters && loveEyesCharacters) {
    normalCharacters.remove();
    loveEyesCharacters.style.display = "flex";
  }
}

// Ending Animation
function shrinkTransparentCircle(duration = 1500, stopAtRadius = 20) {
  const overlay = document.getElementById('black-overlay');
  overlay.style.display = 'block';

  const startRadius = 200;
  const endRadius = stopAtRadius;

  const fps = 60;
  const totalFrames = Math.floor(duration / (1000 / fps));
  let frame = 0;

  function animate() {
    const progress = frame / totalFrames;
    const radius = startRadius + (endRadius - startRadius) * progress;

    overlay.style.setProperty('--radius', `${radius}%`);

    frame++;
    if (radius > endRadius) {
      requestAnimationFrame(animate);
    } 
    else {
      overlay.style.setProperty('--radius', `${endRadius}%`);

      stopBackgroundMusic();
      setTimeout(() => {
        const welcomeScreen = document.getElementById("welcome-screen");
        const level6Screen = document.getElementById("level-6");

        level6Screen.style.display = "none";
        welcomeScreen.style.display = "flex";

        const transitionOverlay = document.getElementById("transition-overlay");
        const blackOverlay = document.getElementById("black-overlay");

        transitionOverlay.style.display = "none";
        blackOverlay.style.display = "none";
      }, 1000);
    }
  }
  animate();
}

// Play background music
function playBackgroundMusic() {
  const audio = document.getElementById("background-music");
  audio.volume = 0;  // Start muted
  audio.play();

  let volume = 0;
  const fadeInInterval = setInterval(() => {
    if (volume < 0.7) {  // Max volume 
      volume += 0.02;
      audio.volume = volume;
    } else {
      clearInterval(fadeInInterval);
    }
  }, 100);  // Increase volume every 100ms
}

// Stop background music
function stopBackgroundMusic() {
  const audio = document.getElementById("background-music");
  let volume = audio.volume;

  const fadeOutInterval = setInterval(() => {
    if (volume > 0) {
      volume -= 0.02;  // smaller step
      audio.volume = volume > 0 ? volume : 0;
    } else {
      clearInterval(fadeOutInterval);
      audio.pause();
      audio.currentTime = 0;  // Reset audio position
    }
  }, 20);  // 20ms step
}

/* ---------------------------------------- Welcom ---------------------------------------- */

window.addEventListener("DOMContentLoaded", () => {
  createStars("stars");

  const startBtn = document.getElementById("start-button");
  startBtn.addEventListener("click", level1);
});

/* ---------------------------------------- Level 1 ---------------------------------------- */

// Level 1
function level1() {
  const welcomeScreen = document.getElementById("welcome-screen");

  const level1Scene = document.getElementById("level-1-scene");
  const level1Screen = document.getElementById("level-1");
  
  showLevelScene();

  function showGameScreen() {
    level1Scene.style.display = "none";
    level1Screen.style.display = "flex"; 
    createStars("stars-1");
    showScore();
    level1Game();
  }

  // Show level scene then game screen
  function showLevelScene() {
    fadeTransition(() => {
      welcomeScreen.style.display = "none";
      level1Scene.style.display = "flex";
    });

    // After 3 seconds, fade and show the game screen
    setTimeout(() => {
      fadeTransition(() => {
        showGameScreen();
      });
    }, 3000);
  }
}

// Creating stars
function createStars(containerId) {
  const sky = document.getElementById(containerId);
  sky.innerHTML = ""; // clear existing stars

  const starImages = ["images/yellow-star.png"];
  const numStars = 25;
  const minDistance = 10;

  let starPositions = JSON.parse(localStorage.getItem("starPositions"));

  if (!starPositions) {
    starPositions = [];
    while (starPositions.length < numStars) {
      const top = Math.random() * 50;
      const left = Math.random() * 100;

      const tooClose = starPositions.some(
        pos => Math.abs(pos.top - top) < minDistance && Math.abs(pos.left - left) < minDistance
      );

      if (!tooClose) {
        starPositions.push({ top, left });
      }
    }
    localStorage.setItem("starPositions", JSON.stringify(starPositions));
  }

  starPositions.forEach(pos => {
    const img = document.createElement("img");
    img.src = starImages[0];
    img.classList.add("star");
    img.style.top = `${pos.top}vh`;
    img.style.left = `${pos.left}vw`;

    const hash = Math.abs(Math.sin(pos.top * 13.37 + pos.left * 42.42));
    const size = 15 + hash * 13;
    img.style.width = `${size}px`;

    sky.appendChild(img);
  });
}

// Level 1 game
function level1Game() {
  const boxesContainer = document.getElementById("boxes-container");
  const boxes = Array.from(document.querySelectorAll(".box"));
  const hiddenHeart = document.getElementById("hidden-heart");

  boxes.forEach(box => {
    box.style.pointerEvents = "none";
  });

  // Pick random box index for the heart
  let heartIndex = Math.floor(Math.random() * boxes.length);

  // Position the heart exactly above the chosen box
  function placeHeartOnBox(index) {
    const box = boxes[index];
    const containerRect = boxesContainer.getBoundingClientRect();
    const boxRect = box.getBoundingClientRect();

    // Calculate heart position relative to container
    const heartTop = boxRect.top - containerRect.top - hiddenHeart.offsetHeight - 5; // 5px above box
    const heartLeft = boxRect.left - containerRect.left + boxRect.width / 2 - hiddenHeart.offsetWidth / 2;

    hiddenHeart.style.top = `${heartTop}px`;
    hiddenHeart.style.left = `${heartLeft}px`;
    hiddenHeart.style.opacity = "1"; // show heart
  }

  placeHeartOnBox(heartIndex);

  // After 2 seconds hide heart and start shuffling boxes
  setTimeout(() => {
    hiddenHeart.style.opacity = "0";
    // Start box shuffle in 4 steps
    animateBoxesStepByStep(boxesContainer, boxes, () => {});
  }, 2000);

  function animateBoxesStepByStep(boxesContainer, boxes, onComplete) {
    // Fixed sequence of swaps between 3 boxes
    const predefinedSwaps = [
      [0, 1],
      [1, 2],
      [0, 2],
      [2, 0],
    ];
  
    function doStep(stepIndex) {
      if (stepIndex >= predefinedSwaps.length) {
        boxes.forEach(box => {
          box.style.pointerEvents = "auto";
        });
        if (typeof onComplete === "function") onComplete();
        return;
      }
  
      const [i, j] = predefinedSwaps[stepIndex];
      const boxA = boxes[i];
      const boxB = boxes[j];
  
      const posA = boxA.getBoundingClientRect();
      const posB = boxB.getBoundingClientRect();
  
      const dxA = posB.left - posA.left;
      const dyA = posB.top - posA.top;
      const dxB = posA.left - posB.left;
      const dyB = posA.top - posB.top;
  
      boxA.style.transition = "transform 0.5s ease";
      boxB.style.transition = "transform 0.5s ease";
      boxA.style.transform = `translate(${dxA}px, ${dyA}px)`;
      boxB.style.transform = `translate(${dxB}px, ${dyB}px)`;
  
      setTimeout(() => {
        // Swap in DOM
        const nextA = boxA.nextSibling === boxB ? boxA : boxA.nextSibling;
        boxesContainer.insertBefore(boxB, nextA);
        boxesContainer.insertBefore(boxA, boxB);
  
        // Reset styles
        boxA.style.transition = "";
        boxB.style.transition = "";
        boxA.style.transform = "";
        boxB.style.transform = "";
  
        // Go to next step
        doStep(stepIndex + 1);
      }, 900);
    }
  
    doStep(0);
  }
  
  // Click handler for guessing the heart's box
  boxes.forEach(box => {
    box.addEventListener("click", () => {
      const selected = Number(box.getAttribute("data-index"));
      const feedback = document.getElementById("feedback-message-1");
      const instructionBox = document.getElementById("game-instruction-box-1");
  
      if (selected === heartIndex) {
        boxes.forEach(box => {
          box.style.pointerEvents = "none";
        });

        feedback.textContent = "!عشق رو پیدا کردی";
  
        // Completely hide after fade-out
        setTimeout(() => {
          instructionBox.style.transition = "opacity 1s ease";
          instructionBox.style.opacity = "0";
          instructionBox.style.display = "none";

          parsaSays("سه و چهار و پنج و شیش تیغارو پشت هم بزن");
          setTimeout(() => {
            instructionBox.style.display = "none";
            ShowLoveEyesCharacter(1);
            increaseScore();

            setTimeout(() => {
              level2();
            }, 1000);

          }, 2000);
        }, 2000);
      } 
      else {
        feedback.textContent = "!دوباره امتحان کن";
  
        // Clear message after 1000ms
        setTimeout(() => {
          feedback.textContent = "";
        }, 1000);
      }
    });
  });  
}

/* ---------------------------------------- Level 2 ---------------------------------------- */

// Level 2
function level2() {
  const level1Screen = document.getElementById("level-1");

  const level2Scene = document.getElementById("level-2-scene");
  const level2Screen = document.getElementById("level-2");
  
  showLevelScene();

  function showGameScreen() {
    level2Scene.style.display = "none";
    level2Screen.style.display = "flex"; 
    createSnowFlakes("snow");
    showScore();
    level2Game();
  }

  // Show level scene then game screen
  function showLevelScene() {
    fadeTransition(() => {
      level1Screen.style.display = "none";
      hideScore();
      level2Scene.style.display = "flex";
    });

    // After 3 seconds, fade and show the game screen
    setTimeout(() => {
      fadeTransition(() => {
        showGameScreen();
      });
    }, 3000);
  }
}

// Creating snow flakes
function createSnowFlakes(containerId) {
  const sky = document.getElementById(containerId);
  sky.innerHTML = ""; // clear existing snow flakes

  const snowImages = ["images/snow-flake.png"];
  const numSnowFlakes = 90;
  const minDistance = 5;

  let snowPositions = JSON.parse(localStorage.getItem("snowPositions"));

  if (!snowPositions) {
    snowPositions = [];
    while (snowPositions.length < numSnowFlakes) {
      const top = Math.random() * 55;
      const left = Math.random() * 100;

      const tooClose = snowPositions.some(
        pos => Math.abs(pos.top - top) < minDistance && Math.abs(pos.left - left) < minDistance
      );

      if (!tooClose) {
        snowPositions.push({ top, left });
      }
    }
    localStorage.setItem("snowPositions", JSON.stringify(snowPositions));
  }

  snowPositions.forEach(pos => {
    const img = document.createElement("img");
    img.src = `${snowImages[0]}?v=${Date.now()}`;
    img.classList.add("snow");
    img.style.top = `${pos.top}vh`;
    img.style.left = `${pos.left}vw`;

    const hash = Math.abs(Math.sin(pos.top * 13.37 + pos.left * 42.42));
    const size = 15 + hash * 13;
    img.style.width = `${size}px`;

    sky.appendChild(img);
  });
}

// Level 2 Game
function level2Game() {
  const parts = ["head", "middle", "bottom"];
  const fallingParts = {};

  parts.forEach(partId => {
    const el = document.getElementById(partId);
    let posY = -250; // Start above the visible screen
    let falling = true;

    // Random horizontal position between 20vw and 80vw
    el.style.left = `${20 + Math.random() * 60}vw`;
    el.style.top = `${posY}px`;
    el.style.display = "block";

    fallingParts[partId] = { el, posY, falling };

    el.style.pointerEvents = "auto"; // Enable clicking
    el.style.cursor = "pointer"; // Show pointer cursor

    el.addEventListener("click", () => {
      if (!fallingParts[partId].falling) return;
      fallingParts[partId].falling = false;
      el.style.display = "none"; // Hide the part when selected
      checkAllSelected();
    });
  });

  function checkAllSelected() {
    // Check if all parts are selected
    const allSelected = parts.every(id => !fallingParts[id].falling);
    const feedback = document.getElementById("feedback-message-2");
    const instructionBox = document.getElementById("game-instruction-box-2");
    const snowman = document.getElementById("snowman");

    if (allSelected) {
      snowman.style.display= "flex";
      snowman.style.opacity = "1";

      feedback.textContent = "!خیلی بامزست";

      setTimeout(() => {
          instructionBox.style.transition = "opacity 1s ease";
          instructionBox.style.opacity = "0";
          instructionBox.style.display = "none";

          parsaSays("تو هم مثل من دیوونه‌ای");
          setTimeout(() => {
            instructionBox.style.display = "none";
            ShowLoveEyesCharacter(2);
            increaseScore();

            setTimeout(() => {
              level3();
            }, 1000);

          }, 2000);
      }, 2000);
    }
  }

  function animate() {
    parts.forEach(partId => {
      const part = fallingParts[partId];
      if (part.falling) {
        part.posY += 3; // Falling speed
        if (part.posY >= window.innerHeight * 0.25) {
          part.posY = -250;
          part.el.style.left = `${30 + Math.random() * 30}vw`;
        }
        part.el.style.top = `${part.posY}px`;
      }
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* ---------------------------------------- Level 3 ---------------------------------------- */

// Level 3
function level3() {
  const level2Screen = document.getElementById("level-2");

  const level3Scene = document.getElementById("level-3-scene");
  const level3Screen = document.getElementById("level-3");
  
  showLevelScene();

  function showGameScreen() {
    level3Scene.style.display = "none";
    level3Screen.style.display = "flex"; 
    showScore();
    level3Game();
  }

  // Show level scene then game screen
  function showLevelScene() {
    fadeTransition(() => {
      level2Screen.style.display = "none";
      hideScore();
      level3Scene.style.display = "flex";
    });

    // After 3 seconds, fade and show the game screen
    setTimeout(() => {
      fadeTransition(() => {
        showGameScreen();
      });
    }, 3000);
  }
}

// Level 3 Game
function level3Game() {
  const jumpButton = document.getElementById("jump-button");
  const jumpButtonPressed = document.getElementById("jump-button-pressed");

  const obstacle = document.querySelector(".obstacle");
  const parsa = document.getElementById("player");

  const feedback = document.getElementById("feedback-message-3");

  let isJumping = false;
  let cancelJump = false;
  let gameOver = false;

  function jump() {
    if (isJumping || gameOver) return;
    isJumping = true;

    const jumpHeight = 10;   
    const jumpSpeed = 0.45;  
    let currentBottom = 39;
    let goingUp = true;

    function animateJump() {
      if (cancelJump || gameOver) {
        isJumping = false;
        parsa.style.bottom = "39vh";
        return;
      }

      if (goingUp) {
        currentBottom += jumpSpeed;
        if (currentBottom >= 39 + jumpHeight) goingUp = false;
      } 
      else {
        currentBottom -= jumpSpeed;
        if (currentBottom <= 39) {
          currentBottom = 39;
          parsa.style.bottom = currentBottom + "vh";
          isJumping = false;
          return;
        }
      }

      parsa.style.bottom = currentBottom + "vh";
      if (!gameOver) requestAnimationFrame(animateJump);
    }

    requestAnimationFrame(animateJump);
  }

  // Jump button 
  jumpButton.addEventListener("click", () => {
    if (gameOver) return;

    jumpButton.style.display = "none";
    jumpButtonPressed.style.display = "block";

    jump();

    setTimeout(() => {
      jumpButton.style.display = "block";
      jumpButtonPressed.style.display = "none";
    }, 300);
  });

  let passedObstacle = false;

  function checkCollision() {
    if (passedObstacle) return false; 

    const parsaRect = parsa.getBoundingClientRect();
    const obstacleRect = obstacle.getBoundingClientRect();

    const groundLevelPx = window.innerHeight * 0.61; 
    const parsaBottomPx = parsaRect.bottom;

    if (parsaBottomPx < groundLevelPx) return false;

    if (parsaRect.left > obstacleRect.right) {
      passedObstacle = true;
      return false;
    }

    const obstacleMiddle = obstacleRect.left + obstacleRect.width / 2;
    const buffer = 15;

    return parsaRect.right >= (obstacleMiddle + buffer);
  }

  function moveObstacle() {
    let obstacleCount = 0;
    const maxObstacleRuns = 5;
    const startLeft = window.innerWidth * 0.6;
    const endLeft = -200;

    obstacle.style.display = "block";
    obstacle.style.position = "fixed";
    obstacle.style.bottom = "39vh";
    obstacle.style.left = `${startLeft}px`;

    let currentLeft = startLeft;
    const speed = 10;

    function step() {
      if (gameOver) return;

      currentLeft -= speed;
      obstacle.style.left = `${currentLeft}px`;

      if (checkCollision()) {
        gameOver = true;
        cancelJump = true;
        isJumping = false;

        parsa.style.transition = "none";
        parsa.style.bottom = "39vh";
        void parsa.offsetHeight;
        parsa.style.transition = "bottom 0.1s ease";

        feedback.textContent = "!دوباره امتحان کن";

        setTimeout(() => {
          feedback.textContent = "";
          obstacle.style.display = "none";

          level3Game();
        }, 1000);
        return;
      }

      if (currentLeft <= endLeft) {
        obstacleCount++;

        if (obstacleCount < maxObstacleRuns) {
          currentLeft = startLeft;
          obstacle.style.left = `${currentLeft}px`;

          passedObstacle = false;

          requestAnimationFrame(step);
        } 
        else {
          const instructionBox = document.getElementById("game-instruction-box-3");
          const cat = document.getElementById("cat-character-3");
          const cageCountainer = document.getElementById("cage-container");
          gameOver = true;

          obstacle.style.display = "none";
          cageCountainer.style.display = "none"

          cat.style.display= "flex";
          cat.style.opacity = "1";

          feedback.textContent = "!تو یه قهرمانی";

          setTimeout(() => {
            instructionBox.style.transition = "opacity 1s ease";
            instructionBox.style.opacity = "0";
            instructionBox.style.display = "none";
              
            ShowLoveEyesCharacter(3);
            parsaSays("دوستای عادی هم رو اینجوری نگاه نمی‌کنن");

            setTimeout(() => {
              instructionBox.style.display = "none";
              increaseScore();

              setTimeout(() => {
                level4();
              }, 500);

            }, 2000);
          }, 2000);
        }
      } 
      else {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }
  moveObstacle();
}

/* ---------------------------------------- Level 4 ---------------------------------------- */

// Level 4
function level4() {
  const level3Screen = document.getElementById("level-3");

  const level4Scene = document.getElementById("level-4-scene");
  const level4Screen = document.getElementById("level-4");
  
  showLevelScene();

  function showGameScreen() {
    level4Scene.style.display = "none";
    level4Screen.style.display = "flex"; 
    showScore();
    level4Game();
  }

  // Show level scene then game screen
  function showLevelScene() {
    fadeTransition(() => {
      level3Screen.style.display = "none";
      hideScore();
      level4Scene.style.display = "flex";
    });

    // After 3 seconds, fade and show the game screen
    setTimeout(() => {
      fadeTransition(() => {
        showGameScreen();
      });
    }, 3000);
  }
}

// Level 4 Game
function level4Game() {
  const switches = document.querySelectorAll("#light-switch-wrapper-4 .switch");
  const lightbulbs = document.querySelectorAll("#light-switch-wrapper-4 .lightbulb");
  const instructionBox = document.getElementById("game-instruction-box-4");

  let animationRunning = false;
  let playerTurn = false;

  let sequence = [];
  let playerSequence = [];

  function resetPlayer() {
    playerSequence = [];
    playerTurn = true;
    showFeedback("");
  }

  function showFeedback(message) {
    const feedbackEl = document.getElementById("feedback-message-4");
    feedbackEl.textContent = message;
  }

  // Reset switches and bulbs to off state & disable clicks
  function resetSwitchesAndBulbs() {
    switches.forEach(sw => {
      sw.src = "images/off-switch.png";
      sw.style.pointerEvents = "none";
    });
    lightbulbs.forEach(lb => {
      lb.src = "images/off-lightbulb.png";
    });
  }

  switches.forEach((sw) => {
    sw.addEventListener("click", () => {
      if (animationRunning || !playerTurn) return;

      const switchId = sw.id; 
      const number = switchId.split("-")[1];
      const lightbulb = document.getElementById(`lightbulb-${number}`);

      // Disable clicks temporarily while light is on
      playerTurn = false;

      // Turn ON the switch and bulb
      sw.src = "images/on-switch.png";
      lightbulb.src = "images/on-lightbulb.png";

      // After 500ms, turn OFF again and continue
      setTimeout(() => {
        sw.src = "images/off-switch.png";
        lightbulb.src = "images/off-lightbulb.png";

        // Now record player's choice and check
        playerSequence.push(number);

        const currentIndex = playerSequence.length - 1;
        if (playerSequence[currentIndex] !== sequence[currentIndex]) {
          showFeedback("!دوباره امتحان کن");
          playerTurn = false;

          // Reset switches and bulbs to off & disable clicks
          resetSwitchesAndBulbs();

          setTimeout(() => {
            showFeedback("");
            playSequence();
          }, 1500);
          return;
        }

        if (playerSequence.length === sequence.length) {
          showFeedback("!چراغ قلب رو روشن کردی");
          playerTurn = false;

          setTimeout(() => {
            instructionBox.style.transition = "opacity 1s ease";
            instructionBox.style.opacity = "0";
            instructionBox.style.display = "none";

            parsaSays("می‌خوای بغلت کنم تا گرم شی؟");
            setTimeout(() => {
              instructionBox.style.display = "none";
              ShowLoveEyesCharacter(4);
              increaseScore();

              setTimeout(() => {
                level5();
              }, 1000);

            }, 2000);
          }, 2000);
        } 
        else {
          // Allow next input
          playerTurn = true;
        }
      }, 500);
    });
  });

  function playSequence() {
    animationRunning = true;

    // Disable clicks during animation
    switches.forEach(sw => sw.style.pointerEvents = "none");

    let index = 0;
    const delay = 1000; 

    const intervalId = setInterval(() => {
      if (index >= sequence.length) {
        clearInterval(intervalId);
        animationRunning = false;
        // Enable clicks after animation
        switches.forEach(sw => sw.style.pointerEvents = "auto");
        resetPlayer();
        return;
      }

      const number = sequence[index];
      const lightbulb = document.getElementById(`lightbulb-${number}`);

      // Light on
      lightbulb.src = "images/on-lightbulb.png";

      setTimeout(() => {
        lightbulb.src = "images/off-lightbulb.png";
      }, delay / 2);

      index++;
    }, delay);
  }

  function startGame() {
    sequence = [];
    for (let i = 0; i < 7; i++) {
      const randomNumber = (Math.floor(Math.random() * lightbulbs.length) + 1).toString();
      sequence.push(randomNumber);
    }

    resetSwitchesAndBulbs();
    playSequence();
  }

  startGame();
}

/* ---------------------------------------- Level 5 ---------------------------------------- */

// Level 5
function level5() {
  const level4Screen = document.getElementById("level-4");

  const level5Scene = document.getElementById("level-5-scene");
  const level5Screen = document.getElementById("level-5");
  
  showLevelScene();

  function showGameScreen() {
    level5Scene.style.display = "none";
    level5Screen.style.display = "flex"; 
    showScore();
    level5Game();
  }

  // Show level scene then game screen
  function showLevelScene() {
    fadeTransition(() => {
      level4Screen.style.display = "none";
      hideScore();
      level5Scene.style.display = "flex";
    });

    // After 3 seconds, fade and show the game screen
    setTimeout(() => {
      fadeTransition(() => {
        showGameScreen();
      });
    }, 3000);
  }
}

// Level 5 Game
function level5Game() {
  const container = document.getElementById("number-grid");
  const codeDisplay = document.getElementById("code-display");

  const feedback = document.getElementById("feedback-message-5");
  const instructionBox = document.getElementById("game-instruction-box-5");

  container.innerHTML = "";
  feedback.textContent = "";
  codeDisplay.textContent = "---- / -- / --";

  const numbers = ["1", "4", "0", "3", "0", "3", "0", "2"];
  const shuffledNumbers = numbers.sort(() => 0.5 - Math.random());
  const codeInputs = [];

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("grid-cell");

    const img = document.createElement("img");

    if (i === 4) {
      // Heart is Enter button
      img.src = "images/heart.png";
      img.alt = "Heart";
      img.classList.add("number");
      img.style.cursor = "pointer";

      img.addEventListener("click", () => {
        if (codeInputs.length < 8) {
          feedback.textContent = "!تاریخ رو کامل نکردی";
          return;
        }
        checkDate();
      });
    } else {
      const number = shuffledNumbers.shift();
      img.src = `images/${number}.png`;
      img.alt = `Number ${number}`;
      img.classList.add("number");
      img.style.cursor = "pointer";

      img.addEventListener("click", () => {
        if (codeInputs.length >= 8) return;
        codeInputs.unshift(number);  // Add digit from right to left
        updateCodeDisplay(codeInputs, codeDisplay);
        feedback.textContent = "";

        img.style.pointerEvents = "none"; // disable further clicks on this number
        img.style.opacity = "0.5";        // visually show disabled
      });
    }

    cell.appendChild(img);
    container.appendChild(cell);
  }

  function updateCodeDisplay(arr, el) {
    const padded = [...Array(8 - arr.length).fill("-"), ...arr];

    const yearArr = padded.slice(0, 4);
    const monthArr = padded.slice(4, 6);
    const dayArr = padded.slice(6, 8);

    // Reverse each section so digits fill from left to right inside each section
    const yearStr = yearArr.reverse().join("");
    const monthStr = monthArr.reverse().join("");
    const dayStr = dayArr.reverse().join("");

    el.textContent = `${yearStr} / ${monthStr} / ${dayStr}`;
  }

  function checkDate() {
    const target = "30413020";
    const userInput = codeInputs.join("");

    if (userInput === target) {
      feedback.textContent = "!خوب شد که اون شب حرفاتو زدی";

      setTimeout(() => {
        instructionBox.style.transition = "opacity 1s ease";
        instructionBox.style.opacity = "0";
        instructionBox.style.display = "none";

        parsaSays("می‌تونم ببوسمت؟");
        setTimeout(() => {
          instructionBox.style.display = "none";
          ShowLoveEyesCharacter(5);
          increaseScore();

          setTimeout(() => {
            level6();
          }, 1000);

        }, 2000);
      }, 2000);
      
    } 
    else {
      feedback.textContent = "!دوباره امتحان کن";

      // Reset input and visuals
      codeInputs.length = 0;
      updateCodeDisplay(codeInputs, codeDisplay);

      // Enable all number images again
      const allImages = container.querySelectorAll("img.number");
      allImages.forEach((img, index) => {
        if (index === 4) return; // Skip heart
        img.style.pointerEvents = "auto";
        img.style.opacity = "1";
      });
    }
  }
}

/* ---------------------------------------- Level 6 ---------------------------------------- */

// Level 6
function level6() {
  playBackgroundMusic();

  const level5Screen = document.getElementById("level-5");

  const level6Scene = document.getElementById("level-6-scene");
  const level6Screen = document.getElementById("level-6");
  
  showLevelScene();

  function showGameScreen() {
    level6Scene.style.display = "none";
    level6Screen.style.display = "flex"; 
    level6Game();
  }

  // Show level scene then game screen
  function showLevelScene() {
    fadeTransition(() => {
      level5Screen.style.display = "none";
      hideScore();
      level6Scene.style.display = "flex";
    });

    // After 3 seconds, fade and show the game screen
    setTimeout(() => {
      fadeTransition(() => {
        showGameScreen();
      });
    }, 3000);
  }
}

// Level 6 Game
function level6Game() {
  const lines = [
    { id: "line-1", text: "از اون شب، بازی‌هامون تیمی شد." },
    { id: "line-2", text: "من و تو." },
    { id: "line-3", text: "آتیشی روشن کردیم که خاموش نمی‌شه." },
    { id: "line-4", text: "این جا تهِ قصه نیست؛" },
  ];

  function fadeLines(lineIndexes) {
    lineIndexes.forEach(i => {
      const el = document.getElementById(lines[i].id);
      if (el) {
        el.style.transition = "opacity 1.5s ease";
        el.style.opacity = 0;
      }
    });
  }

  function typeLine(index) {
    if (index >= lines.length) {
      typeFinalLine("این یک شروع بی‌پایانه:)", 1000);
      return;
    }

    // Fade previous two lines (or one if only one exists)
    if (index >= 2) {
      fadeLines([index - 2, index - 1]);
    } else if (index === 1) {
      fadeLines([0]);
    }

    const el = document.getElementById(lines[index].id);
    let i = 0;
    el.style.opacity = 1;
    el.textContent = "";

    const interval = setInterval(() => {
      el.textContent = lines[index].text.slice(0, i + 1);
      i++;
      if (i >= lines[index].text.length) {
        clearInterval(interval);
        setTimeout(() => {
          typeLine(index + 1);
        }, 1000);
      }
    }, 50);
  }

  function typeFinalLine(text, delay) {
    const linesEls = document.querySelectorAll('.dialogue-line');
    const final = document.getElementById("final-line");

    setTimeout(() => {
      linesEls.forEach(line => line.remove());

      let i = 0;
      final.style.opacity = 1;
      const interval = setInterval(() => {
        final.textContent = text.slice(0, i + 1);
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          
          setTimeout(() => {
            shrinkTransparentCircle(1500, 20);
          }, 1000);
        }
      }, 60);
    }, delay);
  }

  typeLine(0);
}