(function () {
  window.INFINITY_DATA.categories.push({
    id: 'ilegal',
    title: 'Normativa Ilegal'
  });

  window.INFINITY_DATA.sections.push(
    {
      id: 'normativa-ilegal',
      category: 'ilegal',
      emoji: '📕',
      title: 'Normativa Ilegal',
      lead: 'Reglas generales para organizaciones delictuales, sedes, enfrentamientos, cateos y actividades ilegales.',
      items: [
        {
          id: 'ilegal-1',
          num: '1',
          title: 'HQ y Bandas',
          paragraphs: [
            'La investigación y la bitácora son obligatorias antes de ingresar o atacar la HQ de una banda enemiga. Todo ataque debe avisarse con al menos 5 minutos de anticipación por el medio IC definido, para permitir que la banda se prepare.',
            'El aviso no significa que los defensores deban estar en la zona durante esos 5 minutos. Está prohibido ingresar a una HQ ajena sin motivo o permiso. Si una persona entra sin autorización, la banda puede apuntarle y advertirle; si no obedece, puede ser abatida.',
            'Se permite grafitear una HQ, pero no incluir comentarios OOC. Se permiten como máximo 3 ataques semanales a HQ, sujetos a revisión de bitácora.'
          ]
        },
        {
          id: 'ilegal-2',
          num: '2',
          title: 'Enfrentamientos y Vestimenta',
          paragraphs: [
            'Los enfrentamientos están limitados a un máximo de dos bandas (salvo en Zona Roja, ver Zonas Rojas y Naranjas, regla 4). Una tercera no puede intervenir, salvo la excepción de integrantes de distintas bandas atacados juntos dentro del mismo vehículo o rol, quienes podrán solicitar apoyo a sus organizaciones.',
            'Las personas que no pertenezcan a una organización solo podrán robar de a dos y no deben utilizar vestimenta del mismo color. Los accesorios relacionados con armas en la vestimenta serán considerados ilegales y podrán motivar una detención.'
          ]
        },
        {
          id: 'ilegal-3',
          num: '3',
          title: 'Cateo a Abatidos',
          paragraphs: [
            'Durante un enfrentamiento entre organizaciones criminales, cada banda puede catear a integrantes abatidos de la facción rival cuando el tiroteo haya finalizado y antes de la llegada de EMS.',
            'Los oficiales solo podrán catear a detenidos después de que reciban tratamiento de EMS y antes de la lectura de derechos, para informar sobre el porte de armas.',
            'Si el cateo se realiza a una persona abatida en la calle, debe haberse enviado el /entorno correspondiente.'
          ]
        },
        {
          id: 'ilegal-4',
          num: '4',
          title: 'Prohibiciones de Robos y Asaltos',
          paragraphs: [
            'Está prohibido robar o asaltar a civiles que estén realizando trabajos básicos como conductores de buses, basureros, leñadores, carteros, EMS o mecánicos. También queda prohibido robar los vehículos pertenecientes a esos trabajos.',
            'No se puede robar patrullas ni asaltar a oficiales fuera de las excepciones expresamente indicadas para robos mayores.',
            'Los artículos policiales o municipales que nunca pueden robarse incluyen: taser, pistola Heavy, escopeta, carabina MK2, francotirador, radio, linterna y placa. Tampoco se puede robar o catear a personas abatidas dentro o fuera del recinto de EMS.'
          ]
        },
        {
          id: 'ilegal-5',
          num: '5',
          title: 'Ruedas y Calibres',
          paragraphs: [
            'Un vehículo de cuatro o más ruedas con tres neumáticos pinchados debe detenerse y no podrá seguir avanzando. En motocicletas, el máximo es dos neumáticos pinchados. Está prohibido disparar a las ruedas antes de que exista una persecución.',
            'Se considera alto calibre toda arma que dispare en ráfaga y los francotiradores. Se considera bajo calibre toda arma de disparo individual, excepto francotirador. El mosquete solo puede utilizarse en el rol de caza de venados.'
          ]
        },
        {
          id: 'ilegal-6',
          num: '6',
          title: 'Reglas Ilegales Generales',
          paragraphs: [
            'Durante un robo a banco o tienda, ninguna persona ajena a la organización que ejecuta la escena puede ingresar para revivir o sumarse al rol.',
            'La venta de armas o sustancias ilegales está prohibida en zonas seguras como Garaje Central, hospital, mecánicos y zonas de juego seguras.',
            'El tiempo máximo de cárcel por un delito es de 35 minutos, sin contar sanciones administrativas.',
            'Las organizaciones deben usar vestimenta y vehículos del color que las identifica. Si durante un rol delictivo se cambian de vehículo, deberán informar el cambio mediante un nuevo /entorno. No se podrá cambiar de ropa hasta que hayan transcurrido al menos 15 minutos desde el envío del /entorno.'
          ]
        },
        {
          id: 'ilegal-7',
          num: '7',
          title: 'Robo a Civiles',
          callouts: [
            {
              type: 'danger',
              title: 'Prohibición',
              paragraphs: ['Queda estrictamente prohibido catear o robar a civiles, así como sustraer pertenencias de cuerpos abatidos.']
            },
            {
              type: 'info',
              title: 'Conflictos entre organizaciones',
              paragraphs: ['El cateo y robo únicamente estarán permitidos entre organizaciones delictuales, siempre que exista un contexto de rol válido y se respeten las demás normativas del servidor.']
            }
          ]
        },
        {
          id: 'ilegal-8',
          num: '8',
          title: 'Allanamientos Policiales',
          paragraphs: [
            'Antes de realizar un allanamiento, la facción policial deberá entregar a la Administración un documento con toda la información de la investigación de forma completa, incluyendo bitácoras y evidencias. El allanamiento solo podrá llevarse a cabo una vez que la Administración lo haya revisado y autorizado; de lo contrario, será considerado inválido.',
            'Si la organización delictual resulta derrotada, se aplicará CK colectivo a todos sus integrantes y la organización quedará oficialmente disuelta. Si la organización resulta vencedora, la investigación quedará sin efecto y la información recopilada sobre sus integrantes será eliminada.'
          ],
          callouts: [
            {
              type: 'info',
              title: 'Más información',
              paragraphs: ['El procedimiento completo está en Facciones Legales & Civiles → Infiltración de Funcionarios LSPD, regla 8 (Resultado del Operativo).']
            }
          ]
        }
      ]
    },
    {
      id: 'zonas-rojas',
      category: 'ilegal',
      emoji: '🔴',
      title: 'Zonas Rojas y Naranjas',
      lead: 'Reglas especiales para ingresar, permanecer y retirarse de las Zonas Rojas (ZR) y de las Zonas Naranjas, puntos de recolección.',
      items: [
        {
          id: 'zr-1',
          num: '1',
          title: 'Ingreso y Salida — Entorno',
          paragraphs: [
            'Tanto el ingreso como la salida de la Zona Roja (ZR) deben realizarse enviando el /entorno correspondiente. Cada aviso debe describir claramente a los participantes, su vestimenta, los vehículos utilizados, el armamento que portan y el motivo del acto delictual.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante — Permanencia y Perímetro',
              bullets: [
                'Está prohibido retirarse de Zona Roja (ZR); deberán esperar hasta que haya finalizado.',
                'El bando ganador, luego del cacheo, deberá dejar a los abatidos a las afueras de la Zona Roja (ZR) y pedir asistencia médica.',
                'Está estrictamente prohibido salir de la zona demarcada de color rojo sin que antes haya finalizado el enfrentamiento. Deben siempre permanecer dentro del perímetro de (ZR).',
                'También está prohibido abrir fuego hacia fuera de la Zona Roja demarcada (ZR).'
              ]
            }
          ]
        },
        {
          id: 'zr-2',
          num: '2',
          title: 'Cacheo a Oficiales',
          paragraphs: [
            'Dentro de la Zona Roja está permitido cachear a los oficiales y retirarles su arma de servicio, siempre respetando el desarrollo del rol y las demás reglas aplicables del servidor. No está permitido quitarles la porra ni el taser.'
          ]
        },
        {
          id: 'zr-3',
          num: '3',
          title: 'Normativa Vigente',
          paragraphs: [
            'La condición de Zona Roja no elimina ni reemplaza el resto de la normativa de INFINITY RP. Todas las acciones realizadas dentro de Zona Roja (ZR) deben respetar las reglas generales, ilegales y de interpretación vigentes.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Estar dentro de la Zona Roja no autoriza el antirol, el uso de bugs ni el incumplimiento de las demás normas del servidor.']
            }
          ]
        },
        {
          id: 'zr-4',
          num: '4',
          title: 'Enfrentamientos en Zona Roja (ZR)',
          paragraphs: [
            'En Zona Roja, los enfrentamientos entre bandas no tienen un límite de participantes ni de organizaciones involucradas. Si una banda inicia un enfrentamiento, otra organización puede intervenir y generar un conflicto entre ambas. Asimismo, se permite solicitar y recibir refuerzos durante el desarrollo del enfrentamiento.',
            'También se permite el ingreso de una tercera organización (OD) a la ZR, siempre y cuando LSPD/SHERIFF no haya ingresado a intervenir en la situación.'
          ],
          subsections: [
            {
              title: 'Cierre del perímetro por LSPD/SHERIFF',
              bullets: [
                'Una vez que LSPD/SHERIFF anuncie oficialmente su ingreso a la zona mediante el anuncio correspondiente, el perímetro quedará automáticamente cerrado.',
                'Desde ese momento, queda prohibido el ingreso de terceros al perímetro y se deberá respetar la intervención policial.',
                'El cierre del perímetro solo será válido si LSPD/SHERIFF realiza el anuncio correspondiente.'
              ]
            }
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante — PK',
              paragraphs: [
                'Todo jugador que resulte abatido y reaparezca deberá respetar obligatoriamente su PK, por lo que no podrá regresar al enfrentamiento ni reincorporarse al rol en curso, aunque su organización continúe participando.',
                'La intervención de otras bandas y la llegada de refuerzos no eximen a ningún jugador de respetar las normas de PK.'
              ]
            }
          ]
        },
        {
          id: 'zr-5',
          num: '5',
          title: 'Zonas Naranjas — Puntos de Recolección',
          paragraphs: [
            'Además de las Zonas Rojas, existen las Zonas Naranjas, que corresponden a los puntos de recolección. Para ingresar a una Zona Naranja se debe enviar el /entorno correspondiente.'
          ],
          bullets: [
            'A diferencia de las Zonas Rojas, las Zonas Naranjas no están marcadas con un círculo rojo alrededor.',
            'A diferencia de las Zonas Rojas, en una Zona Naranja sí está permitido huir.'
          ]
        }
      ]
    },
    {
      id: 'guerras-bandas',
      category: 'ilegal',
      emoji: '⚔️',
      title: 'Guerras entre Bandas',
      lead: 'Participación, apoyos, PK e intervención policial en guerras entre organizaciones delictuales.',
      items: [
        {
          id: 'gb-1',
          num: '1',
          title: 'Participación y Apoyos',
          paragraphs: [
            'Las guerras entre organizaciones delictuales no tendrán un límite establecido de integrantes ni de apoyos. Cada organización podrá solicitar refuerzos durante el enfrentamiento, siempre que estos se incorporen de manera coherente y respetando el desarrollo del rol.'
          ]
        },
        {
          id: 'gb-2',
          num: '2',
          title: 'Prohibición de Retirarse para Curarse',
          paragraphs: [
            'Queda estrictamente prohibido abandonar un enfrentamiento para dirigirse al SAMU con la finalidad de recuperar la vida y posteriormente regresar a la guerra. Cualquier jugador sorprendido realizando esta práctica será sancionado por incumplimiento de la normativa.'
          ]
        },
        {
          id: 'gb-3',
          num: '3',
          title: 'Respeto al PK',
          paragraphs: [
            'Todo jugador que resulte abatido deberá respetar el PK correspondiente y permanecer fuera del enfrentamiento. Si transcurridos los 10 minutos correspondientes reaparece, no podrá regresar al rol ni reincorporarse a la guerra de la que fue abatido. El incumplimiento de esta norma será motivo de sanción administrativa.'
          ]
        },
        {
          id: 'gb-4',
          num: '4',
          title: 'Intervención de las Fuerzas Policiales',
          paragraphs: [
            'El LSPD y Sheriff no podrán intervenir en guerras entre bandas que se desarrollen dentro de la ciudad o en la zona norte del mapa. Su intervención estará permitida exclusivamente cuando los enfrentamientos se desarrollen dentro de las Zonas Rojas (ZR), respetando siempre las condiciones y procedimientos establecidos para dichas zonas.'
          ]
        },
        {
          id: 'gb-5',
          num: '5',
          title: 'Responsabilidad de los Participantes',
          paragraphs: [
            'Todos los integrantes y apoyos involucrados deberán respetar el desarrollo del enfrentamiento, las normas de PK y las disposiciones generales del servidor. El desconocimiento de estas reglas no exime de posibles sanciones.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: [
                'Las guerras entre bandas deben desarrollarse bajo un contexto de rol coherente. Tener libertad para solicitar apoyos no significa tener permitido abusar de mecánicas del servidor, evadir consecuencias o reincorporarse a enfrentamientos después de haber sido abatido.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'robos-asaltos',
      category: 'ilegal',
      emoji: '🔫',
      title: 'Robos y Asaltos',
      lead: 'Participantes, vehículos, armamento, rehenes y condiciones aplicables a cada tipo de robo.',
      topCallout: {
        type: 'danger',
        title: 'Importante',
        paragraphs: ['ROBOS LIMITADOS SOLO A ORGANIZACIONES DELICTUALES.']
      },
      table: {
        caption: 'Resumen Rápido de Requisitos por Tipo de Robo',
        headers: ['Objetivo', 'Participantes', 'Vehículos', 'Armamento', 'Rehenes / Notas'],
        rows: [
          ['Casa', '1 a 2 personas', '1 vehículo o a pie', 'Arma blanca', '—'],
          ['Cajero', '1 a 2 personas', '1 vehículo', 'Arma blanca o bajo calibre (sin francotirador)', '—'],
          ['Tienda (24/7 / LTD)', '2 a 3 personas', '1 vehículo', 'Bajo calibre (sin francotirador)', '0 a 2 rehenes (ficticio permitido)'],
          ['Fleeca', '2 a 5 personas', 'Hasta 1 vehículo', 'Bajo o alto calibre', 'Solo OD · Rehén ficticio permitido'],
          ['Joyería', '4 a 7 personas', '2 vehículos simultáneos', 'Bajo o alto calibre', 'Solo OD · Máx. 2 rehenes (1 cond./rehén)'],
          ['Ammu-Nation', '2 a 5 personas', 'Hasta 1 vehículo', 'Ciudad: bajo · Norte: alto o bajo', 'Solo OD · 1 a 2 rehenes (sin rehén = tiroteo)'],
          ['Banco Central / Yate', '7 a 15 integrantes', 'Según disponibilidad', 'Bajo o alto calibre (cascos/chalecos)', 'Solo OD (Mafias/Bandas) · Solo tiroteo, sin rehenes · +1 oficial']
        ]
      },
      items: [
        {
          id: 'robos-1',
          num: '1',
          title: 'Disponibilidad Policial y Entorno',
          paragraphs: [
            'Antes de cada robo debe verificarse la disponibilidad de oficiales. El conteo incluye LSPD, SHERIFF y FIB. Todo robo debe contar con un /entorno preparado y enviado con anticipación.',
            'El rehén ficticio solo está permitido en los robos 24/7, LTD y Fleeca. La consulta puede hacerse mediante /entorno preguntando por policías disponibles o mediante /anon. Las facciones policiales deben responder con el comando correspondiente.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Está prohibido ingresar o retirarse de ZR sin enviar el /entorno correspondiente.']
            }
          ]
        },
        {
          id: 'robos-2',
          num: '2',
          title: 'Casa, Cajero y Tienda',
          bullets: [
            'Robo a casa: de 1 a 2 personas, 1 vehículo o a pie y arma blanca.',
            'Robo a cajero: de 1 a 2 personas, 1 vehículo y arma blanca o bajo calibre, sin francotirador.',
            'Robo a tienda: de 2 a 3 personas, 1 vehículo, bajo calibre sin francotirador y de 0 a 2 rehenes.'
          ]
        },
        {
          id: 'robos-3',
          num: '3',
          title: 'Fleeca y Joyería',
          bullets: [
            'Robo a Fleeca: de 2 a 5 personas, hasta 1 vehículo, armamento de bajo o alto calibre.',
            'Robo a joyería: de 4 a 7 personas, 2 vehículos simultáneos, bajo o alto calibre, máximo 2 rehenes. Debe informarse la distribución de los delincuentes. En una negociación solo se puede solicitar una condición por cada rehén.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['¡Robo limitado solo a integrantes de Organizaciones Delictuales!']
            }
          ]
        },
        {
          id: 'robos-4',
          num: '4',
          title: 'Banco Central y Yate',
          paragraphs: [
            'Son roles de solo tiroteo y exclusivos para mafias o bandas. Participan de 7 a 15 integrantes, según la disponibilidad de oficiales, y no se permiten rehenes ni negociación.',
            'El /entorno debe indicar cantidad de delincuentes, cascos, chalecos y calibre. Para iniciar se requiere siempre un oficial más que delincuentes, siempre respetando el +1. La policía llegará y ambos bandos se preparan para que luego oficiales envíen un anuncio para comenzar.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['¡Robo limitado solo a integrantes de Organizaciones Delictuales!']
            }
          ]
        },
        {
          id: 'robos-5',
          num: '5',
          title: 'Ammu-Nation',
          paragraphs: [
            'Participan de 2 a 5 personas, con hasta 1 vehículo. En ciudad se permite bajo calibre; en el norte, alto o bajo calibre. Debe haber un mínimo de 1 rehén y un máximo de 2. Si no hay rehenes, el rol será de tiroteo.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['¡Robo limitado solo a integrantes de Organizaciones Delictuales!']
            }
          ]
        },
        {
          id: 'robos-6',
          num: '6',
          title: 'Espera Robos, Asaltos y Refuerzos',
          paragraphs: [
            'La espera máxima a la policía en un robo es de 15 a 20 minutos. Si no llegan, los delincuentes pueden retirarse.',
            'Asalto a integrantes de una OD: de 2 a 5 personas, bajo calibre en ciudad y alto o bajo calibre en el Norte.',
            'Ambas OD pueden pedir refuerzos y deben identificarse mediante su vestimenta, color, vehículo del mismo color de su OD y enviar entorno de refuerzos. La OD tiene la obligación de siempre contar con +1 de oficiales; no pueden superarlos en número, será igual o +1.',
            'Asalto a civiles sin OD: de 2 a 3 personas y el mismo criterio de calibre. Se requiere un rol previo iniciado de forma natural; una organización no puede provocar una pelea únicamente para justificar el asalto, pues se considera forzar rol. Entre organizaciones no se exige ese rol previo.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante — Límite de Refuerzos OD',
              paragraphs: ['ODs: Pueden llegar máximo 2 refuerzos por bando (no cuenta en robos establecidos).']
            }
          ]
        },
        {
          id: 'robos-7',
          num: '7',
          title: 'Campeo y Escondite',
          paragraphs: [
            'La parte policial y la delictual no pueden permanecer escondidas en un único punto del robo. Deben moverse y buscar formas de finalizar el rol. Permanecer más de 5 minutos en el mismo lugar solo para alargar la escena podrá ocasionar /kill y aviso administrativo.'
          ]
        },
        {
          id: 'robos-8',
          num: '8',
          title: 'Oficiales (Refuerzos)',
          paragraphs: [
            'Pasados 10 minutos de enfrentamiento, oficiales pueden pedir refuerzos al igual que ODs (no cuenta en robos establecidos).'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Oficiales: Pueden llegar máximo 3 oficiales para respetar el +1.']
            }
          ]
        },
        {
          id: 'robos-9',
          num: '9',
          title: 'Refuerzos en Robos Establecidos',
          bullets: [
            'Una vez transcurridos 10 minutos desde el inicio del rol, se permitirá solicitar refuerzos en robos establecidos.',
            'LSPD/SHERIFF podrá ingresar con un máximo de 2 oficiales de refuerzo.',
            'La organización delictual podrá solicitar la misma cantidad de refuerzos, es decir, un máximo de 2 integrantes adicionales.',
            'Al +1 se le podrá realizar el cateo de armamento correspondiente.',
            'Si ingresan 2 oficiales de refuerzo, se podrá catear el armamento de ambos, adicionalmente al +1.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['La cantidad de refuerzos debe mantenerse equilibrada entre ambas partes, respetando el límite establecido.']
            }
          ]
        }
      ]
    },
    {
      id: 'entornos-bitacoras',
      category: 'ilegal',
      emoji: '🗂️',
      title: 'Entornos y Bitácoras',
      lead: 'Ejemplos de avisos delictuales y requisitos para mantener una bitácora de banda o mafia.',
      items: [
        {
          id: 'eb-1',
          num: '1',
          title: 'Entornos Obligatorios',
          paragraphs: [
            'Durante cualquier rol delictivo cada banda debe enviar su propio /entorno. El aviso debe indicar la cantidad de participantes, vestimenta, armas y calibres, y los vehículos utilizados. Se exige /entorno en robos, peleas, ataques a oficiales, recolección de drogas y procesamiento de drogas.'
          ]
        },
        {
          id: 'eb-2',
          num: '2',
          title: 'Ejemplos de Avisos',
          bullets: [
            'Robos: indicar establecimiento, cantidad total, integrantes dentro y fuera, rehenes, vestimenta, vehículos y armas.',
            'Peleas: describir el lugar, ambos grupos, colores y vehículos.',
            'Ataque a oficiales: indicar cantidad de atacantes, ropa, calibre y transporte.',
            'Drogas: informar si se está recolectando o procesando, el punto aproximado, cantidad de personas, vestimenta, armamento y vehículos.'
          ]
        },
        {
          id: 'eb-3',
          num: '3',
          title: 'Discord de Mafias',
          paragraphs: [
            'En roles delictivos, todos los miembros deben permanecer en el canal de Discord de su facción. El uso de doble Discord, herramientas externas o canales privados para obtener información será sancionado de inmediato.'
          ]
        },
        {
          id: 'eb-4',
          num: '4',
          title: 'Registro de Bitácora',
          paragraphs: [
            'La bitácora debe registrar carnets obtenidos, robos realizados y sus circunstancias, calibres utilizados, armas perdidas y ganadas, entregas de armamento, nuevos integrantes e información descubierta.',
            'Debe incluir nombres IC, roles y rangos, IDs de Steam o Discord, antigüedad, normas internas y protocolos para enfrentamientos, alianzas o traiciones.'
          ]
        },
        {
          id: 'eb-5',
          num: '5',
          title: 'Actividades, Inventario y Planes',
          paragraphs: [
            'Registra eventos importantes como robos, intercambios, enfrentamientos y negociaciones, incluyendo fechas, participantes y resultados. Mantén un inventario de armas, vehículos, dinero, drogas, entradas y salidas.',
            'La bitácora también debe contener objetivos a corto y largo plazo, estrategias para futuros eventos, sanciones internas, advertencias y consecuencias aplicadas.'
          ]
        }
      ]
    },
    {
      id: 'secuestros-negociacion',
      category: 'ilegal',
      emoji: '💰',
      title: 'Secuestros y Negociación',
      lead: 'Condiciones para rehenes, secuestros de oficiales, acuerdos de salida, persecuciones y rescates.',
      items: [
        {
          id: 'sn-1',
          num: '1',
          title: 'Rehenes y Secuestro de Oficiales',
          paragraphs: [
            'El rehén ficticio solo está permitido en los robos 24/7 y Fleeca. Puede interpretarse al vendedor de la tienda o al cajero del banco como rehén NPC.',
            'El secuestro de oficiales de LSPD/SHERIFF está limitado a 2 veces por semana y solo puede realizarlo una mafia o Cartel. Se requiere un mínimo de 6 policías disponibles, sin contar a los oficiales secuestrados. Los delincuentes no pueden superar la cantidad de oficiales disponibles.',
            'Cuando se realice un secuestro de oficiales, deberá acudir la malla policial completa; no existe un límite de solo 2 oficiales adicionales.'
          ]
        },
        {
          id: 'sn-2',
          num: '2',
          title: 'Armas, Cascos y Máscaras',
          paragraphs: [
            'Los delincuentes pueden utilizar cualquier calibre excepto francotirador y deben informarlo en /entorno. La policía solo puede utilizar el calibre indicado en dicho aviso.',
            'Los cascos solo se permiten en Banco Central o yate y deben declararse en /entorno; si no se informan, ninguna parte podrá usarlos. Solo se permiten máscaras de pañoleta para OD y civiles, evitando ventajas injustas de protección.'
          ]
        },
        {
          id: 'sn-3',
          num: '3',
          title: 'Negociación de Secuestros',
          paragraphs: [
            'El pago máximo que se puede solicitar por cada oficial secuestrado depende de su rango (ver montos abajo). También se puede negociar una huida libre y la integridad del vehículo para todas las personas involucradas. Se puede secuestrar a un máximo de 2 oficiales.',
            'Se requiere un mínimo de 6 policías disponibles, sin contar a los oficiales secuestrados.'
          ],
          bullets: [
            'Rango bajo: máximo $100.000 por oficial.',
            'Rango medio: máximo $300.000 por oficial.',
            'Alto mando: máximo $500.000 por oficial.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Prohibición de Intervención Externa',
              paragraphs: ['Ningún Cartel, mafia o banda externa puede intervenir; de hacerlo genera un strike directo a la OD involucrada que llegue después.']
            }
          ]
        },
        {
          id: 'sn-4',
          num: '4',
          title: 'Acuerdos en Robos Establecidos',
          paragraphs: ['Normativa de negociaciones y escapes.'],
          subsections: [
            {
              title: 'Salida limpia',
              paragraphs: [
                'La policía permitirá que los delincuentes abandonen el establecimiento sin causarles daño personal. Una vez que hayan superado los 150 metros fuera del perímetro del establecimiento, la policía podrá intervenir e interrumpir la huida mediante obstáculos, barreras y pinchos.',
                'Los disparos contra el vehículo estarán permitidos únicamente cuando se hayan roto las 3 causales establecidas durante la negociación.'
              ]
            },
            {
              title: 'Huida libre',
              paragraphs: [
                'La policía permitirá que los delincuentes abandonen el establecimiento sin intervenir directamente contra su vehículo dentro de un radio de 5 metros desde la salida del establecimiento.',
                'Una vez que el vehículo haya superado los 5 metros, la policía podrá intervenir para detener o dificultar la huida mediante la colocación de pinchos, barreras, obstáculos u otros elementos permitidos.'
              ]
            },
            {
              title: 'Segundos para escapar',
              paragraphs: [
                'Se podrá negociar un máximo de 5 segundos de ventaja antes de la intervención policial.',
                'Está prohibido exigir que la policía no ingrese por determinadas puertas o accesos bajo el argumento de la existencia de bombas o explosivos.'
              ]
            }
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: ['Las condiciones acordadas durante la negociación deberán ser respetadas por ambas partes.']
            }
          ]
        },
        {
          id: 'sn-5',
          num: '5',
          title: 'Causales de Persecución',
          paragraphs: [
            'Romper una causal permite que la policía dispare al vehículo durante una persecución:'
          ],
          bullets: [
            'Conducir más de 7 segundos contra el tránsito.',
            'Atropellar civiles o chocar vehículos intencionalmente.',
            'Circular por la vereda.',
            'Conducir vehículos deportivos por caminos de tierra.',
            'Chocar intencionalmente vehículos policiales.'
          ],
          callouts: [
            {
              type: 'info',
              title: 'Nota Técnica',
              paragraphs: ['Los errores visuales o de lag deben evaluarse aparte.']
            }
          ]
        },
        {
          id: 'sn-6',
          num: '6',
          title: 'Roles Sensibles, Fotos y Rescates',
          paragraphs: [
            'Los roles sexuales requieren consentimiento de todas las partes; si alguien se opone y el rol continúa, debe reportarse. Los roles de tortura se limitan a los scripts y posibilidades autorizadas por el servidor.',
            'Está prohibido sacar o forzar fotografías de personas abatidas para burlarse, así como insultar o generar toxicidad frente a un personaje abatido o muerto.',
            'Los rescates admiten un máximo de 2 personas y solo en secuestros o detenciones policiales; debe intervenir gente que ya participó en el rol. En cuarteles o comisarías, la policía puede usar alto calibre al tratarse como ataque a instalación, pero los delincuentes no obtienen esa misma autorización.'
          ]
        },
        {
          id: 'sn-7',
          num: '7',
          title: 'Robo a Oficiales y Otras Prohibiciones',
          paragraphs: [
            'Solo mafias o Cartel pueden robar a oficiales durante Joyería, Banco Central o Yate. Se puede retirar el armamento permitido al excedente policial (+1 o +2). Prohibido robar taser, linterna, placa y porra. Siempre debe ser después de finalizar el enfrentamiento y antes de la llegada de EMS.',
            'Ser encontrado repetidamente con armamento policial puede derivar en interrogación, PKT, CK o CK policial.',
            'Prohibido robar a quienes realizan el examen de conducir o se encuentran en la zona de licencias, y omitir /me y /do al retirar carnets o bajar personas de vehículos.'
          ]
        }
      ]
    },
    {
      id: 'cadena-perpetua',
      category: 'ilegal',
      emoji: '☠️',
      title: 'Cadena Perpetua (CK)',
      lead: 'Procedimiento excepcional aplicable a ciudadanos con deudas por multas impagas superiores a US$500.000 dentro de INFINITY ROLEPLAY.',
      items: [
        {
          id: 'cp-intro',
          num: '⚖️',
          title: 'Alcance de la Medida',
          paragraphs: [
            'La Cadena Perpetua (CK) es una medida excepcional aplicada a aquellos ciudadanos que mantengan una deuda por multas impagas superior a US$500.000 dentro de INFINITY ROLEPLAY.',
            'Cuando un ciudadano supere el límite establecido, quedará sujeto a un procedimiento judicial que podrá finalizar con un Character Kill (CK) de su personaje.',
            'Una vez que la deuda sea notificada oficialmente por la facción legal, el ciudadano será incorporado al sistema de Búsqueda y Captura (BOLO) y quedará sujeto a detención por parte de las autoridades correspondientes.',
            'Si el ciudadano es detenido dentro del plazo y no regulariza su situación, se podrá iniciar el procedimiento de traslado a la prisión federal, donde se ejecutará la condena correspondiente. Una vez iniciado formalmente el procedimiento de traslado, no se permitirá cancelar la condena mediante el pago de las multas.'
          ]
        },
        {
          id: 'cp-1',
          num: '1',
          title: '📋 Condiciones y Procedimiento',
          paragraphs: [
            'Todo ciudadano que acumule multas impagas superiores a US$500.000 podrá ser considerado para el procedimiento de Cadena Perpetua.',
            'El ciudadano dispondrá de un plazo máximo de 24 horas desde su notificación oficial para regularizar la totalidad de su deuda.',
            'La notificación deberá realizarse mediante un procedimiento IC, dejando constancia de la deuda y colocando el correspondiente grillete electrónico.',
            'Durante el período de notificación, el ciudadano podrá continuar desarrollando su rol habitual, respetando las condiciones establecidas por la facción legal.',
            'Si el ciudadano es detenido nuevamente mientras mantiene el grillete electrónico y no ha regularizado su deuda, se podrá proceder con su traslado a la prisión federal.',
            'Una vez iniciado oficialmente el traslado a Federal, la deuda quedará fuera de plazo de regularización y no podrá evitarse la condena mediante un pago posterior.'
          ]
        },
        {
          id: 'cp-2',
          num: '2',
          title: '🚨 Evasión de la Condena',
          paragraphs: [
            'Queda prohibido utilizar un segundo personaje (PJ) para evadir las consecuencias IC de una condena por multas impagas.',
            'Si un usuario intenta evitar el procedimiento cambiando de personaje, ocultando su identidad o abandonando intencionalmente el proceso, la administración podrá revisar los antecedentes y aplicar un CK Administrativo cuando corresponda.',
            'Ningún ciudadano podrá eliminar, transferir o evitar sus responsabilidades económicas mediante cambios de identidad.',
            'Toda situación de evasión deberá contar con pruebas y revisión administrativa antes de aplicar una sanción.'
          ]
        },
        {
          id: 'cp-3',
          num: '3',
          title: '⚔️ Procedimiento de Rescate a Federal',
          paragraphs: [
            'La única alternativa para evitar la ejecución de la Cadena Perpetua, una vez iniciado el procedimiento de traslado, será mediante un rescate organizado y autorizado bajo las siguientes condiciones:'
          ],
          bullets: [
            'La Organización Delictual (OD) interesada deberá notificar previamente a la administración y al encargado correspondiente su intención de realizar el rescate.',
            'La facción legal deberá coordinar un rol pactado, estableciendo previamente la fecha y hora de la detención y posterior traslado a la prisión federal.',
            'La organización involucrada tendrá la posibilidad de interceptar el convoy de traslado e intentar liberar al ciudadano condenado.',
            'Se permitirán alianzas entre organizaciones de distintas categorías, respetando el siguiente límite: 1 Cartel, 1 Mafia, 1 MC y 1 Banda.',
            'No existirá un límite adicional de participantes para las organizaciones autorizadas, siempre que se respeten las condiciones de la convocatoria y las normas generales del servidor.',
            'Durante el desarrollo del rescate no se realizarán cateos a ninguna de las partes, salvo que exista una disposición administrativa previamente establecida.'
          ]
        },
        {
          id: 'cp-4',
          num: '4',
          title: '🔫 Desarrollo del Rescate',
          paragraphs: [
            'El objetivo principal de este procedimiento será liberar al ciudadano que está siendo trasladado a la prisión federal.',
            'Si el ciudadano condenado resulta abatido durante el enfrentamiento, quedará en estado de inconsciencia y no se considerará automáticamente fallecido.',
            'Si las organizaciones delictuales consiguen imponerse, recuperar al condenado y abandonar exitosamente la zona, el procedimiento de Cadena Perpetua quedará anulado.',
            'Si la facción legal consigue completar el traslado y el ciudadano no es rescatado, se procederá con la ejecución de la condena.',
            'Todas las partes deberán respetar las normas de enfrentamientos, armamento, interpretación de heridas y demás disposiciones generales de INFINITY ROLEPLAY.'
          ]
        },
        {
          id: 'cp-5',
          num: '5',
          title: '🕶️ Nueva Identidad y Reinserción',
          paragraphs: [
            'En caso de que el rescate sea exitoso, el ciudadano liberado deberá cumplir un período obligatorio de 5 días de enfriamiento (Cooldown). Durante este período se establecen las siguientes condiciones:'
          ],
          bullets: [
            'El ciudadano deberá realizar un cambio de nombre y una modificación de apariencia facial mediante los procedimientos disponibles en la ciudad.',
            'Deberá realizar la correspondiente limpieza o actualización de sus documentos e identidad IC.',
            'No podrá participar en actividades delictuales, formar parte de enfrentamientos ilegales ni involucrarse en operaciones de organizaciones delictuales.',
            'No podrá retomar sus antiguas actividades delictuales hasta finalizar el período de enfriamiento.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Incumplimiento del Cooldown',
              paragraphs: ['El incumplimiento de estas condiciones podrá derivar en sanciones administrativas y en la revisión de la liberación obtenida.']
            }
          ]
        },
        {
          id: 'cp-6',
          num: '6',
          title: '⚖️ Consideraciones Administrativas',
          paragraphs: [
            'La Cadena Perpetua es un procedimiento excepcional y deberá contar con antecedentes suficientes que justifiquen su aplicación.',
            'La administración de INFINITY ROLEPLAY tendrá la facultad de supervisar el procedimiento y resolver cualquier controversia que surja durante su desarrollo.',
            'Ninguna facción podrá modificar unilateralmente las condiciones de esta normativa.',
            'Cualquier intento de manipular el procedimiento, obtener ventajas indebidas o utilizar vacíos legales será considerado una infracción.',
            'Las situaciones no contempladas en esta normativa serán evaluadas por la administración, tomando como referencia el reglamento general del servidor.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: [
                'Todo ciudadano es responsable de las multas y sanciones económicas que acumule durante su trayectoria en la ciudad. El desconocimiento de esta normativa no exime de su cumplimiento.',
                'INFINITY ROLEPLAY se reserva el derecho de revisar cada caso y garantizar que el procedimiento se desarrolle de manera justa, transparente y bajo las condiciones establecidas en la normativa.'
              ]
            }
          ]
        }
      ]
    }
  );
})();
