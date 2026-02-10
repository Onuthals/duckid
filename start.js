const button = document.getElementById("directions");
const startElement = document.getElementById('start');
const speciesElement = document.getElementById('species');
const headElement = document.getElementById('head');
const returnElement = document.getElementById('returner');
const directionsContainer = document.getElementById('directions-container');

function performAction() {
	button.style.display = 'none';
	startElement.style.display = 'none';
	speciesElement.style.display = 'none';
	headElement.style.display = 'none';
	returnElement.style.display = 'block';
	directionsContainer.style.display = 'block';
}

function goBack() {
	button.style.display = 'block';
	startElement.style.display = 'block';
	speciesElement.style.display = 'block';
	headElement.style.display = 'block';
	returnElement.style.display = 'none';
	directionsContainer.style.display = 'none';
}






button.addEventListener('click', performAction);
returnElement.addEventListener('click', goBack);