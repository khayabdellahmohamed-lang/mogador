  new Chart(document.getElementById("chambresEtat"), {
  type: "doughnut",
  data: {
    labels: ["Libre", "Occupée", "Nettoyage"],
    datasets: [{
      data: [40, 30, 10],
      backgroundColor: ["#4caf50", "#f44336", "#ff9800"]
    }]
  },
  options: {
    plugins: {
      title: {
        display: true,
        text: "État des chambres"
      }
    }
  }
});
new Chart(document.getElementById("typesChambres"), {
  type: "bar",
  data: {
    labels: ["Single", "Double", "Suite", "Familiale", "Studio"],
    datasets: [{
      label: "Nombre",
      data: [20, 25, 10, 15, 10],
      backgroundColor: "#0077cc"
    }]
  },
  options: {
    plugins: {
      title: {
        display: true,
        text: "Types de chambres"
      }
    }
  }
});
new Chart(document.getElementById("reservationsStatut"), {
  type: "pie",
  data: {
    labels: ["Confirmée", "Annulée", "Terminée"],
    datasets: [{
      data: [50, 10, 30],
      backgroundColor: ["#2196f3", "#e91e63", "#4caf50"]
    }]
  },
  options: {
    plugins: {
      title: {
        display: true,
        text: "Statut des réservations"
      }
    }
  }
});
new Chart(document.getElementById("employesPoste"), {
  type: "bar",
  data: {
    labels: ["Réceptionniste", "Ménage", "Manager"],
    datasets: [{
      label: "Employés",
      data: [8, 15, 3],
      backgroundColor: "#9c27b0"
    }]
  },
  options: {
    indexAxis: 'y',
    plugins: {
      title: {
        display: true,
        text: "Employés par poste"
      }
    }
  }
});
new Chart(document.getElementById("paiementMode"), {
  type: "doughnut",
  data: {
    labels: ["Cash", "Carte", "Virement"],
    datasets: [{
      data: [45, 35, 20],
      backgroundColor: ["#795548", "#03a9f4", "#8bc34a"]
    }]
  },
  options: {
    plugins: {
      title: {
        display: true,
        text: "Modes de paiement"
      }
    }
  }
});



