const form = document.getElementById("form-triagem");
const resultadoBox = document.getElementById("resultado-triagem");

const orientacoes = {
  "fundamental-presencial": {
    titulo: "EJA Presencial — Ensino Fundamental (a partir de 15 anos)",
    descricao: "Ideal para quem gosta de acompanhar aulas com professor e colegas no turno da noite.",
    itens: [
      "Onde procurar em Santa Maria: Escolas municipais e estaduais com oferta de EJA (ex.: região do Pinheiro Machado e rede municipal via SMED).",
      "Duração média: Cada etapa semestral equivale a um ano escolar.",
      "Documentos básicos: RG, CPF, comprovante de residência e histórico escolar (se tiver; se não tiver, a escola faz avaliação de nível)."
    ]
  },
  "fundamental-flexivel": {
    titulo: "EJA Semipresencial / NEEJA — Ensino Fundamental (a partir de 15 anos)",
    descricao: "Indicado para quem trabalha em turnos variados e precisa estudar no próprio ritmo.",
    itens: [
      "Onde procurar em Santa Maria: NEEJA CP Mario Quintana (atendimento individualizado e provas por área do conhecimento).",
      "Vantagem: Você aproveita matérias já concluídas no seu histórico anterior.",
      "Documentos básicos: RG, CPF, comprovante de residência e histórico escolar."
    ]
  },
  "fundamental-prova": {
    titulo: "ENCCEJA — Certificação do Ensino Fundamental (a partir de 15 anos)",
    descricao: "Exame nacional gratuito do INEP realizado uma vez por ano em um único domingo.",
    itens: [
      "Como funciona: Você faz provas de 4 áreas do conhecimento; atingindo a nota mínima, recebe o certificado oficial.",
      "Vantagem: Se passar em apenas algumas matérias, guarda o aproveitamento para a edição seguinte.",
      "Atenção ao prazo: As inscrições costumam abrir no primeiro semestre pelo site do INEP."
    ]
  },
  "medio-presencial": {
    titulo: "EJA Presencial ou PROEJA — Ensino Médio (a partir de 18 anos)",
    descricao: "Você pode concluir o Ensino Médio à noite ou já sair com formação técnica integrada.",
    itens: [
      "EJA Regular: Escolas estaduais de Santa Maria (informações de vagas na 8ª CRE).",
      "PROEJA (Médio + Técnico gratuito): Cursos oferecidos pelo IFFar (Campus Santa Maria) e CTISM/UFSM.",
      "Documentos básicos: RG, CPF, comprovante de residência e certificado/histórico de conclusão do Ensino Fundamental."
    ]
  },
  "medio-flexivel": {
    titulo: "EJA Semipresencial / NEEJA — Ensino Médio (a partir de 18 anos)",
    descricao: "Você estuda com apostilas/orientação e agenda as avaliações conforme sua disponibilidade.",
    itens: [
      "Onde procurar em Santa Maria: NEEJA CP Mario Quintana ou polos de EJA semipresencial (como SESI-RS).",
      "Vantagem: Não exige frequência diária obrigatória em sala de aula.",
      "Documentos básicos: RG, CPF, comprovante de residência e comprovante de conclusão do Ensino Fundamental."
    ]
  },
  "medio-prova": {
    titulo: "ENCCEJA — Certificação do Ensino Médio (a partir de 18 anos)",
    descricao: "Permite obter o diploma do Ensino Médio em uma única edição, mesmo que você não tenha concluído o Fundamental antes.",
    itens: [
      "Como funciona: 4 provas objetivas + redação em um único dia.",
      "Aproveitamento parcial: Matérias aprovadas ficam registradas para você eliminar apenas o que faltar depois.",
      "Custo: Totalmente gratuito (basta comparecer no dia da prova)."
    ]
  }
};

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const etapa = document.getElementById("etapa").value;
  const disponibilidade = document.getElementById("disponibilidade").value;

  if (!etapa || !disponibilidade) return;

  const chave = `${etapa}-${disponibilidade}`;
  const dados = orientacoes[chave];

  resultadoBox.innerHTML = `
    <h3>${dados.titulo}</h3>
    <p>${dados.descricao}</p>
    <ul>
      ${dados.itens.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;

  resultadoBox.classList.remove("oculto");
  resultadoBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
});