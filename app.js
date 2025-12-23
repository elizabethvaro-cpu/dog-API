const imageEl = document.getElementById('dog-image');
const breedNameEl = document.getElementById('breed-name');
const leftBtn = document.getElementById('left-arrow');
const rightBtn = document.getElementById('right-arrow');

function extractBreedName(url) {
  // Parse breed from the image url: .../breeds/{breedName}/...
  // Handle potential sub-breeds: .../breeds/{main}-{sub}/...
  let pathMatch = url.match(/\/breeds\/([^-\/]+)(?:-([^-\/]+))?\//);
  if (!pathMatch) return 'Unknown';
  let breed = pathMatch[1];
  let sub = pathMatch[2];
  // Capitalize
  breed = breed.charAt(0).toUpperCase() + breed.slice(1);
  if (sub) {
    sub = sub.charAt(0).toUpperCase() + sub.slice(1);
    return sub + ' ' + breed;
  }
  return breed;
}

async function loadDog() {
  breedNameEl.textContent = 'Loading...';
  imageEl.src = '';
  try {
    const res = await fetch('https://dog.ceo/api/breeds/image/random');
    if (!res.ok) throw new Error('Failed to contact Dog CEO API');
    const data = await res.json();
    if (!data.message) throw new Error('Malformed API response');
    const breed = extractBreedName(data.message);
    imageEl.src = data.message;
    breedNameEl.textContent = breed;
  } catch (err) {
    breedNameEl.textContent = 'Error fetching dog image.';
    imageEl.src = '';
    setTimeout(loadDog, 1200);
  }
}

leftBtn.addEventListener('click', loadDog);
rightBtn.addEventListener('click', loadDog);

document.addEventListener('DOMContentLoaded', loadDog);

