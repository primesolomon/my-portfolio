const button = document.getElementById('menu-btn');
const nav = document.getElementById('nav');
const typingText = document.getElementById('typing-text');

const introLines = ['Hi, I am Solomon,', 'Software Engineer / IT Specialist'];

function renderTypedText(lineIndex, characterIndex) {
  typingText.replaceChildren();

  for (let index = 0; index < lineIndex; index += 1) {
    typingText.append(document.createTextNode(introLines[index]));
    typingText.append(document.createElement('br'));
  }

  typingText.append(document.createTextNode(introLines[lineIndex].slice(0, characterIndex)));
}

function startTypingAnimation() {
  if (!typingText) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typingText.replaceChildren(
      document.createTextNode(introLines[0]),
      document.createElement('br'),
      document.createTextNode(introLines[1])
    );
    return;
  }

  let lineIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  renderTypedText(lineIndex, characterIndex);

  function updateText() {
    if (!deleting) {
      characterIndex += 1;

      if (characterIndex <= introLines[lineIndex].length) {
        renderTypedText(lineIndex, characterIndex);
        window.setTimeout(updateText, 110);
        return;
      }

      if (lineIndex < introLines.length - 1) {
        lineIndex += 1;
        characterIndex = 0;
        window.setTimeout(updateText, 600);
        return;
      }

      deleting = true;
      window.setTimeout(updateText, 2400);
      return;
    }

    if (lineIndex === 1 && characterIndex > 0) {
      characterIndex -= 1;
      renderTypedText(lineIndex, characterIndex);
      window.setTimeout(updateText, 70);
      return;
    }

    if (lineIndex === 1) {
      renderTypedText(0, introLines[0].length);
      lineIndex = 0;
    }

    if (characterIndex > 0) {
      characterIndex -= 1;
      renderTypedText(lineIndex, characterIndex);
      window.setTimeout(updateText, 70);
      return;
    }

    deleting = false;
    window.setTimeout(updateText, 600);
  }

  window.setTimeout(updateText, 350);
}

startTypingAnimation();

function setMenu(open) {
  nav.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
}

button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

function isValidProjectUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function createWorkCard(work) {
  const article = document.createElement('article');
  article.className = 'work';

  const image = document.createElement('img');
  image.src = work.image;
  image.alt = work.image_alt || work.title;

  const details = document.createElement('div');
  const title = document.createElement('h3');
  title.textContent = work.title;

  const tags = document.createElement('p');
  tags.className = 'tags';

  const year = document.createElement('span');
  year.className = 'year';
  year.textContent = String(work.year);

  const category = document.createElement('span');
  category.textContent = work.category;
  tags.append(year, category);

  const description = document.createElement('p');
  description.textContent = work.description;

  details.append(title, tags, description);

  const projectUrl = typeof work.url === 'string' ? work.url.trim() : '';
  const cardContent = document.createElement(projectUrl ? 'a' : 'div');
  cardContent.className = projectUrl ? 'work-link' : 'work-content';
  if (projectUrl) {
    cardContent.href = projectUrl;
    cardContent.target = '_blank';
    cardContent.rel = 'noopener noreferrer';
    cardContent.setAttribute('aria-label', `View ${work.title} project (opens in a new tab)`);
  }

  cardContent.append(image, details);
  article.append(cardContent);
  return article;
}

function createRecentPost(post) {
  const article = document.createElement('article');
  article.className = 'post';

  const title = document.createElement('h3');
  title.textContent = post.title;

  const meta = document.createElement('p');
  meta.className = 'meta';

  const date = document.createElement('span');
  date.textContent = post.date;

  const divider = document.createElement('span');
  divider.className = 'meta-divider';
  divider.setAttribute('aria-hidden', 'true');

  const category = document.createElement('span');
  category.textContent = post.category;
  meta.append(date, divider, category);

  const description = document.createElement('p');
  description.textContent = post.description;

  article.append(title, meta, description);
  return article;
}

async function loadRecentPosts() {
  const postList = document.getElementById('post-list');
  if (!postList) return;

  try {
    const response = await fetch('posts.json');
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (!data || !Array.isArray(data.posts)) {
      throw new TypeError('Recent posts data must contain a posts array.');
    }

    const invalidPost = data.posts.find((post) =>
      !post ||
      typeof post.title !== 'string' ||
      typeof post.date !== 'string' ||
      typeof post.category !== 'string' ||
      typeof post.description !== 'string'
    );
    if (invalidPost) {
      throw new TypeError('A recent post entry is missing required fields.');
    }

    postList.replaceChildren(...data.posts.map(createRecentPost));
  } catch (error) {
    console.error('Unable to load recent posts. - index.js:202', error);
    const message = document.createElement('p');
    message.className = 'post-error';
    message.textContent = 'Recent posts are currently unavailable.';
    postList.replaceChildren(message);
  }
}

async function loadFeaturedWorks() {
  const workList = document.getElementById('work-list');
  if (!workList) return;

  try {
    const response = await fetch('works.json');
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (!data || !Array.isArray(data.works)) {
      throw new TypeError('Featured works data must contain a works array.');
    }

    const invalidWork = data.works.find((work) =>
      !work ||
      typeof work.title !== 'string' ||
      typeof work.image !== 'string' ||
      typeof work.year !== 'number' ||
      typeof work.category !== 'string' ||
      typeof work.description !== 'string' ||
      (typeof work.url !== 'undefined' &&
        (typeof work.url !== 'string' ||
          (work.url.trim() !== '' && !isValidProjectUrl(work.url.trim()))))
    );
    if (invalidWork) {
      throw new TypeError('A featured work entry is missing required fields or has an invalid project URL.');
    }

    workList.replaceChildren(...data.works.map(createWorkCard));
  } catch (error) {
    console.error('Unable to load featured works. - index.js:242', error);
    const message = document.createElement('p');
    message.className = 'work-error';
    message.textContent = 'Featured works are currently unavailable.';
    workList.replaceChildren(message);
  }
}

loadRecentPosts();
loadFeaturedWorks();