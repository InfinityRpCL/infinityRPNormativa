(function () {
  window.INFINITY_DATA.categories.push({
    id: 'legal',
    title: 'Facciones Legales & Civiles'
  });

  window.INFINITY_DATA.sections.push(
    {
      id: 'normativa-policial',
      category: 'legal',
      emoji: '👮',
      title: 'Normativa Legal Policial',
      lead: 'Procedimientos, conducta, armamento y obligaciones para LSPD, SHERIFF y FIB.',
      items: [
        {
          id: 'pol-1',
          num: '1',
          title: 'Facciones y Actos Ilegales',
          paragraphs: [
            'Se consideran facciones policiales LSPD, SHERIFF y FIB. Sus integrantes no pueden realizar actos ilícitos como comprar o vender armas, vender drogas incautadas o efectuar contrabando.'
          ]
        },
        {
          id: 'pol-2',
          num: '2',
          title: 'Armamento y Artículos Institucionales',
          paragraphs: [
            'Al salir de servicio se debe guardar todo el armamento y material institucional: Pistola MK2, carabina, taser, porra, bombas lacrimógenas, linterna, evidencias y placas. Solo aplican las excepciones de robo a oficiales previstas para Joyería, Banco Central y Yate.',
            'Los oficiales no pueden desprestigiar a su institución o compañeros dentro ni fuera de servicio. Está prohibido utilizar escudos en cualquier situación.'
          ]
        },
        {
          id: 'pol-3',
          num: '3',
          title: 'Corrupción',
          paragraphs: [
            'Se considera corrupción no guardar los elementos incautados, omitir el cateo y liberar detenidos con armas o drogas, o realizar contrabando.',
            'Según la gravedad, el responsable puede recibir sanción, expulsión de facción o CK. Sus pertenencias podrán revisarse y negarse puede ocasionar el borrado de vehículos y propiedades.'
          ]
        },
        {
          id: 'pol-4',
          num: '4',
          title: 'Cárcel y Avisos por Nube',
          paragraphs: [
            'El tiempo máximo de cárcel aplicado por oficiales es de 35 minutos. No se puede utilizar el máximo arbitrariamente ni por falta de cooperación.',
            'Los comandos institucionales se reservan para avisar zonas cerradas o situaciones relacionadas con un rol. Para intervenir en guerras de bandas debe emitirse un aviso de 20 segundos; una vez que desaparezca de pantalla, los oficiales podrán intervenir y abatir a quienes continúen en el tiroteo.'
          ]
        },
        {
          id: 'pol-5',
          num: '5',
          title: 'Derechos, Código PIT y Alerta Roja',
          paragraphs: [
            'La lectura de derechos puede realizarse tanto fuera o dentro del cuartel o comisaría y, si no se entiende, serán repetidos máximo hasta 2 veces.',
            'Está prohibido realizar códigos PIT en persecuciones, y si algún bando llega a producir un choque fuerte deberá tener el Rol de Choque (RDC) correspondiente, sino será considerado VDM y será sancionado.',
            'Durante una alerta policial roja, los oficiales pueden controlar identidad e inventario; si encuentran artículos ilegales, podrán detener a la persona.'
          ]
        },
        {
          id: 'pol-6',
          num: '6',
          title: 'Códigos y Conducta',
          paragraphs: [
            'LSPD y SHERIFF deben conocer el listado básico común de códigos radiales. Existe un sistema de amonestaciones: con 3 amonestaciones, el oficial será desvinculado y vetado de facciones policiales durante 2 meses.'
          ]
        },
        {
          id: 'pol-7',
          num: '7',
          title: 'MTA y Registro de Patrullas',
          paragraphs: [
            'Es obligatorio completar el sistema MTA de registro de procedimientos disponible en el Discord de facciones. Al retirar una patrulla del garaje se debe fotografiar la patente y subirla al canal designado. Una patrulla abandonada o en mal estado será asociada a quien la utilizó y podrá generar amonestación.'
          ]
        },
        {
          id: 'pol-8',
          num: '8',
          title: 'Negociaciones y Detenidos',
          paragraphs: [
            'Las facciones policiales no pueden entregar armas como recompensa ni ofrecer más de $500.000 USD por un rol de secuestro o robo. Si una persona será enviada a cárcel, el oficial podrá retirar el contenido de su inventario, ya que el sistema lo eliminará al ingresar.'
          ]
        },
        {
          id: 'pol-9',
          num: '9',
          title: 'QRR, Horario y Disponibilidad',
          paragraphs: [
            'El código QRR o botón de pánico solo se utiliza cuando sea necesario. Las facciones pueden ayudarse entre sí.',
            'Los oficiales deben marcar entrada y salida y cumplir al menos 10 horas semanales, distribuidas durante los 7 días. Las facciones deben responder las consultas de disponibilidad mediante /anon y actualizar la cantidad de oficiales cada 30 minutos.'
          ]
        },
        {
          id: 'pol-10',
          num: '10',
          title: 'Placas Policiales',
          paragraphs: [
            'Las placas policiales no pueden ser robadas ni utilizadas por personal fuera de servicio sin autorización de altos mandos.'
          ]
        },
        {
          id: 'pol-11',
          num: '11',
          title: 'Armamento Policial (Número de Serie)',
          paragraphs: [
            'Las armas de los oficiales contarán con número de serie, esto quiere decir que habrá un control de las armas.',
            'ODs o delincuentes que se encuentren con algún arma policial con número de serie arriesgarán una investigación de máximo 15 minutos; además, los oficiales podrán enviar condena máxima permitida (35 meses).'
          ]
        },
        {
          id: 'pol-12',
          num: '12',
          title: 'Clave Robert',
          paragraphs: [
            'Se permite "CLAVE ROBERT" y se deberán realizar 3 advertencias obligatorias al conductor para que detenga su vehículo. Si continúa la fuga, se podrá autorizar la Clave Robert.',
            'Se permite disparar exclusivamente a los neumáticos para inhabilitar el vehículo y finalizar la persecución, siempre que no se ponga en riesgo desproporcionado a civiles o terceros.'
          ]
        },
        {
          id: 'pol-13',
          num: '13',
          title: 'Allanamientos',
          paragraphs: [
            'Antes de realizar un allanamiento, la facción policial deberá entregar a la Administración un documento con toda la información de la investigación de forma completa, incluyendo bitácoras y evidencias. El allanamiento solo podrá llevarse a cabo una vez que la Administración lo haya revisado y autorizado; de lo contrario, será considerado inválido.',
            'Si la organización delictual resulta derrotada, se aplicará CK colectivo a todos sus integrantes y la organización quedará oficialmente disuelta. Si la organización resulta vencedora, la investigación quedará sin efecto y la información recopilada sobre sus integrantes será eliminada.'
          ],
          callouts: [
            {
              type: 'info',
              title: 'Más información',
              paragraphs: ['El procedimiento completo está en Infiltración de Funcionarios LSPD, regla 8 (Resultado del Operativo).']
            }
          ]
        }
      ]
    },
    {
      id: 'infiltracion-lspd',
      category: 'legal',
      emoji: '♟️',
      title: 'Infiltración de Funcionarios LSPD',
      lead: 'Condiciones para que funcionarios del LSPD se infiltren en organizaciones delictuales: bitácoras, evidencias, veracidad y riesgo de CK.',
      items: [
        {
          id: 'inf-1',
          num: '1',
          title: 'Autorización de Infiltración',
          paragraphs: [
            'Se permite que funcionarios pertenecientes al LSPD se infiltren en cualquier organización delictual, independientemente de su estructura o actividad, siempre que exista un desarrollo de rol coherente y justificado.'
          ]
        },
        {
          id: 'inf-2',
          num: '2',
          title: 'Riesgo de Descubrimiento',
          paragraphs: [
            'En caso de que el infiltrado sea descubierto por los integrantes de la organización, estos tendrán la facultad de realizarle un CK (Character Kill), siempre que el descubrimiento esté debidamente respaldado por el desarrollo del rol y no por información OOC.'
          ]
        },
        {
          id: 'inf-3',
          num: '3',
          title: 'Bitácoras Obligatorias',
          paragraphs: [
            'Todo funcionario infiltrado deberá mantener una bitácora detallada y actualizada de sus actividades, interacciones y avances dentro de la organización. Esta deberá contener información clara, cronológica y verificable sobre los antecedentes obtenidos.'
          ]
        },
        {
          id: 'inf-4',
          num: '4',
          title: 'Respaldo de Información',
          paragraphs: [
            'Cada infiltración deberá contar con evidencias que respalden la información recopilada. Se aceptarán documentos PDF, registros audiovisuales, fotografías, capturas de pantalla y cualquier otro material que permita acreditar el desarrollo de la investigación.'
          ]
        },
        {
          id: 'inf-5',
          num: '5',
          title: 'Veracidad de la Información',
          paragraphs: [
            'Toda información presentada deberá ser obtenida exclusivamente mediante el desarrollo del rol. Queda estrictamente prohibido inventar antecedentes, manipular evidencias o utilizar información obtenida de manera OOC.'
          ]
        },
        {
          id: 'inf-6',
          num: '6',
          title: 'Responsabilidad del Funcionario',
          paragraphs: [
            'El funcionario infiltrado será responsable de mantener sus registros y evidencias disponibles para su revisión por parte de la Jefatura correspondiente y la Administración, cuando sea solicitado.'
          ]
        },
        {
          id: 'inf-7',
          num: '7',
          title: 'Validez de la Infiltración',
          paragraphs: [
            'Una infiltración sin bitácoras, sin evidencias suficientes o sin un desarrollo de rol coherente podrá ser considerada inválida por la Administración, pudiendo aplicarse las sanciones correspondientes.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: [
                'La infiltración implica asumir riesgos reales dentro del rol. El funcionario deberá comprender que, si su identidad es descubierta mediante medios válidos de rol, su personaje podrá enfrentar las consecuencias correspondientes, incluyendo la pérdida definitiva de su personaje (CK).'
              ]
            }
          ]
        },
        {
          id: 'inf-8',
          num: '8',
          title: 'Resultado del Operativo',
          paragraphs: [
            'Una vez concluida la investigación, el operativo final entre LSPD y la organización delictual investigada deberá cumplir los siguientes requisitos y tendrá las consecuencias indicadas según su resultado:'
          ],
          subsections: [
            {
              title: 'Requisitos previos — Autorización del allanamiento',
              paragraphs: [
                'Antes de realizar el operativo, la facción deberá entregar a la Administración un documento con toda la información de la investigación de forma completa, incluyendo las bitácoras y evidencias recopiladas.',
                'El allanamiento solo podrá llevarse a cabo una vez que la Administración lo haya revisado y autorizado. Todo operativo realizado sin esta autorización será considerado inválido.'
              ]
            },
            {
              title: 'Derrota de la organización — CK colectivo',
              paragraphs: [
                'Si la organización delictual resulta derrotada, se aplicará CK a la totalidad de sus integrantes y la organización quedará oficialmente disuelta.'
              ]
            },
            {
              title: 'Victoria de la organización — Eliminación de la investigación',
              paragraphs: [
                'Si la organización delictual resulta vencedora, la investigación quedará sin efecto y toda la información recopilada sobre sus integrantes deberá ser eliminada. LSPD no podrá utilizar dicha información en futuros procedimientos.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'civiles',
      category: 'legal',
      emoji: '👤',
      title: 'Normativa para Civiles',
      lead: 'Lineamientos para la vida cotidiana, los conflictos y la interacción con servicios y organizaciones dentro de la ciudad.',
      items: [
        {
          id: 'civ-1',
          num: '1',
          title: 'Valoración de Vida',
          paragraphs: [
            'Tu personaje debe proteger su vida y actuar con miedo razonable frente a una amenaza real. Estar en desventaja numérica o bajo encañonamiento exige priorizar la supervivencia.'
          ]
        },
        {
          id: 'civ-2',
          num: '2',
          title: 'Uso de Armas',
          paragraphs: [
            'Portar un arma no autoriza a usarla sin motivo. Toda agresión debe tener un desarrollo previo y una razón proporcional a la amenaza recibida.'
          ]
        },
        {
          id: 'civ-3',
          num: '3',
          title: 'Accidentes de Tránsito',
          paragraphs: [
            'Los choques graves deben interpretarse. Detén el vehículo, evalúa las lesiones y solicita ayuda cuando corresponda; continuar como si nada puede considerarse falta de interpretación.'
          ]
        },
        {
          id: 'civ-4',
          num: '4',
          title: 'Espacios Públicos',
          paragraphs: [
            'Barrios residenciales, comercios, hospitales y zonas concurridas tienen testigos y cámaras. Considera siempre el entorno antes de cometer una acción ilegal.'
          ]
        }
      ]
    },
    {
      id: 'trabajos-legales',
      category: 'legal',
      emoji: '🚑',
      title: 'EMS, Mecánicos y Trabajos Legales',
      lead: 'Con el objetivo de garantizar un entorno de rol equilibrado, respetuoso y justo para todos los ciudadanos de INFINITY ROLEPLAY, se establecen las normas para servicios de emergencia, mecánicos y demás trabajos legales.',
      topCallout: {
        type: 'info',
        title: 'Alcance',
        paragraphs: ['Todo usuario que desempeñe una actividad laboral legal deberá respetar esta normativa, así como las reglas generales de la ciudad.']
      },
      items: [
        {
          id: 'trab-1',
          num: '1',
          title: '🚫 Prohibición de Robos a Trabajadores Legales',
          paragraphs: [
            'Queda estrictamente prohibido robar, asaltar o secuestrar a personas que se encuentren realizando sus funciones laborales en cualquier trabajo legal del servidor.',
            'No se podrá iniciar un robo contra un ciudadano mientras esté desempeñando tareas propias de su trabajo, realizando servicios o atendiendo a otros ciudadanos.',
            'Está prohibido aprovecharse de que un trabajador se encuentre distraído, ocupado o realizando una reparación, asistencia médica o cualquier otra actividad laboral para cometer un robo.',
            'Ninguna organización delictual o ciudadano podrá utilizar los trabajos legales como objetivo para conseguir dinero, objetos o beneficios mediante robos.',
            'Esta protección se aplica independientemente de la zona en la que el trabajador esté desempeñando sus funciones.'
          ]
        },
        {
          id: 'trab-2',
          num: '2',
          title: '🚑 Normativa del Servicio EMS',
          paragraphs: [
            'Queda prohibido robar, secuestrar o agredir a un EMS mientras se encuentre realizando sus funciones de servicio.',
            'Está prohibido sustraer ambulancias, vehículos médicos, equipamiento sanitario o cualquier material perteneciente al servicio EMS.',
            'No se podrá obligar a un EMS a abandonar su labor mediante amenazas, intimidaciones o situaciones de rol forzadas.',
            'Los ciudadanos deberán respetar el trabajo del personal sanitario y permitir que realice sus intervenciones sin interferencias injustificadas.',
            'Está prohibido utilizar al personal EMS como objetivo de robos, extorsiones o secuestros para obtener beneficios económicos o materiales.'
          ]
        },
        {
          id: 'trab-3',
          num: '3',
          title: '🔧 Normativa del Servicio Mecánico',
          paragraphs: [
            'Queda estrictamente prohibido robar, secuestrar o agredir a un mecánico mientras se encuentre realizando sus funciones laborales.',
            'Está prohibido robar grúas, vehículos de servicio, herramientas, materiales o cualquier equipamiento perteneciente al trabajo mecánico.',
            'No se podrá utilizar una solicitud de reparación, remolque o asistencia mecánica como excusa para iniciar un robo o secuestro.',
            'Los ciudadanos deberán respetar las intervenciones mecánicas y no interferir injustificadamente en el desarrollo de los servicios.',
            'Está prohibido obligar a un mecánico a entregar dinero, herramientas, vehículos o materiales de trabajo mediante amenazas.'
          ]
        },
        {
          id: 'trab-4',
          num: '4',
          title: '🏢 Normativa de los Demás Trabajos Legales',
          paragraphs: [
            'Estas disposiciones se aplican a todos los trabajos legales disponibles dentro de INFINITY ROLEPLAY, incluyendo, entre otros:'
          ],
          bullets: [
            'Taxistas.',
            'Camioneros.',
            'Repartidores.',
            'Basureros.',
            'Mineros.',
            'Pescadores.',
            'Agricultores.',
            'Trabajadores de empresas y servicios públicos.',
            'Cualquier otro empleo legal habilitado en la ciudad.'
          ],
          subsections: [
            {
              title: 'Prohibiciones aplicables',
              bullets: [
                'No se podrá robar, secuestrar ni agredir a una persona mientras esté realizando sus funciones laborales.',
                'Está prohibido robar vehículos de trabajo, mercancías, herramientas, materiales o equipamiento perteneciente a estos servicios.',
                'No se podrá interceptar a trabajadores con la finalidad de quitarles los productos, ganancias o recursos obtenidos durante su jornada laboral.',
                'Está prohibido utilizar los puntos de trabajo, rutas laborales o zonas de servicio para organizar robos contra trabajadores.',
                'Los trabajos legales deberán poder desarrollarse sin interferencias delictivas destinadas a perjudicar su funcionamiento.'
              ]
            }
          ]
        },
        {
          id: 'trab-5',
          num: '5',
          title: '🚔 Protección de Vehículos y Patrullas de Servicio',
          paragraphs: [
            'Se considera una falta grave cualquier intento de robo o apropiación de vehículos destinados al funcionamiento de los trabajos legales.',
            'Queda estrictamente prohibido robar ambulancias, vehículos policiales, grúas, camiones de trabajo, taxis y cualquier otro vehículo asignado a un servicio legal.',
            'Está prohibido robar vehículos que se encuentren estacionados, en circulación o realizando servicios laborales.',
            'No se podrá secuestrar, retener ni utilizar vehículos de trabajo para cometer actividades delictivas.',
            'Está prohibido sustraer equipamiento, herramientas, materiales o pertenencias almacenadas dentro de los vehículos de servicio.',
            'Ningún ciudadano podrá utilizar vehículos pertenecientes a estos trabajos sin la correspondiente autorización.'
          ]
        },
        {
          id: 'trab-6',
          num: '6',
          title: '⚖️ Excepciones y Consideraciones',
          paragraphs: [
            'La protección de los trabajadores legales no significa que sus personajes sean inmunes a todas las situaciones de rol, sino que se establece una protección específica frente a robos, secuestros y agresiones destinadas a perjudicar sus funciones laborales.',
            'Cualquier situación excepcional deberá contar con autorización previa de la administración.',
            'No se permitirá utilizar interpretaciones forzadas de la normativa para justificar robos o abusos contra trabajadores legales.',
            'Las denuncias deberán acompañarse de pruebas suficientes para que el equipo administrativo pueda revisar cada situación.'
          ]
        },
        {
          id: 'trab-7',
          num: '7',
          title: '🔨 Sanciones por Incumplimiento',
          paragraphs: [
            'El incumplimiento de cualquiera de estas disposiciones podrá conllevar sanciones administrativas dependiendo de la gravedad de la infracción, los antecedentes del usuario y la intencionalidad de los hechos.',
            'Las sanciones podrán incluir:'
          ],
          bullets: [
            'Advertencia administrativa.',
            'Sanción temporal.',
            'Jail administrativo.',
            'Expulsión temporal del servidor.',
            'Baneo permanente en casos graves o reincidentes.'
          ],
          callouts: [
            {
              type: 'important',
              title: 'Importante',
              paragraphs: [
                'Los trabajos legales son una parte fundamental de la economía y del funcionamiento de INFINITY ROLEPLAY. Todo ciudadano debe respetar a quienes desempeñan estas funciones. Ningún trabajo legal deberá convertirse en un objetivo de robos, saqueos o abusos que impidan su correcto desarrollo.',
                'La administración de INFINITY ROLEPLAY se reserva el derecho de evaluar cada situación y aplicar la sanción correspondiente conforme a la normativa general del servidor. El desconocimiento de esta normativa no exime de su cumplimiento.'
              ]
            }
          ]
        }
      ]
    }
  );
})();
