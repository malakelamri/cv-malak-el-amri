// Bouton Imprimer / PDF
document.getElementById('imprimer').addEventListener('click', function () {
  window.print();
});

// Bouton Copier l'email
const boutonCopier = document.getElementById('copier');
boutonCopier.addEventListener('click', async function () {
  const email = document.getElementById('email').textContent;
  try {
    await navigator.clipboard.writeText(email);
    boutonCopier.textContent = 'Copié !';
  } catch (erreur) {
    boutonCopier.textContent = 'Échec';
  }
  setTimeout(function () {
    boutonCopier.textContent = 'Copier';
  }, 1800);
});

// Filtre des projets
const filtres = document.querySelectorAll('.filtres button');
const projets = document.querySelectorAll('.projet');

filtres.forEach(function (bouton) {
  bouton.addEventListener('click', function () {
    const filtre = bouton.dataset.filtre;

    filtres.forEach(function (b) {
      b.classList.toggle('actif', b === bouton);
    });
    projets.forEach(function (projet) {
      projet.hidden = filtre !== 'Tous' && projet.dataset.categorie !== filtre;
    });
  });
});
