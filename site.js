
let favoris = JSON.parse(localStorage.getItem("favoris")) || [];
let panier = JSON.parse(localStorage.getItem("panier")) || [];


nombreArticles();

  
/*Boutique*/

const pieces = [
  {
    id: 1,
    nom: "Olga",
    image: "img/olga.png",
    img: "img/olgaDeux.png",
    categorie: "Collier",
    matiere: "Plaqué or",
    marque: "Nébuleuse",
    prix: 30,
    disponibilite: true,
    bestsellers: true,
    favori : "img/coeur.png",
    favoriNoir : "img/coeur-2.png",
    nouveaute: false,
    nombreEtoiles : 5,
    cta : "Ajouter au panier",
    imgPlus: "img/plus.png",  
    imgMoins: "img/moins.png",
    addPanier : "img/ajouter-au-panier.png",
  },
  {
    id: 2,
    nom: "Camille",
    image: "img/emilie.png",
    img: "img/emilieDeux.png",
    categorie: "Bracelet",
    matiere: "Plaqué or",
    marque: "Neptune Paris",
    prix: 38,
    disponibilite: true,
    bestsellers: true,
    favori : "img/coeur.png",
    favoriNoir : "img/coeur-2.png",
    nouveaute: true,
    nombreEtoiles : 4,
    cta : "Ajouter au panier",
      imgPlus: "img/plus.png",  
    imgMoins: "img/moins.png",
    addPanier : "img/ajouter-au-panier.png",

    
  },
  {
    id: 3,
    nom: "Lola",
    image: "img/lola.png",
    img: "img/lolaDeux.png",
    categorie: "Collier",
    matiere: "Argent",
    marque: "Neptune Paris",
    prix: 40,
    disponibilite: true,
    bestsellers: true,
    favori : "img/coeur.png",
    favoriNoir : "img/coeur-2.png",
    nouveaute: true,
    nombreEtoiles : 5,
    cta : "Ajouter au panier",
      imgPlus: "img/plus.png",  
    imgMoins: "img/moins.png",
    addPanier : "img/ajouter-au-panier.png",

  },
  {
    id: 4,
    nom: "Morgane",
    image: "img/megane.png",
    img: "img/meganeDeux.png",
    categorie: "Bague",
    matiere: "Or",
    marque: "Ornella & co",
    prix: 100,
    disponibilite: false,
    bestsellers: true,
    favori : "img/coeur.png",
    favoriNoir : "img/coeur-2.png",
    nouveaute: false,
    nombreEtoiles : 5,
    cta : "Ajouter au panier",
      imgPlus: "img/plus.png",  
    imgMoins: "img/moins.png",
    addPanier : "img/ajouter-au-panier.png",

  },
  {
    id: 5,
    nom: "Elsa",
    image: "img/elsa.png",
    img: "img/elsaDeux.png",
    categorie: "Bague",
    matiere: "Argent",
    marque: "Neptune Paris",
    prix: 50,
    disponibilite: false,
    bestsellers: false,
    favori : "img/coeur.png",
    favoriNoir : "img/coeur-2.png",
    nouveaute: false,
    nombreEtoiles : 4,
    cta : "Ajouter au panier",
      imgPlus: "img/plus.png",  
    imgMoins: "img/moins.png",
    addPanier : "img/ajouter-au-panier.png",

  },
  {
    id: 6,
    nom: "Emma",
    image: "img/emma.png",
    img: "img/emmaDeux.png",
    categorie: "Collier",
    matiere: "Acier inoxydable",
    marque: "Ornella & co",
    prix: 15,
    disponibilite: true,
    bestsellers: false,
    favori : "img/coeur.png",
    favoriNoir : "img/coeur-2.png",
    nouveaute: true,
    nombreEtoiles : 3,
    cta : "Ajouter au panier",
      imgPlus: "img/plus.png",  
    imgMoins: "img/moins.png",
    addPanier : "img/ajouter-au-panier.png",

    
  },
  {
    id: 7,
    nom: "Patricia",
    image: "img/patricia.png",
    img: "img/patriciaDeux.png",
    categorie: "Bracelet",
    matiere: "Acier inoxydable",
    marque: "Ornella & co",
    prix: 20,
    disponibilite: true,
    bestsellers: false,
    favori : "img/coeur.png",
    favoriNoir : "img/coeur-2.png",
    nouveaute: false,
    nombreEtoiles : 4,
    cta : "Ajouter au panier",
      imgPlus: "img/plus.png",  
    imgMoins: "img/moins.png",
    addPanier : "img/ajouter-au-panier.png",

  },
  {
    id: 8,
    nom: "Samantha",
    image: "img/samantha.png",
    img: "img/samanthaDeux.png",
    categorie: "Chevillère",
    matiere: "Argent",
    marque: "Ornella & co",
    prix: 95,
    disponibilite: true,
    bestsellers: true,
    favori : "img/coeur.png",
    favoriNoir : "img/coeur-2.png",
    nouveaute: true,
    nombreEtoiles : 5,
    cta : "Ajouter au panier",
      imgPlus: "img/plus.png",  
    imgMoins: "img/moins.png",
    addPanier : "img/ajouter-au-panier.png",

  },
  {
    id: 9,
    nom: "Victoria",
    image: "img/victoria.png",
    img: "img/victoriaDeux.png",
    categorie: "Collier",
    matiere: "Acier inoxydable",
    marque: "Ornella & co",
    prix: 50,
    disponibilite: true,
    bestsellers: true,
    favori : "img/coeur.png",
    favoriNoir : "img/coeur-2.png",
    nouveaute: false,
    nombreEtoiles : 5,
    cta : "Ajouter au panier",
      imgPlus: "img/plus.png",  
    imgMoins: "img/moins.png",
    addPanier : "img/ajouter-au-panier.png",

  },
  {
    id: 10,
    nom: "Aurore",
    image: "img/elisa.png",
    img: "img/elisaDeux.png",
    categorie: "Boucles d'oreilles",
    matiere: "Acier inoxydable",
    marque: "Neptune Paris",
    prix: 60,
    disponibilite: true,
    bestsellers: false,
    favori : "img/coeur.png",
    favoriNoir : "img/coeur-2.png",
    nouveaute: true,
    nombreEtoiles : 3,
    cta : "Ajouter au panier",
      imgPlus: "img/plus.png",  
    imgMoins: "img/moins.png",
    addPanier : "img/ajouter-au-panier.png",

  }
];






