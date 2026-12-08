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