/*
 * Small interactions for the research project page.
 * Responsibilities: copy the BibTeX citation and provide accessible feedback.
 * Input: the text inside #bibtex-code. Output: copied text and status message.
 */
(() => {
  const copyButton = document.querySelector('[data-copy-bibtex]');
  const citation = document.querySelector('#bibtex-code');
  const status = document.querySelector('[data-copy-status]');

  if (!copyButton || !citation || !status) return;

  const fallbackCopy = (text) => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'absolute';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    return copied;
  };

  copyButton.addEventListener('click', async () => {
    const text = citation.textContent.trim();
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      } else {
        copied = fallbackCopy(text);
      }
    } catch (error) {
      copied = fallbackCopy(text);
    }

    status.textContent = copied
      ? 'BibTeX copied to clipboard.'
      : 'Copy was unavailable. Please select and copy the citation manually.';
    copyButton.querySelector('span').textContent = copied ? 'Copied!' : 'Try again';

    window.setTimeout(() => {
      copyButton.querySelector('span').textContent = 'Copy BibTeX';
    }, 2200);
  });
})();