function genererPieces(pieces) {
  for (let i = 0; i < pieces.length; i++) {
    const sectionFiches = document.getElementById('fiches');
    if (!sectionFiches) return;

    const produit = pieces[i];
    if (!produit) return;

    const pieceElement = document.createElement('article');
    if (!pieceElement) return;
    pieceElement.dataset.id = produit.id;
    pieceElement.classList.add('pieceProduit')

    
    const bestSellersElement = document.createElement('p');
    if (!bestSellersElement) return;
    bestSellersElement.innerText = produit.bestsellers ? "BEST-SELLER 🧜‍♀️" : "";
    bestSellersElement.classList.add('bestSellerProduit')

    const imageElement = document.createElement('img');
    if (!imageElement) return;
    imageElement.src = produit.image;
    imageElement.classList.add('imgProduit')

    const imageElementDeux = document.createElement('img');
    if (!imageElementDeux) return;
    imageElementDeux.src = produit.img;
    imageElementDeux.classList.add('imgProduitDeux')

    pieceElement.addEventListener("mouseover", () => {
      if (!imageElement || !imageElementDeux) return;
      imageElement.style.display = "none";
      imageElementDeux.style.display = "block";
    });
    
    pieceElement.addEventListener("mouseleave", () => {
      if (!imageElement || !imageElementDeux) return;
      imageElement.style.display = "block";
      imageElementDeux.style.display = "none";
    });

    const favori = document.createElement('img');
    if (!favori) return;
    favori.src = produit.favori;
    favori.classList.add('favoriProduit')

    const favoriNoir = document.createElement('img');
    if (!favoriNoir) return;
    favoriNoir.src = produit.favoriNoir;
    favoriNoir.classList.add('favoriNoir')

    if (favoris.includes(produit.id)) {
      favori.style.display = "none";
      favoriNoir.style.display = "block";
    } else {
      favoriNoir.style.display = "none";
    }

    favori.addEventListener("click", () => {
      if (!favori || !favoriNoir) return;
      favori.style.display = "none";
      favoriNoir.style.display = "block";

      favoris.push(produit.id);
      localStorage.setItem("favoris", JSON.stringify(favoris));
    });
    
    favoriNoir.addEventListener("click", () => {
      if (!favori || !favoriNoir) return;
      favoriNoir.style.display = "none";
      favori.style.display = "block";

      favoris = favoris.filter(id => id !== produit.id);
      localStorage.setItem("favoris", JSON.stringify(favoris));
    });

    const nomElement = document.createElement('h1');
    if (!nomElement) return;
    nomElement.innerText = produit.nom;
    nomElement.classList.add('nomProduit')

    const matiereElement = document.createElement('p');
    if (!matiereElement) return;
    matiereElement.innerText = produit.matiere;
    matiereElement.classList.add('matiereProduit')

    const prixElement = document.createElement('p');
    if (!prixElement) return;
    prixElement.innerHTML = `<span class="prixOriginal">${produit.prix} €</span> <span class="prixReduit">${produit.prixReduit} €</span>`;
    
    const stars = document.createElement('p');
    if (!stars) return;
    stars.innerText = etoilesStars(produit.nombreEtoiles);

    function etoilesStars(nombreEtoiles) {
      let etoiles = '';
      for (let j = 1; j <= 5; j++) {
        etoiles += (nombreEtoiles >= j) ? "★" : "☆";
      }
      return etoiles;
    }




   

    const cta = document.createElement('button');
    if (!cta) return;
    cta.innerText = produit.cta;
    cta.classList.add('ctaProduit')

    cta.addEventListener('click', () => {
      panier.push(produit.id);

      compteur = panier.length;

      localStorage.setItem("panier", JSON.stringify(panier));

      nombreArticles();    
      alert('Votre article a été ajouté au panier !')
    })

    sectionFiches.appendChild(pieceElement);
    pieceElement.appendChild(bestSellersElement);
    pieceElement.appendChild(imageElement);
    pieceElement.appendChild(imageElementDeux);
    pieceElement.appendChild(favori);
    pieceElement.appendChild(favoriNoir);
    pieceElement.appendChild(matiereElement);
    pieceElement.appendChild(nomElement);
    pieceElement.appendChild(prixElement);
    pieceElement.appendChild(stars);
    pieceElement.appendChild(cta);
  }
}








