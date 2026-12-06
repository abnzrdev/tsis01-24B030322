export function initializeCourses() {
  const dialog = document.getElementById('course-dialog');

  if (!dialog || typeof dialog.showModal !== 'function') return;

  const title = dialog.querySelector('h2');
  const content = dialog.querySelector('.course-dialog-content');
  const close = dialog.querySelector('[data-close-course]');

  if (!title || !content || !close) return;

  let opener = null;

  function closeCourse() {
    if (!dialog.open) return;

    const previousOpener = opener;
    opener = null;

    dialog.close();

    if (previousOpener?.isConnected) {
      previousOpener.focus({ preventScroll: true });
    }
  }

  for (const summary of document.querySelectorAll('.course summary')) {
    summary.addEventListener('click', (event) => {
      const details = summary.parentElement.querySelector('.course-details');

      if (!details) return;

      event.preventDefault();

      if (dialog.open) return;

      opener = summary;

      title.textContent = summary.textContent.trim();

      content.replaceChildren(
        ...Array.from(details.children, (node) => node.cloneNode(true)),
      );

      content.scrollTop = 0;

      summary.focus({ preventScroll: true });

      dialog.showModal();

      close.focus({ preventScroll: true });
    });
  }

  close.addEventListener('click', closeCourse);

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeCourse();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;

    const first = close;
    const last = content;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}
