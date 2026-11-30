(function () {
  const { pl, milhar } = Zoeirometro;
  const num = milhar(',');
  const nomes = (lista, max = 4) => {
    const amostra = lista.slice(0, max).map((r) => r.name).join(', ');
    return lista.length > max ? `${amostra} and ${lista.length - max} more` : amostra;
  };
  const repos = (n) => pl(n, 'repository', 'repositories');
  const MESES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  Zoeirometro.idiomas.en = {
    codigo: 'en',
    html: 'en',
    nome: 'English',
    decimal: '.',
    data: (d, m, a) => `${MESES[m - 1]} ${d}, ${a}`,

    ui: {
      contador: (n) => `${num(n)} ${n === 1 ? 'profile has' : 'profiles have'} been stamped so far. None walked out unharmed.`,
      emitir: 'Issue report',
      emitindo: 'Issuing…',
      espera: ['Checking the paperwork…', 'Counting abandoned repositories…', 'Looking for a bio…', 'Inking the stamp…'],
      emitido: (login) => `Report for @${login} issued. The rosette on the side is now this profile's signature.`,
      tituloDoc: (login, nota) => `${login}: ${nota} out of 100 on Zoeirômetro`,

      erroInvalido: 'Type a GitHub username: letters, numbers and hyphens only.',
      erroRede: "Couldn't reach GitHub. Check your connection and try again.",
      erroNaoExiste: "That user doesn't exist on GitHub. Check the spelling.",
      erroCota: (hora) => 'GitHub allows 60 requests per hour per network, and they ran out. ' +
        (hora ? `Try again at ${hora}.` : 'Try again in a little while.'),
      erroHttp: (status) => `GitHub answered with error ${status}. Try again in a moment.`,
      erroGeral: 'Something broke while building the report. Reload the page and try again.',

      tipo: 'Profile report',
      desde: (anos) => (anos < 1 ? 'On GitHub for less than a year' : `On GitHub for ${pl(anos, 'year', 'years')}`),
      org: 'Organization. The report was designed for people, so cut it some slack.',
      protocolo: 'File no.',
      emitidoEm: 'Issued on',
      veredito: 'Verdict',
      de100: 'out of 100',
      notaAria: (n) => `Score ${n} out of 100`,
      exames: 'The eight exams',
      examesIntro: 'Each exam goes from 0 to 100 and counts toward the final score with the weight shown.',
      peso: (n) => `weight ${n}`,
      recs: 'How to raise the score',
      recsResumo: (de, para) => `Sorted by gain. Do everything that has a calculated gain and the score goes from ${de} to about ${para}.`,
      recsSemGanho: "What's left depends on time and audience more than on filling in fields.",
      semRecs: 'Nothing to recommend. The office is closing early today.',
      semAtalho: 'no shortcut',
      pontos: (n) => (n === 1 ? 'point' : 'points'),
      melhora: (exame) => `Improves the ${exame} exam`,
      conta: 'How the score was calculated',
      colExame: 'Exam',
      colValor: 'Value',
      colPeso: 'Weight',
      colEntra: 'Adds',
      soma: (nota) => `Sum, rounded to ${nota}`,
      contaNota: "The handwritten lines are picked from the username and each exam's bracket, with no randomness: as long as the profile's public data stays the same, the report is identical. Day counts use the UTC date.",
      limite: (declarados, lidos) => ` This profile lists ${declarados} public repositories; the report read the first ${lidos} in alphabetical order.`,

      carteirinha: ['ID card', 'The whole report on one card: score, title, stamp and the eight exams.'],
      radar: ['Radar', 'The eight exams in a single chart, to see from afar which way the profile leans.'],
      selo: ['Seal', 'A discreet strip with the score and the stamp, for the top of the README.'],
      previa: (widget, login) => `Preview of the ${widget} widget for ${login}`,
      baixarSvg: 'Download SVG',
      baixarPng: 'Download PNG',
      copiar: 'Copy Markdown',
      copiado: 'Markdown copied',
      semArquivo: 'Copy the no-file version',
      semArquivoNota: 'The no-file version uses a shields.io badge: just paste it, but it only shows the score.',
      mdAlt: 'My Zoeirômetro report',
    },

    widget: {
      protocolo: 'File no.',
      de100: 'out of 100',
      dono: (login) => `Zoeirômetro for @${login}`,
      nota: (n) => `Score ${n} out of 100`,
    },

    autor: {
      selo: 'Owner of the office',
      alta: 'The owner of this office got examined by the office itself and, what do you know, passed. Internal affairs has been notified. Extra points were requested and denied.',
      baixa: 'Even owning the office was not enough for a good score. At least it proves nobody buys a report here. Extra points were requested and denied.',
      pedido: 'Asked for extra points, got none',
    },

    faixas: [
      ['Open-source national treasure', 'Approved with honors', 'Nothing to roast. This office finds that deeply irritating.'],
      ['Certified proper developer', 'Granted', 'A respectable profile. The roast needed a magnifying glass.'],
      ['Local up-and-comer', 'Granted, with notes', 'There is a future here. There are also a few pending items, listed right below.'],
      ['Eternal intern with potential', 'More paperwork needed', 'It gets the job done, but the job is small. One weekend of care changes this score.'],
      ['Repository tourist', 'Pending some effort', 'You walk through GitHub like a bus station: fast and without looking around.'],
      ['Ghost of commits past', 'Denied, with love', 'There are signs that someone exists behind this account. Signs.'],
      ['Test account gone wrong', 'Return to sender', 'The office looked and looked and found an account. Just the account.'],
    ],

    metricas: {
      vitrine: {
        nome: 'Storefront',
        mede: 'How well the profile introduces itself: name, bio, location, website, contact and profile README.',
        formula: 'Name 15, bio 20, location 10, website 10, company or social account 10, contact 5, profile README 30.',
        fato(f) {
          const v = f.vitrine;
          const itens = [v.nome, v.bio > 0, v.local, v.site, v.vinculo, v.contato, f.temReadmeDePerfil].filter(Boolean).length;
          return `${itens} of 7 profile items filled in`;
        },
        zoeira: [
          [
            'Your profile carries as much information as a blank sticky note.',
            'A profile so empty it echoes. And nobody answers.',
          ],
          [
            'Clearly someone lives here, but the moving boxes are still in the living room.',
            'You filled in the form until you got tired. You got tired early.',
          ],
          [
            'Window dressed, lights on, price tags showing. All that is missing is valet parking.',
            'So polished it looks like LinkedIn, only with dignity.',
          ],
        ],
      },

      capricho: {
        nome: 'Polish',
        mede: 'The finish on your own repositories: description, license, topics and website.',
        formula: 'Over your own non-archived repositories: 40 × share with a description + 25 × with a license + 20 × with topics + 15 × with a website or Pages (capped at 30% of them).',
        fato(f) {
          if (!f.ativos) return 'No active repositories of your own to evaluate';
          return `${f.ativos - f.semDescricao.length} of ${f.ativos} with a description, ${f.ativos - f.semLicenca.length} with a license, ${f.ativos - f.semTopicos.length} with topics`;
        },
        zoeira: [
          [
            (f) => `${repos(f.semDescricao.length)} with no description. Not even you remember what is in there.`,
            'No description, no license, no topics: the classic mystery box.',
          ],
          [
            'Half the repositories are presentable. The other half looks like a drawer full of cables.',
            'You document the way people tidy a room: only the part the guests will see.',
          ],
          [
            (f) => f.semTopicos.length === f.ativos
              ? 'Descriptions and licenses in order, topics nowhere to be found. Cleaned the house, forgot the number on the door.'
              : 'Neatly labeled repositories. You definitely alphabetize your spice rack.',
            (f) => f.semTopicos.length === f.ativos
              ? 'Almost everything in place, only the topics missing. Ironed the shirt, forgot the collar.'
              : 'All presentable. Your mother would be proud, if she knew what a repository was.',
          ],
        ],
      },

      pulso: {
        nome: 'Pulse',
        mede: 'Whether the profile is alive: how recent the last push was and how many projects moved in 12 months.',
        formula: 'Half for how recent the last push is (100 up to 7 days, dropping in a straight line to 0 at 1 year) and half for own repositories pushed in the last 12 months (6 or more is worth 100).',
        fato(f) {
          if (f.ultimoPush === null) return 'No push to a repository of your own';
          const quando = f.ultimoPush === 0 ? 'today' : `${pl(f.ultimoPush, 'day', 'days')} ago`;
          return `Last push ${quando}, ${pl(f.vivos12m, 'active repository', 'active repositories')} in 12 months`;
        },
        zoeira: [
          [
            (f) => f.ultimoPush === null
              ? 'No repository of your own, no pulse to take. Somebody call the coroner.'
              : `Last push ${pl(f.ultimoPush, 'day', 'days')} ago. Your keyboard has filed a missing person report.`,
            'Activity so low GitHub almost sent a "you okay?" text.',
          ],
          [
            'You show up every now and then, like a relative when there is a will to be read.',
            'Commit some days, vanish on others. The rhythm of a January gym membership.',
          ],
          [
            'A recent push and several projects alive. Someone here has no social life, and we respect that.',
            'Steady pulse. Your contribution graph is grateful and your chair is filing a complaint.',
          ],
        ],
      },

      zeladoria: {
        nome: 'Housekeeping',
        mede: 'How much of the collection is looked after rather than dumped: a project idle for over 2 years and not archived counts against you.',
        formula: '100 × (1 − own non-archived repositories with no push in over 2 years ÷ own non-archived repositories). With no repositories, 50.',
        fato(f) {
          if (!f.ativos) return 'Nothing to look after yet';
          return f.mortos.length
            ? `${pl(f.mortos.length, 'repository', 'repositories')} idle for over 2 years, out of ${f.ativos}`
            : 'No repository left idle for over 2 years';
        },
        zoeira: [
          [
            (f) => `${pl(f.mortos.length, 'repository', 'repositories')} idle for over two years. That is not a portfolio, that is an archaeological site.`,
            'Some projects here are so abandoned they qualify as heritage buildings.',
          ],
          [
            (f) => f.mortos.length
              ? `${pl(f.mortos.length, 'project', 'projects')} gathering dust. Archiving does not hurt, promise.`
              : 'Nothing to look after yet. Have a consolation score.',
            (f) => f.mortos.length
              ? 'Some projects alive, others in an induced coma. Make up your mind.'
              : 'An empty house collects no mess. Technically, congratulations.',
          ],
          [
            (f) => f.mortos.length
              ? `Nearly everything looked after, but ${pl(f.mortos.length, 'project was', 'projects were')} forgotten at the back of the fridge.`
              : 'Nothing rotting in the fridge. Either you take care of everything, or you have not had time to abandon it yet.',
            (f) => f.mortos.length
              ? `House almost clean: ${pl(f.mortos.length, 'idle repository', 'idle repositories')} still waiting for a decision.`
              : 'Clean house: whatever stopped was archived with dignity.',
          ],
        ],
      },

      fama: {
        nome: 'Fame',
        mede: 'The reach of the profile: total stars on your own repositories and number of followers.',
        formula: 'Logarithmic scale capped at 5,000: 60% from stars and 40% from followers.',
        fato: (f) => `${pl(num(f.estrelas), 'star', 'stars')} and ${pl(num(f.seguidores), 'follower', 'followers')}`,
        zoeira: [
          [
            (f) => `${pl(num(f.estrelas), 'star', 'stars')} and ${pl(num(f.seguidores), 'follower', 'followers')}. Famous all the way from the kitchen to the living room.`,
            'Your fame still fits entirely inside the family group chat.',
          ],
          [
            'They recognize you at the neighborhood dev bakery. Nobody has asked for an autograph yet.',
            (f) => `${num(f.estrelas)} stars: impressive in an interview, not enough to quit the day job.`,
          ],
          [
            (f) => `${num(f.estrelas)} stars. Soon people will open issues just to say they admire you.`,
            'A celebrity. Your README gets more visitors than the town hall website.',
          ],
        ],
      },

      autoria: {
        nome: 'Authorship',
        mede: 'How much of the profile is your own work rather than forks of somebody else\'s.',
        formula: '100 × own repositories ÷ total repositories, with a discount for fewer than 5 of your own.',
        fato(f) {
          if (!f.total) return 'No public repositories';
          return `${pl(f.proprios, 'own repository', 'own repositories')} and ${pl(f.forks, 'fork', 'forks')}`;
        },
        zoeira: [
          [
            (f) => f.total
              ? `${pl(f.forks, 'fork', 'forks')} against ${pl(f.proprios, 'project', 'projects')} of your own. The portfolio is still in the oven.`
              : 'No public repositories. The portfolio is conceptual.',
            (f) => f.forks > f.proprios
              ? "Your profile is a bookshelf full of other people's books."
              : 'Not much on the shelf. Minimalism or laziness, the report cannot tell.',
          ],
          [
            'Some of it is yours, some of it is borrowed. An honest thrift shop.',
            'Reasonable authorship: half sweat, half fork button.',
          ],
          [
            'Nearly everything here came out of your own head. So did the bugs, but they are yours.',
            'Original work. Worth signing off on, so we did.',
          ],
        ],
      },

      repertorio: {
        nome: 'Range',
        mede: 'How many different languages your own repositories were written in.',
        formula: 'Distinct main languages: none 0, one 35, two 55, three 72, four 85, five or more 100.',
        fato(f) {
          if (!f.nLinguagens) return 'No language detected';
          const amostra = f.linguagens.slice(0, 4).join(', ');
          return `${pl(f.nLinguagens, 'language', 'languages')}: ${amostra}${f.nLinguagens > 4 ? ' and others' : ''}`;
        },
        zoeira: [
          [
            (f) => f.nLinguagens
              ? `Only ${f.linguagemPrincipal}. Lovely loyalty, but it is a big world out there.`
              : 'No language detected. Do you code by telepathy?',
            (f) => f.nLinguagens
              ? 'A one-song setlist. Some bands built a career on that, but they had the song.'
              : 'A blank setlist. Not even "Happy Birthday" came out.',
          ],
          [
            (f) => `${pl(f.nLinguagens, 'language', 'languages')}. Enough to order food in more than one country.`,
            'An honest range: plays the basics and risks a solo.',
          ],
          [
            (f) => f.nLinguagens > 8
              ? `${f.nLinguagens} languages. Is that versatility, or can you not finish a tutorial without starting another?`
              : `${f.nLinguagens} languages on the résumé. A card-carrying polyglot.`,
            'Switches languages like changing shirts. Classy.',
          ],
        ],
      },

      tracao: {
        nome: 'Traction',
        mede: 'Whether the projects move on their own: star h-index and forks made by other people.',
        formula: '70% from the star h-index (h repositories with at least h stars; 10 is the maximum) and 30% from forks received on a logarithmic scale (1,000 is the maximum).',
        fato: (f) => `Star h-index ${f.h}, ${pl(num(f.forksRecebidos), 'fork received', 'forks received')}`,
        zoeira: [
          [
            'Your repositories are a well-kept secret. A little too well kept.',
            (f) => `Star h-index: ${f.h}. Exclusive code, limited edition of one reader.`,
          ],
          [
            'People are actually using your code. Poor things, but they are.',
            (f) => `${pl(num(f.forksRecebidos), 'fork received', 'forks received')}. Somebody trusted you. Mind the responsibility.`,
          ],
          [
            (f) => `h-index ${f.h}: several of your projects walk on their own. You could start charging a toll.`,
            'Your repositories draw a crowd like a free barbecue.',
          ],
        ],
      },
    },

    recs: {
      readme: (f) => ['Create a profile README',
        `Create a public repository named ${f.login} with a README.md. It shows up at the top of your profile and is the heaviest item in Storefront.`],
      bio: (f) => [f.vitrine.bio ? 'Stretch the bio' : 'Write a bio',
        'One sentence of at least 20 characters saying what you do and what you work with. Worth more than any rocket emoji.'],
      nome: () => ['Add your name', 'A profile with only a username looks like a spare account. Fill in the name field in settings.'],
      local: () => ['Say where you are', 'A city or a country is enough. It helps people looking for someone nearby, or wondering about your time zone.'],
      site: () => ['Add a website', 'Portfolio, blog or LinkedIn in the website field. Anywhere people can learn more about you.'],
      vinculo: () => ['Add a company or social account', 'Fill in the company field or connect a social account to the profile.'],
      contato: () => ['Leave a way to reach you', 'Make an email public or mark yourself as available for hire.'],
      descricao: (f) => [`Describe ${repos(f.semDescricao.length)}`,
        `One line saying what each one is for. Start with: ${nomes(f.semDescricao)}.`],
      licenca: (f) => [`Add a license to ${repos(f.semLicenca.length)}`,
        `Without a license nobody can legally reuse your code. MIT covers most cases. Start with: ${nomes(f.semLicenca)}.`],
      topicos: (f) => [`Add topics to ${repos(f.semTopicos.length)}`,
        `Topics make a repository show up in GitHub search. Start with: ${nomes(f.semTopicos)}.`],
      demo: (f, alvo) => [`Publish a demo for ${alvo} more ${alvo === 1 ? 'project' : 'projects'}`,
        "Fill in the repository's website field with a demo link, or turn on GitHub Pages. A project you can see running beats one you have to clone."],
      arquivar: (f) => [`Archive ${pl(f.mortos.length, 'idle repository', 'idle repositories')}`,
        `Archiving says the project is over without deleting anything, and it can be undone. The oldest: ${nomes(f.mortos)}.`],
      push: (f) => ['Push something this week',
        `Your last push to a repository of your own was ${pl(f.ultimoPush, 'day', 'days')} ago. Any useful commit in the next 7 days recovers the recency half of Pulse.`],
      movimento: (f) => ['Keep more projects moving',
        `Only ${pl(f.vivos12m, 'repository of your own was', 'repositories of your own were')} pushed in 12 months. Pulse maxes out at 6.`],
      autoria: (f) => ['Publish more of your own projects',
        f.proprios < 5
          ? `You have ${pl(f.proprios, 'repository', 'repositories')} of your own. Authorship only counts in full from 5. That script living on your machine will do.`
          : 'There are more forks than projects of yours. Delete the forks you never touched, or publish more of your own work.'],
      linguagem: () => ['Try another language',
        'A small project in a different language already widens the Range. No need to become an expert.'],
      divulgar: (f) => ['Pin and share your best project',
        f.maisEstrelado
          ? `Fame and Traction have no shortcut. Pin ${f.maisEstrelado.name} to your profile, give its README an image and usage instructions, and show it to someone.`
          : 'Fame and Traction have no shortcut: publish something useful, write a README that explains how to use it, and show it to someone.'],
    },
  };
})();