/*Filtres*/


function searchPiecesByName () {
const inputSearch = document.getElementById('search');
if (!inputSearch) return;
  inputSearch.addEventListener('input', function () {
  const searchTerm = inputSearch.value.trim().toLowerCase();
  const piecesFilters = pieces.filter(piece => {
    return piece.nom.toLowerCase().includes(searchTerm);
  });
  document.getElementById('fiches').innerHTML = '';
  genererPieces(piecesFilters);
})
}
searchPiecesByName();




document.addEventListener("DOMContentLoaded", () => {

  function filtrerCategoriePieces() {
    let categorieSelect = [];

    const boutonsCategorie = document.querySelectorAll('[data-categorie]');
    if (!boutonsCategorie.length) return;

    boutonsCategorie.forEach(bouton => {
      bouton.addEventListener('click', (e) => {
        const categorie = e.currentTarget.dataset.categorie;

        if (categorieSelect.includes(categorie)) {
          categorieSelect = categorieSelect.filter(c => c !== categorie);
          e.currentTarget.classList.remove('active');
        } else {
          categorieSelect.push(categorie);
          e.currentTarget.classList.add('active');
        }

        if (categorieSelect.length === 0) {
          afficherPieces(pieces);
          return;
        }

        const piecesFiltrer = pieces.filter(piece =>
          categorieSelect.includes(piece.categorie)
        );

        afficherPieces(piecesFiltrer);
      });
    });
  }

  function afficherPieces(liste) {
    const fiches = document.getElementById('fiches');
    fiches.innerHTML = "";
    genererPieces(liste);
  }

  filtrerCategoriePieces();
});





document.addEventListener("DOMContentLoaded", () => {

  function filtrerMatiere() {

    let matiereSelect = [];

    const boutonsMatiere = document.querySelectorAll('[data-matiere]');
    if (!boutonsMatiere.length) return;

    boutonsMatiere.forEach(bouton => {
      bouton.addEventListener('click', (e) => {
        const matiere = e.currentTarget.dataset.matiere;

        if (matiereSelect.includes(matiere)) {
          matiereSelect = matiereSelect.filter(m => m !== matiere);
          e.currentTarget.classList.remove('active');
        } else {
          matiereSelect.push(matiere);
          e.currentTarget.classList.add('active');
        }

        if (matiereSelect.length === 0) {
          afficherPieces(pieces);
          return;
        }

        const piecesFiltrerMatiere = pieces.filter(piece =>
          matiereSelect.includes(piece.matiere)
        );

        afficherPieces(piecesFiltrerMatiere);
      });
    });
  }

  function afficherPieces(liste) {
    const fiches = document.getElementById('fiches');
    fiches.innerHTML = "";
    genererPieces(liste);
  }

  filtrerMatiere();

});




