const moreInfoButtons = document.querySelectorAll('.more-info-button');

for (const moreInfoButton of moreInfoButtons) {
  moreInfoButton.addEventListener('click', (event) => {
    const popupSection = event.currentTarget.parentElement.nextElementSibling;
    popupSection.style.display = 'block';
  });
}

const closePopupButtons = document.querySelectorAll('.close-popup-button');

for (const closePopupButton of closePopupButtons) {
  closePopupButton.addEventListener('click', (event) => {
    console.log(event.target);
    const popupSection =
      event.currentTarget.parentElement.parentElement.parentElement;
    popupSection.style.display = 'none';
  });
}

const createLoadingContainer = function () {
  const loadingContainer = document.querySelector('.loading-container');
  const loader = document.createElement('img');
  loader.src = '../../images/loader.gif';
  loader.alt = 'loader gif while the data loads';
  loader.width = 60;
  loader.height = 60;
  loadingContainer.append(loader);
};

createLoadingContainer();

const fetchCatFacts = async function () {
  const catFactsList = document.getElementById('cat-facts-list');
  catFactsList.replaceChildren();

  const loading = document.querySelector('.loading-container');
  const page = Math.floor(Math.random() * 10) + 1;
  
  loading.setAttribute('class', 'loading-container');
  try {
    const response = await fetch(`https://catfact.ninja/facts?page=${page}&limit=10`);
    const data = await response.json();

    data.data.forEach((element) => {
      const catFactItem = document.createElement('li');
      const breakItem = document.createElement('br');
      catFactItem.setAttribute('class', 'cat-fact-list-item');
      catFactItem.textContent = element.fact;
      catFactsList.append(catFactItem);
      catFactsList.append(breakItem);
    });
  } catch (error) {
    console.error('Error fetching cat facts:', error);
  } finally {
    
    loading.setAttribute('class', 'display-none loading-container');
  }
};

fetchCatFacts();

document
  .querySelector('.reload-cat-facts')
  .addEventListener('click', fetchCatFacts);
