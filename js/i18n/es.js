(function () {
  const { pl, milhar } = Zoeirometro;
  const num = milhar('.');
  const nomes = (lista, max = 4) => {
    const amostra = lista.slice(0, max).map((r) => r.name).join(', ');
    return lista.length > max ? `${amostra} y ${lista.length - max} más` : amostra;
  };
  const repos = (n) => pl(n, 'repositorio', 'repositorios');

  Zoeirometro.idiomas.es = {
    codigo: 'es',
    html: 'es',
    nome: 'Español',
    decimal: ',',
    data: (d, m, a) => `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${a}`,

    ui: {
      contador: (n) => `${num(n)} ${n === 1 ? 'perfil ya pasó' : 'perfiles ya pasaron'} por el sello. Ninguno salió ileso.`,
      emitir: 'Emitir dictamen',
      emitindo: 'Emitiendo…',
      espera: ['Revisando el papeleo…', 'Contando repositorios abandonados…', 'Buscando la bio…', 'Entintando el sello…'],
      emitido: (login) => `Dictamen de @${login} emitido. El rosetón de al lado ahora es la firma de ese perfil.`,
      tituloDoc: (login, nota) => `${login}: ${nota} de 100 en Zoeirômetro`,

      erroInvalido: 'Escribe un usuario de GitHub: solo letras, números y guiones.',
      erroRede: 'No se pudo hablar con GitHub. Revisa tu conexión e inténtalo de nuevo.',
      erroNaoExiste: 'Ese usuario no existe en GitHub. Revisa cómo está escrito.',
      erroCota: (hora) => 'GitHub solo permite 60 consultas por hora por red, y se acabaron. ' +
        (hora ? `Inténtalo de nuevo a las ${hora}.` : 'Inténtalo de nuevo en un rato.'),
      erroHttp: (status) => `GitHub respondió con el error ${status}. Inténtalo de nuevo en un momento.`,
      erroGeral: 'Algo se rompió al armar el dictamen. Recarga la página e inténtalo de nuevo.',

      tipo: 'Dictamen de perfil',
      desde: (anos) => (anos < 1 ? 'En GitHub desde hace menos de un año' : `En GitHub desde hace ${pl(anos, 'año', 'años')}`),
      org: 'Organización. El dictamen se pensó para personas, así que ten paciencia.',
      protocolo: 'Expediente',
      emitidoEm: 'Emitido el',
      veredito: 'Veredicto',
      de100: 'de 100',
      notaAria: (n) => `Nota ${n} de 100`,
      exames: 'Los ocho exámenes',
      examesIntro: 'Cada examen va de 0 a 100 y entra en la nota final con el peso indicado.',
      peso: (n) => `peso ${n}`,
      recs: 'Qué hacer para subir la nota',
      recsResumo: (de, para) => `En orden de ganancia. Si cumples todo lo que tiene puntuación calculada, la nota pasa de ${de} a unos ${para}.`,
      recsSemGanho: 'Lo que falta depende más del tiempo y del público que de rellenar campos.',
      semRecs: 'Nada que recomendar. Hoy la notaría cierra temprano.',
      semAtalho: 'sin atajo',
      pontos: (n) => (n === 1 ? 'punto' : 'puntos'),
      melhora: (exame) => `Mejora el examen ${exame}`,
      conta: 'Cómo se calculó la nota',
      colExame: 'Examen',
      colValor: 'Valor',
      colPeso: 'Peso',
      colEntra: 'Aporta',
      soma: (nota) => `Suma, redondeada a ${nota}`,
      contaNota: 'Las frases escritas a mano se eligen según el nombre de usuario y el tramo de cada examen, sin sorteo: mientras los datos públicos del perfil sean los mismos, el dictamen es idéntico. El conteo de días usa la fecha en UTC.',
      limite: (declarados, lidos) => ` Este perfil declara ${declarados} repositorios públicos; el dictamen leyó los primeros ${lidos} en orden alfabético.`,

      carteirinha: ['Carné', 'El dictamen entero en una tarjeta: nota, título, sello y los ocho exámenes.'],
      radar: ['Radar', 'Los ocho exámenes en un solo gráfico, para ver de lejos hacia dónde se inclina el perfil.'],
      selo: ['Sello', 'Una franja discreta con la nota y el sello, para la parte de arriba del README.'],
      previa: (widget, login) => `Vista previa del widget ${widget} de ${login}`,
      baixarSvg: 'Descargar SVG',
      baixarPng: 'Descargar PNG',
      copiar: 'Copiar Markdown',
      copiado: 'Markdown copiado',
      semArquivo: 'Copiar versión sin archivo',
      semArquivoNota: 'La versión sin archivo usa una insignia de shields.io: basta con pegarla, pero solo muestra la nota.',
      mdAlt: 'Mi dictamen en Zoeirômetro',
    },

    widget: {
      protocolo: 'Expediente',
      de100: 'de 100',
      dono: (login) => `Zoeirômetro de @${login}`,
      nota: (n) => `Nota ${n} de 100`,
    },

    autor: {
      selo: 'Dueño de la notaría',
      alta: 'Al dueño de la notaría lo examinó su propia notaría y, miren nada más, aprobó. Asuntos internos ya fue avisado. Pidió puntos extra y no se los dieron.',
      baixa: 'Ni siendo el dueño de la notaría sacó buena nota. Al menos queda probado que aquí nadie compra un dictamen. Pidió puntos extra y no se los dieron.',
      pedido: 'Pidió puntos extra y no se los dieron',
    },

    faixas: [
      ['Patrimonio histórico del open source', 'Aprobado con honores', 'No hay de qué burlarse. A esta notaría eso le molesta profundamente.'],
      ['Dev de pura cepa, firma certificada', 'Concedido', 'Perfil de respeto. La burla tuvo que buscar con lupa.'],
      ['Promesa del barrio', 'Concedido con reservas', 'Hay futuro. También hay unos pendientes que listamos aquí abajo.'],
      ['Becario eterno con potencial', 'Faltan papeles', 'Alcanza para salir del paso, pero el paso es corto. Un fin de semana de esmero cambia esta nota.'],
      ['Turista de repositorios', 'Pendiente de esmero', 'Pasas por GitHub como por una estación de autobuses: rápido y sin mirar a los lados.'],
      ['Fantasma del commit', 'Denegado con cariño', 'Hay indicios de que existe alguien detrás de esta cuenta. Indicios.'],
      ['Cuenta de prueba que salió mal', 'Devuelto al remitente', 'La notaría buscó y buscó y encontró una cuenta. Solo la cuenta.'],
    ],

    metricas: {
      vitrine: {
        nome: 'Escaparate',
        mede: 'Qué tan bien se presenta el perfil: nombre, bio, ubicación, sitio web, contacto y README de perfil.',
        formula: 'Nombre 15, bio 20, ubicación 10, sitio web 10, empresa o red social 10, contacto 5, README de perfil 30.',
        fato(f) {
          const v = f.vitrine;
          const itens = [v.nome, v.bio > 0, v.local, v.site, v.vinculo, v.contato, f.temReadmeDePerfil].filter(Boolean).length;
          return `${itens} de 7 datos del perfil completados`;
        },
        zoeira: [
          [
            'Tu perfil tiene tanta información como una factura en blanco.',
            'Un perfil tan vacío que hace eco. Y el eco contesta en inglés.',
          ],
          [
            'Se nota que aquí vive alguien, pero las cajas de la mudanza siguen en la sala.',
            'Rellenaste el formulario hasta cansarte. Te cansaste pronto.',
          ],
          [
            'Escaparate ordenado, luz encendida, precio en la etiqueta. Solo falta el aparcacoches.',
            'Un perfil tan cuidado que parece LinkedIn, pero con dignidad.',
          ],
        ],
      },

      capricho: {
        nome: 'Esmero',
        mede: 'El acabado de tus repositorios propios: descripción, licencia, temas y sitio web.',
        formula: 'Sobre los repositorios propios no archivados: 40 × fracción con descripción + 25 × con licencia + 20 × con temas + 15 × con sitio web o Pages (tope en el 30% de ellos).',
        fato(f) {
          if (!f.ativos) return 'Ningún repositorio propio activo que evaluar';
          return `${f.ativos - f.semDescricao.length} de ${f.ativos} con descripción, ${f.ativos - f.semLicenca.length} con licencia, ${f.ativos - f.semTopicos.length} con temas`;
        },
        zoeira: [
          [
            (f) => `${repos(f.semDescricao.length)} sin descripción. Ni tú te acuerdas de lo que hay dentro.`,
            'Sin descripción, sin licencia, sin temas: el famoso proyecto sorpresa.',
          ],
          [
            'La mitad de los repositorios está presentable. La otra mitad parece un cajón de cables.',
            'Documentas como quien ordena el cuarto: solo la parte que va a ver la visita.',
          ],
          [
            (f) => f.semTopicos.length === f.ativos
              ? 'Descripción y licencia al día, pero de temas, nada. Ordenaste la casa y olvidaste el número en la puerta.'
              : 'Repositorios bien etiquetados. Seguro que doblas las bolsas del súper en triángulo.',
            (f) => f.semTopicos.length === f.ativos
              ? 'Casi todo en su sitio, solo faltan los temas. Esmero de quien plancha la camisa y olvida el cuello.'
              : 'Todo presentable. Tu madre estaría orgullosa, si supiera qué es un repositorio.',
          ],
        ],
      },

      pulso: {
        nome: 'Pulso',
        mede: 'Si el perfil está vivo: qué tan reciente fue el último push y cuántos proyectos se movieron en 12 meses.',
        formula: 'La mitad por lo reciente del último push (100 hasta 7 días, baja en línea recta hasta 0 al año) y la mitad por los repositorios propios con push en los últimos 12 meses (6 o más valen 100).',
        fato(f) {
          if (f.ultimoPush === null) return 'Ningún push en un repositorio propio';
          const quando = f.ultimoPush === 0 ? 'hoy' : `hace ${pl(f.ultimoPush, 'día', 'días')}`;
          return `Último push ${quando}, ${pl(f.vivos12m, 'repositorio activo', 'repositorios activos')} en 12 meses`;
        },
        zoeira: [
          [
            (f) => f.ultimoPush === null
              ? 'Sin repositorio propio no hay pulso que medir. Que llamen al forense.'
              : `Último push hace ${pl(f.ultimoPush, 'día', 'días')}. El teclado ya pidió la pensión.`,
            'Tan poca actividad que GitHub casi te manda un "¿todo bien?".',
          ],
          [
            'Apareces de vez en cuando, como pariente en época de herencia.',
            'Un día commit, otro día nada. Ritmo de quien solo va al gimnasio en enero.',
          ],
          [
            'Push reciente y varios proyectos vivos. Alguien aquí no tiene vida social, y lo respetamos.',
            'Pulso firme. La gráfica de contribuciones lo agradece y tu silla se queja.',
          ],
        ],
      },

      zeladoria: {
        nome: 'Limpieza',
        mede: 'Cuánto del acervo está cuidado y no tirado: un proyecto parado hace más de 2 años y sin archivar cuenta en contra.',
        formula: '100 × (1 − repositorios propios no archivados sin push hace más de 2 años ÷ repositorios propios no archivados). Sin repositorios, 50.',
        fato(f) {
          if (!f.ativos) return 'Nada que cuidar por ahora';
          return f.mortos.length
            ? `${pl(f.mortos.length, 'repositorio parado', 'repositorios parados')} hace más de 2 años, de ${f.ativos}`
            : 'Ningún repositorio abandonado hace más de 2 años';
        },
        zoeira: [
          [
            (f) => `${pl(f.mortos.length, 'repositorio parado', 'repositorios parados')} hace más de dos años. Eso no es un portafolio, es un yacimiento arqueológico.`,
            'Hay proyectos tan abandonados que ya podrían declararse patrimonio histórico.',
          ],
          [
            (f) => f.mortos.length
              ? `${pl(f.mortos.length, 'proyecto juntando', 'proyectos juntando')} polvo. Archivar no duele, lo prometo.`
              : 'Todavía no hay nada que cuidar. Queda la nota de consolación.',
            (f) => f.mortos.length
              ? 'Unos proyectos vivos, otros en coma inducido. Decídete.'
              : 'Una casa vacía no acumula desorden. Técnicamente, felicidades.',
          ],
          [
            (f) => f.mortos.length
              ? `Casi todo cuidado, pero ${pl(f.mortos.length, 'proyecto quedó olvidado', 'proyectos quedaron olvidados')} al fondo de la nevera.`
              : 'Nada pudriéndose en la nevera. O lo cuidas todo, o aún no te dio tiempo de abandonarlo.',
            (f) => f.mortos.length
              ? `Casa casi limpia: falta darle destino a ${pl(f.mortos.length, 'repositorio parado', 'repositorios parados')}.`
              : 'Casa limpia: lo que se detuvo se archivó con dignidad.',
          ],
        ],
      },

      fama: {
        nome: 'Fama',
        mede: 'El alcance del perfil: estrellas sumadas en los repositorios propios y número de seguidores.',
        formula: 'Escala logarítmica con tope en 5.000: 60% por las estrellas y 40% por los seguidores.',
        fato: (f) => `${pl(num(f.estrelas), 'estrella', 'estrellas')} y ${pl(num(f.seguidores), 'seguidor', 'seguidores')}`,
        zoeira: [
          [
            (f) => `${pl(num(f.estrelas), 'estrella', 'estrellas')} y ${pl(num(f.seguidores), 'seguidor', 'seguidores')}. Fama que va de la cocina a la sala.`,
            'Tu fama todavía cabe entera en el grupo de WhatsApp de la familia.',
          ],
          [
            'Ya te reconocen en la panadería del barrio dev. Autógrafos aún no te piden.',
            (f) => `${num(f.estrelas)} estrellas: impresiona en una entrevista, pero no alcanza para dejar el trabajo.`,
          ],
          [
            (f) => `${num(f.estrelas)} estrellas. Pronto abrirán issues solo para decir que te admiran.`,
            'Celebridad. Tu README recibe más visitas que la web del ayuntamiento.',
          ],
        ],
      },

      autoria: {
        nome: 'Autoría',
        mede: 'Cuánto del perfil es trabajo tuyo y no forks del trabajo de otros.',
        formula: '100 × repositorios propios ÷ total de repositorios, con descuento para quien tiene menos de 5 propios.',
        fato(f) {
          if (!f.total) return 'Ningún repositorio público';
          return `${pl(f.proprios, 'repositorio propio', 'repositorios propios')} y ${pl(f.forks, 'fork', 'forks')}`;
        },
        zoeira: [
          [
            (f) => f.total
              ? `${pl(f.forks, 'fork', 'forks')} frente a ${pl(f.proprios, 'proyecto propio', 'proyectos propios')}. El portafolio sigue en el horno.`
              : 'Ningún repositorio público. El portafolio es conceptual.',
            (f) => f.forks > f.proprios
              ? 'Tu perfil es una estantería llena de libros ajenos.'
              : 'Poca cosa en el estante. Minimalismo o pereza, el dictamen no lo distingue.',
          ],
          [
            'Hay cosas tuyas y cosas prestadas. Una tienda de segunda mano honesta.',
            'Autoría razonable: mitad sudor, mitad botón de fork.',
          ],
          [
            'Casi todo salió de tu cabeza. Los bugs también, pero son tuyos.',
            'Producción propia. Se puede firmar debajo, y lo firmamos.',
          ],
        ],
      },

      repertorio: {
        nome: 'Repertorio',
        mede: 'En cuántos lenguajes distintos están escritos tus repositorios propios.',
        formula: 'Lenguajes principales distintos: ninguno 0, uno 35, dos 55, tres 72, cuatro 85, cinco o más 100.',
        fato(f) {
          if (!f.nLinguagens) return 'Ningún lenguaje detectado';
          const amostra = f.linguagens.slice(0, 4).join(', ');
          return `${pl(f.nLinguagens, 'lenguaje', 'lenguajes')}: ${amostra}${f.nLinguagens > 4 ? ' y otros' : ''}`;
        },
        zoeira: [
          [
            (f) => f.nLinguagens
              ? `Solo ${f.linguagemPrincipal}. Bonita fidelidad, pero el mundo es grande.`
              : 'Ningún lenguaje detectado. ¿Programas por telepatía?',
            (f) => f.nLinguagens
              ? 'Repertorio de una sola canción. Hay grupos que vivieron de eso, pero tenían la canción.'
              : 'Repertorio en blanco. No salió ni el "Cumpleaños feliz".',
          ],
          [
            (f) => `${pl(f.nLinguagens, 'lenguaje', 'lenguajes')}. Ya puedes pedir comida en más de un país.`,
            'Repertorio honesto: toca lo básico y se arriesga con un solo.',
          ],
          [
            (f) => f.nLinguagens > 8
              ? `${f.nLinguagens} lenguajes. ¿Eso es versatilidad o no terminas un tutorial sin empezar otro?`
              : `${f.nLinguagens} lenguajes en el currículum. Políglota con contrato fijo.`,
            'Cambia de lenguaje como quien cambia de camisa. Elegante.',
          ],
        ],
      },

      tracao: {
        nome: 'Tracción',
        mede: 'Si los proyectos andan solos: índice h de estrellas y forks hechos por otras personas.',
        formula: '70% por el índice h de estrellas (h repositorios con al menos h estrellas; 10 vale el máximo) y 30% por los forks recibidos en escala logarítmica (1.000 vale el máximo).',
        fato: (f) => `Índice h de estrellas ${f.h}, ${pl(num(f.forksRecebidos), 'fork recibido', 'forks recibidos')}`,
        zoeira: [
          [
            'Tus repositorios son un secreto bien guardado. Demasiado bien.',
            (f) => `Índice h de estrellas: ${f.h}. Código exclusivo, edición limitada a ti.`,
          ],
          [
            'Hay gente usando tu código de verdad. Pobres, pero la hay.',
            (f) => `${pl(num(f.forksRecebidos), 'fork recibido', 'forks recibidos')}. Alguien confió. Cuidado con la responsabilidad.`,
          ],
          [
            (f) => `Índice h ${f.h}: varios proyectos tuyos andan solos. Ya puedes cobrar peaje.`,
            'Tus repositorios juntan gente como un asado gratis.',
          ],
        ],
      },
    },

    recs: {
      readme: (f) => ['Crea el README de perfil',
        `Crea un repositorio público llamado ${f.login} con un README.md. Aparece arriba en tu perfil y es lo que más pesa en el Escaparate.`],
      bio: (f) => [f.vitrine.bio ? 'Alarga la bio' : 'Escribe una bio',
        'Una frase de al menos 20 caracteres que diga qué haces y con qué trabajas. Vale más que cualquier emoji de cohete.'],
      nome: () => ['Pon tu nombre', 'Un perfil solo con el usuario parece una cuenta de reserva. Completa el campo de nombre en la configuración.'],
      local: () => ['Di dónde estás', 'Ciudad o país alcanza. Ayuda a quien busca gente de la zona y a quien quiere saber tu huso horario.'],
      site: () => ['Añade un sitio web', 'Portafolio, blog o LinkedIn en el campo de sitio web. Cualquier lugar donde se pueda saber más de ti.'],
      vinculo: () => ['Indica empresa o red social', 'Completa la empresa o conecta una red social en el perfil.'],
      contato: () => ['Deja una forma de encontrarte', 'Haz público un correo o marca que estás disponible para contratación.'],
      descricao: (f) => [`Describe ${repos(f.semDescricao.length)}`,
        `Una línea que diga para qué sirve cada uno. Empieza por: ${nomes(f.semDescricao)}.`],
      licenca: (f) => [`Añade licencia a ${repos(f.semLicenca.length)}`,
        `Sin licencia nadie puede reutilizar legalmente tu código. MIT resuelve la mayoría de los casos. Empieza por: ${nomes(f.semLicenca)}.`],
      topicos: (f) => [`Pon temas en ${repos(f.semTopicos.length)}`,
        `Los temas hacen que el repositorio aparezca en las búsquedas de GitHub. Empieza por: ${nomes(f.semTopicos)}.`],
      demo: (f, alvo) => [`Publica una demo de ${pl(alvo, 'proyecto', 'proyectos')} más`,
        'Completa el campo de sitio web del repositorio con un enlace de demostración o activa GitHub Pages. Un proyecto que se puede ver funcionando le gana a uno que hay que clonar.'],
      arquivar: (f) => [`Archiva ${pl(f.mortos.length, 'repositorio parado', 'repositorios parados')}`,
        `Archivar avisa que el proyecto terminó sin borrar nada, y se puede deshacer. Los más antiguos: ${nomes(f.mortos)}.`],
      push: (f) => ['Haz un push esta semana',
        `Tu último push en un repositorio propio fue hace ${pl(f.ultimoPush, 'día', 'días')}. Cualquier commit útil en los próximos 7 días recupera la mitad de recencia del Pulso.`],
      movimento: (f) => ['Mantén más proyectos en movimiento',
        `Solo ${pl(f.vivos12m, 'repositorio propio recibió', 'repositorios propios recibieron')} push en 12 meses. El Pulso llega al máximo con 6.`],
      autoria: (f) => ['Publica más proyectos propios',
        f.proprios < 5
          ? `Tienes ${pl(f.proprios, 'repositorio propio', 'repositorios propios')}. La Autoría solo cuenta completa a partir de 5. Ese script que vive en tu máquina sirve.`
          : 'Hay más forks que proyectos tuyos. Borra los forks que nunca tocaste o publica más cosas tuyas.'],
      linguagem: () => ['Prueba otro lenguaje',
        'Un proyecto pequeño en un lenguaje distinto ya amplía el Repertorio. No hace falta volverse especialista.'],
      divulgar: (f) => ['Fija y difunde tu mejor proyecto',
        f.maisEstrelado
          ? `Fama y Tracción no tienen atajo. Fija ${f.maisEstrelado.name} en el perfil, cuida su README con una imagen e instrucciones de uso, y enséñaselo a alguien.`
          : 'Fama y Tracción no tienen atajo: publica algo útil, escribe un README que explique cómo usarlo y enséñaselo a alguien.'],
    },
  };
})();