document.addEventListener("DOMContentLoaded", () => {

  function filtrerMarquesPieces() {

    let marqueSelect = [];

    const boutonsMarques = document.querySelectorAll('[data-marque]');
    if (!boutonsMarques.length) return;

    boutonsMarques.forEach(bouton => {
      bouton.addEventListener('click', (e) => {
        const marque = e.currentTarget.dataset.marque;

        if (marqueSelect.includes(marque)) {
          marqueSelect = marqueSelect.filter(m => m !== marque);
          e.currentTarget.classList.remove('active');
        } else {
          marqueSelect.push(marque);
          e.currentTarget.classList.add('active');
        }

        if (marqueSelect.length === 0) {
          afficherPieces(pieces);
          return;
        }

        const piecesFiltresM = pieces.filter(piece =>
          marqueSelect.includes(piece.marque)
        );

        afficherPieces(piecesFiltresM);
      });
    });
  }

  function afficherPieces(liste) {
    const fiches = document.getElementById('fiches');
    fiches.innerHTML = "";
    genererPieces(liste);
  }

  filtrerMarquesPieces();

});



document.addEventListener("DOMContentLoaded", () => {

  function trierPrixCroissant() {

    let prixCroissantActive = false;

    const boutonTrierPrix = document.querySelector(".btn-croissant");
    if (!boutonTrierPrix) return;

    boutonTrierPrix.addEventListener('click', () => {

      if (prixCroissantActive) {
        prixCroissantActive = false;
        boutonTrierPrix.classList.remove('active');
        afficherPieces(pieces);
        return;
      } else {
        prixCroissantActive = true;
        boutonTrierPrix.classList.add('active');
      }

      const piecesPrixCroissant = Array.from(pieces).sort((a, b) =>
        a.prix - b.prix
      );

      afficherPieces(piecesPrixCroissant);
    });
  }

  function afficherPieces(liste) {
    const fiches = document.getElementById('fiches');
    fiches.innerHTML = "";
    genererPieces(liste);
  }

  trierPrixCroissant();

});




document.addEventListener("DOMContentLoaded", () => {

  function trierPrixDecroissant() {

    let prixDecroissantActive = false;

    const boutonTrierPrixDe = document.querySelector('.btn-decroissant');
    if (!boutonTrierPrixDe) return;

    boutonTrierPrixDe.addEventListener('click', () => {

      if (prixDecroissantActive) {
        prixDecroissantActive = false;
        boutonTrierPrixDe.classList.remove('active');
        afficherPieces(pieces);
        return;
      } else {
        prixDecroissantActive = true;
        boutonTrierPrixDe.classList.add('active');
      }

      const piecesPrixDecroissant = Array.from(pieces).sort((a, b) =>
        b.prix - a.prix
      );

      afficherPieces(piecesPrixDecroissant);
    });
  }

  function afficherPieces(liste) {
    const fiches = document.getElementById('fiches');
    fiches.innerHTML = "";
    genererPieces(liste);
  }

  trierPrixDecroissant();

});






document.addEventListener("DOMContentLoaded", () => {

  function byPromotionsBestSellers() {

    let bestSellersActive = false;

    const btnPromotionsBestSellers = document.querySelector('[data-promotion="bestsellers"]');
    if (!btnPromotionsBestSellers) return;

    btnPromotionsBestSellers.addEventListener('click', () => {

      if (bestSellersActive) {
        bestSellersActive = false;
        btnPromotionsBestSellers.classList.remove('active');
        afficherPieces(pieces);
        return;
      } else {
        bestSellersActive = true;
        btnPromotionsBestSellers.classList.add('active');
      }

      const piecesBestSellers = pieces.filter(piece =>
        piece.bestsellers === true
      );

      afficherPieces(piecesBestSellers);
    });
  }

  function afficherPieces(liste) {
    const fiches = document.getElementById('fiches');
    fiches.innerHTML = "";
    genererPieces(liste);
  }

  byPromotionsBestSellers();

});



