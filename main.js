const faces = ["U","R","F","D","L","B"];
let faceIndex = 0;

const cubeState = { U:[], R:[], F:[], D:[], L:[], B:[] };

function captureFace() {
  captureImage();
  cubeState[faces[faceIndex]] = detectFaceColors();
  faceIndex++;

  document.getElementById("faceLabel").innerText =
    faceIndex < 6 ? "Face: " + faces[faceIndex] : "All faces captured!";
}

function solveFromPhotos() {
  if (faceIndex < 6) {
    alert("Capture all faces");
    return;
  }

  const cubeString = faces.map(f => cubeState[f].join("")).join("");
  const solution = solveCubeState(cubeString);

  const readable = solution.map(step => convertToHuman(step));

  document.getElementById("instructions").innerHTML =
    "<h3>Solution</h3>" + readable.join("<br>");
}



function convertToHuman(move) {
  const map = {
    "R": "Turn RIGHT face clockwise",
    "R'": "Turn RIGHT face anticlockwise",
    "L": "Turn LEFT face clockwise",
    "L'": "Turn LEFT face anticlockwise",
    "U": "Turn TOP face clockwise",
    "U'": "Turn TOP face anticlockwise",
    "D": "Turn BOTTOM face clockwise",
    "D'": "Turn BOTTOM face anticlockwise",
    "F": "Turn FRONT face clockwise",
    "F'": "Turn FRONT face anticlockwise",
    "B": "Turn BACK face clockwise",
    "B'": "Turn BACK face anticlockwise"
  };

  return map[move] || move;
}

function resetAll() {
  faceIndex = 0;
  for (let f of faces) cubeState[f] = [];
  document.getElementById("faceLabel").innerText = "Face: U";
  document.getElementById("instructions").innerHTML = "";
}
