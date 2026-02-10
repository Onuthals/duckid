let score = 0;
let page = 1;
const scoreNumber = document.getElementById('score');
const pageNumber = document.getElementById('outoften');
const homebutton = document.getElementById('homepage');
const againbutton = document.getElementById('play-again');
const finalScore = document.getElementById('final-score');
	


const videoElement = document.getElementById('video');
const formElement = document.getElementById('answer-form');
const sourceElement = document.getElementById('mySource');

sourceElement.addEventListener('ended', () => {
    sourceElement.style.display = 'none';
	formElement.style.display = 'block';
	pageNumber.textContent = '#' + page.toString();
	pageNumber.style.display = 'block';
});



const correct = document.getElementById('correct-answer');
const options = ['Black Duck', 'Bluebill', 'Blue-Winged Teal', 'Bufflehead', 'Canvasback', 'Common Eider', 'Common Goldeneye', 'Common Merganser', 'Common Scoter', 'Gadwall', 'Green-Winged Teal', 'Harlequin Duck', 'Hooded Merganser', 'King Eider', 'Long-Tailed Duck', 'Mallard', 'Northern Pintail', 'Northern Shoveler', 'Red-Breasted Merganser', 'Redhead', 'Ring-Necked Duck', 'Ruddy Duck', 'Surf Scoter', 'Wigeon', 'White-Winged Scoter', 'Wood Duck'];
const correctAnswer = correct.textContent;

const datalist = document.getElementById('options-list');
const input = document.getElementById('user-input');
const form = document.getElementById('answer-form');
const resultMessage = document.getElementById('result-message');



function populateDatalist() {
  options.forEach(option => {
    const optionElement = document.createElement('option');
    optionElement.value = option;
    datalist.appendChild(optionElement);
  });
}




function handleSubmit(event) {
  event.preventDefault(); 

  const userAnswer = input.value.trim();
  const nextPage = document.getElementById('next');
  
  if (userAnswer === correct.textContent) {
	score = score + 1;
	resultMessage.style.display = 'block';
    resultMessage.textContent = 'Correct, that was a ' + correct.textContent + '.';
    resultMessage.style.color = '#107d31';
	nextPage.style.display = 'block';
	formElement.style.display = 'none';
	scoreNumber.textContent = score.toString();
	pageNumber.textContent = '#' + page.toString();
		
	
  } else if (options.includes(userAnswer)) {
	resultMessage.style.display = 'block';
    resultMessage.textContent = 'Incorrect, that was a ' + correct.textContent + '.';
    resultMessage.style.color = 'red';
	nextPage.style.display = 'block';
	formElement.style.display = 'none';
	scoreNumber.textContent = score.toString();
	pageNumber.textContent = '#' + page.toString();
	
  } else {
	resultMessage.style.display = 'block';
    resultMessage.textContent = 'Invalid option. Please select from the list.';
    resultMessage.style.color = 'red';
	reultMessage.style.display = 'block';
  }
}


populateDatalist();
form.addEventListener('submit', handleSubmit);


function randomizer() {

const words = ["blackduck", "bluebill", "bwt", "bufflehead", "can", "eider", "goldeneye", "merg", "scoter", "gadwall", "gwt", "harlequin","hooded","king","longtail","mallard","pintail","shoveler","rbmerg","redhead","ringneck","ruddy","surf","wigeon","ww","woodduck"];
const secondNumber = getRandomInteger(1, 5);
const randomWord = words[Math.floor(Math.random() * words.length)];
const both = randomWord + secondNumber;
const fileName = "videos/" + both + ".mp4";
sourceElement.setAttribute("src", fileName);


function getRandomInteger(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
  
if (randomWord === 'blackduck'){
	correct.textContent = 'Black Duck';
}
else if (randomWord === 'bluebill'){
	correct.textContent = 'Bluebill';
}
else if (randomWord === 'bwt'){
	correct.textContent = 'Blue-Winged Teal';
}
else if (randomWord === 'bufflehead'){
	correct.textContent = 'Bufflehead';
}
else if (randomWord === 'can'){
	correct.textContent = 'Canvasback';
}
else if (randomWord === 'eider'){
	correct.textContent = 'Common Eider';
}
else if (randomWord === 'goldeneye'){
	correct.textContent = 'Common Goldeneye';
}
else if (randomWord === 'merg'){
	correct.textContent = 'Common Merganser';
}
else if (randomWord === 'scoter'){
	correct.textContent = 'Common Scoter';
}
else if (randomWord === 'gadwall'){
	correct.textContent = 'Gadwall';
}
else if (randomWord === 'gwt'){
	correct.textContent = 'Green-Winged Teal';
}
else if (randomWord === 'harlequin'){
	correct.textContent = 'Harlequin Duck';
}
else if (randomWord === 'hooded'){
	correct.textContent = 'Hooded Merganser';
}
else if (randomWord === 'king'){
	correct.textContent = 'King Eider';
}
else if (randomWord === 'longtail'){
	correct.textContent = 'Long-Tailed Duck';
}
else if (randomWord === 'mallard'){
	correct.textContent = 'Mallard';
}
else if (randomWord === 'pintail'){
	correct.textContent = 'Northern Pintail';
}
else if (randomWord === 'shoveler'){
	correct.textContent = 'Northern Shoveler';
}
else if (randomWord === 'rbmerg'){
	correct.textContent = 'Red-Breasted Merganser';
}
else if (randomWord === 'redhead'){
	correct.textContent = 'Redhead';
}
else if (randomWord === 'ringneck'){
	correct.textContent = 'Ring-Necked Duck';
}
else if (randomWord === 'ruddy'){
	correct.textContent = 'Ruddy Duck';
}
else if (randomWord === 'surf'){
	correct.textContent = 'Surf Scoter';
}
else if (randomWord === 'wigeon'){
	correct.textContent = 'Wigeon';
}
else if (randomWord === 'ww'){
	correct.textContent = 'White-Winged Scoter';
}
else{
	correct.textContent = 'Wood Duck';
};

}



const button = document.getElementById("next");

function performAction() {
	
if (page === 10){
	scoreNumber.style.display = 'block';
	pageNumber.style.display = 'none';
	resultMessage.style.display = 'none';
	button.style.display = 'none';
	againbutton.style.display = 'block';
	homebutton.style.display = 'block';
	scoreNumber.textContent = 'You got ' + score.toString() + ' out of 10 species correct!';
}
else {	
  page = page + 1;
  pageNumber.style.display = 'none';
  sourceElement.style.display = 'block';
  button.style.display = 'none';
  resultMessage.style.display = 'none';
  sourceElement.play();
  randomizer();
  form.reset();
}
  
}

button.addEventListener('click', performAction);





document.addEventListener('DOMContentLoaded', (event) => {
	randomizer();
	
	
});


