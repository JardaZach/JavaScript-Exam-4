const studenti = [
  {
    jmeno: "Jan Novák",
    znamky: [1, 2, 3, 4, 5, 2, 1, 3, 4, 5, 1, 2, 3, 2, 4, 5, 3, 1, 2, 4],
  },
  {
    jmeno: "Petra Svobodová",
    znamky: [2, 3, 1, 4, 5, 3, 2, 1, 5, 4, 3, 2, 5, 4, 1, 2, 3, 4, 5, 1],
  },
  {
    jmeno: "Karel Dvořák",
    znamky: [5, 4, 3, 2, 1, 5, 3, 4, 2, 1, 5, 4, 2, 3, 1, 5, 2, 4, 3, 1],
  },
  {
    jmeno: "Lucie Procházková",
    znamky: [3, 2, 4, 1, 5, 2, 3, 4, 1, 5, 2, 4, 3, 5, 1, 2, 3, 4, 5, 1],
  },
]

function prumerZnamek(znamky) {
  const soucetZnamek = znamky.reduce((novySoucet, znamka) => novySoucet + znamka, 0)
  return soucetZnamek / znamky.length
}

const vysledky = studenti.map(student => {
  const novyPrumer = prumerZnamek(student.znamky)
  return {
    jmeno: student.jmeno,
    prumer: novyPrumer.toFixed(2),
  }
})

vysledky.forEach(vysledek => {
  document.body.innerHTML += `<p>Průměr <strong>${vysledek.jmeno}</strong> je: ${vysledek.prumer}</p>`
})