// B.1
const catalogo = [
  {
    id: 1,
    titulo: "Interestelar",
    tipo: "filme",
    ano: 2014,
    generos: ["ficção científica", "drama"],
    nota: 9.5,
    assistido: true
  },
  {
    id: 2,
    titulo: "Breaking Bad",
    tipo: "serie",
    ano: 2008,
    generos: ["drama", "crime"],
    nota: 9.8,
    assistido: true
  },
  {
    id: 3,
    titulo: "The Batman",
    tipo: "filme",
    ano: 2022,
    generos: ["ação", "crime"],
    nota: 8.5,
    assistido: false
  },
  {
    id: 4,
    titulo: "Stranger Things",
    tipo: "serie",
    ano: 2016,
    generos: ["ficção científica", "aventura"],
    nota: 8.7,
    assistido: true
  },
  {
    id: 5,
    titulo: "Oppenheimer",
    tipo: "filme",
    ano: 2023,
    generos: ["drama", "histórico"],
    nota: 9.0,
    assistido: false
  },
  {
    id: 6,
    titulo: "The Office",
    tipo: "serie",
    ano: 2005,
    generos: ["comédia"],
    nota: 8.9,
    assistido: false
  }
];

// B.2
console.log(catalogo[0].titulo);
console.log(catalogo[5].ano);
console.log(catalogo[3].generos[1]);

// B.3

// A) Listagem
catalogo.forEach(({ tipo, titulo, ano }) => {
  console.log(`- [${tipo}] ${titulo} (${ano})`);
});

// B) Títulos em caixa alta
const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());
console.log(titulosEmCaixaAlta);

// C) Não assistidos
const naoAssistidos = catalogo.filter(item => !item.assistido);
console.log(naoAssistidos);

// D) Primeiro com nota >= 9
const item = catalogo.find(i => i.nota >= 9);

if (item) {
  console.log(`${item.titulo} - Nota: ${item.nota}`);
} else {
  console.log("Nenhum item com nota >= 9 encontrado.");
}

// E) Médias

// Média geral
const somaTotal = catalogo.reduce((acc, item) => acc + item.nota, 0);
const mediaGeral = somaTotal / catalogo.length;
console.log(mediaGeral.toFixed(2));

// Média dos assistidos
const assistidos = catalogo.filter(item => item.assistido);
const somaAssistidos = assistidos.reduce((acc, item) => acc + item.nota, 0);

const mediaAssistidos = assistidos.length
  ? somaAssistidos / assistidos.length
  : 0;

console.log(mediaAssistidos.toFixed(2));

// F) some / every

const existeAntigo = catalogo.some(item => item.ano < 2000);
console.log(existeAntigo);

const todosTemGenero = catalogo.every(item => item.generos.length > 0);
console.log(todosTemGenero);

// B.4 — DOM

const total = catalogo.length;

const filmes = catalogo.filter(item => item.tipo === "filme").length;
const series = catalogo.filter(item => item.tipo === "serie").length;

const qtdNaoAssistidos = naoAssistidos.length;

const media =
  catalogo.reduce((acc, item) => acc + item.nota, 0) / total;

const top3 = [...catalogo]
  .sort((a, b) => b.nota - a.nota)
  .slice(0, 3);

const rankingHTML = top3
  .map(item => `<li>${item.titulo} - ${item.nota}</li>`)
  .join("");

const output = document.getElementById("output");

if (output) {
  output.innerHTML = `
    <h2>Resumo do Catálogo</h2>
    <p>Total de itens: ${total}</p>
    <p>Filmes: ${filmes}</p>
    <p>Séries: ${series}</p>
    <p>Não assistidos: ${qtdNaoAssistidos}</p>
    <p>Média geral: ${media.toFixed(2)}</p>

    <h3>Top 3</h3>
    <ul>
      ${rankingHTML}
    </ul>
  `;
}