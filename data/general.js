(function () {
  window.INFINITY_DATA.categories.push({
    id: 'inicio',
    title: 'Inicio & Bases'
  });

  window.INFINITY_DATA.sections.push(
    {
      id: 'bienvenida',
      category: 'inicio',
      emoji: '🌌',
      title: 'Bienvenido a Infinity RP',
      lead: '¡Te damos la bienvenida a Infinity RP! Una ciudad, infinitas historias. Tu camino comienza ahora.',
      hero: {
        tag: 'GTA V · FiveM Roleplay',
        heading: 'Tu historia comienza aquí',
        paragraphs: [
          'Nos alegra tenerte aquí. Estás ingresando a una comunidad donde la interpretación, el respeto y el compromiso con el rol son fundamentales para construir una experiencia única.',
          'Infinity RP es más que un servidor de Roleplay: es un espacio donde cada jugador tiene la oportunidad de crear su propia historia, desarrollar su personaje y formar parte de una ciudad llena de posibilidades.',
          'Antes de comenzar tu aventura, es fundamental que leas y comprendas nuestra normativa. En este documento encontrarás las reglas, obligaciones y procedimientos que permiten mantener una comunidad organizada, equilibrada y agradable para todos.'
        ],
        ctaPrimary: { label: 'Leer Normativa General', target: 'general' },
        ctaSecondary: { label: 'Explorar Conceptos de Rol (41)', target: 'conceptos-rol' }
      },
      highlightsTitle: '📌 ¿Qué esperamos de ti?',
      highlights: [
        {
          icon: '🤝',
          title: 'Respeto',
          text: 'Trata a todos los miembros de la comunidad con educación, tanto dentro como fuera del servidor.'
        },
        {
          icon: '🎭',
          title: 'Compromiso con el rol',
          text: 'Interpreta a tu personaje de manera coherente y evita acciones que perjudiquen la experiencia de otros jugadores.'
        },
        {
          icon: '📖',
          title: 'Conocimiento de la normativa',
          text: 'Es responsabilidad de cada usuario conocer y cumplir las reglas establecidas.'
        },
        {
          icon: '🛡️',
          title: 'Juego limpio',
          text: 'No utilices ventajas externas ni comportamientos que afecten la igualdad de condiciones.'
        },
        {
          icon: '🌟',
          title: 'Buena convivencia',
          text: 'Contribuye a crear un ambiente sano, donde todos puedan disfrutar de su experiencia.'
        }
      ],
      items: [
        {
          id: 'bienvenida-importante',
          num: '⚖️',
          title: 'Importante',
          callouts: [
            {
              type: 'important',
              title: 'Responsabilidad del Usuario',
              paragraphs: [
                'El desconocimiento de la normativa no exime de su cumplimiento. Cada usuario es responsable de conocer las reglas vigentes y mantenerse informado sobre sus posibles modificaciones.',
                'La administración de Infinity RP se reserva el derecho de intervenir cuando sea necesario para garantizar el cumplimiento de las normas y el correcto funcionamiento de la comunidad.'
              ]
            }
          ]
        },
        {
          id: 'comienza-tu-historia',
          num: '🚀',
          title: 'Comienza tu historia',
          paragraphs: [
            'Tu historia comienza aquí. Cada decisión tiene consecuencias, cada personaje tiene un camino y cada experiencia forma parte de algo más grande.',
            'Bienvenido a Infinity RP. Una ciudad, infinitas historias. Tu camino comienza ahora.'
          ]
        }
      ]
    },
    {
      id: 'general',
      category: 'inicio',
      emoji: '📗',
      title: 'Normativa General',
      lead: 'Esta guía reúne las reglas, conceptos y procedimientos necesarios para disfrutar de una experiencia de rol ordenada, justa y entretenida.',
      items: [
        {
          id: 'general-antes-comenzar',
          num: '01',
          title: 'Antes de comenzar',
          paragraphs: [
            'Al ingresar a INFINITY ROLEPLAY aceptas respetar la normativa y las decisiones justificadas del equipo administrativo. Desconocer una regla no exime de responsabilidad.'
          ]
        },
        {
          id: 'general-principios',
          num: '02',
          title: 'Principios de la Comunidad',
          paragraphs: [
            'Prioriza la interpretación de tu personaje, cuida la experiencia de los demás y utiliza los canales de soporte cuando exista un problema. Las discusiones administrativas deben resolverse fuera del rol.'
          ]
        },
        {
          id: 'general-reportes-evidencia',
          num: '03',
          title: 'Reportes y Evidencia',
          paragraphs: [
            'Si una situación requiere revisión, termina el rol cuando sea posible y presenta tu reporte con contexto claro. Mantén activada la captura de video para respaldar situaciones importantes.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: [
                'No detengas de manera IC para discutir reglas con los otros bandos o facciones. Usa el sistema de reportes / Tickets en Discord y permite que el staff revise la evidencia con videos y clips completos correspondientes al rol sucedido.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'conceptos-rol',
      category: 'inicio',
      emoji: '📋',
      title: 'Conceptos de Rol',
      lead: 'Definiciones fundamentales, siglas y reglas esenciales de interpretación dentro de Infinity RP.',
      filterable: true,
      filterPlaceholder: 'Filtrar entre los 41 conceptos (ej. MG, PG, PK, VDM, Fair Play)...',
      items: [
        {
          id: 'concepto-1',
          num: '1',
          tag: 'IC',
          title: 'In Character (IC)',
          paragraphs: [
            'El término IC (In Character) hace referencia a todo lo que sucede dentro del juego y forma parte de la vida de tu personaje: acciones, conversaciones, decisiones y experiencias.',
            'Todo lo que ocurra dentro del rol debe mantenerse separado de la información del mundo real.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Está prohibido utilizar información externa al juego para obtener ventajas dentro del rol.']
            }
          ]
        },
        {
          id: 'concepto-2',
          num: '2',
          tag: 'OOC',
          title: 'Out Of Character (OOC)',
          paragraphs: [
            'El término OOC (Out of Character) comprende toda comunicación o situación que ocurre fuera de la interpretación de tu personaje. Es decir, cuando los jugadores hablan como personas reales.',
            'Se debe mantener una separación entre IC y OOC, evitando mezclar información de ambos ámbitos.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['Está prohibido compartir información personal o privada de otros usuarios sin su consentimiento.']
            }
          ]
        },
        {
          id: 'concepto-3',
          num: '3',
          tag: 'RDE',
          title: 'Rol de Entorno (RDE)',
          paragraphs: [
            'El RDE representa todo aquello que rodea a tu personaje dentro de la ciudad, como peatones, vehículos, edificios, comercios, cámaras de seguridad y condiciones climáticas.',
            'Debes considerar estos elementos al desarrollar cualquier situación de rol.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Si conduces por una avenida concurrida, debes considerar la presencia de peatones y otros vehículos.']
            }
          ]
        },
        {
          id: 'concepto-4',
          num: '4',
          tag: 'RDI',
          title: 'Rol de Interpretación (RDI)',
          paragraphs: [
            'El RDI consiste en interpretar a tu personaje de manera coherente con su personalidad, historia, origen y comportamiento.',
            'Cada acción debe tener sentido según las características y circunstancias de tu personaje.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Si tu personaje tiene una historia de origen humilde, su comportamiento y estilo de vida deben ser coherentes con ese trasfondo, salvo que exista un desarrollo de personaje que justifique un cambio.']
            }
          ]
        },
        {
          id: 'concepto-5',
          num: '5',
          tag: 'NRE',
          title: 'Nulo Rol de Entorno (NRE)',
          paragraphs: [
            'Se considera NRE ignorar los elementos del entorno para obtener ventajas o realizar acciones poco realistas.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Conducir a máxima velocidad por zonas concurridas ignorando semáforos, peatones y tráfico.']
            }
          ]
        },
        {
          id: 'concepto-6',
          num: '6',
          tag: 'NRC',
          title: 'Nulo Rol de Choque (NRC)',
          paragraphs: [
            'El NRC ocurre cuando un jugador sufre un accidente vehicular y continúa conduciendo como si nada hubiera ocurrido, ignorando las consecuencias del impacto.',
            'Todo accidente debe interpretarse de acuerdo con su gravedad y las condiciones del vehículo y del personaje.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['No se permite utilizar acciones genéricas como /me se soba para evitar interpretar correctamente las consecuencias de un choque.']
            }
          ]
        },
        {
          id: 'concepto-7',
          num: '7',
          tag: 'PG',
          title: 'PowerGaming (PG)',
          paragraphs: [
            'El PowerGaming (PG) consiste en realizar acciones irreales o físicamente imposibles dentro del rol, ignorando las limitaciones del personaje o las consecuencias naturales de sus acciones.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Saltar desde una altura considerable y continuar corriendo como si no hubiera sufrido ningún daño.']
            }
          ]
        },
        {
          id: 'concepto-8',
          num: '8',
          tag: 'PG2',
          title: 'PowerGaming 2 (PG2)',
          paragraphs: [
            'El PG2 consiste en forzar, manipular o interrumpir una situación de rol para evitar consecuencias o conseguir ventajas injustas.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Utilizar F8 Quit para abandonar el servidor y evitar un arresto, robo, enfrentamiento o cualquier situación de rol activa.']
            },
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['Está prohibido evadir situaciones de rol mediante desconexiones intencionales.']
            }
          ]
        },
        {
          id: 'concepto-9',
          num: '9',
          tag: 'MG',
          title: 'MetaGaming (MG)',
          paragraphs: [
            'El Metagaming (MG) consiste en utilizar información obtenida fuera del juego (OOC) para beneficiar a tu personaje dentro del rol (IC).'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Recibir por Discord la ubicación de un jugador y utilizar esa información para encontrarlo dentro del servidor.']
            }
          ]
        },
        {
          id: 'concepto-10',
          num: '10',
          tag: 'MG2',
          title: 'MetaGaming 2 (MG2)',
          paragraphs: [
            'El MG2 consiste en trasladar información obtenida dentro del juego (IC) hacia canales externos (OOC) para beneficiar, perjudicar o influir en otros jugadores.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Compartir información confidencial de una organización por Discord para que otros usuarios la utilicen fuera del contexto del rol.']
            },
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['Ambas prácticas están prohibidas y podrán recibir sanciones graves, dependiendo de la situación.']
            }
          ]
        },
        {
          id: 'concepto-11',
          num: '11',
          tag: 'RK',
          title: 'Revenge Kill (RK)',
          paragraphs: [
            'El Revenge Kill (RK) ocurre cuando un jugador busca venganza contra quien lo abatió, ignorando la pérdida de memoria correspondiente al PK.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Ser abatido durante un enfrentamiento, reaparecer y regresar al lugar para atacar a los mismos responsables.']
            }
          ]
        },
        {
          id: 'concepto-12',
          num: '12',
          tag: 'HK',
          title: 'Helicopter Kill (HK)',
          paragraphs: [
            'El Helicopter Kill (HK) consiste en utilizar intencionalmente las aspas de un helicóptero para herir o eliminar a otros jugadores.',
            'Esta práctica está prohibida por utilizar el vehículo como arma de manera antirrealista.'
          ]
        },
        {
          id: 'concepto-13',
          num: '13',
          tag: 'MK',
          title: 'MetaKill (MK)',
          paragraphs: [
            'El Metakill (MK) consiste en asesinar o atacar a un personaje por conflictos personales o situaciones ocurridas fuera del rol (OOC).'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Tener problemas personales con un usuario y decidir asesinar a su personaje por ese motivo.']
            },
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Toda agresión debe tener una justificación válida dentro del desarrollo del rol.']
            }
          ]
        },
        {
          id: 'concepto-14',
          num: '14',
          tag: 'PK',
          title: 'Player Kill (PK)',
          paragraphs: [
            'El Player Kill (PK) representa la pérdida de memoria temporal de tu personaje después de quedar abatido o inconsciente.',
            'Tras sufrir un PK, tu personaje no podrá recordar los acontecimientos relacionados con su abatimiento durante los últimos 30 minutos.',
            'Después de un PK debes olvidar:'
          ],
          bullets: [
            'La identidad de quienes participaron en el enfrentamiento.',
            'La vestimenta y características de los involucrados.',
            'Los vehículos relacionados con la situación.',
            'Los acontecimientos que provocaron tu abatimiento.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Está prohibido regresar al lugar del enfrentamiento para buscar venganza o continuar la misma situación.']
            }
          ]
        },
        {
          id: 'concepto-15',
          num: '15',
          tag: 'PKT',
          title: 'Player Kill Total (PKT)',
          paragraphs: [
            'El Player Kill Total (PKT) representa una pérdida de memoria mucho más amplia que un PK normal.',
            'El personaje pierde los recuerdos relacionados con su historia y experiencias anteriores, conservando únicamente los datos básicos de su identidad, según lo establecido por la administración.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              bullets: [
                'No puedes elegir qué recuerdos conservar.',
                'Debes adaptar tu interpretación a la nueva condición del personaje.',
                'No puedes utilizar información que tu personaje ya no debería recordar.'
              ]
            }
          ]
        },
        {
          id: 'concepto-16',
          num: '16',
          tag: 'CK',
          title: 'Character Kill (CK)',
          paragraphs: [
            'El Character Kill (CK) representa la muerte definitiva de un personaje dentro del servidor.',
            'Al realizarse un CK, el personaje deja de existir y no podrá continuar utilizando su identidad, historia, relaciones o recuerdos anteriores.'
          ],
          subsections: [
            {
              title: '16.1 Tipos de CK',
              bullets: [
                'CK voluntario: El jugador solicita finalizar la historia de su personaje.',
                'CK administrativo: Se realiza mediante una resolución administrativa.',
                'CK policial: Se produce bajo las condiciones y procedimientos establecidos para este tipo de rol.'
              ]
            },
            {
              title: 'Procedimiento para CK voluntario',
              paragraphs: ['Para solicitar un CK voluntario debes:'],
              bullets: [
                'Abrir un ticket en el Discord oficial de INFINITY RP.',
                'Explicar el motivo de la solicitud.',
                'Esperar la autorización administrativa.',
                'Presentar el clip o las pruebas del rol, si corresponde.',
                'Una vez aprobado, se realizará el procedimiento para finalizar la historia del personaje.'
              ]
            }
          ]
        },
        {
          id: 'concepto-17',
          num: '17',
          title: 'Fair Play',
          paragraphs: [
            'El Fair Play consiste en mantener una actitud justa y respetuosa durante las situaciones de rol.',
            'Está prohibido intentar ganar todas las situaciones mediante acciones forzadas, aprovechamiento de mecánicas o comportamientos que impidan a otros jugadores desarrollar su interpretación.'
          ],
          callouts: [
            {
              type: 'info',
              title: 'Importante',
              paragraphs: ['El objetivo del rol no es ganar, sino construir una historia coherente y equilibrada.']
            }
          ]
        },
        {
          id: 'concepto-18',
          num: '18',
          title: 'Fear Play',
          paragraphs: [
            'El Fear Play consiste en interpretar el miedo que sentiría tu personaje cuando su vida se encuentre en peligro.',
            'Debes reaccionar de manera realista ante amenazas, armas, persecuciones y situaciones donde exista un riesgo para tu integridad.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Si varios sujetos armados te apuntan y no tienes una ventaja razonable para defenderte, debes priorizar la supervivencia de tu personaje.']
            }
          ]
        },
        {
          id: 'concepto-19',
          num: '19',
          title: 'Modulador de Voz',
          paragraphs: [
            'El uso de moduladores de voz está permitido siempre que tenga una justificación dentro de la historia y la interpretación del personaje.',
            'El audio debe ser claro y comprensible para los demás jugadores.',
            'No está permitido utilizar moduladores que:'
          ],
          bullets: [
            'Generen retrasos excesivos en la comunicación.',
            'Distorsionen la voz hasta hacerla inentendible.',
            'Produzcan sonidos molestos que afecten el desarrollo del rol.'
          ]
        },
        {
          id: 'concepto-20',
          num: '20',
          title: 'Sobrecarga de Inventario',
          paragraphs: [
            'Se considera sobrecarga de inventario llevar una cantidad excesiva o poco realista de objetos, ignorando las limitaciones físicas de un personaje.',
            'Debes mantener coherencia con los elementos que transportas y la capacidad razonable de carga.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Transportar grandes cantidades de armas, materiales u objetos sin contar con un medio adecuado para hacerlo.']
            }
          ]
        },
        {
          id: 'concepto-21',
          num: '21',
          title: 'Vestimentas',
          paragraphs: [
            'Está prohibido utilizar uniformes o vestimentas oficiales pertenecientes a facciones legales o ilegales sin formar parte de ellas o contar con la autorización correspondiente.',
            'Esta norma busca evitar suplantaciones de identidad, confusiones y situaciones que perjudiquen el desarrollo del rol.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['El uso indebido de uniformes podrá ser sancionado por la administración.']
            }
          ]
        },
        {
          id: 'concepto-22',
          num: '22',
          tag: 'BD',
          title: 'Bad Driving (BD)',
          paragraphs: [
            'El Bad Driving (BD) consiste en conducir de manera irresponsable o poco realista, ignorando las normas de tránsito y las condiciones del entorno.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Conducir por las veredas, circular en sentido contrario o realizar maniobras peligrosas sin justificación.']
            }
          ]
        },
        {
          id: 'concepto-23',
          num: '23',
          tag: 'BJ',
          title: 'Bunny Jump (BJ)',
          paragraphs: [
            'El Bunny Jump (BJ) consiste en saltar repetidamente mientras corres para desplazarte más rápido o evitar que otros jugadores puedan alcanzarte.',
            'Esta práctica está prohibida porque genera ventajas irreales dentro del rol.'
          ]
        },
        {
          id: 'concepto-24',
          num: '24',
          tag: 'ZZ',
          title: 'Zigzags (ZZ)',
          paragraphs: [
            'Los Zigzags (ZZ) consisten en correr de un lado a otro de manera repetitiva y exagerada para evitar recibir disparos durante un enfrentamiento.',
            'Esta práctica está prohibida por considerarse una forma antirrealista de evadir ataques.'
          ]
        },
        {
          id: 'concepto-25',
          num: '25',
          tag: 'DM',
          title: 'Deathmatch (DM)',
          paragraphs: [
            'El Deathmatch (DM) consiste en atacar, golpear o asesinar a otro jugador sin contar con una justificación válida dentro del rol.',
            'Toda agresión debe tener un contexto y desarrollo que respalde la acción.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Disparar a un desconocido sin motivo ni interacción previa.']
            }
          ]
        },
        {
          id: 'concepto-26',
          num: '26',
          title: 'Reconocimiento de Usuarios',
          paragraphs: [
            'No está permitido identificar a otros personajes utilizando características que no constituyan una justificación válida dentro del rol.',
            'Debes considerar lo siguiente:'
          ],
          bullets: [
            'Máscaras: No puedes reconocer a alguien únicamente por llevar una máscara.',
            'Vestimenta: La ropa no constituye por sí sola una prueba de identidad.',
            'Voz: No puedes identificar automáticamente a alguien por su acento o tono de voz.',
            'Movimientos: No está permitido reconocer personajes únicamente por sus animaciones o forma de caminar.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Las mascarillas médicas o tapabocas no ocultan completamente la identidad, por lo que pueden permitir el reconocimiento del personaje.']
            }
          ]
        },
        {
          id: 'concepto-27',
          num: '27',
          title: 'Nombre IC',
          paragraphs: [
            'Todo personaje debe tener un nombre y apellido que representen una identidad creíble dentro del servidor.',
            'Está prohibido utilizar:'
          ],
          bullets: [
            'Nombres ofensivos o discriminatorios.',
            'Nombres con intención de trolear o burlarse.',
            'Nombres que rompan la inmersión del rol.',
            'Nombres que hagan referencia a personajes o situaciones inapropiadas.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo de nombre válido',
              paragraphs: ['Daniel González. La administración podrá solicitar el cambio de cualquier nombre que incumpla esta normativa.']
            }
          ]
        },
        {
          id: 'concepto-28',
          num: '28',
          tag: 'VDV',
          title: 'Valoración de Vida (VDV)',
          paragraphs: [
            'La Valoración de Vida consiste en priorizar la supervivencia de tu personaje ante situaciones de peligro.',
            'Debes actuar de manera lógica y evitar comportamientos que pongan tu vida en riesgo sin una justificación válida.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Si varios sujetos armados te apuntan y te superan claramente en número, debes valorar tu vida y evitar enfrentarlos sin una posibilidad razonable de hacerlo.']
            },
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Tu personaje debe reaccionar como lo haría una persona real ante una amenaza.']
            }
          ]
        },
        {
          id: 'concepto-29',
          num: '29',
          title: 'Abuso de Mecánicas',
          paragraphs: [
            'Está prohibido aprovechar errores, funciones o mecánicas del juego para obtener ventajas injustas dentro del rol.',
            'Se considera abuso de mecánicas:'
          ],
          bullets: [
            'Aprovechar bugs para escapar de situaciones.',
            'Utilizar funciones del juego para evitar daños de manera indebida.',
            'Explotar animaciones para obtener ventajas.',
            'Manipular mecánicas para evitar consecuencias del rol.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['Cualquier abuso podrá ser sancionado según su gravedad e intencionalidad.']
            }
          ]
        },
        {
          id: 'concepto-30',
          num: '30',
          tag: 'VDM',
          title: 'Vehicle Deathmatch (VDM)',
          paragraphs: [
            'El Vehicle Deathmatch (VDM) consiste en utilizar un vehículo como arma para atropellar, herir o eliminar intencionalmente a otros jugadores sin una justificación válida dentro del rol.',
            'Esta práctica está prohibida y podrá recibir sanciones administrativas graves.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Atropellar repetidamente a un jugador sin motivo ni desarrollo previo.']
            }
          ]
        },
        {
          id: 'concepto-31',
          num: '31',
          tag: 'DB',
          title: 'Drive-By (DB)',
          paragraphs: [
            'El Drive-By (DB) consiste en disparar armas de fuego desde un vehículo, ya sea como conductor o pasajero.',
            'Su utilización debe respetar las condiciones y restricciones establecidas para los enfrentamientos vehiculares dentro de INFINITY RP.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['No se permite utilizar esta mecánica para obtener ventajas injustas o realizar ataques sin justificación de rol.']
            }
          ]
        },
        {
          id: 'concepto-32',
          num: '32',
          tag: 'NRH',
          title: 'Nulo Rol de Heridas (NRH)',
          paragraphs: [
            'El NRH consiste en ignorar las heridas o consecuencias físicas que sufre tu personaje después de un enfrentamiento, accidente, caída u otra situación que provoque daños.',
            'Debes interpretar las lesiones de acuerdo con su gravedad.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Recibir varios impactos de bala y continuar corriendo o peleando como si no hubieras sufrido daños.']
            }
          ]
        },
        {
          id: 'concepto-33',
          num: '33',
          tag: 'AA',
          title: 'Admin Abuse (AA)',
          paragraphs: [
            'El Admin Abuse (AA) consiste en utilizar los permisos o comandos administrativos para obtener beneficios personales o intervenir injustamente en situaciones de rol.',
            'Está prohibido utilizar herramientas administrativas para:'
          ],
          bullets: [
            'Obtener armas, dinero u objetos.',
            'Teletransportarse para conseguir ventajas.',
            'Modificar situaciones de rol en beneficio propio.',
            'Obtener información privada o privilegiada para utilizarla dentro del juego.'
          ],
          callouts: [
            {
              type: 'info',
              title: 'Función Administrativa',
              paragraphs: ['Los permisos administrativos deben utilizarse exclusivamente para cumplir funciones de administración.']
            }
          ]
        },
        {
          id: 'concepto-34',
          num: '34',
          tag: 'AA2',
          title: 'Abuso de Animaciones (AA2)',
          paragraphs: [
            'El AA2 consiste en utilizar animaciones de manera intencional para obtener ventajas injustas o evitar las mecánicas normales del juego.',
            'Las animaciones deben complementar la interpretación y no utilizarse para obtener beneficios indebidos.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplos prohibidos',
              bullets: [
                'Utilizar animaciones para evitar daños.',
                'Ocultar armas de manera antirrealista.',
                'Evitar restricciones de movimiento.',
                'Aprovechar animaciones para escapar de situaciones.'
              ]
            }
          ]
        },
        {
          id: 'concepto-35',
          num: '35',
          title: 'Traspaso de Bienes',
          paragraphs: [
            'El traspaso de bienes comprende la transferencia de dinero, vehículos, propiedades u otros recursos entre personajes.',
            'En INFINITY RP, estos traspasos estarán permitidos únicamente bajo las condiciones establecidas por la administración y entre usuarios que cumplan con los requisitos de membresía VIP correspondientes.',
            'Requisitos:'
          ],
          bullets: [
            'Abrir un ticket en el Discord oficial.',
            'Presentar pruebas de que ambos usuarios cumplen los requisitos VIP.',
            'Esperar la autorización administrativa antes de realizar el traspaso.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: [
                'No está permitido utilizar roles de herencia o supuestas muertes de personajes para transferir bienes y obtener beneficios indebidos.',
                'El incumplimiento podrá derivar en la reversión de los bienes y sanciones administrativas.'
              ]
            }
          ]
        },
        {
          id: 'concepto-36',
          num: '36',
          tag: 'AFK',
          title: 'AFK (Ausente)',
          paragraphs: [
            'Todo jugador que permanezca AFK (ausente) durante más de 5 minutos podrá ser expulsado automáticamente del servidor.',
            'Esta medida busca evitar que los usuarios ocupen espacios innecesariamente y afecten la experiencia de los demás.'
          ]
        },
        {
          id: 'concepto-37',
          num: '37',
          title: 'Cry Report',
          paragraphs: [
            'Se considera Cry Report realizar reportes sin fundamentos ni pruebas, únicamente por estar disconforme con el resultado de una situación de rol.',
            'Perder un enfrentamiento o una situación no significa necesariamente que exista una infracción.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: [
                'Los reportes deben realizarse cuando exista una posible vulneración de la normativa y contar con antecedentes que permitan revisar lo sucedido.',
                'Los reportes malintencionados o reiterados podrán ser sancionados.'
              ]
            }
          ]
        },
        {
          id: 'concepto-38',
          num: '38',
          tag: 'TK',
          title: 'Team Kill (TK)',
          paragraphs: [
            'El Team Kill (TK) consiste en atacar, herir o asesinar injustificadamente a un compañero de tu misma organización, facción o grupo.',
            'Esta conducta está prohibida. Cualquier conflicto interno que pueda terminar en una situación de violencia deberá contar con un desarrollo de rol válido y las autorizaciones administrativas que correspondan.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Un integrante de una organización dispara y abate a otro compañero sin existir un desarrollo de rol que justifique la acción.']
            }
          ]
        },
        {
          id: 'concepto-39',
          num: '39',
          tag: 'NCD',
          title: 'Non Combat Driving (NCD)',
          paragraphs: [
            'El Non Combat Driving (NCD) consiste en conducir de manera irreal durante situaciones de peligro o enfrentamientos, ignorando los riesgos que afectan al personaje.',
            'Debes interpretar las situaciones de conducción de manera coherente, considerando los riesgos y las posibles consecuencias.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplo',
              paragraphs: ['Continuar conduciendo a velocidades extremas mientras recibes disparos, sin reaccionar ante el peligro.']
            }
          ]
        },
        {
          id: 'concepto-40',
          num: '40',
          tag: 'CJ',
          title: 'Carjacked (CJ)',
          paragraphs: [
            'El Carjacked (CJ) consiste en robar un vehículo a otro jugador o NPC sin una justificación o desarrollo de rol válido.',
            'Está prohibido sustraer vehículos de manera arbitraria, especialmente en zonas seguras o situaciones donde no exista un contexto que respalde la acción.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Todo robo de vehículos debe respetar las normativas de zonas y actividades delictuales.']
            }
          ]
        },
        {
          id: 'concepto-41',
          num: '41',
          title: 'Estado de Inconsciencia',
          paragraphs: [
            'El estado de inconsciencia ocurre cuando tu personaje queda incapacitado después de recibir daños o sufrir una situación que lo deja fuera de combate.',
            'Mientras permanezcas inconsciente:'
          ],
          bullets: [
            'Está prohibido entregar información relacionada con la situación mediante canales OOC.',
            'No puedes comunicarte para entregar ubicaciones, identidades o datos del enfrentamiento.',
            'Está prohibido utilizar el estado de inconsciencia para generar toxicidad o perjudicar el desarrollo del rol.',
            'Debes respetar el estado de tu personaje hasta que recibas la asistencia correspondiente o se aplique el procedimiento establecido por el servidor.'
          ]
        },
        {
          id: 'disposicion-general',
          num: '⚖️',
          title: 'Disposición General',
          callouts: [
            {
              type: 'important',
              title: 'Obligación de Cumplimiento',
              paragraphs: [
                'Todos los usuarios de INFINITY RP están obligados a conocer y respetar esta normativa.',
                'La administración podrá revisar cada situación, solicitar pruebas y aplicar las sanciones correspondientes según la gravedad de la infracción, sus antecedentes y las circunstancias del caso.',
                'El desconocimiento de las normas no exime de su cumplimiento. INFINITY RP – Una ciudad, infinitas historias.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'comandos',
      category: 'inicio',
      emoji: '🔎',
      title: 'Comandos de Rol',
      lead: 'Uso correcto de los comandos principales de interpretación, avisos al 911, asistencia médica y reportes administrativos.',
      items: [
        {
          id: 'cmd-me',
          num: '/ME',
          tag: 'Acciones',
          title: 'Comando /me',
          paragraphs: [
            'El comando /me se utiliza para describir acciones físicas o movimientos que realiza tu personaje y que no cuentan con una animación dentro del juego. Permite complementar la interpretación y dar mayor realismo al rol.'
          ],
          commands: [
            '/me Saca una linterna de su cinturón y revisa el vehículo.',
            '/me Se coloca el chaleco de seguridad.',
            '/me Busca las llaves en el bolsillo de su pantalón.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Las acciones descritas deben ser coherentes con la situación y no pueden utilizarse para imponer acciones sobre otros jugadores.']
            }
          ]
        },
        {
          id: 'cmd-do',
          num: '/DO',
          tag: 'Entorno / Estado',
          title: 'Comando /do',
          paragraphs: [
            'El comando /do se utiliza para describir detalles del entorno, estados físicos, emociones o situaciones que pueden ser percibidas por otros jugadores. También permite consultar o indicar resultados de acciones durante una interpretación.'
          ],
          commands: [
            '/do El vehículo presenta daños en la puerta del conductor.',
            '/do Se podría observar una lágrima recorriendo su rostro.',
            '/do ¿Se encontrarían documentos dentro de la guantera?'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['El /do debe utilizarse de forma coherente y sincera. No se permite manipular resultados ni imponer situaciones sobre otros personajes.']
            }
          ]
        },
        {
          id: 'cmd-entorno',
          num: '/ENTORNO',
          tag: '911 / Delitos',
          title: 'Comando /entorno',
          paragraphs: [
            'El comando /entorno se utiliza para simular una llamada de un ciudadano al 911, informando a las autoridades sobre situaciones sospechosas, delitos o emergencias que ocurren dentro de la ciudad.',
            'Debe enviarse cada vez que se realice una actividad delictiva o una situación que requiera la intervención de una facción legal.'
          ],
          commands: [
            '/entorno Se observan 3 sujetos vestidos de negro, movilizándose en un Karin Sultan blanco. Se escuchan múltiples disparos en las cercanías del puerto. Se solicita presencia policial.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['El envío del entorno es obligatorio cuando la situación lo amerite. Debe contener información clara y coherente sobre lo que podrían observar o reportar los civiles. Su omisión podrá ser motivo de sanción administrativa.']
            }
          ]
        },
        {
          id: 'cmd-auxilio',
          num: '/AUXILIO',
          tag: 'EMS',
          title: 'Comando /auxilio',
          paragraphs: [
            'El comando /auxilio se utiliza para solicitar asistencia médica de EMS cuando tu personaje se encuentra inconsciente y no hay otros jugadores cerca que puedan brindarle ayuda. El mensaje debe redactarse siempre en tercera persona, simulando el aviso de un ciudadano que encuentra a una persona herida.'
          ],
          commands: [
            '/auxilio Se observa a un sujeto inconsciente tendido en la vía pública. No responde a estímulos y necesita asistencia médica urgente. Se solicita una ambulancia en la zona.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Este comando debe utilizarse únicamente cuando corresponda y no existan personas cercanas que puedan auxiliar a tu personaje mediante el rol.']
            }
          ]
        },
        {
          id: 'cmd-report',
          num: '/REPORT',
          tag: 'Staff',
          title: 'Comando /report',
          paragraphs: [
            'El comando /report se utiliza para contactar al equipo administrativo cuando ocurre una situación que requiere intervención fuera del rol, como reportar infracciones de otros jugadores, errores del servidor (bugs) o solicitar asistencia.'
          ],
          callouts: [
            {
              type: 'example',
              title: 'Ejemplos de uso',
              bullets: [
                'Si tu personaje cae debajo del mapa y queda atrapado, puedes utilizar /report para solicitar ayuda al equipo administrativo.',
                'Si otro jugador te atropella intencionalmente sin justificación de rol, puedes reportar la situación para que sea revisada por el staff.',
                'Si encuentras un error o bug que afecta tu experiencia de juego, puedes informarlo mediante este comando.'
              ]
            },
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Los reportes deben realizarse con respeto, proporcionando información clara y, cuando sea posible, pruebas de lo ocurrido. No utilices este comando para asuntos IC ni para realizar reportes falsos.']
            }
          ]
        }
      ]
    }
  );
})();
