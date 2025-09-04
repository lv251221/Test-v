/*
 * 👋 Hello! This is an ml5.js example made and shared with ❤️.
 * Learn more about the ml5.js project: https://ml5js.org/
 * ml5.js license and Code of Conduct: https://github.com/ml5js/ml5-next-gen/blob/main/LICENSE.md
 *
 * This example demonstrates hand tracking on live video through ml5.handPose.
 */

let handPose;
let video;
let hands = [];
// This variable will track the current background color, starting with black (0).
let bgColor = 0; 
// This variable will be the target color, either 0 or 255.
let targetColor = 0; 
// This controls the speed of the fade. A smaller number is a slower fade.
const fadeSpeed = 0.05;

// Variables for the reset functionality.
let lastDetectionTime = 0;
// Time in milliseconds before the screen resets to black (e.g., 5000 ms = 5 seconds).
const resetTimeout = 5000;

function preload() {
  // Load the handPose model.
  handPose = ml5.handPose();
}

function setup() {
  createCanvas(640, 480);
  // Create the webcam video and hide it.
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  // Start detecting hands from the webcam video.
  handPose.detectStart(video, gotHands);
}

function draw() {
  // Use lerp() to smoothly transition the current color towards the target color.
  bgColor = lerp(bgColor, targetColor, fadeSpeed); 
  background(bgColor);

  // Check for timeout to reset the screen to black.
  if (millis() - lastDetectionTime > resetTimeout) {
    targetColor = 0; // Reset target color to black.
  }

  // Set up the text properties.
  textAlign(CENTER, CENTER);
  textSize(50);

  // Check the background color to decide what text to display.
  // We'll use a small tolerance (e.g., 2) to account for floating-point values.
  if (abs(bgColor - 0) < 2) {
    // Screen is black.
    fill(255); // White text
    text("BLACK", width / 2, height / 2);
  } else if (abs(bgColor - 255) < 2) {
    // Screen is white.
    fill(0); // Black text
    text("WHITE", width / 2, height / 2);
  } else {
    // Screen is in a fading state.
    fill(255 - bgColor); // Invert color for contrast
    text("FADING", width / 2, height / 2);
  }
}

// Callback function for when handPose outputs data
function gotHands(results) {
  // Save the output to the hands variable.
  hands = results;

  // Check if a hand is detected.
  if (hands.length > 0) {
    // Update the last detection time.
    lastDetectionTime = millis();
    // If a hand is found, change the target color.
    // It toggles between black (0) and white (255).
    targetColor = (targetColor === 0) ? 255 : 0;
  }
}