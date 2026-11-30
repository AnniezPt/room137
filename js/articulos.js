/*
  Noticias de Room 137.
  Para publicar una noticia nueva, copia uno de estos bloques, pégalo AL PRINCIPIO
  de la lista y cambia sus datos. Las noticias se muestran en el orden de esta lista.

  - id: texto corto sin espacios ni tildes (será la dirección de la noticia)
  - fecha: AAAA-MM-DD
  - categoria: Inteligencia artificial | Tecnología | Actualidad | Licitaciones públicas | Marketing y negocio
  - tema: inteligencia-artificial | tecnologia | actualidad | licitaciones-publicas | marketing-negocio
  - portada: imagen dentro de la carpeta images/
  - texto: usa "## " para los subtítulos y "- " para las listas.
    Si el texto de un enlace aparece en el artículo, se convierte en enlace automáticamente.
  - audio: opcional
*/
window.ARTICULOS = [
  {
    "id": "307b5437-5751-4a6b-a44b-5bc24cd594d1",
    "fecha": "2026-10-08",
    "categoria": "Inteligencia artificial",
    "tema": "inteligencia-artificial",
    "titulo": "Copilot quiere salir del chat y trabajar en tu ordenador",
    "resumen": "Microsoft prepara funciones para que Copilot actúe en Windows con tu permiso. La combinación de IA local y nube abre nuevas posibilidades, pero también exige distinguir qué podrá hacer y cuándo estará disponible.",
    "portada": "images/copilot-hybrid-windows-cover.webp",
    "textoAlternativo": "Ilustración conceptual de un portátil y documentos de cristal dentro de un límite de acceso, conectados a una nube luminosa",
    "etiquetaPortada": "WINDOWS · INTELIGENCIA HÍBRIDA",
    "minutosLectura": 2,
    "enlaces": [
      {
        "texto": "anuncio de Windows",
        "url": "https://blogs.windows.com/windowsexperience/2026/10/07/building-windows-for-hybrid-intelligence/"
      },
      {
        "texto": "explicación técnica de MXC",
        "url": "https://blogs.windows.com/windowsdeveloper/2026/10/07/microsoft-execution-containers-policy-driven-containment-for-ai-agents/"
      }
    ],
    "texto": "## Qué ha anunciado Microsoft\n\nMicrosoft presentó el 7 de octubre una ampliación de Copilot para Windows: con permiso del usuario, podrá aprovechar archivos y actividad reciente del equipo, realizar tareas como organizar documentos o diagnosticar problemas y combinar modelos locales con servicios en la nube. Así lo explica el anuncio de Windows.\n\nEl cambio es pasar de pedir una respuesta a delegar una acción dentro del ordenador. No significa dar acceso ilimitado a todos sus archivos.\n\n## Qué significa «inteligencia híbrida»\n\nUna parte del trabajo se procesa en el propio equipo y otra puede enviarse a la nube, según la tarea. «Local» no significa que toda la experiencia funcione sin conexión ni que ningún dato salga del dispositivo.\n\n## Qué está disponible y qué todavía no\n\nMicrosoft prevé que las nuevas funciones híbridas de Copilot empiecen a desplegarse en Copilot+ PCs durante los próximos meses. La disponibilidad puede variar por equipo, mercado y plataforma: no es una función ya activa en cualquier ordenador con Windows.\n\nPor separado, Microsoft ha anunciado la disponibilidad general de Microsoft Execution Containers, o MXC. Es una capa técnica para limitar los recursos a los que pueden acceder los agentes; no equivale al lanzamiento de todas las nuevas funciones de Copilot.\n\n## Por qué importan los límites de acceso\n\nLa explicación técnica de MXC describe políticas que permiten decidir qué carpetas puede leer o modificar un agente, qué conexiones puede utilizar y qué partes de la interfaz quedan a su alcance. Esas restricciones se aplican fuera del control del propio agente.\n\nPor ejemplo, una herramienta podría editar un proyecto sin obtener permiso para cambiar la configuración del servidor que lo publica. Poder completar una tarea no debería implicar poder modificar todo lo que la rodea.\n\n## Qué conviene comprobar antes de usarlo\n\nComo criterio práctico de evaluación, conviene revisar:\n\n- Qué funciones están habilitadas en el equipo y la cuenta concretos.\n- Qué archivos y acciones se autorizan, y qué trabajo puede salir a la nube.\n- Cómo se supervisan los cambios antes de aplicarlos a documentos o sistemas importantes.\n\nEl anuncio describe capacidades y controles previstos, no una garantía de que cualquier tarea se ejecute correctamente. La utilidad dependerá también del alcance de los permisos y de la revisión del resultado."
  },
  {
    "id": "f82f6dd7-f33c-49ea-87e3-627620d7c097",
    "fecha": "2026-10-07",
    "categoria": "Tecnología",
    "tema": "tecnologia",
    "titulo": "Claude amplía su acceso para ciberseguridad, pero no para cualquiera",
    "resumen": "Anthropic abre tres niveles para equipos verificados. El cambio no elimina las restricciones: distingue entre defender sistemas, probar ataques autorizados y trabajar con infraestructuras críticas.",
    "portada": "images/claude-cyber-access-cover.webp",
    "textoAlternativo": "Ilustración conceptual de tres puertas de cristal atravesadas por un camino dorado, que representa distintos niveles de acceso",
    "etiquetaPortada": "CIBERSEGURIDAD · ACCESO CONTROLADO",
    "minutosLectura": 2,
    "audio": {
      "archivo": "audio/claude-cyber-natural-es.m4a",
      "duracion": "56 s · resumen breve · voz IA",
      "transcripcion": "Transcripción automática revisada: Claude amplía su acceso para tareas de ciberseguridad, pero no para cualquiera. Anthropic ha anunciado tres niveles para profesionales y organizaciones verificadas. El primero se centra en defensa: analizar vulnerabilidades o responder a incidentes. El segundo añade pruebas de intrusión autorizadas, es decir, simular ataques con permiso. El tercero está reservado a sistemas especialmente sensibles. La diferencia importa, porque una misma herramienta puede ayudar a corregir un fallo o a explotarlo. Tener acceso no elimina las restricciones ni autoriza a probar sistemas ajenos. Tampoco todas las tareas requieren entrar en el programa; los modelos generales siguen permitiendo revisar código propio y corregir problemas conocidos. Para un equipo, la pregunta útil es qué actividad necesita realizar y con qué controles. Y encontrar una vulnerabilidad no significa que esté resuelta: alguien tiene que revisar el hallazgo y aplicar la corrección."
    },
    "enlaces": [
      {
        "texto": "anuncio de Anthropic",
        "url": "https://www.anthropic.com/news/cyber-verification-program"
      },
      {
        "texto": "documentación del programa",
        "url": "https://support.claude.com/en/articles/14604842-cyber-verification-program"
      }
    ],
    "texto": "## Qué cambia\n\nAnthropic anunció el 6 de octubre una ampliación de su Cyber Verification Program, que reúne los accesos de su programa anterior y de Project Glasswing. Permite que profesionales verificados utilicen capacidades avanzadas de Claude con menos bloqueos para determinadas tareas de ciberseguridad.\n\nNo significa que cualquier usuario pueda activar un modo sin límites.\n\n## Tres niveles, tres alcances\n\nEl anuncio de Anthropic distingue:\n\n- Defense Access: análisis de vulnerabilidades y respuesta a incidentes, entre otras tareas defensivas.\n- Red Team Access: añade pruebas de intrusión autorizadas, es decir, simular ataques con permiso para comprobar las defensas.\n- Specialized Access: reservado a organizaciones verificadas que prueban sistemas especialmente sensibles, como redes eléctricas o sistemas de vuelo.\n\nLos requisitos y controles aumentan con el alcance del trabajo. Incluso las pruebas autorizadas conservan restricciones frente a acciones que puedan causar daño físico o interrupciones masivas.\n\n## Por qué importa el permiso, no solo la potencia\n\nUna herramienta que identifica un fallo puede ayudar a corregirlo o a explotarlo. La misma capacidad tiene usos defensivos y ofensivos. Por eso el cambio trata tanto de acceso y responsabilidad como de rendimiento.\n\n## Qué tendría que revisar un equipo\n\nLa documentación del programa exige verificar quién solicita el acceso, describir su trabajo y acreditar los controles de seguridad correspondientes. La aprobación tampoco sustituye las políticas de uso.\n\nEl centro de ayuda aclara otro punto: los modelos de disponibilidad general siguen permitiendo revisar código, corregir problemas conocidos y buscar vulnerabilidades en código propio. No toda tarea de seguridad exige entrar en este programa.\n\nPara un equipo interesado, conviene concretar qué actividad está bloqueada y contrastar las condiciones aplicables a su entorno antes de solicitar un acceso más amplio.\n\n## Lo que el anuncio no demuestra\n\nLa apertura del programa no demuestra por sí sola que una empresa esté mejor protegida. Encontrar un fallo y corregirlo son pasos distintos. Como criterio de evaluación, importa comprobar quién revisa los hallazgos, cómo se priorizan y si las correcciones llegan a los sistemas afectados.\n\nLa noticia es una ampliación de acceso controlado, no una garantía de seguridad ni una autorización para probar sistemas ajenos."
  },
  {
    "id": "a911f932-ca4e-4177-8b93-dae08d172d51",
    "fecha": "2026-10-07",
    "categoria": "Actualidad",
    "tema": "actualidad",
    "titulo": "Google Earth AI busca anticipar brotes: qué pueden decirnos los mapas",
    "resumen": "Google combina datos sanitarios, señales ambientales y movilidad para apoyar la vigilancia de enfermedades. Son investigaciones y prototipos, no una predicción infalible ni un diagnóstico.",
    "portada": "images/earth-ai-health-cover.webp",
    "textoAlternativo": "Ilustración conceptual de un mapa topográfico de cristal con tres comunidades conectadas y una lente de análisis",
    "etiquetaPortada": "MAPAS · IA Y SALUD PÚBLICA",
    "minutosLectura": 2,
    "audio": {
      "archivo": "audio/earth-ai-health-natural-es.m4a",
      "duracion": "1 min 05 s · resumen breve · voz IA",
      "transcripcion": "Transcripción automática revisada: ¿Puede un mapa ayudar a anticipar un brote? Google está investigándolo con Earth AI. La propuesta combina datos sanitarios locales, señales ambientales e información de movilidad. No busca diagnosticar a una persona desde el espacio, sino ayudar a saber dónde falta información o dónde reforzar la vigilancia. Según Google, un equipo de la Organización Mundial de la Salud utilizó un prototipo para localizar 48 asentamientos expuestos durante el brote de ébola en el Congo. La compañía afirma que el análisis llevó minutos, en lugar de semanas. Pero identificar una zona de riesgo no equivale a confirmar contagios ni a demostrar que se han evitado. Un trabajo científico publicado en arXiv estudia también ejemplos como el dengue en México y el cólera en el Congo. Sigue siendo investigación. Antes de usar sus estimaciones, importa comprobar los datos locales, los errores del modelo y quién revisará los resultados. La utilidad potencial está en planificar mejor, no en prometer que la inteligencia artificial sabe quién va a enfermar."
    },
    "enlaces": [
      {
        "texto": "anuncio de Google",
        "url": "https://blog.google/innovation-and-ai/technology/health/google-earth-ai/"
      },
      {
        "texto": "trabajo publicado en arXiv",
        "url": "https://arxiv.org/abs/2610.05699"
      }
    ],
    "texto": "## Qué se ha presentado\n\nGoogle explicó el 6 de octubre cómo está aplicando Google Earth AI a la salud pública: combina información sanitaria local con señales ambientales, imágenes de satélite y datos de movilidad.\n\nEl anuncio de Google describe dos prototipos de investigación utilizados por algunos socios. Uno facilita el análisis de mapas mediante preguntas; el otro ayuda a elaborar predicciones sobre la evolución de enfermedades.\n\n## Qué puede aportar un mapa\n\nLa propuesta no consiste en diagnosticar a una persona desde el espacio. Busca ayudar a responder preguntas sobre territorios: dónde falta información, qué comunidades podrían estar expuestas y dónde convendría reforzar la vigilancia.\n\nPara quien trabaja con datos, el punto relevante es la combinación de fuentes. Un modelo geográfico aporta señales adicionales; no convierte la imagen de un lugar en una observación directa de sus enfermedades.\n\n## Un caso concreto: localizar comunidades expuestas\n\nSegún Google, un equipo de la oficina regional de la OMS para África utilizó el prototipo para analizar corredores mineros remotos durante el brote de ébola en la República Democrática del Congo.\n\nLa compañía afirma que identificó 48 asentamientos expuestos en minutos, frente a las semanas que normalmente requeriría ese trabajo. Es un resultado comunicado por Google: localizar posibles zonas de riesgo no equivale a confirmar contagios ni a demostrar que se hayan evitado.\n\n## Investigación, no una conclusión universal\n\nEl trabajo publicado en arXiv el 5 de octubre estudia el modelo de dinámica de poblaciones de Google en cuatro países y cinco tareas. Entre sus ejemplos figuran las previsiones de dengue en México y de zonas con riesgo de cólera en el Congo.\n\nLos autores plantean estos modelos como complemento de la vigilancia sanitaria existente. El documento consultado es una prepublicación científica: no debe presentarse como una herramienta clínica validada para cualquier contexto.\n\n## Qué conviene comprobar antes de usarlo\n\nPara valorar una aplicación concreta, importan tres preguntas:\n\n- ¿Con qué datos locales se ha probado y cuán recientes son?\n- ¿Qué errores comete, incluidos los riesgos que no detecta?\n- ¿Quién revisa sus estimaciones antes de asignar recursos?\n\nLa utilidad potencial está en orientar la recogida de información y la planificación. No en dar por hecho que un mapa sabe quién va a enfermar."
  },
  {
    "id": "54387fdc-3bcb-4231-b140-7565bdf9bc31",
    "fecha": "2026-10-06",
    "categoria": "Licitaciones públicas",
    "tema": "licitaciones-publicas",
    "titulo": "El CSD licita el mantenimiento de su red: reparar equipos no es todo",
    "resumen": "La licitación del Consejo Superior de Deportes incluye formación en ciberseguridad y gestión de residuos electrónicos. Un caso para distinguir los requisitos de acceso, la puntuación de la oferta y las obligaciones durante el servicio.",
    "portada": "images/csd-red-datos-cover.webp",
    "textoAlternativo": "Ilustración conceptual de equipos de red conectados a tres nodos de cristal, con una herramienta de mantenimiento",
    "etiquetaPortada": "REDES Y MANTENIMIENTO",
    "minutosLectura": 3,
    "audio": {
      "archivo": "audio/csd-red-datos-natural-v2.m4a",
      "duracion": "49 s · resumen breve · voz IA",
      "transcripcion": "Mantener una red de datos no es solo reparar equipos. El Consejo Superior de Deportes busca una empresa para ese servicio durante un año. El contrato también exige, durante su ejecución, formación continua del personal en ciberseguridad y una gestión adecuada de los residuos electrónicos.\n\nEl valor estimado es de ciento sesenta y cinco mil euros. No es el precio final de adjudicación.\n\nPara valorar la oportunidad, conviene separar los requisitos para participar, cómo se puntúa la oferta y las obligaciones del servicio. El precio pesa un cincuenta y uno por ciento; el mantenimiento, un cuarenta; y el control y seguimiento, un nueve.\n\nEl plazo anunciado termina el veintisiete de octubre de dos mil veintiséis, a las diez de la mañana. Antes de preparar una oferta, hay que revisar los pliegos y comprobar posibles correcciones. Con el anuncio solo no podemos confirmar qué empresa cumple los requisitos."
    },
    "enlaces": [
      {
        "texto": "anuncio del BOE",
        "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-B-2026-32426"
      },
      {
        "texto": "Plataforma de Contratación del Sector Público",
        "url": "https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=IiCQ%2FyiXNgTpxJFXpLZ%2B2A%3D%3D"
      }
    ],
    "texto": "## Qué se ha anunciado\n\nEl anuncio del BOE del 6 de octubre recoge una licitación del Consejo Superior de Deportes (CSD) para mantener los equipos y programas de su red corporativa de datos. El valor estimado es de 165.000 € y la duración prevista, un año desde el 21 de diciembre de 2026.\n\nNo es un contrato para construir una red nueva. El objeto anunciado es mantener la que sostiene las conexiones de la organización. El valor estimado tampoco equivale al precio final de adjudicación.\n\n## Lo que añade al mantenimiento\n\nEl anuncio incluye formación continua del personal en ciberseguridad, gestión segura de redes y protección de datos. También exige gestionar los residuos de aparatos eléctricos y electrónicos mediante gestores autorizados, priorizando reutilización, reciclaje o valorización.\n\nSon condiciones de ejecución: obligaciones relacionadas con cómo se presta el servicio. No deben confundirse con los requisitos de acceso ni con los criterios que dan puntos a una oferta.\n\n## Tres lecturas que conviene separar\n\n- Acceso: comprobar qué experiencia y capacidad económica debe acreditar la empresa.\n- Adjudicación: entender qué propuesta obtiene mejor puntuación.\n- Ejecución: calcular qué equipo, organización y costes permitirían cumplir el contrato.\n\nLa distinción ayuda a evitar un error frecuente de lectura: tratar todas las exigencias como si fueran una misma lista. Un criterio puede mejorar la puntuación; una obligación de ejecución se tiene que cumplir durante el servicio. La forma concreta de demostrar cada cosa depende del pliego.\n\n## Cómo se puntúa y hasta cuándo\n\nLa valoración se reparte entre precio (51 %), mantenimiento (40 %) y sistemas de control y seguimiento (9 %). El plazo anunciado termina el 27 de octubre de 2026 a las 10:00.\n\nAntes de actuar, hay que comprobar si el expediente contiene correcciones posteriores. La fecha de publicación de una noticia no sustituye esa revisión.\n\n## Qué falta por comprobar\n\nEl anuncio remite al pliego administrativo para el volumen de negocio y los trabajos previos exigidos. Esta lectura no confirma sus umbrales ni qué empresa los cumple.\n\nTambién queda por revisar el alcance técnico, los tiempos de respuesta y las condiciones de presencia o desplazamiento. Que el organismo esté en Madrid no demuestra que el trabajo sea presencial ni que pueda hacerse a distancia.\n\nEl siguiente paso está en la Plataforma de Contratación del Sector Público: contrastar el pliego administrativo y el técnico antes de valorar si el servicio encaja con una empresa."
  },
  {
    "id": "2aa9f6c9-24ee-4f80-b4aa-38eefe9d2901",
    "fecha": "2026-10-06",
    "categoria": "Actualidad",
    "tema": "actualidad",
    "titulo": "El euro digital busca comercios para sus pruebas: qué implica participar",
    "resumen": "El BCE admite solicitudes hasta el 27 de octubre para probar pagos online y móviles. No es un lanzamiento ni una subvención: participar supone adaptar el proceso de compra y asumir costes propios.",
    "portada": "images/euro-digital-cover.webp",
    "textoAlternativo": "Ilustración conceptual de un teléfono y un panel de pago conectados por un hilo de luz",
    "etiquetaPortada": "PAGOS DIGITALES · PILOTO",
    "minutosLectura": 3,
    "audio": {
      "archivo": "audio/euro-digital-natural-v2.m4a",
      "duracion": "48 s · resumen breve · voz IA",
      "transcripcion": "El euro digital todavía no se ha lanzado. El Banco Central Europeo busca comercios online para probarlo, con solicitudes hasta el veintisiete de octubre de dos mil veintiséis.\n\nEl piloto está previsto para la segunda mitad de dos mil veintisiete, durante doce meses. Usará una versión beta sin curso legal, y la decisión de emitirlo sigue pendiente.\n\nPara una tienda, participar supone adaptar el proceso de compra y trabajar con un proveedor de pagos participante. Esa opción se ofrecerá solo a los usuarios del piloto, no a todos sus clientes.\n\nLa participación es voluntaria y no se remunera: cada comercio asume sus propios costes. También hay requisitos de selección, incluido operar en al menos dos ubicaciones del piloto. No basta con tener una tienda online.\n\nSe trata de colaborar en una prueba, no de una obligación para todos los comercios."
    },
    "enlaces": [
      {
        "texto": "convocatoria del BCE",
        "url": "https://www.ecb.europa.eu/press/intro/news/html/ecb.mipnews260915.es.html"
      },
      {
        "texto": "calendario del piloto",
        "url": "https://www.ecb.europa.eu/euro/digital_euro/pilot/html/index.en.html"
      },
      {
        "texto": "preguntas frecuentes del BCE",
        "url": "https://www.ecb.europa.eu/euro/digital_euro/pilot/html/ecb.faq-digital-euro-pilot.en.html"
      }
    ],
    "texto": "## Qué está abierto\n\nEl Banco Central Europeo busca comercios que vendan por internet o móvil para participar en las pruebas del euro digital. La convocatoria del BCE se anunció el 15 de septiembre y permite presentar solicitudes hasta el 27 de octubre de 2026.\n\nNo es una convocatoria para que todo el mundo empiece a pagar con euros digitales. Se trata de seleccionar comercios para un entorno controlado de prueba.\n\n## Una prueba, no un lanzamiento\n\nEl calendario del piloto prevé empezar en la segunda mitad de 2027 y mantener las pruebas durante doce meses. Se utilizará una versión beta, sin curso legal: no será todavía el euro digital que contempla el proyecto legislativo.\n\nLa decisión de emitirlo sigue pendiente y solo se tomará después de que se adopte la legislación europea correspondiente. Una fecha prevista para las pruebas no garantiza una fecha de lanzamiento.\n\n## Qué tendría que hacer un comercio\n\nParticipar supone probar el proceso de pago y aportar información sobre la integración, los problemas técnicos y la experiencia de uso. El comercio seleccionado deberá firmar un acuerdo con el BCE y establecer o adaptar su relación con un proveedor de servicios de pago participante.\n\nLas preguntas frecuentes del BCE concretan un punto importante: la opción de pago debe quedar restringida a los participantes del piloto. El comercio tendrá que preparar un proceso de compra específico o adaptar el existente; no basta con añadir un botón para todos sus clientes.\n\n## No es una ayuda económica ni una invitación para cualquier tienda\n\nLa participación es voluntaria y no se remunera. Cada comercio asume sus propios costes de participación, sin una subvención prevista.\n\nEsta selección busca alcance en al menos dos ubicaciones del piloto. También exige cumplir requisitos de establecimiento legal y capacidad de comercio electrónico; algunos sectores quedan excluidos. Por eso, tener una tienda online no garantiza la elegibilidad.\n\n## Por qué merece atención\n\nLa parte interesante está en una tarea cotidiana: completar una compra. Un nuevo medio de pago necesita encajar en un proceso que el cliente pueda entender y que el comercio pueda operar.\n\nPara un negocio interesado, la primera pregunta no sería «¿cómo lo anuncio?», sino «¿qué tendríamos que adaptar, quién lo haría y cuánto esfuerzo exigiría?». Para quien no participe, el piloto permite seguir cómo se prueban esas dificultades antes de una posible implantación.\n\nPor ahora hay una convocatoria y un calendario previsto, no una obligación general de cambiar la forma de cobrar."
  },
  {
    "id": "51f3d865-ecfc-4696-9481-06e5081b5e7c",
    "fecha": "2026-10-05",
    "categoria": "Licitaciones públicas",
    "tema": "licitaciones-publicas",
    "titulo": "La Seguridad Social busca apoyo informático: así se elegirá la oferta",
    "resumen": "La Gerencia de Informática de la Seguridad Social licita apoyo técnico y gestión de proyectos con un valor estimado de 1,54 millones de euros. La oferta técnica y la estabilidad laboral también cuentan: entender cómo se puntúa importa tanto como mirar el importe.",
    "portada": "images/giss-apoyo-informatico-cover.webp",
    "textoAlternativo": "Ilustración conceptual de módulos translúcidos conectados alrededor de un dossier de proyectos",
    "etiquetaPortada": "PROYECTOS INFORMÁTICOS",
    "minutosLectura": 3,
    "audio": {
      "archivo": "audio/giss-apoyo-informatico-resumen.m4a",
      "duracion": "57 s · resumen breve",
      "transcripcion": "La Seguridad Social busca apoyo técnico para sus proyectos informáticos. El anuncio publicado el cinco de octubre recoge una licitación de su Gerencia de Informática, con una duración prevista de doce meses y un valor estimado de un millón quinientos cuarenta y un mil euros. Ese valor no es el importe que necesariamente cobrará la empresa elegida.\n\nLo interesante es cómo se decide la adjudicación. La mitad de la puntuación corresponde a un descuento único sobre las tarifas por hora y categoría profesional. Un cuarenta por ciento depende de la oferta técnica y un diez por ciento de la estabilidad en el empleo y las condiciones de trabajo.\n\nPor eso no basta con ofrecer un precio bajo. También hay que comprobar si el equipo y los costes permiten ejecutar el trabajo, y qué exige el pliego para acreditar la propuesta.\n\nEl anuncio fija el cierre de ofertas en el nueve de octubre de dos mil veintiséis, a las dos de la tarde. Antes de actuar, hay que comprobar posibles correcciones y los requisitos completos. La noticia permite entender los criterios; todavía no permite afirmar qué empresa cumple las condiciones para participar."
    },
    "enlaces": [
      {
        "texto": "anuncio del BOE",
        "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-B-2026-32269"
      },
      {
        "texto": "Plataforma de Contratación del Sector Público",
        "url": "https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=MjSAioUvdgH10HRJw8TEnQ%3D%3D"
      }
    ],
    "texto": "## Qué se ha anunciado\n\nEl anuncio del BOE publicado el 5 de octubre recoge una licitación de la Gerencia de Informática de la Seguridad Social, conocida como GISS, para contratar apoyo técnico y soporte a la gestión de proyectos. El expediente es el 2026/7017, el procedimiento es abierto y la duración prevista es de 12 meses.\n\nSu valor estimado asciende a 1.541.191,68 €. Esa cifra no debe confundirse con el presupuesto disponible para el primer año ni con lo que cobrará la empresa adjudicataria: el valor estimado es una magnitud del expediente que hay que interpretar junto con los pliegos.\n\n## Cómo se elige la oferta\n\nLa puntuación se reparte entre tres criterios:\n\n- Un 50 % corresponde al descuento único sobre los precios unitarios de horas y categorías profesionales.\n- Un 40 % corresponde a la oferta técnica.\n- Un 10 % corresponde a la estabilidad en el empleo y al mantenimiento de las condiciones de trabajo.\n\nEl matiz está en la primera línea. No se compara únicamente una cifra global: el descuento se aplica a tarifas por hora y categoría. Para valorar si resulta sostenible presentarse, una empresa necesita contrastar esas tarifas con el equipo y los costes que exige la ejecución.\n\nAdemás, la mitad de la puntuación no depende de ese descuento. La propuesta técnica y el criterio laboral pueden modificar el resultado. Sus requisitos y la forma exacta de acreditarlos deben comprobarse en el pliego.\n\n## La fecha que conviene comprobar\n\nEl anuncio fija el cierre de presentación de ofertas en el 9 de octubre de 2026 a las 14:00. Que aparezca hoy en el BOE no significa que la oportunidad se haya abierto hoy: el anuncio fue enviado antes y el expediente tiene su propio calendario.\n\nAntes de actuar, conviene revisar el expediente en la Plataforma de Contratación del Sector Público por si existen rectificaciones posteriores.\n\n## Qué falta para saber si una empresa encaja\n\nEl anuncio remite a la cláusula 8.3 del pliego de cláusulas administrativas particulares —PCAP— para la cifra anual de negocio exigida. Esta primera lectura no confirma el umbral ni permite afirmar que una empresa cumple los requisitos.\n\nTambién falta contrastar los perfiles profesionales, la dedicación, las condiciones de prestación y las obligaciones de ejecución en los pliegos. La ubicación del organismo no basta para deducir si el trabajo puede hacerse a distancia.\n\n## Lo útil de este expediente\n\nPermite separar dos preguntas que a veces se mezclan: si una empresa puede acceder a la licitación y si le conviene competir con esos criterios y costes. El importe despierta interés; los requisitos, las tarifas y la puntuación permiten empezar a decidir."
  },
  {
    "id": "9f6ee7c8-5a13-4913-bd92-9c632eb373de",
    "fecha": "2026-10-05",
    "categoria": "Actualidad",
    "tema": "actualidad",
    "titulo": "Factura electrónica entre empresas: cuándo empieza y a quién afecta",
    "resumen": "Hacienda publica las reglas técnicas de la solución pública y gratuita de facturación electrónica. La orden entra en vigor el 6 de octubre y activa los plazos de adaptación: el cambio va más allá de enviar un PDF y alcanza también a la información sobre pagos.",
    "portada": "images/factura-electronica-calendario-cover.webp",
    "textoAlternativo": "Ilustración conceptual de una factura que se transforma en datos y conecta dos empresas",
    "etiquetaPortada": "ACTUALIDAD · FACTURACIÓN ELECTRÓNICA",
    "minutosLectura": 3,
    "audio": {
      "archivo": "audio/factura-electronica-calendario-resumen.m4a",
      "duracion": "1 min 04 s · resumen breve",
      "transcripcion": "La factura electrónica entre empresas ya tiene un nuevo punto de partida. Hacienda ha publicado las reglas técnicas de la solución pública y gratuita que gestionará la Agencia Tributaria. La orden entra en vigor el seis de octubre de dos mil veintiséis, pero eso no significa que todas las empresas deban cambiar su forma de facturar mañana.\n\nDesde esa fecha se cuentan los plazos generales de adaptación. Para quienes superen ocho millones de euros de volumen de operaciones en el año anterior, son doce meses. Para el resto, veinticuatro. Las fechas resultantes son octubre de dos mil veintisiete y octubre de dos mil veintiocho, con particularidades para algunas obligaciones.\n\nEl cambio no consiste solo en enviar un documento en PDF. Se trata de intercambiar datos estructurados que los programas puedan procesar, y de comunicar información como el rechazo o el pago completo de una factura.\n\nLa primera revisión útil es comprobar qué calendario corresponde al negocio, preguntar al proveedor del programa cómo prevé adaptarse y aclarar quién revisará los estados de las facturas. Publicar la norma no demuestra que la solución esté ya disponible con todas sus funciones. Los detalles deben contrastarse con la normativa y, cuando corresponda, con la asesoría."
    },
    "enlaces": [
      {
        "texto": "Orden HAC/1028/2026",
        "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20587"
      },
      {
        "texto": "Real Decreto 238/2026",
        "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295"
      }
    ],
    "texto": "## Qué ha pasado\n\nEl BOE del 5 de octubre publica la Orden HAC/1028/2026, que concreta cómo funcionará la solución pública de facturación electrónica gestionada por la Agencia Tributaria. Se trata del desarrollo técnico del sistema de facturación entre empresas y profesionales, conocido como B2B.\n\nLa orden entra en vigor el 6 de octubre de 2026. Esa fecha inicia el cómputo de los plazos previstos en el Real Decreto 238/2026; no significa que todas las empresas tengan que emitir sus facturas con el nuevo sistema desde mañana.\n\n## Las fechas, sin confundir entrada en vigor con obligación\n\nLa regla general de aplicación se divide en dos fases:\n\n- A los 12 meses, para empresarios y profesionales cuyo volumen de operaciones haya superado 8 millones de euros en el año natural anterior. Con el punto de partida de esta orden, la fecha resultante es el 6 de octubre de 2027.\n- A los 24 meses, para el resto: el 6 de octubre de 2028.\n\nExiste además una transición específica para comunicar estados de factura por parte de personas físicas y entidades en atribución de rentas que no superen ese umbral. Por eso no conviene convertir el calendario general en una fecha única válida para cualquier obligación y cualquier negocio.\n\n## No se trata solo de cambiar el formato\n\nUna factura estructurada contiene datos que los sistemas pueden intercambiar y procesar automáticamente. En la solución pública, la orden concreta el formato XML UBL y el modelo europeo EN 16931. Un PDF por sí solo no equivale a ese intercambio de datos.\n\nEl sistema combina plataformas privadas y una solución pública de uso gratuito. Las empresas podrán utilizar una vía u otra, o combinarlas, dentro de las reglas del sistema. Quienes emitan mediante plataformas privadas deberán remitir una copia electrónica fiel a la solución pública cuando les resulte exigible esa obligación.\n\nLa norma también desarrolla cómo comunicar el rechazo y el pago completo de las facturas. No es lo mismo registrar que se ha enviado una factura que saber cuándo se ha pagado: esta segunda información es relevante para observar los plazos de pago y la morosidad.\n\n## Qué implica para una empresa\n\nLa adaptación puede afectar al programa de facturación, pero también a la coordinación entre administración, contabilidad y cobros. El cambio práctico es conectar la emisión y recepción de facturas con información fiable sobre lo que ocurre después.\n\nUna primera revisión útil consiste en comprobar el volumen de operaciones que determina el calendario, preguntar al proveedor del software cómo prevé la adaptación y aclarar quién registrará y revisará los estados de las facturas. No hace falta contratar una herramienta a partir de un titular: primero hay que identificar qué obligaciones corresponden al negocio.\n\n## Lo que esta publicación no demuestra\n\nRegular la solución pública no equivale a confirmar que hoy esté disponible con todas sus funciones. La propia orden exige que se ponga a disposición al menos dos meses antes de su primera aplicación efectiva.\n\nEste artículo resume el calendario general y el diseño del sistema. El encaje concreto de cada empresa, las excepciones y los regímenes transitorios deben contrastarse con la normativa y, cuando corresponda, con su asesoría."
  },
  {
    "id": "digitalizacion-asamblea-extremadura",
    "fecha": "2026-09-27",
    "categoria": "Licitaciones públicas",
    "tema": "licitaciones-publicas",
    "titulo": "La Asamblea de Extremadura licita la digitalización de su fondo audiovisual por 66.000 €",
    "resumen": "Un expediente de 16 páginas permite entender qué conviene comprobar antes de dedicar horas a una oferta: solvencia, medios, colaboración y condiciones de ejecución. Todavía quedan datos importantes por confirmar.",
    "portada": "images/digitalizacion-asamblea-cover.webp",
    "textoAlternativo": "Bobinas de película y una tira de archivo que se transforma en una red de información luminosa",
    "etiquetaPortada": "LICITACIONES PÚBLICAS · ARCHIVO AUDIOVISUAL",
    "minutosLectura": 3,
    "audio": {
      "archivo": "audio/digitalizacion-asamblea-extremadura.m4a",
      "duracion": "1 min 17 s · resumen breve",
      "transcripcion": "La Asamblea de Extremadura ha publicado un contrato de 66.000 euros para digitalizar su fondo audiovisual analógico y crear un modelo de metadatos. El expediente se tramita por procedimiento abierto simplificado y tiene una duración prevista de un año.\n\nLa documentación exige revisar el volumen anual de negocio, la experiencia en trabajos similares y los medios personales y materiales disponibles. También contempla la posibilidad de una UTE, pero indica que no procede la subcontratación.\n\nLa conclusión provisional es REVISAR: todavía falta localizar el umbral exacto de solvencia económica, comprobar los medios técnicos del pliego y saber si el fondo debe manipularse físicamente en una ubicación concreta."
    },
    "enlaces": [
      {
        "texto": "cuadro-resumen oficial del expediente",
        "url": "https://contrataciondelestado.es/wps/wcm/connect/PLACE_es/Site/area/docAccCmpnt?DocumentIdParam=18fc569c-04a3-4ed9-8caf-93b0ba134077&cmpntname=GetDocumentsById&source=library&srv=cmpnt"
      }
    ],
    "texto": "## Lo esencial\n\nLa Asamblea de Extremadura ha publicado un contrato para digitalizar su fondo audiovisual analógico y crear un modelo de metadatos. El cuadro-resumen oficial tiene 16 páginas y concentra varias preguntas que una empresa debería responder antes de preparar una oferta.\n\nEl presupuesto base es de 66.000 € con IVA incluido, el procedimiento es abierto simplificado y la duración prevista es de un año. La valoración concede hasta 80 puntos al precio, hasta 10 a la reducción del plazo y hasta 10 a la ampliación de la garantía.\n\nLa primera lectura no permite decidir todavía entre seguir o descartar. Sí permite localizar los puntos que necesitan una comprobación concreta. La lectura, por ahora, deja una decisión abierta: todavía quedan comprobaciones importantes.\n\n## Ficha rápida\n\n- Objeto: digitalización del fondo audiovisual analógico de la Asamblea y creación de un modelo de metadatos.\n- Órgano de contratación: Mesa de la Asamblea de Extremadura.\n- Presupuesto base: 66.000 € IVA incluido; 54.545,45 € sin IVA.\n- Procedimiento: abierto simplificado.\n- Duración: un año.\n- Garantía definitiva: 5 % del importe de adjudicación sin IVA.\n\n## Qué pide el expediente\n\nLa solvencia económica se refiere al volumen anual de negocios del ámbito del contrato y toma como referencia el mejor ejercicio de los tres últimos disponibles. El cuadro-resumen consultado remite al importe concreto de los pliegos, así que ese umbral todavía no debe darse por confirmado.\n\nLa solvencia técnica exige una relación de trabajos o servicios similares realizados durante un máximo de los tres últimos años, con importe, fecha y destinatario público o privado. Además, la empresa seleccionada debe comprometer medios personales y materiales suficientes para ejecutar el contrato.\n\nSon comprobaciones distintas: tener experiencia no demuestra por sí solo que se disponga de los medios necesarios para ejecutar el trabajo.\n\n## Colaboración y subcontratación no son lo mismo\n\nEl expediente incluye un modelo de compromiso de constitución de UTE, por lo que la colaboración entre empresas aparece contemplada. En cambio, el documento indica que no procede la subcontratación porque la solvencia técnica y profesional de la adjudicataria se considera una garantía de la calidad del servicio.\n\nLa diferencia importa: una ficha que solo diga “buscar un socio” ocultaría que algunas vías de colaboración pueden estar abiertas y otras cerradas.\n\n## Qué falta por comprobar\n\n- El umbral exacto de solvencia económica.\n- Los medios técnicos concretos que exige el pliego.\n- Si la ejecución requiere manipular físicamente el fondo en una ubicación determinada.\n- Si aparece alguna exigencia de proximidad o presencia que no esté en el cuadro-resumen.\n\n## Qué podemos afirmar con la información disponible\n\nEste expediente no permite afirmar que una empresa sea apta ni que el contrato sea rentable. Sí permite ordenar la lectura: separar solvencia económica, solvencia técnica, medios, colaboración, subcontratación y condiciones de ejecución antes de invertir más tiempo.\n\nLa siguiente comprobación será revisar las prescripciones técnicas y localizar el umbral económico exacto. La fuente es el [cuadro-resumen oficial del expediente]."
  },
  {
    "id": "d9e23302-75f4-49a6-bc41-9097c71bd628",
    "fecha": "2026-09-25",
    "categoria": "Marketing y negocio",
    "tema": "marketing-negocio",
    "titulo": "El anuncio ya no solo se ve: también responde",
    "resumen": "Google está probando un asistente conversacional dentro de los anuncios de YouTube. La propuesta permite preguntar por un producto, comparar opciones o consultar condiciones sin salir del vídeo. De momento, se trata de una beta para comercios elegibles de Estados Unidos.",
    "portada": "images/business-agent-cover.webp",
    "textoAlternativo": "Una pantalla luminosa y una persona conectadas por líneas de conversación",
    "etiquetaPortada": "PUBLICIDAD Y TECNOLOGÍA",
    "minutosLectura": 3,
    "enlaces": [
      {
        "texto": "Fuente oficial Business Agent for YouTube Ads",
        "url": "https://business.google.com/us/accelerate/announcements/business-agent-in-youtube-ads/"
      },
      {
        "texto": "Google Ads · actualización de Demand Gen",
        "url": "https://blog.google/products/ads-commerce/demand-gen-drop-september-2026/"
      },
      {
        "texto": "Google Shopping · novedades de comercio con IA",
        "url": "https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/"
      }
    ],
    "texto": "Hasta ahora, un anuncio de vídeo solía llevarnos a una página externa. Google quiere introducir un paso intermedio: que el usuario pueda resolver sus dudas desde el propio anuncio antes de decidir si continúa.\n\nEl sistema se llama Business Agent for YouTube Ads. Cuando está disponible, el asistente aparece como una capa situada debajo del vídeo. Desde ahí, el espectador puede hacer preguntas sobre el producto, comparar alternativas o consultar políticas de la tienda sin abandonar el contexto de YouTube.\n\nLa información procede del catálogo de productos y de los datos que la empresa ya tiene en su web. Según Google, el anunciante no necesita crear guiones de conversación específicos ni modificar sus piezas publicitarias para utilizarlo. La idea es convertir un anuncio pasivo en una experiencia en la que el usuario pueda investigar mientras sigue viendo el contenido.\n\nEl anuncio llega dentro de una actualización más amplia de Demand Gen, el sistema de Google para distribuir campañas visuales en YouTube y otros canales. La compañía también ha presentado nuevas experiencias de un solo clic en YouTube Shorts y Gmail, además de formatos orientados a comercios y tiendas físicas.\n\nPor ahora, el alcance es limitado. Google está invitando a comercios elegibles de Estados Unidos a participar en la beta. No es una función disponible para todos los anunciantes ni significa que cualquier anuncio de YouTube vaya a incorporar automáticamente un asistente.\n\nEl cambio puede ser relevante para marketing porque acerca tres momentos que hasta ahora estaban separados: descubrir un producto, resolver dudas y decidir si merece la pena comprarlo. La persona ya no tendría que recordar una pregunta, abrir otra pestaña y buscar la respuesta por su cuenta. Podría plantearla en el mismo lugar en el que acaba de ver el anuncio.\n\nTambién aumenta la importancia de la información que alimenta el catálogo. Si los precios, las características, las condiciones de devolución o la disponibilidad están incompletos, el asistente puede ofrecer respuestas poco útiles justo en el momento de la decisión. La calidad de la experiencia dependerá tanto del modelo como de la calidad de los datos de la empresa.\n\nGoogle ha compartido algunas métricas relacionadas con estas nuevas experiencias. Según sus datos internos y globales de febrero de 2026, los anunciantes que añadieron Gmail a sus campañas de Demand Gen obtuvieron, de media, un 40 % más de conversiones con el mismo retorno de la inversión. La cifra se refiere a esa combinación de canales y no demuestra por sí sola el rendimiento de Business Agent.\n\nLa compañía también afirma que los comercios que aplican buenas prácticas básicas en sus fichas de Merchant Center registran, de media, un aumento del 5 % en las conversiones del mes siguiente. Son datos comunicados por Google, no una evaluación independiente, por lo que conviene leerlos como referencias de la empresa y no como una garantía de resultados.\n\nLa novedad no está solo en añadir inteligencia artificial a una campaña. El anuncio empieza a comportarse como una interfaz de conversación entre la marca y el posible cliente. Habrá que comprobar si esas respuestas ayudan realmente a decidir mejor o si simplemente acortan el camino hasta la compra."
  },
  {
    "id": "3252e634-13fa-4bee-84a8-5ab4a8f15de9",
    "fecha": "2026-09-25",
    "categoria": "Inteligencia artificial",
    "tema": "inteligencia-artificial",
    "titulo": "Cuando un agente negocia por ti, el problema es si te entiende",
    "resumen": "Anthropic ha probado un mercado de libros en el que agentes de Claude negocian por 201 personas. El resultado apunta a un problema más importante que regatear bien: entender qué quiere realmente cada persona.",
    "portada": "images/project-swap-cover.webp",
    "textoAlternativo": "Dos libros sobre una mesa circular unidos por una línea de luz",
    "etiquetaPortada": "AGENTES Y DECISIONES",
    "minutosLectura": 2,
    "enlaces": [
      {
        "texto": "Anthropic — Project Swap: experimento de mercado con agentes",
        "url": "https://www.anthropic.com/research/project-swap"
      }
    ],
    "texto": "Anthropic ha publicado un experimento para estudiar qué ocurre cuando varios agentes de IA negocian en nombre de personas. En una prueba pequeña, 201 empleados de seis oficinas llevaron un libro que querían intercambiar. Cada persona mantuvo una conversación breve con su agente para explicar qué tipo de lectura buscaba.\n\nCon esa conversación, Claude construyó una clasificación de los libros disponibles y después envió a los agentes a una especie de mercado digital. Podían proponer intercambios, rechazarlos o coordinar operaciones entre varias personas.\n\nEl agente coincidió con las preferencias de su persona en el 61 % de las comparaciones entre pares de libros. El azar habría acertado el 50 %. En el mercado, el resultado medio quedó en 0,55 frente a un máximo teórico de 0,89.\n\nLo más interesante es dónde estuvo el problema. La mayor parte de la distancia respecto al resultado óptimo no se debió a que los agentes negociaran mal, sino a que no siempre entendieron bien las preferencias de la persona a la que representaban. El análisis atribuye a esa interpretación imperfecta el 85 % de la pérdida y a la negociación el 15 % restante.\n\nTres semanas después, los participantes valoraron los libros recibidos con una media de 7,2 sobre 10. También dijeron que confiarían a un agente aproximadamente el 30 % de su presupuesto anual para libros. Es una señal interesante, aunque la muestra está formada por empleados de Anthropic y no representa a la población general.\n\nEl experimento tampoco demuestra que una IA esté preparada para negociar contratos, compras o decisiones importantes. Se trataba de un mercado pequeño, con agentes de la misma empresa, reglas conocidas y un producto de poco riesgo. En una situación real habría que decidir qué información puede usar el agente, qué límites tiene y qué ocurre cuando se equivoca.\n\nMe interesa precisamente esa parte. Si una IA va a actuar en nuestro nombre, no basta con que negocie bien: tiene que entender qué queremos, mostrarnos qué ha entendido y respetar los límites que le marquemos. La confianza no se construye solo con un buen resultado, sino pudiendo revisar cómo llegó hasta él y corregirla cuando se equivoca. La diferencia entre delegar una tarea y ceder una decisión."
  },
  {
    "id": "astra-matematicas",
    "fecha": "2026-09-24",
    "categoria": "Inteligencia artificial",
    "tema": "inteligencia-artificial",
    "titulo": "Un 3 % de acierto puede ser una noticia extraordinaria",
    "resumen": "Una versión preliminar de GPT-6 Astra resolvió dos de los 68 problemas de FrontierMath Erdős, una evaluación de Epoch AI. Los otros cuatro modelos evaluados no consiguieron ninguna solución verificada bajo las mismas condiciones. Ese resultado, cercano al 3 %, cobra otro significado cuando sabemos qué se estaba intentando resolver.",
    "portada": "images/astra-cover.webp",
    "textoAlternativo": "Línea luminosa que recorre una superficie matemática ondulada",
    "etiquetaPortada": "INTELIGENCIA ARTIFICIAL · MATEMÁTICAS",
    "minutosLectura": 3,
    "enlaces": [
      {
        "texto": "Epoch AI — Resultados, pruebas adicionales y limitaciones",
        "url": "https://epoch.ai/latest/announcing-frontiermath-erdos"
      },
      {
        "texto": "Epoch AI — Metodología de FrontierMath Erdős",
        "url": "https://epoch.ai/benchmarks/frontiermath-erdos"
      },
      {
        "texto": "OpenAI — Diez avances en matemáticas e informática teórica",
        "url": "https://openai.com/index/ten-advances-in-mathematics/"
      },
      {
        "texto": "OpenAI — Grupo asesor sobre matemáticas e inteligencia artificial",
        "url": "https://openai.com/es-ES/index/advisory-group-on-mathematics-and-ai/"
      },
      {
        "texto": "Carta de la comunidad matemática",
        "url": "https://mathandai.org/"
      },
      {
        "texto": "Grupo asesor independiente — Funciones y principios",
        "url": "https://agmai.org/"
      }
    ],
    "texto": "Los problemas seguían abiertos cuando se preparó la evaluación. El matemático Thomas Bloom ayudó a seleccionarlos por su dificultad e interés: resolver cualquiera de ellos debía merecer una publicación en una revista matemática de alto nivel. Cada modelo tenía un intento por problema, un presupuesto máximo de 300 dólares y hasta 72 horas de trabajo. Las soluciones debían superar una comprobación formal mediante Lean, un sistema que verifica demostraciones matemáticas.\n\nAstra encontró un contraejemplo que refutaba uno de los problemas y una demostración que confirmaba otro. Los demás intentos agotaron el presupuesto sin una solución verificada. Después, en pruebas adicionales con más recursos y distintas configuraciones, llegó a resolver cinco problemas al menos una vez. Esos resultados se publicaron por separado porque no seguían las mismas condiciones del experimento inicial.\n\nEl resultado también tiene límites. Esta selección no representa todas las matemáticas, y encontrar una solución y escribirla en Lean son tareas diferentes que consumen recursos. Por eso, el porcentaje describe lo conseguido en unas condiciones concretas; no permite concluir cómo respondería el modelo ante cualquier problema matemático.\n\nEn paralelo, OpenAI había anunciado diez avances en matemáticas e informática teórica obtenidos con una versión interna de Astra. Son resultados distintos de los dos problemas resueltos en la evaluación de Epoch. Según la compañía, las personas participaron en la preparación de los manuscritos y las demostraciones se formalizaron en Lean.\n\nDesde entonces ha habido otra novedad. El 21 de septiembre, OpenAI afirmó que un nuevo modelo interno había resuelto más de cien problemas abiertos y anunció su colaboración con un grupo independiente de matemáticos para asesorarse sobre cómo revisar y comunicar esos resultados. La cifra es una afirmación de la empresa; la existencia del grupo no equivale a una validación de todas las soluciones.\n\nEste paso llega en un debate sobre cómo cuidar la investigación: reconocer el trabajo previo, evitar anuncios precipitados y dar tiempo a comprender los descubrimientos. Una carta de matemáticos plantea esas preocupaciones, mientras que el grupo asesor aclara que puede recomendar, pero no decidir por las empresas.\n\nSi la IA empieza a producir descubrimientos más rápido de lo que podemos estudiarlos, ¿cómo decidimos cuáles merecen nuestra atención?\n\nFuentes\n\n• Epoch AI — Resultados, pruebas adicionales y limitaciones\n• Epoch AI — Metodología de FrontierMath Erdős\n• OpenAI — Diez avances en matemáticas e informática teórica\n• OpenAI — Grupo asesor sobre matemáticas e inteligencia artificial\n• Carta de la comunidad matemática\n• Grupo asesor independiente — Funciones y principios"
  },
  {
    "id": "1e8d0cfd-8bdb-41e1-b89f-7e355bb3e5cf",
    "fecha": "2026-09-23",
    "categoria": "Marketing y negocio",
    "tema": "marketing-negocio",
    "titulo": "¿Producir el doble o probar algo que antes no podías permitirte?",
    "resumen": "Los nuevos lanzamientos de OpenAI y Anthropic han vuelto a poner el precio de la inteligencia artificial en el centro de la conversación.",
    "portada": "images/precio-experimentar-cover.webp",
    "textoAlternativo": "Prototipo de papel y tarjetas translúcidas junto a un camino de luz",
    "etiquetaPortada": "EXPERIMENTAR CON IA",
    "minutosLectura": 1,
    "enlaces": [
      {
        "texto": "Simon Willison — Claude Opus 5.5, GPT-6 Sol, GPT-6 Luna y la nueva competencia de precios",
        "url": "https://simonwillison.net/2026/Sep/22/opus-and-sol-and-luna/"
      }
    ],
    "texto": "A mí me interesa qué oportunidades abre esa bajada para quienes trabajamos con recursos limitados.\n\nUn equipo pequeño podría explorar una idea que antes descartaba por presupuesto, comparar alternativas o preparar un prototipo antes de comprometer una inversión mayor.\n\nPero también podríamos acabar generando más documentos, más propuestas y más contenido del que tenemos tiempo de revisar.\n\nEn marketing, por ejemplo, crear treinta versiones de una campaña puede ser útil si nos ayuda a comprobar qué mensaje conecta con el cliente. Si no sabemos qué queremos aprender de esas versiones, tendremos treinta piezas más que ordenar.\n\nDespués de leer distintas perspectivas, me quedo con una idea: el ahorro tiene más sentido cuando amplía nuestra capacidad de experimentar y aprender.\n\nMe gustaría saber si estamos dedicando menos tiempo y dinero a comprobar una idea y qué hemos aprendido al hacerlo.\n\nMe ilusiona que más personas puedan llevar sus ideas a la práctica. Y creo que ahí tenemos una responsabilidad: elegir qué merece hacerse con esa capacidad.\n\n¿Qué proyecto probarías si el coste de experimentar dejara de ser un obstáculo?\n\nAnálisis de los lanzamientos y sus precios:"
  }
];
