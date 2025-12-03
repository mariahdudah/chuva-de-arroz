// script.jsa
const filmes = {
  genero1: [
    { 
      nome: 'A casa monstro', 
      imagem: 'casa_monstro.jpg', 
      classificacao: 'Livre', 
      ano: 2006, 
      duracao: '1h 31min', 
      sinopse: 'Nenhum adulto acredita quando três adolescentes afirmam que uma casa do bairro é uma criatura perigosa. Com o Dia das Bruxas chegando, eles tentam destruí-la antes que machuque crianças.',
      trailer: '' 
    },
    { 
      nome: 'Coraline e o mundo secreto', 
      imagem: 'coraline.jpg', 
      classificacao: '10', 
      ano: 2009, 
      duracao: '1h 40min', 
      sinopse: 'Coraline descobre uma porta secreta que leva a um mundo aparentemente melhor, mas que esconde segredos sombrios e perigosos.',
      trailer: '' 
    },
    { 
      nome: 'A bruxa de Blair', 
      imagem: 'bruxa_de_blair.jpg', 
      classificacao: '12', 
      ano: 1999, 
      duracao: '1h 21min', 
      sinopse: 'Três cineastas somem em uma floresta enquanto filmavam um documentário. Anos depois, a câmera é encontrada.',
      trailer: '' 
    },
    { 
      nome: 'O iluminado', 
      imagem: 'o_iluminado.jpg', 
      classificacao: '14', 
      ano: 1980, 
      duracao: '2h 23min', 
      sinopse: 'Jack Torrance se isola com a família no Hotel Overlook e começa a enlouquecer após descobrir seus segredos sombrios.',
      trailer: '' 
    },
    { 
      nome: 'Corra!', 
      imagem: 'corra.jpg', 
      classificacao: '16', 
      ano: 2017, 
      duracao: '1h 44min', 
      sinopse: 'Chris visita a família da namorada e percebe comportamentos perturbadores que revelam um segredo assustador.',
      trailer: '' 
    }
  ],

  genero2: [
    { 
      nome: 'Xuxa gêmeas', 
      imagem: 'xuxa_gemeas.jpg', 
      classificacao: 'Livre', 
      ano: 2006, 
      duracao: '1h 43min', 
      sinopse: 'Elisabeth disputa a herança do pai enquanto Mel tenta manter sua escola. As duas se cruzam sem saber que são irmãs.',
      trailer: '' 
    },
    { 
      nome: 'Klaus', 
      imagem: 'klaus.jpg', 
      classificacao: '10', 
      ano: 2019, 
      duracao: '1h 36min', 
      sinopse: 'Um carteiro egoísta e um fabricante de brinquedos levam alegria a uma cidade fria.',
      trailer: '' 
    },
    { 
      nome: 'Esposa de mentirinha', 
      imagem: 'esposa_de_mentirinha.jpg', 
      classificacao: '12', 
      ano: 2011, 
      duracao: '1h 57min', 
      sinopse: 'Para conquistar Palmer, Danny inventa ser casado com sua amiga Katherine, gerando várias confusões.',
      trailer: '' 
    },
    { 
      nome: 'As branquelas', 
      imagem: 'as_branquelas.jpg', 
      classificacao: '14', 
      ano: 2004, 
      duracao: '1h 49min', 
      sinopse: 'Dois agentes do FBI se disfarçam de socialites loiras para cumprir uma missão.',
      trailer: '' 
    },
    { 
      nome: 'Os novatos', 
      imagem: 'os_novatos.jpg', 
      classificacao: '16', 
      ano: 2020, 
      duracao: '1h 30min', 
      sinopse: 'Quatro adolescentes vivem caos e exageros na primeira semana do ensino médio.',
      trailer: '' 
    }
  ],

  genero3: [
    { 
      nome: 'À procura da felicidade', 
      imagem: 'a_procura_da_felicidade.jpg', 
      classificacao: 'Livre', 
      ano: 2006, 
      duracao: '1h 57min', 
      sinopse: 'Chris luta para cuidar do filho enquanto enfrenta dificuldades financeiras e busca uma vida melhor.',
      trailer: '' 
    },
    { 
      nome: 'Pequeno segredo', 
      imagem: 'pequeno_segredo.jpg', 
      classificacao: '10', 
      ano: 2016, 
      duracao: '1h 47min', 
      sinopse: 'Três histórias se conectam através do segredo guardado pela família da jovem Kat.',
      trailer: '' 
    },
    { 
      nome: 'O menino que descobriu o vento', 
      imagem: 'menino_vento.jpg', 
      classificacao: '12', 
      ano: 2019, 
      duracao: '1h 53min', 
      sinopse: 'Um jovem de Malawi cria uma turbina de vento para salvar seu vilarejo da fome.',
      trailer: '' 
    },
    { 
      nome: 'Ainda estou aqui', 
      imagem: 'ainda_estou_aqui.jpg', 
      classificacao: '14', 
      ano: 2024, 
      duracao: '2h 05min', 
      sinopse: 'Eunice busca a verdade sobre o desaparecimento do marido durante a ditadura militar.',
      trailer: '' 
    },
    { 
      nome: 'A onda', 
      imagem: 'a_onda.jpg', 
      classificacao: '16', 
      ano: 2008, 
      duracao: '1h 47min', 
      sinopse: 'Um professor organiza um experimento sobre autocracia, que foge ao controle.',
      trailer: '' 
    }
  ]
};


let idadeUsuario = 0;

function inserirNome() {
  let nomeUsuario = prompt("Qual o seu nome?");
  let elemento = document.querySelector("#nome-usuario");
  elemento.textContent = `Olá, ${nomeUsuario}! Espero te ajudar a escolher um filme!`;
}

function validarIdade() {
  const input = document.getElementById('idade');
  idadeUsuario = parseInt(input.value);
  if (!isNaN(idadeUsuario) && idadeUsuario >= 0) {
    document.getElementById('menu-generos').classList.remove('oculto');
  } else {
    alert('Por favor, digite uma idade válida.');
  }
}

function mostrarFilmes(genero) {
  const container = document.getElementById('conteudo-filmes');
  container.innerHTML = '';

  filmes[genero].forEach(filme => {
    if (verificarClassificacao(filme.classificacao)) {
      const div = document.createElement('div');
      div.classList.add('filme');

      div.innerHTML = `
        <h2>${filme.nome}</h2>
        <img src="${filme.imagem}" alt="${filme.nome}" />
        <p><strong>Classificação:</strong> ${filme.classificacao} anos</p>
        <p><strong>Ano:</strong> ${filme.ano}</p>
        <p><strong>Duração:</strong> ${filme.duracao}</p>
        <p><strong>Sinopse:</strong> ${filme.sinopse}</p>

        <iframe 
            src="https://www.youtube.com/embed/${filme.trailer}"
            allowfullscreen>
        </iframe>
      `;

      container.appendChild(div);
    }
  });
}

function verificarClassificacao(classificacao) {
  if (classificacao === 'Livre') return true;
  return idadeUsuario >= parseInt(classificacao);
}

inserirNome();