document.addEventListener("DOMContentLoaded", () => {

  function byPromotionsNouveaute() {

    let nouveauteActive = false;

    const btnPromotionsNouveaute = document.querySelector('[data-promotion="nouveaute"]');
    if (!btnPromotionsNouveaute) return;

    btnPromotionsNouveaute.addEventListener('click', () => {

      if (nouveauteActive) {
        nouveauteActive = false;
        btnPromotionsNouveaute.classList.remove('active');
        afficherPieces(pieces);
        return;
      } else {
        nouveauteActive = true;
        btnPromotionsNouveaute.classList.add('active');
      }

      const piecesNouveaute = pieces.filter(piece =>
        piece.nouveaute === true
      );

      afficherPieces(piecesNouveaute);
    });
  }

  function afficherPieces(liste) {
    const fiches = document.getElementById('fiches');
    fiches.innerHTML = "";
    genererPieces(liste);
  }

  byPromotionsNouveaute();

});



document.addEventListener("DOMContentLoaded", () => {

  function enStock() {

    let enStockActive = false;

    const btnEnStock = document.querySelector('[data-stock="enStock"]');
    if (!btnEnStock) return;

    btnEnStock.addEventListener('click', () => {

      if (enStockActive) {
        enStockActive = false;
        btnEnStock.classList.remove('active');
        afficherPieces(pieces);
        return;
      } else {
        enStockActive = true;
        btnEnStock.classList.add('active');
      }

      const piecesStock = pieces.filter(piece =>
        piece.disponibilite === true
      );

      afficherPieces(piecesStock);
    });
  }

  function afficherPieces(liste) {
    const fiches = document.getElementById('fiches');
    fiches.innerHTML = "";
    genererPieces(liste);
  }

  enStock();

});



function resetFilters() {
  const btnReset = document.querySelector('.btn-reset');
  if (!btnReset) return;
  
  btnReset.addEventListener('click', function () {
    document.getElementById('fiches').innerHTML = '';
    genererPieces(pieces);

    const filterButtons = document.querySelectorAll('.buttonCategorie button, .buttonMatiere button, .buttonMarque button, .buttonPrix button, .buttonPromotion button, .buttonStock button');
    filterButtons.forEach(btn => btn.classList.remove('active'));

    const dropdowns = document.querySelectorAll('.buttonCategorie, .buttonMatiere, .buttonMarque, .buttonPrix, .buttonPromotion, .buttonStock');
    dropdowns.forEach(menu => menu.classList.remove('active'));

    const arrows = document.querySelectorAll('.flecheUne, .flecheDeux, .flecheTrois, .flecheQuatre, .flecheCinq, .flecheSix');
    arrows.forEach(fleche => fleche.classList.remove('active'));
  });
}

resetFilters();






/*fin boutique*/





/* Menu burger phone*/


document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".nav-left");
  const burger = document.querySelector(".burger");
  if (!menu || !burger) return;

  burger.addEventListener("click", () => {
    menu.classList.toggle("active");
  });
});








/* Début filtres page boutique */




document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelector(".sectionFiltres");
  const open = document.querySelector(".filtres");
  const close = document.querySelector('.closeFiltres');
  if (!filters || !open || !close) return;

  open.addEventListener("click", () => {
    filters.classList.add("active");
    close.classList.add("active");
  });

  close.addEventListener("click", () => {
    filters.classList.remove("active");
    close.classList.remove("active");
  });
});



/* Produits */


const produit = document.querySelector(".buttonCategorie");
const flecheUne = document.querySelector(".flecheUne");

flecheUne?.addEventListener("click", () => {
  produit?.classList.toggle("active");
  flecheUne.classList.toggle("active");
});

const buttons = document.querySelectorAll(".buttonCategorie button");
if (buttons.length) {
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
    });
  });
}

/* Matériau */

const materiau = document.querySelector(".buttonMatiere");
const flecheDeux = document.querySelector(".flecheDeux");

flecheDeux?.addEventListener("click", () => {
  materiau?.classList.toggle("active");
  flecheDeux.classList.toggle("active");
});

const buttonsDeux = document.querySelectorAll(".buttonMatiere button");
if (buttonsDeux.length) {
  buttonsDeux.forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
    });
  });
}

/* Marques */

const marque = document.querySelector(".buttonMarque");
const flecheTrois = document.querySelector(".flecheTrois");

