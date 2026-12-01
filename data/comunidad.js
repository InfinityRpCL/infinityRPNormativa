(function () {
  window.INFINITY_DATA.categories.push({
    id: 'comunidad',
    title: 'Comunidad, VIP & Administración'
  });

  window.INFINITY_DATA.sections.push(
    {
      id: 'items-vip',
      category: 'comunidad',
      emoji: '📜',
      title: 'Ítems, Props y VIP Exclusivos',
      lead: 'Protección de artículos exclusivos de donación y coleccionables dentro de INFINITY ROLEPLAY.',
      items: [
        {
          id: 'vip-1',
          num: '1',
          title: 'Prohibición de Robo de Artículos VIP',
          paragraphs: [
            'Queda estrictamente prohibido robar, quitar o sustraer ítems VIP, props, objetos exclusivos y cualquier artículo obtenido mediante donaciones de INFINITY ROLEPLAY. Estos beneficios son personales e intransferibles.'
          ]
        },
        {
          id: 'vip-2',
          num: '2',
          title: 'Coleccionables de Toy Store',
          paragraphs: [
            'Los coleccionables de Toy Store quedan estrictamente prohibidos de robar.'
          ]
        },
        {
          id: 'vip-3',
          num: '3',
          title: 'Sanciones Aplicables',
          paragraphs: [
            'El incumplimiento de esta normativa será sancionado por la administración, pudiendo aplicar sanciones desde la devolución obligatoria de los objetos hasta un baneo temporal o permanente, dependiendo de la gravedad del caso.'
          ]
        }
      ]
    },
    {
      id: 'donaciones',
      category: 'comunidad',
      emoji: '💳',
      title: 'Donaciones',
      lead: 'Términos, condiciones, entrega de beneficios y políticas de aporte voluntario a INFINITY ROLEPLAY.',
      items: [
        {
          id: 'don-1',
          num: '1',
          title: 'Disposiciones Generales',
          paragraphs: [
            'Las donaciones realizadas a INFINITY ROLEPLAY tienen como finalidad contribuir al mantenimiento, desarrollo, mejora y continuidad del servidor, así como apoyar los gastos asociados a su infraestructura y funcionamiento.',
            'Al realizar una donación, el usuario declara haber leído, comprendido y aceptado los presentes términos y condiciones, junto con las condiciones específicas informadas en el momento de la compra o donación.'
          ]
        },
        {
          id: 'don-2',
          num: '2',
          title: 'Política de No Devolución',
          paragraphs: [
            'Las donaciones realizadas a INFINITY ROLEPLAY no son reembolsables una vez completada la transacción.',
            'Antes de realizar una donación, el usuario deberá verificar cuidadosamente el monto, el método de pago y los beneficios asociados.',
            'INFINITY ROLEPLAY no garantiza devoluciones por arrepentimiento, errores atribuibles al usuario o cambios posteriores en sus preferencias.'
          ]
        },
        {
          id: 'don-3',
          num: '3',
          title: 'Aceptación de Términos y Condiciones',
          paragraphs: ['Al realizar una donación, el usuario confirma que:'],
          bullets: [
            'Ha leído y acepta la normativa de donaciones de INFINITY ROLEPLAY.',
            'Comprende que las donaciones no son reembolsables, dentro de los límites permitidos.',
            'Ha revisado los beneficios, condiciones y características del aporte antes de efectuar el pago.',
            'Acepta los términos y condiciones generales del servidor y las normas de su comunidad.',
            'Comprende que los beneficios asociados a una donación están sujetos a las condiciones informadas al momento de adquirirlos.'
          ]
        },
        {
          id: 'don-4',
          num: '4',
          title: 'Beneficios y Recompensas',
          paragraphs: [
            'Los beneficios entregados por donación son de carácter complementario y se rigen por las condiciones informadas por la administración.',
            'La administración podrá revisar, ajustar, sustituir o retirar beneficios cuando existan motivos técnicos, de equilibrio del servidor, seguridad o incumplimiento normativo, procurando informar los cambios cuando corresponda.',
            'Los beneficios no autorizan a ningún usuario a incumplir la normativa general, obtener ventajas prohibidas ni recibir un trato privilegiado frente a las reglas de convivencia y rol.'
          ]
        },
        {
          id: 'don-5',
          num: '5',
          title: 'Errores en Pagos y Entrega de Beneficios',
          paragraphs: [
            'Si un usuario realiza un pago y no recibe el beneficio correspondiente, deberá contactar a la administración mediante los canales oficiales de soporte, aportando el comprobante de la transacción y la información necesaria para verificarla.',
            'La administración revisará el caso y, si corresponde, gestionará la entrega del beneficio o una solución adecuada.',
            'La ausencia de entrega de un beneficio contratado no se considerará automáticamente una renuncia del usuario a los derechos que le correspondan.'
          ]
        },
        {
          id: 'don-6',
          num: '6',
          title: 'Pagos Fraudulentos y Contracargos',
          paragraphs: [
            'Se prohíbe presentar comprobantes falsos, utilizar medios de pago sin autorización o efectuar reclamaciones fraudulentas.',
            'Ante una incidencia de pago, INFINITY ROLEPLAY podrá revisar los antecedentes y adoptar medidas proporcionales conforme a su normativa y a la legislación aplicable.',
            'INFINITY ROLEPLAY agradece el apoyo de su comunidad y reafirma su compromiso con la transparencia, el respeto y el correcto funcionamiento del servidor.'
          ]
        }
      ]
    },
    {
      id: 'sistema-sanciones',
      category: 'comunidad',
      emoji: '⚔️',
      title: 'Sistema de Sanciones',
      lead: 'Las medidas administrativas buscan corregir conductas, proteger las escenas de rol y mantener una comunidad saludable.',
      items: [
        {
          id: 'sanc-1',
          num: '1',
          title: 'Criterios de Evaluación',
          paragraphs: [
            'El staff considera la gravedad, intención, antecedentes, impacto en otras personas y cooperación durante la revisión. Situaciones similares pueden recibir medidas distintas cuando el contexto cambia.'
          ]
        },
        {
          id: 'sanc-2',
          num: '2',
          title: 'Tipos de Medidas',
          paragraphs: [
            'Según el caso se puede aplicar advertencia, trabajo comunitario, expulsión temporal, restricción de personaje o facción, y suspensión permanente de la comunidad.'
          ]
        },
        {
          id: 'sanc-3',
          num: '3',
          title: 'Agravantes',
          paragraphs: [
            'Mentir durante una revisión, ocultar evidencia, reincidir, evadir una sanción o coordinar versiones falsas puede aumentar la medida aplicada.'
          ],
          callouts: [
            {
              type: 'danger',
              title: 'Importante',
              paragraphs: ['Usar otra cuenta para evadir una sanción puede provocar la exclusión permanente de todas las cuentas relacionadas.']
            }
          ]
        },
        {
          id: 'sanc-4',
          num: '4',
          title: 'Apelaciones',
          paragraphs: [
            'Puedes solicitar una revisión mediante el canal habilitado, presentando identificación de la sanción, explicación breve y evidencia relevante. Las apelaciones deben mantenerse respetuosas.'
          ]
        }
      ]
    },
    {
      id: 'staff-reportes',
      category: 'comunidad',
      emoji: '⚖️',
      title: 'Staff y Reportes',
      lead: 'Procedimiento recomendado para solicitar ayuda y reglas que resguardan una revisión administrativa imparcial.',
      items: [
        {
          id: 'sr-1',
          num: '1',
          title: 'Cómo crear un Reporte',
          paragraphs: [
            'Describe qué ocurrió, quiénes participaron y en qué momento. Evita mensajes repetidos y espera a que un integrante del staff tome el caso.'
          ]
        },
        {
          id: 'sr-2',
          num: '2',
          title: 'Evidencia Necesaria',
          paragraphs: [
            'Los videos deben mostrar contexto previo y posterior, incluir audio cuando sea relevante y mantenerse sin cortes que alteren la interpretación de la escena.'
          ]
        },
        {
          id: 'sr-3',
          num: '3',
          title: 'Imparcialidad del Staff',
          paragraphs: [
            'Un integrante del staff no debe resolver un reporte en el que participa directamente. La revisión debe realizarse sin interrumpir una escena activa salvo que exista un riesgo grave.'
          ]
        },
        {
          id: 'sr-4',
          num: '4',
          title: 'Conducta Administrativa',
          paragraphs: [
            'Al ejercer funciones administrativas se debe utilizar la identificación correspondiente, explicar las decisiones con claridad y proteger la información interna de reportes y usuarios.'
          ]
        }
      ]
    }
  );
})();
