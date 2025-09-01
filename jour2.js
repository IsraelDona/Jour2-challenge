// Concepts clés :
    // 1. .value : Permet d'obtenir la valeur d'un input.
    // 2. Number() : Convertit une valeur en nombre.
    // 3. innerText : Permet de modifier le texte visible d'un élément HTML.
    // 4. oninput : Évènement qui se déclenche à chaque modification d'un input.
    // 5. onclick : Évènement déclenché lors du clic sur un bouton.

    // Récupérer les éléments HTML
    const originalPriceInput = document.getElementById('originalPrice');
    const discountInput = document.getElementById('discount');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultDiv = document.getElementById('result');

    // Fonction pour calculer le prix final après remise
    function calculateDiscount() {
      // Récupération des valeurs des inputs
      const originalPrice = Number(originalPriceInput.value); // Conversion en nombre
      const discount = Number(discountInput.value); // Conversion en nombre

      // Validation des entrées
      if (isNaN(originalPrice) || originalPrice <= 0) {
        resultDiv.innerText = "Veuillez entrer un prix original valide.";
        return;
      }
      if (isNaN(discount) || discount < 0 || discount > 100) {
        resultDiv.innerText = "Veuillez entrer un pourcentage de remise valide (0 à 100).";
        return;
      }

      // Calcul du prix final
      const finalPrice = originalPrice - (originalPrice * discount / 100);

      // Afficher le résultat
      resultDiv.innerText = `Prix final après remise : ${finalPrice} FCFA`;
    }

    // Ajouter l'évènement onclick au bouton
    calculateBtn.onclick = calculateDiscount;

    // Ajout d'un évènement oninput pour un feedback instantané
    originalPriceInput.oninput = discountInput.oninput = () => {
      resultDiv.innerText = ""; // Réinitialiser le texte du résultat
    };