flecheTrois?.addEventListener("click", () => {
  marque?.classList.toggle("active");
  flecheTrois.classList.toggle("active");
});

const buttonsTrois = document.querySelectorAll(".buttonMarque button");
if (buttonsTrois.length) {
  buttonsTrois.forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
    });
  });
}

/* Prix */

const prix = document.querySelector(".buttonPrix");
const flecheQuatre = document.querySelector(".flecheQuatre");

flecheQuatre?.addEventListener("click", () => {
  prix?.classList.toggle("active");
  flecheQuatre.classList.toggle("active");
});

const buttonsQuatre = document.querySelectorAll(".buttonPrix button");
if (buttonsQuatre.length) {
  buttonsQuatre.forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
    });
  });
}

/* Promotions */

const promotions = document.querySelector(".buttonPromotion");
const flecheCinq = document.querySelector(".flecheCinq");

flecheCinq?.addEventListener("click", () => {
  promotions?.classList.toggle("active");
  flecheCinq.classList.toggle("active");
});

const buttonsCinq = document.querySelectorAll(".buttonPromotion button");
if (buttonsCinq.length) {
  buttonsCinq.forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
    });
  });
}

/* Stock */

const stock = document.querySelector(".buttonStock");
const flecheSix = document.querySelector(".flecheSix");

flecheSix?.addEventListener("click", () => {
  stock?.classList.toggle("active");
  flecheSix.classList.toggle("active");
});

const buttonSix = document.querySelectorAll(".buttonStock button");
if (buttonSix.length) {
  buttonSix.forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
    });
  });
}

/* Reset */

const buttonSept = document.querySelectorAll(".btn-reset");
if (buttonSept.length) {
  buttonSept.forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
    });
  });
}






/* section produits favoris */

function afficherFavori() {
  const containerFavori = document.getElementById("fichesFavori");
  if (!containerFavori) return;

  let pieceFavori = JSON.parse(localStorage.getItem('favoris')) || [];
  const piecesFav = pieces.filter(p => pieceFavori.includes(p.id));

  containerFavori.innerHTML = "";

  if (piecesFav.length === 0) {
    containerFavori.innerHTML = `
  <div class="noFavori">Vous n'avez aucun favori pour le moment 😢</div>
`;
  }

  piecesFav.forEach(piece => {
    const pieceDiv = document.createElement('article');
    pieceDiv.classList.add('piecesFavori');

    pieceDiv.innerHTML = `
      <img src="${piece.image}" class="favoriImage">
      <h2 class="favoriNom">${piece.nom}</h2>
      <button class="favoriCoeur" data-id="${piece.id}">Supprimer</button>
      <img src="${piece.addPanier}" class="addPanier" data-id="${piece.id}">
    `;

    containerFavori.appendChild(pieceDiv);
  });

  const favoriNoirs = document.querySelectorAll(".favoriCoeur");
  favoriNoirs.forEach(f => {
    f.addEventListener('click', () => {
      const id = parseInt(f.dataset.id);
      pieceFavori = pieceFavori.filter(pid => pid !== id);
      localStorage.setItem('favoris', JSON.stringify(pieceFavori));
      afficherFavori(); 
    });
  });


  const addPanierFav = document.querySelectorAll(".addPanier");
  addPanierFav.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      panier.push(id);
      pieceFavori = pieceFavori.filter(pid => pid !== id);
      localStorage.setItem('favoris', JSON.stringify(pieceFavori));
      localStorage.setItem('panier', JSON.stringify(panier));
      nombreArticles();
      afficherFavori();

    })
  })
}

afficherFavori();




/* Section reduire prix */

 localStorage.setItem('pieces', JSON.stringify(pieces));

function reducePrice() {
  
 let piecesStockees = JSON.parse(localStorage.getItem('pieces')) || [];

  const updatePiece = piecesStockees.map(p => ({
    ...p, prixReduit: +(p.prix * 0.9)
  }));

  localStorage.setItem('pieces', JSON.stringify(updatePiece));
}

reducePrice();

const piecesPrixReduit = JSON.parse(localStorage.getItem('pieces'));







/* Section panier */





