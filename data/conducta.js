(function () {
  window.INFINITY_DATA.categories.push({
    id: 'conducta',
    title: 'Conducta, Mecánicas & Técnico'
  });

  window.INFINITY_DATA.sections.push(
    {
      id: 'prohibiciones-enfrentamientos',
      category: 'conducta',
      emoji: '🚫',
      title: 'Prohibiciones Generales y en Enfrentamientos',
      lead: 'Con el objetivo de mantener el juego limpio, el realismo y la igualdad de condiciones entre los participantes, se establecen las siguientes prohibiciones dentro de INFINITY RP.',
      items: [
        {
          id: 'proh-generales',
          num: '1',
          title: 'Restricciones Generales',
          bullets: [
            'Vestimenta: Está prohibido participar en procedimientos, enfrentamientos o situaciones de conflicto contra la LSPD o ciudadanos estando descalzo o utilizando chanclas.',
            'Animaciones: Se prohíbe utilizar animaciones irreales, exageradas o que alteren el desarrollo normal de un rol delictivo.',
            'Uso de /verid: Está prohibido utilizar el comando /verid para identificar jugadores durante tiroteos o enfrentamientos activos.'
          ]
        },
        {
          id: 'proh-enfrentamientos',
          num: '2',
          title: 'Enfrentamientos y Persecuciones',
          bullets: [
            'Modificaciones externas: Está prohibido utilizar programas, archivos o modificaciones que otorguen ventajas visuales, eliminen elementos del entorno o permitan ver a través de objetos. Esto incluye modificaciones de citizen que oculten arbustos, agua, rejas u otros elementos del mapa.',
            'Modificaciones permitidas: Únicamente se permiten modificaciones visuales de citizen destinadas a mejorar los colores del entorno, siempre que no otorguen ventajas competitivas ni eliminen elementos del juego.',
            'Uso de radio: Se permite utilizar la radio durante enfrentamientos, pero queda prohibido abusar de ella para obtener información a través de paredes o elementos que impidan la visión (romper pared). Su utilización deberá limitarse a las comunicaciones necesarias para el rol y podrá ser evaluada por Staff.',
            'Disparos desde vehículos: Los ocupantes de vehículos y motocicletas podrán disparar únicamente contra otros vehículos. Está prohibido disparar directamente al cuerpo de los jugadores desde estos medios. El conductor no podrá disparar mientras conduce.',
            'Movimientos y bugs: Se prohíbe aprovechar errores del juego, movimientos irreales o técnicas como el rola bug para obtener ventajas durante enfrentamientos. Estas conductas podrán ser sancionadas según su gravedad.'
          ]
        },
        {
          id: 'proh-disputas',
          num: '3',
          title: '🚷 Disputas por Robos',
          paragraphs: [
            'Está prohibido disputar, interrumpir o intentar apropiarse de un robo que ya se encuentre iniciado o en desarrollo.',
            'Ninguna persona, grupo u organización podrá generar enfrentamientos o conflictos con el objetivo de quitarle un robo a quienes lo están realizando.',
            'Esta restricción se aplica a todos los participantes, sin excepciones.'
          ]
        },
        {
          id: 'proh-sanciones',
          num: '4',
          title: 'Sanciones',
          paragraphs: [
            'El incumplimiento de estas normas podrá derivar en advertencias, sanciones administrativas o baneos, dependiendo de la gravedad de la infracción, las pruebas disponibles y la reincidencia.',
            'Toda ventaja obtenida mediante modificaciones externas, abuso de mecánicas o acciones contrarias al juego limpio podrá ser sancionada por la Administración de INFINITY RP.'
          ]
        }
      ]
    },
    {
      id: 'radio-animaciones',
      category: 'conducta',
      emoji: '📻',
      title: 'Uso de Radio y Animaciones',
      lead: 'Para mantener el realismo y la coherencia del rol en INFINITY RP, se establecen las siguientes normas sobre el uso de radios y sus respectivas animaciones.',
      items: [
        {
          id: 'radio-restricciones',
          num: '1',
          title: 'Restricciones',
          paragraphs: [
            'Está prohibido utilizar la animación de hablar por radio frente al rostro para bloquear, reducir o evitar daños, especialmente impactos en la cabeza (headshots).',
            'Utilizar esta animación para obtener una ventaja durante un enfrentamiento será considerado abuso de mecánicas y Power Gaming (PG).',
            'Ninguna animación podrá utilizarse como método de protección o ventaja durante una situación de rol.'
          ]
        },
        {
          id: 'radio-uso-correcto',
          num: '2',
          title: 'Uso Correcto de la Radio',
          paragraphs: [
            'La radio debe utilizarse exclusivamente para la comunicación IC y la coordinación entre los integrantes de la facción correspondiente.',
            'Las animaciones deben representar un uso coherente y realista del dispositivo.',
            'Está prohibido aprovechar las animaciones para alterar el resultado de enfrentamientos o evitar las consecuencias del rol.'
          ]
        },
        {
          id: 'radio-sanciones',
          num: '3',
          title: 'Sanciones',
          paragraphs: [
            'El incumplimiento de esta normativa podrá derivar en:'
          ],
          bullets: [
            'Advertencia (Warning).',
            'Baneo temporal.',
            'Expulsión de la facción.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Criterio Administrativo',
              paragraphs: [
                'La sanción será determinada por la Administración según la gravedad de la infracción, las pruebas disponibles y la reincidencia del usuario.',
                'El uso de animaciones debe complementar el rol, nunca otorgar ventajas mecánicas sobre otros jugadores.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'desconexiones',
      category: 'conducta',
      emoji: '🔌',
      title: 'F8 Quit - Crasheo - Time Out',
      lead: 'Procedimientos y sanciones ante desconexiones voluntarias, caídas de red o cierres inesperados del cliente durante un rol activo.',
      items: [
        {
          id: 'desc-f8',
          num: '🔴',
          tag: 'Falta Grave',
          title: 'F8 Quit',
          paragraphs: [
            'Se considera F8 Quit cuando un usuario abandona intencionalmente el servidor mediante la consola F8 o cualquier otro método para desconectarse durante una situación de rol activa, sin autorización previa de Staff.',
            'Esta conducta se considera una falta grave, ya que interrumpe el rol y puede utilizarse para evitar consecuencias.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Sanción',
              bullets: [
                'Baneo de horas a días.',
                'La sanción se aplicará independientemente del resultado de la situación de rol.',
                'En caso de reincidencia, Staff podrá aumentar la sanción según los antecedentes.'
              ]
            }
          ]
        },
        {
          id: 'desc-timeout',
          num: '🟠',
          tag: '15 min límite',
          title: 'Time Out',
          paragraphs: [
            'Se considera Time Out cuando un usuario pierde la conexión con el servidor debido a problemas de red o conexión mientras participa en una situación de rol.'
          ],
          bullets: [
            'El usuario tendrá un máximo de 15 minutos para regresar al servidor.',
            'Si se encontraba abatido o muerto, deberá reincorporarse para continuar o resolver el rol pendiente, según corresponda.',
            'Si no puede regresar dentro del plazo, deberá informar y justificar lo sucedido mediante un ticket o contacto con Staff.',
            'La Administración podrá solicitar pruebas para verificar que la desconexión fue involuntaria.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Sanción',
              paragraphs: ['Si el usuario no regresa dentro del plazo establecido y no presenta una justificación válida, la desconexión podrá considerarse evasión de rol y sancionarse con 5 días de baneo.']
            }
          ]
        },
        {
          id: 'desc-crasheo',
          num: '🔵',
          tag: '15 min límite',
          title: 'Crasheo',
          paragraphs: [
            'Se considera Crasheo cuando el juego se cierra inesperadamente por errores del cliente, conflictos entre recursos, problemas de hardware u otras fallas técnicas ajenas a la voluntad del usuario.'
          ],
          bullets: [
            'El usuario tendrá un máximo de 15 minutos para regresar al servidor.',
            'Si se encontraba abatido o muerto, deberá reincorporarse para resolver el rol pendiente.',
            'Si no puede regresar dentro del plazo, deberá informar a Staff y presentar una justificación razonable.',
            'Staff podrá solicitar pruebas o revisar los antecedentes para determinar si se trató de una falla real o de una desconexión intencional.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Sanción',
              paragraphs: ['Cuando no exista una justificación válida, el caso podrá considerarse evasión de rol y sancionarse con 5 días de baneo.']
            }
          ]
        },
        {
          id: 'desc-consideraciones',
          num: '⚠️',
          title: 'Consideraciones Importantes',
          bullets: [
            'Si un usuario se desconecta estando con vida y participando en un rol activo, al regresar quedará excluido de esa situación. No podrá reincorporarse para alterar su desarrollo o resultado.',
            'Las consecuencias de la situación serán determinadas por Staff según los antecedentes y las circunstancias.',
            'Las desconexiones no justifican automáticamente la interrupción de un rol ni eximen al usuario de sus responsabilidades.',
            'Toda situación será evaluada por Staff para diferenciar una falla técnica real de una desconexión intencional.',
            'La Administración de INFINITY RP tendrá la facultad de evaluar cada caso y aplicar las medidas correspondientes según la gravedad de los hechos.'
          ]
        }
      ]
    },
    {
      id: 'toxicidad-acoso',
      category: 'conducta',
      emoji: '❌',
      title: 'Toxicidad, Discriminación y Acoso',
      lead: 'Política de respeto y tolerancia cero frente a conductas ofensivas, discriminatorias o de hostigamiento dentro y fuera del servidor.',
      items: [
        {
          id: 'tox-general',
          num: '1',
          title: 'Toxicidad, Discriminación y Acoso',
          paragraphs: [
            'En INFINITY RP buscamos mantener una comunidad respetuosa y libre de conductas que perjudiquen la convivencia. Queda prohibido:'
          ],
          bullets: [
            'Realizar burlas, provocaciones o comentarios ofensivos hacia otros usuarios.',
            'Discriminar por nacionalidad, color de piel, acento, religión, apariencia o cualquier condición personal.',
            'Utilizar insultos o expresiones que busquen humillar o perjudicar a otro jugador.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['Estas conductas podrán ser consideradas faltas graves y sancionadas según su gravedad, pudiendo llegar a un baneo permanente.']
            }
          ]
        },
        {
          id: 'tox-rol',
          num: '2',
          title: 'Toxicidad dentro del Rol',
          paragraphs: [
            'Está prohibido utilizar las situaciones de rol para provocar, humillar o generar conflictos personales entre jugadores. Se considera toxicidad dentro del rol:'
          ],
          bullets: [
            'Insultar o burlarse del bando derrotado con intención de provocar.',
            'Realizar fotografías o acciones denigrantes con cuerpos abatidos para generar toxicidad.',
            'Utilizar animaciones inapropiadas para humillar a otros jugadores.',
            'Provocar o insultar mediante canales OOC.',
            'Mantener actitudes antideportivas que perjudiquen la experiencia de los demás.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['La toxicidad intencional dentro del rol podrá ser sancionada con un baneo, dependiendo de la gravedad de los hechos y sus antecedentes.']
            }
          ]
        },
        {
          id: 'tox-acoso',
          num: '3',
          title: 'Acoso y Hostigamiento',
          paragraphs: [
            'En INFINITY RP queda estrictamente prohibido cualquier tipo de acoso u hostigamiento hacia los miembros de la comunidad, tanto dentro como fuera del servidor. Se considera acoso:'
          ],
          bullets: [
            'Perseguir o molestar constantemente a un usuario.',
            'Enviar mensajes ofensivos, amenazas o provocaciones reiteradas.',
            'Realizar comentarios inapropiados o insinuaciones no consentidas.',
            'Intimidar, humillar o intentar perjudicar a otro miembro.',
            'Continuar contactando a una persona después de que haya solicitado que se detenga.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Tolerancia Cero',
              paragraphs: [
                'Estas conductas también se aplican a Discord, mensajes privados y otros medios relacionados con la comunidad.',
                'INFINITY RP mantiene una política de tolerancia cero frente al acoso. Dependiendo de la gravedad y las pruebas disponibles, podrá aplicarse un baneo permanente, sin perjuicio de otras medidas administrativas.',
                'La administración se reserva el derecho de investigar y sancionar estas conductas para proteger la seguridad y convivencia de todos los integrantes de la comunidad.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'roles-sensibles',
      category: 'conducta',
      emoji: '🔞',
      title: 'Roles Sensibles',
      lead: 'Se consideran roles sensibles aquellas situaciones que incluyen contenido delicado, como torturas, violencia extrema, situaciones +18 o cualquier interpretación que pueda generar incomodidad a los participantes.',
      items: [
        {
          id: 'sensibles-consentimiento',
          num: '1',
          title: 'Consentimiento Previo y Explícito',
          paragraphs: [
            'Para realizar este tipo de roles es obligatorio contar con el consentimiento previo y explícito de todos los jugadores involucrados. Ningún usuario podrá iniciar, imponer o continuar una escena de este tipo sin la aprobación de los demás.'
          ],
          commands: [
            '/do ¿Estaría de acuerdo en participar en esta situación?'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              bullets: [
                'El consentimiento debe ser claro y voluntario.',
                'Cualquier jugador puede negarse o solicitar detener la escena en cualquier momento.',
                'Está prohibido presionar, obligar o tomar represalias contra quien no quiera participar.',
                'Ignorar estas condiciones podrá derivar en sanciones administrativas graves.',
                'La administración de INFINITY RP podrá intervenir, detener la escena y aplicar las sanciones correspondientes cuando se incumpla esta normativa.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'vacios-legales',
      category: 'conducta',
      emoji: '🏤',
      title: 'Vacíos Legales',
      lead: 'En INFINITY RP está prohibido aprovecharse de errores, ambigüedades o interpretaciones forzadas de la normativa para obtener ventajas dentro del rol.',
      items: [
        {
          id: 'vacios-1',
          num: '1',
          title: 'Interpretación de Buena Fe',
          paragraphs: ['Se considera una infracción:'],
          bullets: [
            'Manipular las reglas para favorecer a tu personaje u organización.',
            'Utilizar partes de la normativa fuera de contexto para justificar acciones.',
            'Buscar formas de evitar sanciones o consecuencias mediante interpretaciones intencionales.',
            'Aprovechar situaciones no contempladas en las reglas para obtener beneficios injustos.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: [
                'Si una situación genera dudas o no está contemplada en la normativa, deberás consultar con la administración antes de actuar.',
                'Cualquier intento de aprovechar vacíos legales para perjudicar a otros jugadores podrá ser sancionado según la gravedad del caso.',
                'INFINITY RP – El juego limpio es responsabilidad de todos.'
              ]
            }
          ]
        }
      ]
    }
  );
})();
