
var entries = document.querySelectorAll('.entry');

var buttScotchPrev = document.getElementById('previous');
var buttScotchNext = document.getElementById('next');

let current = 0;



function typetext(entry) {
  const heading = entry.querySelector('h2');
  if (
    !heading
  )
  return;

  heading.innerHTML = '';
  if (
    typers[entry.id]
  )
  typers[entry.id]();
}

function showEntry(index) {
  entries.forEach((e, i) => e.classList.toggle('active', i === index)
);
  current = index;

  buttScotchPrev.disabled = current === 0;
  buttScotchNext.disabled = current === entries.length - 1;

  typetext(entries[current]);
}

buttScotchPrev.addEventListener('click', () => {

  if (
    current > 0
  )
  showEntry(
    current - 1
  );
});


buttScotchNext.addEventListener('click', () => {

  if (
    current < entries.length - 1
  )
  showEntry(
    current + 1
  );
});

showEntry(0);