function afficherPanier () {

  const panierClient = document.getElementById("panier");
  if (!panierClient) return
 
  let panier = JSON.parse(localStorage.getItem('panier')) || [];
  const piecesChoisies = piecesPrixReduit.filter(p => panier.includes(p.id));
  const commandeContainer = document.getElementById("commandeContainer");

 
 
  nombreArticles();  
   calculerTotal();
 
 
  
   panierClient.innerHTML = "";
 
  if (piecesChoisies.length === 0) {
   panierClient.innerHTML = `
 <div class="noFavori">Votre panier est vide 😢</div>
 `;
 if (commandeContainer) commandeContainer.style.display = "none";
 return;
}

if (commandeContainer) commandeContainer.style.display = "flex";
 
 
 piecesChoisies.forEach(piece => {
   const pieceChoisiesDiv = document.createElement('article');
   pieceChoisiesDiv.classList.add('piecesChoisies');
 
 const quantite = panier.filter(id => id === piece.id).length;
 
   pieceChoisiesDiv.innerHTML = `
     <img src="${piece.image}" class="piecesChoisiesImage">
     <p class="piecesChoisiesMatiere">${piece.matiere}</p>
     <h2 class="piecesChoisiesNom">${piece.nom}</h2>
     <p class="prixPiecesChoisies">${piece.prixReduit} €</p>
     
     
     
     <div class="quantityBox">
         <img src="${piece.imgMoins}" class="deleteEl" data-id="${piece.id}">
          <span class="quantite">${quantite}</span>
         <img src="${piece.imgPlus}" class="addEl" data-id="${piece.id}">
       </div>
     
       `;
 
   panierClient.appendChild(pieceChoisiesDiv);
 });
 

   
   
   const addEl = document.querySelectorAll(".addEl");
   
   
   addEl.forEach(btn => {
     btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      let panier = JSON.parse(localStorage.getItem("panier")) || [];
     
     panier.push(id);
     
       
     localStorage.setItem('panier', JSON.stringify(panier));
 
     nombreArticles();             
     afficherPanier(); 
     calculerTotal();
     });
   });
   
   
   
   
   
   
   const deleteEl = document.querySelectorAll(".deleteEl");
   deleteEl.forEach(f => {
     f.addEventListener('click', () => {
      const id = parseInt(f.dataset.id);
      const panier = JSON.parse(localStorage.getItem("panier")) || [];

      const index = panier.indexOf(id);
      if (index !== -1) {
        panier.splice(index,1);
      }
      
     
     localStorage.setItem('panier', JSON.stringify(panier));
 
     nombreArticles();             
     afficherPanier(); 
     calculerTotal();
     });
   });
   
  
 }
 
 
 afficherPanier();
 





genererPieces(piecesPrixReduit);




function nombreArticles() {
  const number = document.getElementById("count");
  if (!number) return;

  const panier = JSON.parse(localStorage.getItem("panier")) || [];
  const compteur = panier.length;


  
  if (compteur === 0) {
    number.textContent = ""; 
  } else if (compteur === 1) {
    number.textContent = `1 ARTICLE`;
  } else {
    number.textContent = `${compteur} ARTICLES`;
  }

  localStorage.setItem('panier', JSON.stringify(panier));

}

nombreArticles();






function calculerTotal () {
  const afficherPanier = document.getElementById("total");
  if(!afficherPanier) return
   
   
   
  const panierObj = JSON.parse(localStorage.getItem('panier')) || [];
  let total = 0;
   
   
  panierObj.forEach(id=> {
        const produit = piecesPrixReduit.find(p => p.id === id);
    if(produit) {
    total += produit.prixReduit;
     }
   });
 
      afficherPanier.textContent = total > 0 ? `${total} €` : '';
  }
   
calculerTotal();
   
   


/* Checkout */


const checkoutForm = document.getElementById('checkoutForm');

checkoutForm.addEventListener('submit', function(e) {
    e.preventDefault(); 


    const nom = checkoutForm.nom.value.trim();
    const prenom = checkoutForm.prenom.value.trim();
    const adresse = checkoutForm.adresse.value.trim();
    const ville = checkoutForm.ville.value.trim();
    const codepostal = checkoutForm.codepostal.value.trim();
    const email = checkoutForm.email.value.trim();

    if (!nom || !prenom || !adresse || !ville || !codepostal || !email) {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Veuillez entrer un email valide.");
        return;
    }

   
    alert(`Merci ${prenom} ${nom} ! Votre commande a été finalisée.`);

    checkoutForm.reset();

    window.location.href = "boutique.html"; 
    localStorage.removeItem('panier');
    localStorage.removeItem('favoris');

});
