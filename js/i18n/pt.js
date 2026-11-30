(function () {
  const { pl, milhar } = Zoeirometro;
  const num = milhar('.');
  const nomes = (lista, max = 4) => {
    const amostra = lista.slice(0, max).map((r) => r.name).join(', ');
    return lista.length > max ? `${amostra} e mais ${lista.length - max}` : amostra;
  };
  const repos = (n) => pl(n, 'repositório', 'repositórios');

  Zoeirometro.idiomas.pt = {
    codigo: 'pt',
    html: 'pt-BR',
    nome: 'Português',
    decimal: ',',
    data: (d, m, a) => `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${a}`,

    ui: {
      contador: (n) => `${num(n)} ${n === 1 ? 'perfil já passou' : 'perfis já passaram'} pelo carimbo. Nenhum saiu ileso.`,
      emitir: 'Emitir laudo',
      emitindo: 'Emitindo…',
      espera: ['Conferindo a papelada…', 'Contando repositório abandonado…', 'Procurando a bio…', 'Molhando o carimbo…'],
      emitido: (login) => `Laudo de @${login} emitido. A rosácea ao lado agora é a firma desse perfil.`,
      tituloDoc: (login, nota) => `${login}: ${nota} de 100 no Zoeirômetro`,

      erroInvalido: 'Digite um usuário do GitHub: só letras, números e hífen.',
      erroRede: 'Não deu para falar com o GitHub. Verifique sua conexão e tente de novo.',
      erroNaoExiste: 'Esse usuário não existe no GitHub. Confira a grafia.',
      erroCota: (hora) => 'O GitHub só permite 60 consultas por hora por rede, e a cota acabou. ' +
        (hora ? `Tente de novo às ${hora}.` : 'Tente de novo daqui a pouco.'),
      erroHttp: (status) => `O GitHub respondeu com erro ${status}. Tente de novo em instantes.`,
      erroGeral: 'Algo quebrou ao montar o laudo. Recarregue a página e tente de novo.',

      tipo: 'Laudo de perfil',
      desde: (anos) => (anos < 1 ? 'No GitHub há menos de um ano' : `No GitHub há ${pl(anos, 'ano', 'anos')}`),
      org: 'Organização. O laudo foi pensado para pessoas, então dê um desconto.',
      protocolo: 'Protocolo',
      emitidoEm: 'Emitido em',
      veredito: 'Veredito',
      de100: 'de 100',
      notaAria: (n) => `Nota ${n} de 100`,
      exames: 'Os oito exames',
      examesIntro: 'Cada exame vale de 0 a 100 e entra na nota final com o peso indicado.',
      peso: (n) => `peso ${n}`,
      recs: 'O que fazer para subir a nota',
      recsResumo: (de, para) => `Em ordem de ganho. Cumprindo tudo que tem pontuação calculada, a nota vai de ${de} para cerca de ${para}.`,
      recsSemGanho: 'O que falta agora depende mais de tempo e de público do que de preencher campo.',
      semRecs: 'Nada a recomendar. O cartório vai fechar mais cedo hoje.',
      semAtalho: 'sem atalho',
      pontos: (n) => (n === 1 ? 'ponto' : 'pontos'),
      melhora: (exame) => `Melhora o exame ${exame}`,
      conta: 'Como a nota foi calculada',
      colExame: 'Exame',
      colValor: 'Valor',
      colPeso: 'Peso',
      colEntra: 'Entra com',
      soma: (nota) => `Soma, arredondada para ${nota}`,
      contaNota: 'As frases escritas à mão são escolhidas pelo nome do usuário e pela faixa de cada exame, sem sorteio: enquanto os dados públicos do perfil forem os mesmos, o laudo é idêntico. A contagem de dias usa a data em UTC.',
      limite: (declarados, lidos) => ` Este perfil declara ${declarados} repositórios públicos; o laudo leu os ${lidos} primeiros em ordem alfabética.`,

      carteirinha: ['Carteirinha', 'O laudo inteiro em um cartão: nota, título, carimbo e os oito exames.'],
      radar: ['Radar', 'Os oito exames em um gráfico só, para ver de longe onde o perfil pende.'],
      selo: ['Selo', 'Uma faixa discreta com a nota e o carimbo, para o topo do README.'],
      previa: (widget, login) => `Prévia do widget ${widget} de ${login}`,
      baixarSvg: 'Baixar SVG',
      baixarPng: 'Baixar PNG',
      copiar: 'Copiar Markdown',
      copiado: 'Markdown copiado',
      semArquivo: 'Copiar versão sem arquivo',
      semArquivoNota: 'A versão sem arquivo usa um emblema do shields.io: é só colar, mas mostra apenas a nota.',
      mdAlt: 'Meu laudo no Zoeirômetro',
    },

    widget: {
      protocolo: 'Protocolo',
      de100: 'de 100',
      dono: (login) => `Zoeirômetro de @${login}`,
      nota: (n) => `Nota ${n} de 100`,
    },

    autor: {
      selo: 'Dono do cartório',
      alta: 'O dono do cartório foi examinado pelo próprio cartório e, vejam só, passou. A corregedoria já foi avisada. Ponto extra ele pediu, mas não levou.',
      baixa: 'Nem sendo dono do cartório conseguiu nota boa. Pelo menos fica provado que aqui ninguém compra laudo. Ponto extra ele pediu, mas não levou.',
      pedido: 'Pediu ponto extra e não levou',
    },

    faixas: [
      ['Patrimônio tombado do open source', 'Aprovado com louvor', 'Não há o que zoar. Isso irrita profundamente este cartório.'],
      ['Dev raiz com firma reconhecida', 'Deferido', 'Perfil de respeito. A zoeira teve que procurar com lupa.'],
      ['Promessa do bairro', 'Deferido com ressalvas', 'Tem futuro. Tem também umas pendências que a gente lista logo abaixo.'],
      ['Estagiário eterno com potencial', 'Em exigência', 'Dá para o gasto, mas o gasto é pequeno. Um fim de semana de capricho muda esta nota.'],
      ['Turista de repositório', 'Pendente de capricho', 'Você passa pelo GitHub como quem passa por rodoviária: rápido e sem olhar para os lados.'],
      ['Fantasma do commit', 'Indeferido com carinho', 'Há indícios de que existe alguém por trás desta conta. Indícios.'],
      ['Conta de teste que deu errado', 'Devolvido ao remetente', 'O cartório procurou, procurou e encontrou uma conta. Só a conta.'],
    ],

    metricas: {
      vitrine: {
        nome: 'Vitrine',
        mede: 'O quanto o perfil se apresenta: nome, bio, local, site, contato e README de perfil.',
        formula: 'Nome 15, bio 20, local 10, site 10, empresa ou rede social 10, contato 5, README de perfil 30.',
        fato(f) {
          const v = f.vitrine;
          const itens = [v.nome, v.bio > 0, v.local, v.site, v.vinculo, v.contato, f.temReadmeDePerfil].filter(Boolean).length;
          return `${itens} de 7 itens do perfil preenchidos`;
        },
        zoeira: [
          [
            'Seu perfil tem tanta informação quanto um boleto sem código de barras.',
            'Perfil tão vazio que dá eco. E o eco responde em inglês.',
          ],
          [
            'Dá para ver que alguém mora aqui, mas ainda tem caixa de mudança na sala.',
            'Você preencheu o cadastro até cansar. Cansou cedo.',
          ],
          [
            'Vitrine arrumada, luz acesa, preço na etiqueta. Só falta o manobrista.',
            'Perfil tão caprichado que parece LinkedIn, só que com dignidade.',
          ],
        ],
      },

      capricho: {
        nome: 'Capricho',
        mede: 'O acabamento dos repositórios próprios: descrição, licença, tópicos e site.',
        formula: 'Sobre os repositórios próprios não arquivados: 40 × fração com descrição + 25 × com licença + 20 × com tópicos + 15 × com site ou Pages (teto em 30% deles).',
        fato(f) {
          if (!f.ativos) return 'Nenhum repositório próprio em atividade para avaliar';
          return `${f.ativos - f.semDescricao.length} de ${f.ativos} com descrição, ${f.ativos - f.semLicenca.length} com licença, ${f.ativos - f.semTopicos.length} com tópicos`;
        },
        zoeira: [
          [
            (f) => `${repos(f.semDescricao.length)} sem descrição. Nem você lembra o que tem lá dentro.`,
            'Sem descrição, sem licença, sem tópico: o famoso projeto-surpresa.',
          ],
          [
            'Metade dos repositórios está apresentável. A outra metade parece gaveta de cabo USB.',
            'Você documenta como quem arruma o quarto: só a parte que a visita vai ver.',
          ],
          [
            (f) => f.semTopicos.length === f.ativos
              ? 'Descrição e licença em dia, mas tópico que é bom, nada. Arrumou a casa e esqueceu o número na porta.'
              : 'Repositórios bem etiquetados. Você com certeza dobra sacola de mercado em triângulo.',
            (f) => f.semTopicos.length === f.ativos
              ? 'Quase tudo no lugar, só faltam os tópicos. Capricho de quem passa a camisa e esquece a gola.'
              : 'Tudo apresentável. Sua mãe teria orgulho, se soubesse o que é um repositório.',
          ],
        ],
      },

      pulso: {
        nome: 'Pulso',
        mede: 'Se o perfil está vivo: quão recente foi o último push e quantos projetos se mexeram em 12 meses.',
        formula: 'Metade pela recência do último push (100 até 7 dias, cai em linha reta até 0 com 1 ano) e metade pelos repositórios próprios com push nos últimos 12 meses (6 ou mais valem 100).',
        fato(f) {
          if (f.ultimoPush === null) return 'Nenhum push em repositório próprio';
          const quando = f.ultimoPush === 0 ? 'hoje' : `há ${pl(f.ultimoPush, 'dia', 'dias')}`;
          return `Último push ${quando}, ${pl(f.vivos12m, 'repositório ativo', 'repositórios ativos')} em 12 meses`;
        },
        zoeira: [
          [
            (f) => f.ultimoPush === null
              ? 'Sem repositório próprio não tem pulso para medir. Chamem o legista.'
              : `Último push há ${pl(f.ultimoPush, 'dia', 'dias')}. O teclado já entrou com pedido de pensão.`,
            'Atividade tão baixa que o GitHub quase mandou um "tá tudo bem?".',
          ],
          [
            'Você aparece de vez em quando, igual parente em época de herança.',
            'Commit sim, commit não. Ritmo de quem só vai à academia em janeiro.',
          ],
          [
            'Push recente e vários projetos vivos. Alguém aqui não tem vida social, e a gente respeita.',
            'Pulso firme. O gráfico de contribuições agradece e a sua cadeira reclama.',
          ],
        ],
      },

      zeladoria: {
        nome: 'Zeladoria',
        mede: 'Quanto do acervo está cuidado em vez de largado: projeto parado há mais de 2 anos e não arquivado conta contra.',
        formula: '100 × (1 − repositórios próprios não arquivados sem push há mais de 2 anos ÷ repositórios próprios não arquivados). Sem repositórios, 50.',
        fato(f) {
          if (!f.ativos) return 'Nada para zelar por enquanto';
          return f.mortos.length
            ? `${pl(f.mortos.length, 'repositório parado', 'repositórios parados')} há mais de 2 anos, de ${f.ativos}`
            : 'Nenhum repositório largado há mais de 2 anos';
        },
        zoeira: [
          [
            (f) => `${pl(f.mortos.length, 'repositório parado', 'repositórios parados')} há mais de dois anos. Isso não é portfólio, é sítio arqueológico.`,
            'Tem projeto aqui tão abandonado que já pode ser tombado pelo patrimônio histórico.',
          ],
          [
            (f) => f.mortos.length
              ? `${pl(f.mortos.length, 'projeto juntando', 'projetos juntando')} poeira. Arquivar não dói, prometo.`
              : 'Não há o que zelar ainda. Fica a nota de consolação.',
            (f) => f.mortos.length
              ? 'Uns projetos vivos, outros em coma induzido. Decida-se.'
              : 'Casa vazia não acumula bagunça. Tecnicamente, parabéns.',
          ],
          [
            (f) => f.mortos.length
              ? `Quase tudo cuidado, mas ${pl(f.mortos.length, 'projeto ficou esquecido', 'projetos ficaram esquecidos')} no fundo da geladeira.`
              : 'Nada apodrecendo na geladeira. Ou você cuida de tudo, ou ainda não deu tempo de abandonar.',
            (f) => f.mortos.length
              ? `Casa quase limpa: falta dar destino a ${pl(f.mortos.length, 'repositório parado', 'repositórios parados')}.`
              : 'Casa limpa: o que parou foi arquivado com dignidade.',
          ],
        ],
      },

      fama: {
        nome: 'Fama',
        mede: 'O alcance do perfil: estrelas somadas nos repositórios próprios e número de seguidores.',
        formula: 'Escala logarítmica com teto em 5.000: 60% pelas estrelas e 40% pelos seguidores.',
        fato: (f) => `${pl(num(f.estrelas), 'estrela', 'estrelas')} e ${pl(num(f.seguidores), 'seguidor', 'seguidores')}`,
        zoeira: [
          [
            (f) => `${pl(num(f.estrelas), 'estrela', 'estrelas')} e ${pl(num(f.seguidores), 'seguidor', 'seguidores')}. Fama que vai da cozinha até a sala.`,
            'Sua fama ainda cabe inteira no grupo de WhatsApp da família.',
          ],
          [
            'Já te reconhecem na padaria do bairro dev. Autógrafo ainda ninguém pediu.',
            (f) => `${num(f.estrelas)} estrelas: impressiona em entrevista, mas não dá para largar o emprego.`,
          ],
          [
            (f) => `${num(f.estrelas)} estrelas. Daqui a pouco abrem issue só para dizer que te admiram.`,
            'Celebridade. Seu README recebe mais visita que site de prefeitura.',
          ],
        ],
      },

      autoria: {
        nome: 'Autoria',
        mede: 'Quanto do perfil é trabalho seu, e não fork do trabalho dos outros.',
        formula: '100 × repositórios próprios ÷ total de repositórios, com desconto para quem tem menos de 5 próprios.',
        fato(f) {
          if (!f.total) return 'Nenhum repositório público';
          return `${pl(f.proprios, 'repositório próprio', 'repositórios próprios')} e ${pl(f.forks, 'fork', 'forks')}`;
        },
        zoeira: [
          [
            (f) => f.total
              ? `${pl(f.forks, 'fork', 'forks')} para ${pl(f.proprios, 'projeto próprio', 'projetos próprios')}. O portfólio ainda está no forno.`
              : 'Nenhum repositório público. O portfólio é conceitual.',
            (f) => f.forks > f.proprios
              ? 'Seu perfil é uma estante cheia de livros dos outros.'
              : 'Pouca coisa na prateleira. Minimalismo ou preguiça, o laudo não distingue.',
          ],
          [
            'Tem coisa sua e coisa emprestada. Um brechó honesto.',
            'Autoria razoável: metade suor, metade botão de fork.',
          ],
          [
            'Quase tudo aqui saiu da sua cabeça. Os bugs também, mas são seus.',
            'Produção autoral. Dá para assinar embaixo, e a gente assinou.',
          ],
        ],
      },

      repertorio: {
        nome: 'Repertório',
        mede: 'Em quantas linguagens diferentes seus repositórios próprios foram escritos.',
        formula: 'Linguagens principais distintas: nenhuma 0, uma 35, duas 55, três 72, quatro 85, cinco ou mais 100.',
        fato(f) {
          if (!f.nLinguagens) return 'Nenhuma linguagem detectada';
          const amostra = f.linguagens.slice(0, 4).join(', ');
          return `${pl(f.nLinguagens, 'linguagem', 'linguagens')}: ${amostra}${f.nLinguagens > 4 ? ' e outras' : ''}`;
        },
        zoeira: [
          [
            (f) => f.nLinguagens
              ? `Só ${f.linguagemPrincipal}. Fidelidade bonita, mas o mundo é grande.`
              : 'Nenhuma linguagem detectada. Você programa por telepatia?',
            (f) => f.nLinguagens
              ? 'Samba de uma nota só. O João Gilberto fazia, mas era o João Gilberto.'
              : 'Repertório em branco. Nem "Parabéns pra Você" saiu.',
          ],
          [
            (f) => `${pl(f.nLinguagens, 'linguagem', 'linguagens')}. Já dá para pedir comida em mais de um país.`,
            'Repertório honesto: toca o básico e arrisca um solo.',
          ],
          [
            (f) => f.nLinguagens > 8
              ? `${f.nLinguagens} linguagens. Isso é versatilidade ou você não termina um tutorial sem começar outro?`
              : `${f.nLinguagens} linguagens no currículo. Poliglota de carteira assinada.`,
            'Troca de linguagem como quem troca de camisa. Elegante.',
          ],
        ],
      },

      tracao: {
        nome: 'Tração',
        mede: 'Se os projetos andam sozinhos: índice h de estrelas e forks que outras pessoas fizeram.',
        formula: '70% pelo índice h de estrelas (h repositórios com pelo menos h estrelas; 10 vale o máximo) e 30% pelos forks recebidos em escala logarítmica (1.000 vale o máximo).',
        fato: (f) => `Índice h de estrelas ${f.h}, ${pl(num(f.forksRecebidos), 'fork recebido', 'forks recebidos')}`,
        zoeira: [
          [
            'Seus repositórios são um segredo bem guardado. Bem até demais.',
            (f) => `Índice h de estrelas: ${f.h}. Código exclusivo, edição limitada a você.`,
          ],
          [
            'Tem gente usando seu código de verdade. Coitados, mas tem.',
            (f) => `${pl(num(f.forksRecebidos), 'fork recebido', 'forks recebidos')}. Alguém confiou. Cuidado com a responsabilidade.`,
          ],
          [
            (f) => `Índice h ${f.h}: vários projetos seus andam sozinhos. Já pode cobrar pedágio.`,
            'Seus repositórios juntam gente igual churrasco de graça.',
          ],
        ],
      },
    },

    recs: {
      readme: (f) => ['Crie o README de perfil',
        `Crie um repositório público chamado ${f.login} com um README.md. Ele aparece no topo do seu perfil e é o item que mais pesa na Vitrine.`],
      bio: (f) => [f.vitrine.bio ? 'Estique a bio' : 'Escreva uma bio',
        'Uma frase com pelo menos 20 caracteres dizendo o que você faz e com o que trabalha. Vale mais que qualquer emoji de foguete.'],
      nome: () => ['Coloque seu nome', 'Um perfil só com o usuário parece conta reserva. Preencha o campo de nome nas configurações.'],
      local: () => ['Diga onde você está', 'Cidade ou país já serve. Ajuda quem procura gente da região e quem quer saber seu fuso.'],
      site: () => ['Adicione um site', 'Portfólio, blog ou LinkedIn no campo de site. Qualquer lugar onde dê para saber mais sobre você.'],
      vinculo: () => ['Informe empresa ou rede social', 'Preencha a empresa ou conecte uma rede social no perfil.'],
      contato: () => ['Deixe um jeito de te achar', 'Torne um e-mail público ou marque que está disponível para contratação.'],
      descricao: (f) => [`Descreva ${repos(f.semDescricao.length)}`,
        `Uma linha dizendo para que serve cada um. Comece por: ${nomes(f.semDescricao)}.`],
      licenca: (f) => [`Adicione licença a ${repos(f.semLicenca.length)}`,
        `Sem licença, ninguém pode legalmente reaproveitar seu código. MIT resolve a maioria dos casos. Comece por: ${nomes(f.semLicenca)}.`],
      topicos: (f) => [`Ponha tópicos em ${repos(f.semTopicos.length)}`,
        `Tópicos fazem o repositório aparecer nas buscas do GitHub. Comece por: ${nomes(f.semTopicos)}.`],
      demo: (f, alvo) => [`Publique demonstração de mais ${pl(alvo, 'projeto', 'projetos')}`,
        'Preencha o campo de site do repositório com um link de demonstração ou ative o GitHub Pages. Projeto que dá para ver funcionando ganha de projeto que precisa clonar.'],
      arquivar: (f) => [`Arquive ${pl(f.mortos.length, 'repositório parado', 'repositórios parados')}`,
        `Arquivar avisa que o projeto acabou sem apagar nada, e dá para desfazer. Os mais antigos: ${nomes(f.mortos)}.`],
      push: (f) => ['Faça um push esta semana',
        `Seu último push em repositório próprio foi há ${pl(f.ultimoPush, 'dia', 'dias')}. Qualquer commit útil nos próximos 7 dias recupera a metade de recência do Pulso.`],
      movimento: (f) => ['Mantenha mais projetos em movimento',
        `Só ${pl(f.vivos12m, 'repositório próprio recebeu', 'repositórios próprios receberam')} push em 12 meses. O Pulso chega ao máximo com 6.`],
      autoria: (f) => ['Publique mais projetos autorais',
        f.proprios < 5
          ? `Você tem ${pl(f.proprios, 'repositório próprio', 'repositórios próprios')}. A Autoria só conta cheio a partir de 5. Aquele script que vive na sua máquina serve.`
          : 'Há mais forks que projetos seus. Apague os forks em que você nunca mexeu ou publique mais coisa sua.'],
      linguagem: () => ['Experimente outra linguagem',
        'Um projeto pequeno em uma linguagem diferente já amplia o Repertório. Não precisa virar especialista.'],
      divulgar: (f) => ['Fixe e divulgue seu melhor projeto',
        f.maisEstrelado
          ? `Fama e Tração não têm atalho. Fixe ${f.maisEstrelado.name} no perfil, capriche no README dele com imagem e instruções de uso, e mostre para alguém.`
          : 'Fama e Tração não têm atalho: publique algo útil, escreva um README que explique o uso e mostre para alguém.'],
    },
  };
})();
