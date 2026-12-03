## Code Review Exercise

### Issue One

On the page, there is a section listed as "Cat facts" with a list of cat facts (duh) and a button at the bottom labeled "Load New Cat Facts".

Upon clicking the button, the cat facts are hidden, but no new ones appear.
Looking under the hood, we recieve an error in the console labeled as:

```console
Uncaught (in promise) TypeError: Cannot read properties of null (reading 'append')
    at createLoadingContainer (index.js:28:20)
    at HTMLAnchorElement.fetchCatFacts (index.js:35:3)
```

Lets look at the JS:

```javascript
const createLoadingContainer = function () {
  const loadingContainer = document.querySelector('.loading-container');
  const loader = document.createElement('img');
  loader.src = '../../images/loader.gif';
  loader.alt = 'loader gif while the data loads';
  loader.width = 60;
  loader.height = 60;
  loadingContainer.append(loader);
};

const fetchCatFacts = async function () {
  const catFactsList = document.getElementById('cat-facts-list');
  catFactsList.replaceChildren();

  createLoadingContainer();

  try {
    const response = await fetch('https://catfact.ninja/facts?limit=10');
    const data = await response.json();

    data.data.forEach((element) => {
      const catFactItem = document.createElement('p');
      catFactItem.setAttribute('class', 'cat-fact-list-item');
      catFactItem.textContent = element.fact;
      catFactsList.append(catFactItem);
    });
  } catch (error) {
    console.error('Error fetching cat facts:', error);
  } finally {
    const loading = document.querySelector('.loading-container');
    loading.setAttribute('class', 'display-none');
  }
};
```

Its easy to miss but whats causing the problem is the last line: 

```javascript
    loading.setAttribute('class', 'display-none');
```

This overrides it's previous class '.loading-container', effectively making it not exist anymore if we were to try and query it.

There's a couple of fixes, like setting the style to display:none or just adding loading-container to the class like so

```javascript
    loading.setAttribute('class', 'display-none loading-container');
```

Another thing to note about the cat fact section in the html is semantically incorrect and should probably use an unordered list (ul) and list item (li) elements instead of the currently used paragraph element (p). However the most egregious part is that the button doesnt even use a button, but instead of an anchor. 

(the html code for the facts is generated with JS so I am just showing what it should look like)

Previous code:
```html
<div id="CatFacts" class="content-container">
  ...
  <div id="cat-facts-list">
    <p class="cat-fact-list-item">
      Unlike dogs, cats do not have a sweet tooth. Scientists believe this is due
      to a mutation in a key taste receptor.
    </p>
  ...
  </div>
  <a class="reload-cat-facts">Load New Cats Facts</a>
</div>
```

New Code:
```html
<div id="CatFacts" class="content-container">
  ...
  <ul id="cat-facts-list">
    <li class="cat-fact-list-item">
      Unlike dogs, cats do not have a sweet tooth. Scientists believe this is due
      to a mutation in a key taste receptor.
    </li>
  ...
  </ul>
  <button class="reload-cat-facts">Load New Cats Facts</button>
</div>
```

```javascript
const fetchCatFacts = async function () {
  const catFactsList = document.getElementById('cat-facts-list');
  catFactsList.replaceChildren();

  createLoadingContainer();

  try {
    const response = await fetch('https://catfact.ninja/facts?limit=10');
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
    const loading = document.querySelector('.loading-container');
    loading.setAttribute('class', 'display-none loading-container');
  }
};
```
(I also added a break element to make the list more readable)

The final fix is actually making the fetch get new facts and make the loading image appear each time the button is pressed

To do so we have to change a couple sections

Final Updated code:
```javascript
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
```

The first thing is that we move createLoadingContainer(); to outside the fetchCatFacts since we only want to create one loading gif. The second thing is the query selector is moved outside the finally so we can remove the display-none class from the element. The last change is get a random number from 1-11 and add that page filter to the fetch (keeping the limit of 10).
This is still pretty bare bones, since we only have 10 sets of facts, but for our purposes, this is enough.


### Issue Two

Theres a whole laundry list of issues with the form at the bottom but for now, I'll just cover one for now, the submit and reset buttons:

Both the submit and reset buttons currently do not work. Luckily this is a really easy fix. 

All you need to do is have the submit and reset buttons go inside the form element. 

Previous Code:

```html
    </form>
        ...
    </form>
      <div
        class="form space-evenly-distributed-row-container form-buttons-container"
      >
        <input class="form-button" type="submit" value="submit" />
        <input class="form-button" type="reset" value="reset" />
      </div>
    </div>
```

New Code

```html
    </form>
        ...
        <div
        class="form space-evenly-distributed-row-container form-buttons-container"
        >
            <input class="form-button" type="submit" value="submit" />
            <input class="form-button" type="reset" value="reset" />
        </div>
    </form>
```