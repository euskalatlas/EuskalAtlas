let idioma = localStorage.getItem("idioma") || "eu";

if (!["es", "eu", "en", "fr"].includes(idioma)) {
    idioma = "eu";
    localStorage.setItem("idioma", "eu");
}

const textos = {
    es: {
        provincias: "Provincias",
        categorias: "Categorías",
        bibliografia: "Bibliografía",
        escala: "Referencias",
        registros: "Registros",
        municipios: "Municipios",
        seres: "Seres mitológicos",
        restablecer: "Restablecer filtros",
        subtitulo: "Atlas digital del patrimonio cultural vasco",
        idiomasDisponibles: "Idiomas disponibles: euskera, español, inglés y francés.",
        avisoMapaAccesible: "Aquí hay un mapa interactivo. Si no desea navegar por el mapa, puede pasar directamente al listado de municipios.",
        saltarListadoMunicipios: "Saltar al resumen de resultados. Si no pulsa Enter, continuará hacia el mapa interactivo.",
        resultadosActualizados: "Resultados actualizados.",
        
        btnProvincias: "Seleccionar provincias",
        btnCategorias: "Seleccionar categorías",
        btnSeres: "Seleccionar seres mitológicos",
        btnBibliografia: "Seleccionar bibliografía",

        abrirMunicipio: "📄 Abrir ficha de municipio",
        abrirSer: "✨ Abrir ficha de ser mitológico",

        infoFiltros: "El mapa y el panel de resultados se actualizan automáticamente según los filtros seleccionados.",
        resumenResultados: "Resumen de resultados. Este resumen recoge la cantidad total de registros, el número de municipios y el número de seres mitológicos registrados. A continuación se muestra el listado de municipios con su respectiva cantidad de seres mitológicos.",
        ayudaMunicipios: "Haz clic en un municipio para verlo en detalle en el mapa. El número entre paréntesis indica los seres mitológicos documentados.",

        tituloMunicipiosConRegistros: 'Municipios con seres mitológicos',
        seresDocumentados: 'Seres mitológicos documentados',
        guriBuruz: 'Sobre el proyecto',
        guriBuruzTexto: 'Euskal Atlas es un atlas digital e interactivo dedicado a recopilar, organizar y difundir el patrimonio cultural y mitológico vasco.',
        guriBuruzTitulo: 'Acerca de Euskal Atlas',
        guriBuruzIntro: 'Euskal Atlas es un atlas digital que reúne la mitología y las danzas de Euskal Herria, pueblo a pueblo, en un mapa interactivo donde puedes explorar, filtrar y cruzar la información.',
        guriBuruzComoEmpezo: 'Cómo empezó',
        guriBuruzP1: 'Somos Haizea y Aritz. Durante varios años fuimos recopilando información sobre mitología y danzas vascas: mapas, localizaciones y referencias que aparecían dispersas en libros y estudios. Nos pareció que todo ese material ganaría mucho si, en lugar de quedarse en las páginas, se pudiera consultar de forma interactiva.',
        guriBuruzP2: 'Así nació Euskal Atlas: una herramienta para visualizar esos puntos sobre el territorio, aplicar distintos filtros e investigar nuevas preguntas. Por ejemplo, dónde se concentran determinados seres mitológicos, cómo se reparten ciertos tipos de danza o qué relaciones aparecen entre unos pueblos y otros.',
        guriBuruzTiempoLibre: 'Un proyecto hecho con tiempo libre',
        guriBuruzP3: 'Euskal Atlas es un proyecto independiente que hacemos en nuestro tiempo libre y que vamos ampliando y actualizando cada vez que podemos. Por eso es un trabajo en construcción: seguirán llegando nuevas fichas, nuevas secciones y mejoras.',
        guriBuruzFuentes: 'Fuentes',
        guriBuruzP4: 'Toda la información procede de obras bibliográficas, investigaciones y documentación especializada. Siempre que es posible, indicamos las fuentes en cada ficha para que puedas consultarlas y verificarlas.',
        guriBuruzColabora: 'Colabora con nosotros',
        guriBuruzP5: 'Si encuentras una errata, quieres aportar un dato, una variante local o una referencia, o simplemente quieres comentarnos algo, escríbenos. Cualquier aportación nos ayuda a mejorar el atlas.',
        guriBuruzCorreo: 'Correo',
        guriBuruzInstagram: 'Instagram',
        sinResultados: "⚠ Sin resultados",
        sinResultadosTexto: "No se han encontrado registros con los filtros seleccionados.",

        modalProvincias: "Provincias",
        modalCategorias: "Categorías",
        modalSeres: "Seres mitológicos",
        modalBibliografia: "Bibliografía",
        modalMunicipios: "Abrir ficha de municipio",
        modalFichaNumenes: "Seleccionar ser mitológico",

        activarContraste: "Activar alto contraste",
        desactivarContraste: "Desactivar alto contraste",
        contrasteActivado: "Alto contraste activado",
        contrasteDesactivado: "Alto contraste desactivado",
        aumentarTexto: "Aumentar tamaño del texto",
        restablecerTexto: "Restablecer tamaño del texto",
        textoGrandeActivado: "Texto grande activado",
        textoGrandeDesactivado: "Texto grande desactivado",


        seleccionarTodas: "Seleccionar todo",
        deseleccionarTodas: "Deseleccionar todo",
        aceptar: "Aceptar",

        copyright: "© 2026 Euskal Atlas. Todos los derechos reservados.",

        buscarProvincia: "Buscar...",
        buscarCategoria: "Buscar...",
        buscarSer: "Buscar...",
        buscarBibliografia: "Buscar...",
        buscarMunicipio: "Buscar municipio...",
        buscarFichaNumen: "Buscar ser mitológico...",
        volver: "← Volver",
        volverMapa: "Página de inicio",
        catFemeninas: "Figuras mitológicas femeninas",
        catMasculinas: "Figuras mitológicas masculinas",
        catZoomorfos: "Seres zoomorfos",
        catFenomenos: "Fenómenos y manifestaciones naturales",
        catOtras: "Otras entidades y motivos mitológicos",
        todasProvincias: "Todas las provincias",
        ningunaProvincia: "Ninguna provincia",
        unaProvincia: "1 provincia",
        variasProvincias: "provincias",

        todasCategorias: "Todas las categorías",
        ningunaCategoria: "Ninguna categoría",
        unaCategoria: "1 categoría",
        variasCategorias: "categorías",

        todosNumenes: "Todos los seres",
        ningunNumen: "Ningún ser",
        unNumen: "1 ser",
        variosNumenes: "seres",

        todaBibliografia: "Toda la bibliografía",
        ningunaBibliografia: "Ninguna bibliografía",
        unaBibliografia: "1 fuente",
        variasBibliografias: "fuentes",

        fichaMunicipio: "Ficha de municipio",
        fichaSer: "Ficha de ser mitológico",
        abrirMunicipio: "Abrir ficha del municipio",
        abrirSer: "Abrir ficha del ser mitológico",

        descripcionProvincias: "Elige las provincias que quieres mostrar en el mapa.",
        descripcionCategorias: "Elige las categorías que quieres mostrar en el mapa.",
        descripcionBibliografia: "Elige las referencias que quieres consultar.",
        descripcionNumenes: "Elige los seres que quieres mostrar en el mapa.",
        descripcionNumen: "Selecciona un ser mitológico para abrir su ficha completa.",
        descripcionMunicipios: "Selecciona un municipio para abrir su ficha completa.",

        footerDescripcion: "Atlas interactivo del patrimonio mitológico vasco.",

        contacto: "Contacto",

        metodologia: "Metodología",

        avisoLegal: "Aviso legal",

        privacidad: "Política de privacidad",
        
        avisoLegal: "Aviso legal",

        legalIntro:
        "Información relativa a las condiciones de uso, propiedad intelectual y protección de datos de Euskal Atlas.",

        titularWeb: "Titular del sitio web",

        titularWebTexto:
        "Euskal Atlas es un proyecto digital de investigación y divulgación dedicado al estudio, recopilación y difusión del patrimonio cultural y mitológico vasco mediante un atlas interactivo de acceso público.",

        finalidad: "Finalidad del sitio web",

        finalidadTexto:
        "El objetivo de Euskal Atlas es facilitar el acceso a información geográfica, bibliográfica y documental relacionada con la mitología vasca con fines divulgativos, educativos y de investigación. Los contenidos podrán ampliarse, actualizarse o corregirse conforme avance el proyecto.",

        propiedadIntelectual: "Propiedad intelectual",

        propiedadTexto:
        "Los textos, bases de datos, diseños, iconografía, mapas, desarrollos informáticos y demás contenidos originales de Euskal Atlas están protegidos por la legislación vigente sobre propiedad intelectual. Se permite su consulta y utilización con fines personales, educativos y de investigación, siempre que se cite adecuadamente la fuente. Queda prohibida su reproducción o utilización con fines comerciales sin autorización expresa.",

        fuentes: "Fuentes de información",

        fuentesTexto:
        "La información publicada procede de obras bibliográficas, investigaciones y documentación especializada. Siempre que es posible, las fuentes utilizadas se indican en las fichas correspondientes para facilitar su consulta y verificación.",

        responsabilidad: "Limitación de responsabilidad",

        responsabilidadTexto:
        "Euskal Atlas realiza un esfuerzo continuo para garantizar la calidad y exactitud de la información publicada. No obstante, no se garantiza la ausencia de errores u omisiones, por lo que los contenidos tienen carácter informativo y podrán modificarse o actualizarse sin previo aviso.",

        proteccionDatos: "Protección de datos",

        proteccionDatosTexto:
        "En la actualidad Euskal Atlas no solicita ni almacena datos personales de los visitantes mediante formularios de registro o contacto. Si en el futuro se incorporasen servicios que impliquen el tratamiento de datos personales, estos se gestionarán conforme al Reglamento (UE) 2016/679 (Reglamento General de Protección de Datos - RGPD) y a la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).",

        contacto: "Contacto",

        avisoLegal: "Aviso legal",
        legalIntro: "Información relativa a las condiciones de uso, propiedad intelectual, protección de datos y cookies de Euskal Atlas.",
        titularWeb: "Titulares del sitio web",
        titularWebTexto: "Euskal Atlas es un proyecto digital independiente y sin ánimo de lucro de investigación y divulgación del patrimonio cultural vasco, en particular de su mitología y sus danzas tradicionales, mediante un atlas interactivo de acceso público. El proyecto está a cargo de Haizea Martin y Aritz Martin.",
        finalidad: "Finalidad del sitio web",
        finalidadTexto: "Euskal Atlas facilita el acceso a información geográfica, bibliográfica y documental sobre la mitología y las danzas de Euskal Herria, con fines divulgativos, educativos y de investigación. Los contenidos podrán ampliarse, actualizarse o corregirse conforme avance el proyecto.",
        propiedadIntelectual: "Propiedad intelectual",
        propiedadTexto: "Los textos, bases de datos, diseños, iconografía, mapas, desarrollos informáticos y demás contenidos originales de Euskal Atlas están protegidos por la legislación vigente sobre propiedad intelectual. Se permite su consulta y utilización con fines personales, educativos y de investigación, siempre que se cite adecuadamente la fuente. Queda prohibida su reproducción o utilización con fines comerciales sin autorización expresa. Las imágenes, vídeos, grabaciones sonoras u otros materiales de terceros que se muestren en el sitio pertenecen a sus respectivos titulares y se indican con su autoría o fuente. Si eres titular de algún material y deseas que se retire o se corrija su atribución, escríbenos a euskalatlas@gmail.com y lo atenderemos lo antes posible.",
        fuentes: "Fuentes de información",
        fuentesTexto: "La información publicada procede de obras bibliográficas, investigaciones y documentación especializada. Siempre que es posible, las fuentes utilizadas se indican en las fichas correspondientes para facilitar su consulta y verificación.",
        cartografia: "Cartografía",
        cartografiaTexto: "Los mapas del sitio utilizan cartografía y datos geográficos de terceros, cuya atribución figura en el propio mapa y que están sujetos a sus respectivas condiciones de uso.",
        responsabilidad: "Limitación de responsabilidad",
        responsabilidadTexto: "Euskal Atlas realiza un esfuerzo continuo para garantizar la calidad y exactitud de la información publicada. No obstante, no se garantiza la ausencia de errores u omisiones, por lo que los contenidos tienen carácter informativo y podrán modificarse o actualizarse sin previo aviso. Agradecemos cualquier corrección o aportación que se nos haga llegar. Los enlaces a sitios web de terceros se ofrecen como referencia. Euskal Atlas no se responsabiliza de sus contenidos ni de sus políticas.",
        proteccionDatos: "Protección de datos",
        proteccionDatosTexto: "Euskal Atlas no dispone de formularios de registro ni de contacto y no solicita ni almacena datos personales de los visitantes a través del sitio web. Si nos escribes por correo electrónico o por redes sociales, trataremos los datos que nos facilites (por ejemplo, tu nombre y tu dirección de correo) únicamente para responder a tu consulta o incorporar tu aportación. No se cederán a terceros salvo obligación legal. Puedes solicitar el acceso, la rectificación o la supresión de tus datos escribiendo a euskalatlas@gmail.com. Si en el futuro se incorporasen servicios que impliquen un mayor tratamiento de datos personales, se gestionarán conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).",
        cookies: "Cookies y almacenamiento local",
cookiesTexto: "EuskalAtlas utiliza Google Analytics para obtener estadísticas generales sobre el número de visitantes y las visitas que recibe el sitio web. Google Analytics solo se activa si aceptas las cookies de analítica a través del panel de consentimiento. Si las rechazas, no se carga Google Analytics ni se envían datos a este servicio. No utilizamos estas estadísticas con fines publicitarios ni registramos las búsquedas, los municipios consultados o los filtros utilizados. El sitio también puede guardar localmente en tu navegador preferencias como el idioma o el tamaño del texto.",        contacto: "Contacto",
        contactoTexto: "Correo electrónico: euskalatlas@gmail.com",
        ultimaActualizacion: "Última actualización: 11 de diciembre de 2026",
        volver: "← Volver",
        volverMapa: "Página de inicio",

        provinciasTraducidas: {

            "Álava": "Álava",
            "Bizkaia": "Bizkaia",
            "Gipuzkoa": "Gipuzkoa",
            "Navarra": "Navarra",
            "Lapurdi": "Lapurdi",
            "Baja Navarra": "Baja Navarra",
            "Zuberoa": "Zuberoa"

        },
        mapaDistribucion: "Distribución geográfica",
        municipiosDocumentados: "Municipios con referencias documentadas.",

        imagenNumenAlt:"Ilustración de {nombre} según la tradición mitológica vasca",

        avisoActualizacionTitulo: "Proyecto en actualización continua",

        avisoActualizacionTexto:"EuskalAtlas es un proyecto en constante desarrollo. La información y las referencias documentales se amplían y revisan progresivamente. Si detectas algún error, omisión o información que deba corregirse, puedes escribirnos a euskalatlas@gmail.com.",
        noDisponiblesFiltros:"No disponibles con los filtros seleccionados actualmente",
    },

    eu: {

        avisoActualizacionTitulo: "Proiektu etengabe eguneratzen",

        avisoActualizacionTexto:"EuskalAtlas etengabe garatzen ari den proiektua da. Informazioa eta erreferentzia dokumentalak pixkanaka zabaltzen eta berrikusten dira. Akatsen, hutsuneen edo zuzendu beharreko informazioren bat antzematen baduzu, idatzi euskalatlas@gmail.com helbidera.",

        provincias: "Probintziak",
        categorias: "Kategoriak",
        bibliografia: "Bibliografia",
        escala: "Referentziak",
        registros: "Erregistroak",
        municipios: "Udalerri",
        seres: "Izaki mitologikoak",
        restablecer: "Filtroak berrezarri",
        subtitulo: "Euskal kultur ondarearen atlas digitala",
        idiomasDisponibles: "Eskuragarri dauden hizkuntzak: euskara, gaztelania, ingelesa eta frantsesa.",
        avisoMapaAccesible: "Hemen mapa interaktibo bat dago. Mapan nabigatu nahi ez baduzu, zuzenean emaitzen laburpenera joan zaitezke.",
        saltarListadoMunicipios: "Emaitzen laburpenera joan. Enter sakatzen ez baduzu, mapa interaktibora jarraituko duzu.",
        resultadosActualizados: "Emaitzak eguneratu dira.",
        
        btnProvincias: "Probintziak hautatu",
        btnCategorias: "Kategoriak hautatu",
        btnSeres: "Izaki mitologikoak hautatu",
        btnBibliografia: "Bibliografia hautatu",

        abrirMunicipio: "📄 Udalerriaren fitxa ireki",
        abrirSer: "✨ Izaki mitologikoaren fitxa ireki",

        infoFiltros: "Mapa eta emaitzen panela automatikoki eguneratzen dira hautatutako filtroen arabera.",
        resumenResultados: "Emaitzen laburpena. Laburpen honetan erregistroen kopuru osoa, udalerri kopurua eta dokumentatutako izaki mitologikoen kopurua jasotzen dira. Jarraian, udalerrien zerrenda eta bakoitzean dokumentatutako izaki mitologikoen kopurua erakusten dira.",
        ayudaMunicipios: "Aukeratu udalerri bat mapan handitzeko. Parentesi arteko zenbakiak dokumentatutako izaki mitologikoen kopurua adierazten du.",

        tituloMunicipiosConRegistros: 'Izaki mitologikoak dituzten udalerriak',
        seresDocumentados: 'Dokumentatutako izaki mitologikoak',
        guriBuruz: 'Guri buruz',
        guriBuruzTexto: 'Euskal Atlas euskal kultura- eta mitologia-ondarea bildu, antolatu eta zabaltzeko atlas digital eta interaktiboa da.',
        guriBuruzTitulo: 'Euskal Atlasi buruz',
        guriBuruzIntro: 'Euskal Atlas Euskal Herriko mitologia eta dantzak biltzen dituen atlas digitala da. Herriz herri, mapa interaktibo batean, informazioa arakatu, iragazi eta gurutzatu dezakezu.',
        guriBuruzComoEmpezo: 'Nola hasi zen',
        guriBuruzP1: 'Haizea eta Aritz gara. Hainbat urtez euskal mitologiari eta dantzei buruzko informazioa bildu dugu: mapak, kokapenak eta liburu eta ikerlanetan sakabanatuta agertzen ziren erreferentziak. Material horri guztiari etekin handiagoa aterako geniola iruditu zitzaigun, orrialdeetan geratu beharrean modu interaktiboan kontsultatu ahal izango balitz.',
        guriBuruzP2: 'Horrela sortu zen Euskal Atlas: informazio hori lurraldean kokatzeko, hainbat iragazki aplikatzeko eta galdera berriak ikertzeko tresna. Adibidez, non biltzen diren izaki mitologiko jakin batzuk, nola banatzen diren dantza mota batzuk edo zer harreman agertzen diren herrien artean.',
        guriBuruzTiempoLibre: 'Aisialdian egindako proiektua',
        guriBuruzP3: 'Euskal Atlas proiektu independentea da, gure aisialdian egiten duguna eta ahal dugun bakoitzean zabaltzen eta eguneratzen duguna. Horregatik, etengabe eraikitzen ari den lana da: fitxa, atal eta hobekuntza berriak gehituko dira.',
        guriBuruzFuentes: 'Iturriak',
        guriBuruzP4: 'Informazio guztia bibliografia-lanetatik, ikerketetatik eta dokumentazio espezializatutik dator. Ahal den guztietan, iturriak fitxa bakoitzean adierazten ditugu, kontsultatu eta egiaztatu ahal izateko.',
        guriBuruzColabora: 'Lagundu iezaguzu',
        guriBuruzP5: 'Akatsen bat aurkitzen baduzu, daturen bat, tokiko aldaeraren bat edo erreferentziaren bat gehitu nahi baduzu, edo besterik gabe zerbait esan nahi badiguzu, idatzi. Edozein ekarpen lagungarria da atlasa hobetzeko.',
        guriBuruzCorreo: 'Posta elektronikoa',
        guriBuruzInstagram: 'Instagram',
        sinResultados: "⚠ Emaitzarik ez",
        sinResultadosTexto: "Ez da erregistrorik aurkitu hautatutako filtroekin.",

        modalProvincias: "Probintziak",
        modalCategorias: "Kategoriak",
        modalSeres: "Izaki mitologikoak",
        modalBibliografia: "Bibliografia",
        modalMunicipios: "Udalerria hautatu",
        modalFichaNumenes: "Izaki mitologikoa hautatu",

        activarContraste: "Kontraste altua aktibatu",
        desactivarContraste: "Kontraste altua desaktibatu",
        contrasteActivado: "Kontraste altua aktibatuta",
        contrasteDesactivado: "Kontraste altua desaktibatuta",
        aumentarTexto: "Testuaren tamaina handitu",
        restablecerTexto: "Testuaren tamaina berrezarri",
        textoGrandeActivado: "Testuaren tamaina handiatuta",
        textoGrandeDesactivado: "Testuaren tamaina berrezarrita",

        seleccionarTodas: "Denak hautatu",
        deseleccionarTodas: "Hautapena kendu",
        aceptar: "Onartu",

        copyright: "© 2026 Euskal Atlas. Eskubide guztiak erreserbatuta.",

        buscarProvincia: "Bilatu...",
        buscarCategoria: "Bilatu...",
        buscarSer: "Bilatu...",
        buscarBibliografia: "Bilatu...",
        buscarMunicipio: "Bilatu udalerria...",
        buscarFichaNumen: "Bilatu izaki mitologikoa...",
        volver: "← Itzuli",
        volverMapa: "Hasiera-orria",
        catFemeninas: "Irudi mitologiko femeninoak",
        catMasculinas: "Irudi mitologiko maskulinoak",
        catZoomorfos: "Izaki zoomorfoak",
        catFenomenos: "Fenomeno eta agerpen naturalak",
        catOtras: "Beste izaki eta motibo mitologikoak",
        todasProvincias: "Probintzia guztiak",
        ningunaProvincia: "Probintziarik ez",
        unaProvincia: "Probintzia bakarra",
        variasProvincias: "probintzia",

        todasCategorias: "Kategoria guztiak",
        ningunaCategoria: "Kategoriarik ez",
        unaCategoria: "Kategoria bakarra",
        variasCategorias: "kategoria",

        todosNumenes: "Izaki mitologiko guztiak",
        ningunNumen: "Izakirik ez",
        unNumen: "Izaki mitologiko bakarra",
        variosNumenes: "izaki",

        todaBibliografia: "Bibliografia guztia",
        ningunaBibliografia: "Bibliografiarik ez",
        unaBibliografia: "Iturri bibliografiko bakarra",
        variasBibliografias: "Iturri bibliografiko",

        fichaMunicipio: "Udalerriaren fitxa",
        fichaSer: "Izaki mitologikoaren fitxa",
        abrirMunicipio: "Udalerriaren fitxa ireki",
        abrirSer: "Izaki mitologikoaren fitxa ireki",

        descripcionProvincias:
        "Aukeratu mapan erakutsi nahi dituzun probintziak.",

        descripcionCategorias:
        "Aukeratu mapan erakutsi nahi dituzun kategoriak.",

        descripcionBibliografia:
        "Aukeratu kontsultatu nahi dituzun erreferentziak.",

        descripcionNumenes:
        "Aukeratu mapan erakutsi nahi dituzun izakiak.",

        descripcionMunicipios:
        "Hautatu udalerri bat haren fitxa osoa irekitzeko.",

        descripcionNumen:
        "Hautatu izaki mitologiko bat haren fitxa osoa irekitzeko.",
        
        footerDescripcion: "Euskal ondare mitologikoaren atlas interaktiboa.",

        contacto: "Kontaktua",

        metodologia: "Metodologia",

        avisoLegal: "Lege oharra",

        privacidad: "Pribatutasun politika",
        
        avisoLegal: "Lege-oharra",

        legalIntro:
        "Euskal Atlasen erabilera-baldintzei, jabetza intelektualari eta datu pertsonalen babesari buruzko informazioa.",
        
        titularWebTexto:
        "Euskal Atlas ikerketa- eta dibulgazio-proiektu digitala da, eta euskal kultura-ondarea eta mitologia aztertu, bildu eta zabaltzen ditu, sarbide publikoko atlas interaktibo baten bidez.",

        finalidadTexto:
        "Euskal Atlasen helburua euskal mitologiari buruzko informazio geografikoa, bibliografikoa eta dokumentala eskuragarri jartzea da, dibulgazio-, hezkuntza- eta ikerketa-helburuekin. Edukiak etengabe eguneratu, zabaldu edo zuzendu ahal izango dira proiektuak aurrera egin ahala.",

        propiedadTexto:
        "Euskal Atlaseko testuak, datu-baseak, diseinuak, ikonografia, mapak, garapen digitalak eta gainerako jatorrizko edukiak indarrean dagoen jabetza intelektualaren araudiak babesten ditu. Eduki horiek helburu pertsonal, hezitzaile edo ikerketakoetarako erabiltzea baimentzen da, betiere iturria behar bezala aipatuz. Debekatuta dago eduki horien erreprodukzioa edo erabilera komertziala, berariazko baimenik gabe.",

        fuentesTexto:
        "Argitaratutako informazioa bibliografia espezializatuan, ikerketetan eta dokumentazio-iturrietan oinarritzen da. Ahal den guztietan, erabilitako iturriak dagokion fitxan adierazten dira, kontsulta eta egiaztapena errazteko.",

        responsabilidadTexto:
        "Euskal Atlasek etengabeko ahalegina egiten du argitaratutako informazioa zehatza eta eguneratua izan dadin. Hala ere, ezin da bermatu akatsik edo omisiorik ez dagoela; horrenbestez, edukiak informazio-izaerakoak dira eta aldez aurretik jakinarazi gabe eguneratu edo aldatu ahal izango dira.",

        proteccionDatosTexto:
        "Gaur egun Euskal Atlasek ez du bisitarien datu pertsonalik biltzen edo gordetzen erregistro edo harremanetarako formularioen bidez. Etorkizunean datu pertsonalen tratamendua eskatzen duten zerbitzuak gehitzen badira, tratamendu hori Europako Parlamentuaren eta Kontseiluaren 2016/679 (EB) Erregelamendu Orokorraren (DBEO) eta Datu Pertsonalak Babesteko eta Eskubide Digitalak Bermatzeko 3/2018 Lege Organikoaren arabera egingo da.",
        contacto: "Kontaktua",

        avisoLegal: "Lege-oharra",
        legalIntro: "Euskal Atlasen erabilera-baldintzei, jabetza intelektualari, datu-babesari eta cookieei buruzko informazioa.",
        titularWeb: "Webgunearen titularrak",
        titularWebTexto: "Euskal Atlas irabazi-asmorik gabeko proiektu digital independentea da, euskal kultura-ondarea ikertu eta ezagutarazteko sortua; bereziki, mitologia eta dantza tradizionalak, jendearentzat eskuragarri dagoen atlas interaktibo baten bidez. Haizea Martin eta Aritz Martin dira proiektuaren arduradunak.",
        finalidad: "Webgunearen xedea",
        finalidadTexto: "Euskal Atlasek Euskal Herriko mitologiari eta dantzei buruzko informazio geografikoa, bibliografikoa eta dokumentala eskaintzen du, dibulgazio-, hezkuntza- eta ikerketa-helburuekin. Proiektuak aurrera egin ahala, edukiak zabaldu, eguneratu edo zuzendu ahal izango dira.",
        propiedadIntelectual: "Jabetza intelektuala",
        propiedadTexto: "Euskal Atlaseko testuak, datu-baseak, diseinuak, ikonografia, mapak, garapen informatikoak eta gainerako jatorrizko edukiak jabetza intelektualari buruzko indarreko legeriak babesten ditu. Kontsulta eta erabilera pertsonalerako, hezkuntzarako eta ikerketarako baimentzen dira, betiere iturria behar bezala aipatuta. Berariazko baimenik gabe, debekatuta dago eduki horiek erreproduzitzea edo merkataritza-helburuekin erabiltzea. Webgunean agertzen diren hirugarrenen irudiak, bideoak, soinu-grabazioak edo bestelako materialak dagozkien titularrenak dira, eta egiletza edo iturria adierazten da. Material baten titularra bazara eta hura kentzea edo atribuzioa zuzentzea nahi baduzu, idatzi euskalatlas@gmail.com helbidera; ahalik eta lasterren erantzungo dizugu.",
        fuentes: "Informazio-iturriak",
        fuentesTexto: "Argitaratutako informazioa bibliografia-lanetatik, ikerketetatik eta dokumentazio espezializatutik dator. Ahal den guztietan, erabilitako iturriak dagozkien fitxetan adierazten dira, kontsulta eta egiaztapena errazteko.",
        cartografia: "Kartografia",
        cartografiaTexto: "Webguneko mapek hirugarrenen kartografia eta datu geografikoak erabiltzen dituzte. Atribuzioa mapan bertan agertzen da, eta datu horiek dagozkien erabilera-baldintzen mende daude.",
        responsabilidad: "Erantzukizunaren mugaketa",
        responsabilidadTexto: "Euskal Atlas etengabe saiatzen da argitaratutako informazioaren kalitatea eta zehaztasuna bermatzen. Hala ere, ezin da akatsik edo hutsunerik ez dagoela bermatu; beraz, edukiek informazio-izaera dute, eta aurrez jakinarazi gabe aldatu edo eguneratu ahal izango dira. Eskertzen ditugu jasotzen ditugun zuzenketa eta ekarpen guztiak. Hirugarrenen webguneetarako estekak erreferentzia gisa eskaintzen dira. Euskal Atlas ez da haien edukien edo politiken erantzule.",
        proteccionDatos: "Datuen babesa",
        proteccionDatosTexto: "Euskal Atlasek ez du erregistro- edo harremanetarako formulariorik, eta webgunearen bidez ez du bisitarien datu pertsonalik eskatzen edo gordetzen. Posta elektronikoz edo sare sozialen bidez idazten badiguzu, ematen dizkiguzun datuak (adibidez, zure izena eta helbide elektronikoa) zure kontsultari erantzuteko edo zure ekarpena jasotzeko soilik erabiliko ditugu. Ez zaizkie hirugarrenei lagako, legezko betebeharrik ez badago. Zure datuak eskuratzeko, zuzentzeko edo ezabatzeko eska dezakezu, euskalatlas@gmail.com helbidera idatzita. Etorkizunean datu pertsonalen tratamendu handiagoa eskatzen duten zerbitzuak gehituko balira, 2016/679 (EB) Erregelamendu Orokorraren (DBEO) eta 3/2018 Lege Organikoaren (DBLO) arabera kudeatuko lirateke.",
        cookies: "Cookieak eta tokiko biltegiratzea",
cookiesTexto: "Euskal Atlasek Google Analytics erabiltzen du webguneko bisitari eta bisita kopuruari buruzko estatistika orokorrak lortzeko. Google Analytics analitikako cookieak onartzen badituzu soilik aktibatzen da, baimen-panelaren bidez. Baztertzen badituzu, Google Analytics ez da kargatzen eta ez zaio zerbitzu horri daturik bidaltzen. Estatistika horiek ez ditugu publizitate-helburuetarako erabiltzen, eta ez ditugu bilaketak, kontsultatutako udalerriak edo erabilitako iragazkiak erregistratzen. Webguneak, gainera, zure nabigatzailean tokian-tokian gorde ditzake hizkuntza edo testuaren tamaina bezalako hobespenak.",
        contacto: "Kontaktua",
        contactoTexto: "Posta elektronikoa: euskalatlas@gmail.com",
        ultimaActualizacion: "Azken eguneraketa: 2026ko abenduaren 11",
        volver: "← Itzuli",
        volverMapa: "Hasierako orria",

        provinciasTraducidas: {

            "Álava": "Araba",
            "Bizkaia": "Bizkaia",
            "Gipuzkoa": "Gipuzkoa",
            "Navarra": "Nafarroa",
            "Lapurdi": "Lapurdi",
            "Baja Navarra": "Nafarroa Beherea",
            "Zuberoa": "Zuberoa"

        },

        mapaDistribucion: "Banaketa geografikoa",
        municipiosDocumentados: "Erreferentzia dokumentatuak dituzten udalerriak.",

        imagenNumenAlt:"{nombre} euskal mitologiaren araberako ilustrazioa",
        noDisponiblesFiltros:"Une honetan hautatutako iragazkiekin erabilgarri ez daudenak",    
    },   
    
    en: {

        provincias: "Provinces",
        categorias: "Categories",
        bibliografia: "Bibliography",
        escala: "References",
        registros: "Records",
        municipios: "Towns",
        seres: "Mythological beings",
        restablecer: "Reset filters",
        subtitulo: "Digital atlas of Basque cultural heritage",
        idiomasDisponibles: "Available languages: Basque, Spanish, English and French.",
        avisoMapaAccesible: "This is an interactive map. If you do not want to navigate it, you can go directly to the results summary.",
        saltarListadoMunicipios: "Skip to the results summary. If you do not press Enter, you can continue to the interactive map.",
        resultadosActualizados: "Results updated.",
        
        btnProvincias: "Select provinces",
        btnCategorias: "Select categories",
        btnSeres: "Select mythological beings",
        btnBibliografia: "Select bibliography",

        abrirMunicipio: "📄 Open town profile",
        abrirSer: "✨ Open mythological being profile",

        infoFiltros: "The map and results panel are automatically updated according to the selected filters.",
        resumenResultados: "Results summary. This summary shows the total number of records, the number of towns and the number of documented mythological beings. The list of towns and their respective number of documented mythological beings is shown below.",
        ayudaMunicipios: "Click on a town to view it in detail in the map. The number in parentheses indicates the documented mythological beings.",

        tituloMunicipiosConRegistros: 'Municipalities with mythological beings',
        seresDocumentados: 'Documented mythological beings',
        guriBuruz: 'About the project',
        guriBuruzTexto: 'Euskal Atlas is a digital, interactive atlas dedicated to collecting, organizing and sharing Basque cultural and mythological heritage.',
        guriBuruzTitulo: 'About Euskal Atlas',
        guriBuruzIntro: 'Euskal Atlas is a digital atlas bringing together the mythology and dances of Euskal Herria, town by town, in an interactive map where you can explore, filter and cross-reference information.',
        guriBuruzComoEmpezo: 'How it began',
        guriBuruzP1: 'We are Haizea and Aritz. Over several years, we collected information about Basque mythology and dances: maps, locations and references scattered across books and studies. We felt all this material could become much more useful if, instead of remaining on the printed page, it could be explored interactively.',
        guriBuruzP2: 'That is how Euskal Atlas came about: a tool for visualising these points across the territory, applying different filters and exploring new questions. For example, where particular mythological beings are concentrated, how certain types of dance are distributed, or what connections emerge between different towns.',
        guriBuruzTiempoLibre: 'A project made in our spare time',
        guriBuruzP3: 'Euskal Atlas is an independent project that we work on in our spare time and expand and update whenever we can. It is therefore a work in progress: new profiles, sections and improvements will continue to be added.',
        guriBuruzFuentes: 'Sources',
        guriBuruzP4: 'All the information comes from bibliographic works, research and specialised documentation. Whenever possible, we list the sources in each profile so that you can consult and verify them.',
        guriBuruzColabora: 'Contribute',
        guriBuruzP5: 'If you spot a typo, would like to contribute information, a local variation or a reference, or simply want to get in touch, write to us. Every contribution helps us improve the atlas.',
        guriBuruzCorreo: 'Email',
        guriBuruzInstagram: 'Instagram',
        sinResultados: "⚠ No results",
        sinResultadosTexto: "No records were found with the selected filters.",

        modalProvincias: "Provinces",
        modalCategorias: "Categories",
        modalSeres: "Mythological beings",
        modalBibliografia: "Bibliography",
        modalMunicipios: "Open town profile",
        modalFichaNumenes: "Select mythological being",

        activarContraste: "Activate high contrast",
        desactivarContraste: "Deactivate high contrast",
        contrasteActivado: "High contrast activated",
        contrasteDesactivado: "High contrast deactivated",
        aumentarTexto: "Increase text size",
        restablecerTexto: "Reset text size",
        textoGrandeActivado: "Large text activated",
        textoGrandeDesactivado: "Large text deactivated",

        seleccionarTodas: "Select all",
        deseleccionarTodas: "Deselect all",
        aceptar: "Accept",

        copyright: "© 2026 Euskal Atlas. All rights reserved.",

        buscarProvincia: "Search...",
        buscarCategoria: "Search...",
        buscarSer: "Search...",
        buscarBibliografia: "Search...",
        buscarMunicipio: "Search town...",
        buscarFichaNumen: "Search mythological being...",
        volver: "← Back",
        volverMapa: "Home",

        catFemeninas: "Female mythological figures",
        catMasculinas: "Male mythological figures",
        catZoomorfos: "Zoomorphic beings",
        catFenomenos: "Natural phenomena and manifestations",
        catOtras: "Other mythological entities and motifs",

        todasProvincias: "All provinces",
        ningunaProvincia: "No province",
        unaProvincia: "1 province",
        variasProvincias: "provinces",

        todasCategorias: "All categories",
        ningunaCategoria: "No category",
        unaCategoria: "1 category",
        variasCategorias: "categories",

        todosNumenes: "All beings",
        ningunNumen: "No being",
        unNumen: "1 being",
        variosNumenes: "beings",

        todaBibliografia: "All bibliography",
        ningunaBibliografia: "No bibliography",
        unaBibliografia: "1 source",
        variasBibliografias: "sources",

        fichaMunicipio: "Town profile",
        fichaSer: "Mythological being profile",
        abrirMunicipio: "Open municipality profile",
        abrirSer: "Open mythological being profile",

        descripcionProvincias: "Choose the provinces you want to show on the map.",
        descripcionCategorias: "Choose the categories you want to show on the map.",
        descripcionBibliografia: "Choose the references you want to consult.",
        descripcionNumenes: "Choose the beings you want to show on the map.",
        descripcionNumen: "Select a mythological being to open its complete profile.",
        descripcionMunicipios: "Select a town to open its complete profile.",

        footerDescripcion: "Interactive atlas of Basque mythological heritage.",

        contacto: "Contact",
        metodologia: "Methodology",
        avisoLegal: "Legal notice",
        privacidad: "Privacy policy",

        legalIntro:
        "Information about the terms of use, intellectual property and data protection of Euskal Atlas.",

        titularWeb: "Website owner",

        titularWebTexto:
        "Euskal Atlas is a digital research and outreach project dedicated to the study, collection and dissemination of Basque cultural and mythological heritage through a publicly accessible interactive atlas.",

        finalidad: "Purpose of the website",

        finalidadTexto:
        "The aim of Euskal Atlas is to provide access to geographical, bibliographic and documentary information related to Basque mythology for outreach, educational and research purposes. The contents may be expanded, updated or corrected as the project progresses.",

        propiedadIntelectual: "Intellectual property",

        propiedadTexto:
        "The texts, databases, designs, iconography, maps, software developments and other original contents of Euskal Atlas are protected by applicable intellectual property legislation. Their consultation and use for personal, educational and research purposes is permitted, provided that the source is properly cited. Reproduction or commercial use without express authorization is prohibited.",

        fuentes: "Information sources",

        fuentesTexto:
        "The published information comes from bibliographic works, research and specialized documentation. Whenever possible, the sources used are indicated in the corresponding profiles to facilitate consultation and verification.",

        responsabilidad: "Limitation of liability",

        responsabilidadTexto:
        "Euskal Atlas makes continuous efforts to ensure the quality and accuracy of the published information. However, the absence of errors or omissions cannot be guaranteed; the contents are therefore for informational purposes and may be modified or updated without prior notice.",

        proteccionDatos: "Data protection",

        proteccionDatosTexto:
        "At present, Euskal Atlas does not request or store visitors' personal data through registration or contact forms. If services involving the processing of personal data are introduced in the future, they will be managed in accordance with Regulation (EU) 2016/679 (General Data Protection Regulation - GDPR) and Organic Law 3/2018 on the Protection of Personal Data and Guarantee of Digital Rights.",

        avisoLegal: "Legal notice",
        legalIntro: "Information about the terms of use, intellectual property, data protection and cookies of Euskal Atlas.",
        titularWeb: "Website owners",
        titularWebTexto: "Euskal Atlas is an independent, non-profit digital project dedicated to researching and sharing Basque cultural heritage, particularly its mythology and traditional dances, through a publicly accessible interactive atlas. The project is run by Haizea Martin and Aritz Martin.",
        finalidad: "Purpose of the website",
        finalidadTexto: "Euskal Atlas provides access to geographical, bibliographic and documentary information about the mythology and dances of Euskal Herria for outreach, educational and research purposes. Content may be expanded, updated or corrected as the project develops.",
        propiedadIntelectual: "Intellectual property",
        propiedadTexto: "The texts, databases, designs, iconography, maps, software and other original content of Euskal Atlas are protected by applicable intellectual property law. They may be consulted and used for personal, educational and research purposes, provided the source is properly cited. Reproduction or commercial use without express permission is prohibited. Images, videos, sound recordings and other third-party materials displayed on the site belong to their respective owners, whose authorship or source is indicated. If you own any material and would like it removed or its attribution corrected, contact euskalatlas@gmail.com and we will address your request as soon as possible.",
        fuentes: "Information sources",
        fuentesTexto: "Published information comes from bibliographic works, research and specialist documentation. Whenever possible, the sources used are listed in the relevant entries to facilitate consultation and verification.",
        cartografia: "Cartography",
        cartografiaTexto: "The maps on this site use third-party cartography and geographic data. Attribution is provided on the map itself, and the data are subject to their respective terms of use.",
        responsabilidad: "Limitation of liability",
        responsabilidadTexto: "Euskal Atlas makes ongoing efforts to ensure the quality and accuracy of the information published. However, it cannot guarantee that there are no errors or omissions. Content is provided for informational purposes and may be changed or updated without prior notice. We welcome any corrections or contributions. Links to third-party websites are provided for reference. Euskal Atlas is not responsible for their content or policies.",
        proteccionDatos: "Data protection",
        proteccionDatosTexto: "Euskal Atlas does not provide registration or contact forms and does not request or store visitors’ personal data through the website. If you contact us by email or through social media, we will use the information you provide (for example, your name and email address) only to respond to your enquiry or include your contribution. It will not be shared with third parties unless required by law. You may request access to, correction or deletion of your data by writing to euskalatlas@gmail.com. If services involving more extensive processing of personal data are introduced in the future, they will be managed in accordance with Regulation (EU) 2016/679 (GDPR) and Organic Law 3/2018 (LOPDGDD).",
        cookies: "Cookies and local storage",
cookiesTexto: "EuskalAtlas uses Google Analytics to obtain general statistics about the number of visitors and visits to the website. Google Analytics is activated only if you accept analytics cookies through the consent panel. If you reject them, Google Analytics is not loaded and no data is sent to this service. We do not use these statistics for advertising purposes or record searches, municipalities consulted or filters used. The website may also store preferences locally in your browser, such as your language or text size.",
        contacto: "Contact",
        contactoTexto: "Email: euskalatlas@gmail.com",
        ultimaActualizacion: "Last updated: 11 December 2026",
        volver: "← Back",
        volverMapa: "Home page",

        provinciasTraducidas: {

            "Álava": "Álava",
            "Bizkaia": "Bizkaia",
            "Gipuzkoa": "Gipuzkoa",
            "Navarra": "Navarre",
            "Lapurdi": "Lapurdi",
            "Baja Navarra": "Lower Navarre",
            "Zuberoa": "Soule"

        },

        mapaDistribucion: "Geographical distribution",
        municipiosDocumentados: "towns with documented references.",

        imagenNumenAlt:
        "Illustration of {nombre} according to Basque mythological tradition",

        avisoActualizacionTitulo:
        "Project under continuous development",

        avisoActualizacionTexto:
        "EuskalAtlas is a project in continuous development. Information and documentary references are progressively expanded and reviewed. If you detect an error, omission or information that should be corrected, you can contact us at euskalatlas@gmail.com.",
        noDisponiblesFiltros:    "Not available with the currently selected filters",
    },    
    
    fr: {

        provincias: "Provinces",
        categorias: "Catégories",
        bibliografia: "Bibliographie",
        escala: "Références",
        registros: "Enregistrements",
        municipios: "Communes",
        seres: "Êtres mythologiques",
        restablecer: "Réinitialiser les filtres",
        subtitulo: "Atlas numérique du patrimoine culturel basque",
        idiomasDisponibles: "Langues disponibles : basque, espagnol, anglais et français.",
        avisoMapaAccesible: "Voici une carte interactive. Si vous ne souhaitez pas y naviguer, vous pouvez accéder directement au résumé des résultats.",
        saltarListadoMunicipios: "Aller directement au résumé des résultats",
        resultadosActualizados: "Résultats mis à jour.",

        btnProvincias: "Sélectionner les provinces",
        btnCategorias: "Sélectionner les catégories",
        btnSeres: "Sélectionner les êtres mythologiques",
        btnBibliografia: "Sélectionner la bibliographie",

        abrirMunicipio: "📄 Ouvrir la fiche de la commune",
        abrirSer: "✨ Ouvrir la fiche de l'être mythologique",

        infoFiltros: "La carte et le panneau de résultats sont automatiquement mis à jour selon les filtres sélectionnés.",
        resumenResultados: "Résumé des résultats. Ce résumé présente le nombre total d'enregistrements, le nombre de communes et le nombre d'êtres mythologiques documentés. La liste des communes et leur nombre respectif d'êtres mythologiques documentés est présentée ci-dessous.",
        ayudaMunicipios: "Cliquez sur une commune pour la voir en détail sur la carte. Le nombre entre parenthèses indique les êtres mythologiques documentés.",

        tituloMunicipiosConRegistros: 'Communes avec des êtres mythologiques',
        seresDocumentados: 'Êtres mythologiques documentés',
        guriBuruz: 'À propos du projet',
        guriBuruzTexto: 'Euskal Atlas est un atlas numérique et interactif consacré à la collecte, à l’organisation et à la diffusion du patrimoine culturel et mythologique basque.',
        guriBuruzTitulo: 'À propos d’Euskal Atlas',
        guriBuruzIntro: 'Euskal Atlas est un atlas numérique qui rassemble la mythologie et les danses d’Euskal Herria, village par village, sur une carte interactive qui permet d’explorer, de filtrer et de croiser les informations.',
        guriBuruzComoEmpezo: 'Comment tout a commencé',
        guriBuruzP1: 'Nous sommes Haizea et Aritz. Pendant plusieurs années, nous avons rassemblé des informations sur la mythologie et les danses basques : cartes, localisations et références dispersées dans des livres et des études. Nous avons pensé que tout ce matériel serait bien plus utile s’il pouvait être consulté de manière interactive, plutôt que de rester dans les pages des ouvrages.',
        guriBuruzP2: 'C’est ainsi qu’est né Euskal Atlas : un outil permettant de visualiser ces éléments sur le territoire, d’appliquer différents filtres et d’explorer de nouvelles questions. Par exemple, où se concentrent certains êtres mythologiques, comment se répartissent certains types de danse ou quelles relations apparaissent entre les villages.',
        guriBuruzTiempoLibre: 'Un projet réalisé pendant notre temps libre',
        guriBuruzP3: 'Euskal Atlas est un projet indépendant que nous développons pendant notre temps libre et que nous enrichissons et actualisons dès que possible. C’est pourquoi il s’agit d’un travail en cours : de nouvelles fiches, sections et améliorations viendront s’ajouter.',
        guriBuruzFuentes: 'Sources',
        guriBuruzP4: 'Toutes les informations proviennent d’ouvrages bibliographiques, de recherches et de documentation spécialisée. Dans la mesure du possible, nous indiquons les sources dans chaque fiche afin que vous puissiez les consulter et les vérifier.',
        guriBuruzColabora: 'Participez',
        guriBuruzP5: 'Si vous repérez une erreur, souhaitez apporter une information, une variante locale ou une référence, ou simplement nous faire part de vos remarques, écrivez-nous. Chaque contribution nous aide à améliorer l’atlas.',
        guriBuruzCorreo: 'E-mail',
        guriBuruzInstagram: 'Instagram',
        sinResultados: "⚠ Aucun résultat",
        sinResultadosTexto: "Aucun enregistrement ne correspond aux filtres sélectionnés.",

        modalProvincias: "Provinces",
        modalCategorias: "Catégories",
        modalSeres: "Êtres mythologiques",
        modalBibliografia: "Bibliographie",
        modalMunicipios: "Ouvrir la fiche de la commune",
        modalFichaNumenes: "Sélectionner un être mythologique",

        activarContraste: "Activer le contraste élevé",
        desactivarContraste: "Désactiver le contraste élevé",
        contrasteActivado: "Contraste élevé activé",
        contrasteDesactivado: "Contraste élevé désactivé",
        aumentarTexto: "Augmenter la taille du texte",
        restablecerTexto: "Réinitialiser la taille du texte",
        textoGrandeActivado: "Testuaren tamaina handiatuta",
        textoGrandeDesactivado: "Testuaren tamaina berrezarrita",

        seleccionarTodas: "Tout sélectionner",
        deseleccionarTodas: "Tout désélectionner",
        aceptar: "Accepter",

        copyright: "© 2026 Euskal Atlas. Tous droits réservés.",

        buscarProvincia: "Rechercher...",
        buscarCategoria: "Rechercher...",
        buscarSer: "Rechercher...",
        buscarBibliografia: "Rechercher...",
        buscarMunicipio: "Rechercher une commune...",
        buscarFichaNumen: "Rechercher un être mythologique...",

        volver: "← Retour",
        volverMapa: "Accueil",

        catFemeninas: "Figures mythologiques féminines",
        catMasculinas: "Figures mythologiques masculines",
        catZoomorfos: "Êtres zoomorphes",
        catFenomenos: "Phénomènes et manifestations naturels",
        catOtras: "Autres entités et motifs mythologiques",

        todasProvincias: "Toutes les provinces",
        ningunaProvincia: "Aucune province",
        unaProvincia: "1 province",
        variasProvincias: "provinces",

        todasCategorias: "Toutes les catégories",
        ningunaCategoria: "Aucune catégorie",
        unaCategoria: "1 catégorie",
        variasCategorias: "catégories",

        todosNumenes: "Tous les êtres",
        ningunNumen: "Aucun être",
        unNumen: "1 être",
        variosNumenes: "êtres",

        todaBibliografia: "Toute la bibliographie",
        ningunaBibliografia: "Aucune bibliographie",
        unaBibliografia: "1 source",
        variasBibliografias: "sources",

        fichaMunicipio: "Fiche de la commune",
        fichaSer: "Fiche de l'être mythologique",
        abrirMunicipio: "Ouvrir la fiche de la commune",
        abrirSer: "Ouvrir la fiche de l’être mythologique",

        descripcionProvincias: "Choisissez les provinces à afficher sur la carte.",
        descripcionCategorias: "Choisissez les catégories à afficher sur la carte.",
        descripcionBibliografia: "Choisissez les références que vous souhaitez consulter.",
        descripcionNumenes: "Choisissez les êtres à afficher sur la carte.",
        descripcionNumen: "Sélectionnez un être mythologique pour ouvrir sa fiche complète.",
        descripcionMunicipios: "Sélectionnez une commune pour ouvrir sa fiche complète.",

        footerDescripcion: "Atlas interactif du patrimoine mythologique basque.",

        contacto: "Contact",
        metodologia: "Méthodologie",
        avisoLegal: "Mentions légales",
        privacidad: "Politique de confidentialité",

        legalIntro:
        "Informations relatives aux conditions d'utilisation, à la propriété intellectuelle et à la protection des données d'Euskal Atlas.",

        titularWeb: "Propriétaire du site",

        titularWebTexto:
        "Euskal Atlas est un projet numérique de recherche et de diffusion consacré à l'étude, à la collecte et à la diffusion du patrimoine culturel et mythologique basque au moyen d'un atlas interactif accessible au public.",

        finalidad: "Finalité du site",

        finalidadTexto:
        "L'objectif d'Euskal Atlas est de faciliter l'accès aux informations géographiques, bibliographiques et documentaires relatives à la mythologie basque à des fins de diffusion, d'éducation et de recherche. Les contenus pourront être complétés, mis à jour ou corrigés au fur et à mesure de l'avancement du projet.",

        propiedadIntelectual: "Propriété intellectuelle",

        propiedadTexto:
        "Les textes, bases de données, designs, éléments iconographiques, cartes, développements informatiques et autres contenus originaux d'Euskal Atlas sont protégés par la législation en vigueur sur la propriété intellectuelle. Leur consultation et leur utilisation à des fins personnelles, éducatives et de recherche sont autorisées, à condition de citer correctement la source. Toute reproduction ou utilisation commerciale sans autorisation expresse est interdite.",

        fuentes: "Sources d'information",

        fuentesTexto:
        "Les informations publiées proviennent d'ouvrages bibliographiques, de recherches et de documentation spécialisée. Dans la mesure du possible, les sources utilisées sont indiquées dans les fiches correspondantes afin de faciliter leur consultation et leur vérification.",

        responsabilidad: "Limitation de responsabilité",

        responsabilidadTexto:
        "Euskal Atlas s'efforce en permanence de garantir la qualité et l'exactitude des informations publiées. Toutefois, l'absence d'erreurs ou d'omissions ne peut être garantie ; les contenus sont donc fournis à titre informatif et peuvent être modifiés ou mis à jour sans préavis.",

        proteccionDatos: "Protection des données",

        proteccionDatosTexto:
        "Actuellement, Euskal Atlas ne demande ni ne stocke de données personnelles des visiteurs au moyen de formulaires d'inscription ou de contact. Si des services impliquant le traitement de données personnelles sont ajoutés à l'avenir, ceux-ci seront gérés conformément au règlement (UE) 2016/679 (Règlement général sur la protection des données - RGPD) et à la loi organique 3/2018 relative à la protection des données personnelles et à la garantie des droits numériques.",

        avisoLegal: "Mentions légales",
        legalIntro: "Informations relatives aux conditions d’utilisation, à la propriété intellectuelle, à la protection des données et aux cookies d’Euskal Atlas.",
        titularWeb: "Responsables du site",
        titularWebTexto: "Euskal Atlas est un projet numérique indépendant et sans but lucratif consacré à la recherche et à la diffusion du patrimoine culturel basque, notamment de sa mythologie et de ses danses traditionnelles, au moyen d’un atlas interactif accessible au public. Le projet est porté par Haizea Martin et Aritz Martin.",
        finalidad: "Objet du site",
        finalidadTexto: "Euskal Atlas facilite l’accès à des informations géographiques, bibliographiques et documentaires sur la mythologie et les danses d’Euskal Herria, à des fins de diffusion, d’éducation et de recherche. Les contenus pourront être complétés, mis à jour ou corrigés au fur et à mesure de l’évolution du projet.",
        propiedadIntelectual: "Propriété intellectuelle",
        propiedadTexto: "Les textes, bases de données, designs, éléments iconographiques, cartes, développements informatiques et autres contenus originaux d’Euskal Atlas sont protégés par la législation en vigueur sur la propriété intellectuelle. Leur consultation et leur utilisation à des fins personnelles, éducatives et de recherche sont autorisées, à condition de citer correctement la source. Toute reproduction ou utilisation commerciale sans autorisation expresse est interdite. Les images, vidéos, enregistrements sonores et autres éléments de tiers affichés sur le site appartiennent à leurs titulaires respectifs, dont l’auteur ou la source est indiqué. Si vous êtes titulaire d’un contenu et souhaitez son retrait ou la correction de son attribution, écrivez à euskalatlas@gmail.com ; nous traiterons votre demande dans les meilleurs délais.",
        fuentes: "Sources d’information",
        fuentesTexto: "Les informations publiées proviennent d’ouvrages bibliographiques, de recherches et de documentation spécialisée. Dans la mesure du possible, les sources utilisées sont indiquées dans les fiches correspondantes afin de faciliter leur consultation et leur vérification.",
        cartografia: "Cartographie",
        cartografiaTexto: "Les cartes du site utilisent des fonds cartographiques et des données géographiques de tiers. Leur attribution figure directement sur la carte et ces données sont soumises à leurs propres conditions d’utilisation.",
        responsabilidad: "Limitation de responsabilité",
        responsabilidadTexto: "Euskal Atlas s’efforce en permanence de garantir la qualité et l’exactitude des informations publiées. Toutefois, l’absence d’erreurs ou d’omissions ne peut être garantie. Les contenus sont fournis à titre informatif et peuvent être modifiés ou mis à jour sans préavis. Toute correction ou contribution est la bienvenue. Les liens vers des sites tiers sont proposés à titre de référence. Euskal Atlas n’est pas responsable de leurs contenus ni de leurs politiques.",
        proteccionDatos: "Protection des données",
        proteccionDatosTexto: "Euskal Atlas ne dispose pas de formulaires d’inscription ou de contact et ne demande ni ne stocke de données personnelles des visiteurs par l’intermédiaire du site. Si vous nous contactez par courrier électronique ou sur les réseaux sociaux, les données que vous fournissez (par exemple votre nom et votre adresse électronique) seront utilisées uniquement pour répondre à votre demande ou intégrer votre contribution. Elles ne seront pas communiquées à des tiers, sauf obligation légale. Vous pouvez demander l’accès à vos données, leur rectification ou leur suppression en écrivant à euskalatlas@gmail.com. Si des services impliquant un traitement plus important de données personnelles sont ajoutés à l’avenir, ils seront gérés conformément au règlement (UE) 2016/679 (RGPD) et à la loi organique 3/2018 (LOPDGDD).",
        cookies: "Cookies et stockage local",
cookiesTexto: "EuskalAtlas utilise Google Analytics pour obtenir des statistiques générales sur le nombre de visiteurs et de visites du site web. Google Analytics est activé uniquement si vous acceptez les cookies analytiques via le panneau de consentement. Si vous les refusez, Google Analytics n'est pas chargé et aucune donnée n'est envoyée à ce service. Nous n'utilisons pas ces statistiques à des fins publicitaires et n'enregistrons pas les recherches, les communes consultées ni les filtres utilisés. Le site peut également enregistrer localement dans votre navigateur certaines préférences, telles que la langue ou la taille du texte.",
        contacto: "Contact",
        contactoTexto: "Courrier électronique : euskalatlas@gmail.com",
        ultimaActualizacion: "Dernière mise à jour : 11 décembre 2026",
        volver: "← Retour",
        volverMapa: "Page d’accueil",

        provinciasTraducidas: {

            "Álava": "Álava",
            "Bizkaia": "Bizkaia",
            "Gipuzkoa": "Guipuscoa",
            "Navarra": "Navarre",
            "Lapurdi": "Labourd",
            "Baja Navarra": "Basse-Navarre",
            "Zuberoa": "Soule"

        },

        mapaDistribucion: "Distribution géographique",
        municipiosDocumentados: "Communes avec des références documentées.",

        imagenNumenAlt:
        "Illustration de {nombre} selon la tradition mythologique basque",

        avisoActualizacionTitulo:
        "Projet en mise à jour continue",

        avisoActualizacionTexto:
        "EuskalAtlas est un projet en développement continu. Les informations et les références documentaires sont progressivement complétées et révisées. Si vous détectez une erreur, une omission ou une information à corriger, vous pouvez nous écrire à euskalatlas@gmail.com.",
        noDisponiblesFiltros:    "Non disponibles avec les filtres actuellement sélectionnés",
    }
};
const interfaz = {

    es: {

        // Númenes
        descripcion: "Descripción",
        presencia: "Presencia geográfica",
        bibliografia: "Bibliografía",
        escala: "Referencias",

        // Tarjetas
        municipio: "Municipio",
        municipios: "Municipios",

        serMitologico: "Ser mitológico",
        seresMitologicos: "Seres mitológicos",

        fuente: "Fuente",
        fuentes: "Fuentes",

        copyright: "© 2026 Euskal Atlas. Todos los derechos reservados.",

        // Textos
        seleccionarMunicipio:
            "Selecciona cualquier municipio para acceder a su ficha completa.",

        seleccionarSer:
            "Selecciona cualquier ser mitológico para acceder a su ficha completa.",

        seresDocumentados:
            "Seres mitológicos documentados",

        // Errores
        numenNoEncontrado:
            "Ser mitológico no encontrado",

        sinReferencias:
            "Sin referencias documentadas",

        sinReferenciasTexto1:
            "Actualmente no se han documentado referencias mitológicas para este municipio en Euskal Atlas.",

        sinReferenciasTexto2:
            "Esta ficha podrá ampliarse en futuras actualizaciones a medida que se incorporen nuevas investigaciones y fuentes.",

        // Navegación
        volver: "← Volver",
        volverMapa: "Página de inicio",

        volverAria: "Volver a la página anterior",
        volverMapaAria: "Volver al mapa principal",
        verFicha: "Ver ficha completa",
        sinInformacionCategoria: "No hay información para esta categoría.",
        catFemeninas: "Figuras mitológicas femeninas",
        catMasculinas: "Figuras mitológicas masculinas",
        catZoomorfos: "Seres zoomorfos",
        catFenomenos: "Fenómenos y manifestaciones naturales",
        catOtras: "Otras entidades y motivos mitológicos",
        todasProvincias: "Todas las provincias",
        ningunaProvincia: "Ninguna provincia",
        unaProvincia: "1 provincia",
        variasProvincias: "provincias",

        todasCategorias: "Todas las categorías",
        ningunaCategoria: "Ninguna categoría",
        unaCategoria: "1 categoría",
        variasCategorias: "categorías",

        todosNumenes: "Todos los seres",
        ningunNumen: "Ningún ser",
        unNumen: "1 ser",
        variosNumenes: "seres",

        todaBibliografia: "Toda la bibliografía",
        ningunaBibliografia: "Ninguna bibliografía",
        unaBibliografia: "1 fuente",
        variasBibliografias: "fuentes",

        fichaMunicipio: "Ficha de municipio",
        fichaSer: "Ficha de ser mitológico",
        abrirMunicipio: "Abrir ficha del municipio",
        abrirSer: "Abrir ficha del ser mitológico",

        modalProvincias: "Seleccionar provincias",
        modalCategorias: "Seleccionar categorías",
        modalSeres: "Seleccionar seres mitológicos",
        modalBibliografia: "Seleccionar bibliografía",
        modalMunicipios: "Abrir ficha de municipio",
        modalFichaNumenes: "Seleccionar ser mitológico",

        mapaDistribucion: "Distribución geográfica",
        municipiosDocumentados: "Municipios con referencias documentadas.",

        mapaNumenAria:"Mapa de distribución geográfica de {nombre}. Se han documentado referencias en {cantidad} municipios. Los municipios resaltados indican las localidades donde existen referencias documentadas de este ser mitológico.",
    
        zoomMas: "Acercar",
        zoomMenos: "Alejar",
        centrarMapa: "Centrar mapa",
        leyendaMapaAria:"Escala de colores del mapa. Cuanto más oscuro es el color, mayor es el número de seres mitológicos registrados en cada municipio.",
    
        imagenNumenAlt:"Ilustración de {nombre} según la tradición mitológica vasca",
        navegacionFicha: "Navegación de la ficha"
    },

    eu: {

        // Númenes
        descripcion: "Deskribapena",
        presencia: "Presentzia geografikoa",
        bibliografia: "Bibliografia",
        escala: "Referentziak",   

        // Tarjetas
        municipio: "Udalerria",
        municipios: "Udalerri",

        serMitologico: "Izaki mitologiko",
        seresMitologicos: "Izaki mitologiko",

        fuente: "Iturri bibliografikoa",
        fuentes: "Iturri bibliografikoak",

        copyright: "© 2026 Euskal Atlas. Eskubide guztiak erreserbatuta.",

        // Textos
        seleccionarMunicipio:
        "Aukeratu udalerri bat haren fitxa osoa ikusteko.",

        seleccionarSer:
        "Aukeratu izaki mitologiko bat haren fitxa osoa ikusteko.",

        seresDocumentados:
            "Dokumentatutako izaki mitologiko",

        // Errores
        numenNoEncontrado:
            "Ez da izaki mitologikorik aurkitu",

        sinReferencias:
            "Ez dago dokumentatutako erreferentziarik",

        sinReferenciasTexto1:
            "Une honetan ez dago udalerri honetarako dokumentatutako erreferentzia mitologikorik Euskal Atlasen.",

        sinReferenciasTexto2:
            "Fitxa hau etorkizuneko eguneraketetan osatuko da, ikerketa eta iturri berriak gehitu ahala.",

        // Navegación
        volver: "← Itzuli",
        volverMapa: "Hasiera-orria",
        volverAria: "Aurreko orrialdera itzuli",
        volverMapaAria: "Mapa nagusira itzuli",
        verFicha: "Fitxa osoa ikusi",
        navegacionFicha: "Fitxaren nabigazioa",
        sinInformacionCategoria: "Ez dago informaziorik kategoria honetarako.",
        catFemeninas: "Irudi mitologiko femeninoak",
        catMasculinas: "Irudi mitologiko maskulinoak",
        catZoomorfos: "Izaki zoomorfoak",
        catFenomenos: "Fenomeno eta agerpen naturalak",
        catOtras: "Beste izaki eta motibo mitologikoak",
        todasProvincias: "Probintzia guztiak",
        ningunaProvincia: "Probintziarik ez",
        unaProvincia: "Probintzia 1",
        variasProvincias: "probintzia",

        todasCategorias: "Kategoria guztiak",
        ningunaCategoria: "Kategoriarik ez",
        unaCategoria: "Kategoria 1",
        variasCategorias: "kategoria",

        todosNumenes: "Izaki mitologiko guztiak",
        ningunNumen: "Izakirik ez",
        unNumen: "Izaki mitologiko bakarra",
        variosNumenes: "izaki",

        todaBibliografia: "Bibliografia guztia",
        ningunaBibliografia: "Bibliografiarik ez",
        unaBibliografia: "Iturri bibliografiko bakarra",
        variasBibliografias: "Iturri bibliografiko",

        fichaMunicipio: "Udalerriaren fitxa",
        fichaSer: "Izaki mitologikoaren fitxa",
        abrirMunicipio: "Udalerriaren fitxa ireki",
        abrirSer: "Izaki mitologikoaren fitxa ireki",

        modalProvincias: "Probintziak hautatu",
        modalCategorias: "Kategoriak hautatu",
        modalSeres: "Izaki mitologikoak hautatu",
        modalBibliografia: "Bibliografia hautatu",
        modalMunicipios: "Udalerria hautatu",
        modalFichaNumenes: "Izaki mitologikoa hautatu",

        mapaDistribucion: "Banaketa geografikoa",
        municipiosDocumentados: "Erreferentzia dokumentatuak dituzten udalerriak.",
        
        catFemeninas: "Irudi mitologiko femeninoak",
        catMasculinas: "Irudi mitologiko maskulinoak",
        catZoomorfos: "Izaki zoomorfoak",
        catFenomenos: "Fenomeno eta agerpen naturalak",
        catOtras: "Beste izaki eta motibo mitologikoak",
    
        mapaNumenAria:"{nombre} izaki mitologikoaren banaketa geografikoaren mapa. Erreferentziak {cantidad} udalerritan dokumentatu dira. Nabarmendutako udalerriek izaki mitologiko honen erreferentzia dokumentatuak dituzten tokiak adierazten dituzte.",
        zoomMas: "Handitu",
        zoomMenos: "Txikitu",
        centrarMapa: "Mapa erdiratu",
        leyendaMapaAria:"Maparen kolore-eskala. Kolorea zenbat eta ilunagoa izan, orduan eta izaki mitologiko gehiago dokumentatu dira udalerri horretan.",
    
        imagenNumenAlt:"{nombre} euskal mitologiaren araberako ilustrazioa"

    },    en: {

        descripcion: "Description",
        presencia: "Geographical presence",
        bibliografia: "Bibliography",
        escala: "References",

        municipio: "town",
        municipios: "towns",

        serMitologico: "Mythological being",
        seresMitologicos: "Mythological beings",

        fuente: "Source",
        fuentes: "Sources",

        copyright: "© 2026 Euskal Atlas. All rights reserved.",

        seleccionarMunicipio:
            "Select any town to access its complete profile.",

        seleccionarSer:
            "Select any mythological being to access its complete profile.",

        seresDocumentados:
            "Documented mythological beings",

        numenNoEncontrado:
            "Mythological being not found",

        sinReferencias:
            "No documented references",

        sinReferenciasTexto1:
            "There are currently no documented mythological references for this town in Euskal Atlas.",

        sinReferenciasTexto2:
            "This profile may be expanded in future updates as new research and sources are incorporated.",

        volver: "← Back",
        volverMapa: "Home",

        volverAria: "Go back to the previous page",
        volverMapaAria: "Return to the main map",
        verFicha: "View complete profile",

        navegacionFicha: "Profile navigation",

        sinInformacionCategoria:
            "There is no information for this category.",

        catFemeninas: "Female mythological figures",
        catMasculinas: "Male mythological figures",
        catZoomorfos: "Zoomorphic beings",
        catFenomenos: "Natural phenomena and manifestations",
        catOtras: "Other mythological entities and motifs",

        todasProvincias: "All provinces",
        ningunaProvincia: "No province",
        unaProvincia: "1 province",
        variasProvincias: "provinces",

        todasCategorias: "All categories",
        ningunaCategoria: "No category",
        unaCategoria: "1 category",
        variasCategorias: "categories",

        todosNumenes: "All beings",
        ningunNumen: "No being",
        unNumen: "1 being",
        variosNumenes: "beings",

        todaBibliografia: "All bibliography",
        ningunaBibliografia: "No bibliography",
        unaBibliografia: "1 source",
        variasBibliografias: "sources",

        fichaMunicipio: "town profile",
        fichaSer: "Mythological being profile",
        abrirMunicipio: "Open municipality profile",
        abrirSer: "Open mythological being profile",

        modalProvincias: "Select provinces",
        modalCategorias: "Select categories",
        modalSeres: "Select mythological beings",
        modalBibliografia: "Select bibliography",
        modalMunicipios: "Open town profile",
        modalFichaNumenes: "Select mythological being",

        mapaDistribucion: "Geographical distribution",

        municipiosDocumentados:
            "towns with documented references.",

        mapaNumenAria:
            "Geographical distribution map of {nombre}. References have been documented in {cantidad} towns. Highlighted towns indicate locations where documented references to this mythological being exist.",

        zoomMas: "Zoom in",
        zoomMenos: "Zoom out",
        centrarMapa: "Center map",

        leyendaMapaAria:
            "Map colour scale. The darker the colour, the greater the number of mythological beings recorded in each town.",

        imagenNumenAlt:
            "Illustration of {nombre} according to Basque mythological tradition"

    },
        fr: {

        descripcion: "Description",
        presencia: "Présence géographique",
        bibliografia: "Bibliographie",
        escala: "Références",

        municipio: "Commune",
        municipios: "Communes",

        serMitologico: "Être mythologique",
        seresMitologicos: "Êtres mythologiques",

        fuente: "Source",
        fuentes: "Sources",

        copyright: "© 2026 Euskal Atlas. Tous droits réservés.",

        seleccionarMunicipio:
            "Sélectionnez une commune pour accéder à sa fiche complète.",

        seleccionarSer:
            "Sélectionnez un être mythologique pour accéder à sa fiche complète.",

        seresDocumentados:
            "Êtres mythologiques documentés",

        numenNoEncontrado:
            "Être mythologique introuvable",

        sinReferencias:
            "Aucune référence documentée",

        sinReferenciasTexto1:
            "Aucune référence mythologique documentée n'est actuellement disponible pour cette commune dans Euskal Atlas.",

        sinReferenciasTexto2:
            "Cette fiche pourra être complétée lors de futures mises à jour au fur et à mesure de l'intégration de nouvelles recherches et sources.",

        volver: "← Retour",
        volverMapa: "Accueil",

        volverAria:
            "Retourner à la page précédente",

        volverMapaAria:
            "Retourner à la carte principale",

        verFicha:
            "Voir la fiche complète",

        navegacionFicha:
            "Navigation de la fiche",

        sinInformacionCategoria:
            "Aucune information pour cette catégorie.",

        catFemeninas:
            "Figures mythologiques féminines",

        catMasculinas:
            "Figures mythologiques masculines",

        catZoomorfos:
            "Êtres zoomorphes",

        catFenomenos:
            "Phénomènes et manifestations naturels",

        catOtras:
            "Autres entités et motifs mythologiques",

        todasProvincias:
            "Toutes les provinces",

        ningunaProvincia:
            "Aucune province",

        unaProvincia:
            "1 province",

        variasProvincias:
            "provinces",

        todasCategorias:
            "Toutes les catégories",

        ningunaCategoria:
            "Aucune catégorie",

        unaCategoria:
            "1 catégorie",

        variasCategorias:
            "catégories",

        todosNumenes:
            "Tous les êtres",

        ningunNumen:
            "Aucun être",

        unNumen:
            "1 être",

        variosNumenes:
            "êtres",

        todaBibliografia:
            "Toute la bibliographie",

        ningunaBibliografia:
            "Aucune bibliographie",

        unaBibliografia:
            "1 source",

        variasBibliografias:
            "sources",

        fichaMunicipio:
            "Fiche de la commune",

        fichaSer:
            "Fiche de l'être mythologique",

        abrirMunicipio:
            "Ouvrir une fiche",

        abrirSer:
            "Ouvrir une fiche",

        modalProvincias:
            "Sélectionner les provinces",

        modalCategorias:
            "Sélectionner les catégories",

        modalSeres:
            "Sélectionner les êtres mythologiques",

        modalBibliografia:
            "Sélectionner la bibliographie",

        modalMunicipios:
            "Ouvrir la fiche de la commune",

        modalFichaNumenes:
            "Sélectionner un être mythologique",

        mapaDistribucion:
            "Distribution géographique",

        municipiosDocumentados:
            "Communes avec des références documentées.",

        mapaNumenAria:
            "Carte de distribution géographique de {nombre}. Des références ont été documentées dans {cantidad} communes. Les communes mises en évidence indiquent les localités où des références documentées à cet être mythologique existent.",

        zoomMas:
            "Zoom avant",

        zoomMenos:
            "Zoom arrière",

        centrarMapa:
            "Centrer la carte",

        leyendaMapaAria:
            "Échelle de couleurs de la carte. Plus la couleur est foncée, plus le nombre d'êtres mythologiques enregistrés dans chaque commune est élevé.",

        imagenNumenAlt:
            "Illustration de {nombre} selon la tradition mythologique basque"

    }

};

const btnES = document.getElementById("btnES");
const btnEU = document.getElementById("btnEU");
const btnEN = document.getElementById("btnEN");
const btnFR = document.getElementById("btnFR");

function actualizarBotones() {

    if (btnES) {
        btnES.classList.toggle("activo", idioma === "es");
    }

    if (btnEU) {
        btnEU.classList.toggle("activo", idioma === "eu");
    }

    if (btnEN) {
        btnEN.classList.toggle("activo", idioma === "en");
    }

    if (btnFR) {
        btnFR.classList.toggle("activo", idioma === "fr");
    }

}

function traducirCategoria(categoria) {

    const traducciones = {

        "Figuras mitológicas femeninas": textos[idioma].catFemeninas,
        "Figuras mitológicas masculinas": textos[idioma].catMasculinas,
        "Seres zoomorfos": textos[idioma].catZoomorfos,
        "Fenómenos y manifestaciones naturales": textos[idioma].catFenomenos,
        "Otras entidades y motivos mitológicos": textos[idioma].catOtras

    };

    return traducciones[categoria] || categoria;

}

function aplicarIdioma() {

    document.querySelectorAll("[data-i18n]").forEach(elemento => {

        const clave = elemento.dataset.i18n;

        if (textos[idioma][clave]) {
            elemento.textContent = textos[idioma][clave];
        }

    });

    document.querySelectorAll("[data-placeholder]").forEach(elemento => {

        const clave = elemento.dataset.placeholder;

        if (textos[idioma][clave]) {
            elemento.placeholder = textos[idioma][clave];
        }

    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(elemento => {

        const estaActivo = elemento.classList.contains("activo");

        const clave = estaActivo
            ? elemento.dataset.i18nAriaLabelActive
            : elemento.dataset.i18nAriaLabel;

        if (textos[idioma][clave]) {
            elemento.setAttribute("aria-label", textos[idioma][clave]);
        }

    });

}

function cambiarIdioma(nuevoIdioma) {

    idioma = nuevoIdioma;
    localStorage.setItem("idioma", idioma);
        document.documentElement.lang = idioma;

    actualizarBotones();
    aplicarIdioma();

    // Actualizar ficha de ser mitológico
    if (typeof cargarNumen === "function") {
        cargarNumen();
    }

    // Actualizar ficha de municipio
    if (typeof cargarMunicipio === "function") {
        cargarMunicipio();
    }

    // Actualizar elementos del mapa
    if (typeof actualizarMapa === "function") {
        actualizarMapa();
    }

    if (typeof actualizarTextosMapa === "function") {
        actualizarTextosMapa();
    }

}


if (btnES) {
    btnES.addEventListener("click", () => {
        cambiarIdioma("es");
    });
}

if (btnEU) {
    btnEU.addEventListener("click", () => {
        cambiarIdioma("eu");
    });
}

if (btnEN) {
    btnEN.addEventListener("click", () => {
        cambiarIdioma("en");
    });
}

if (btnFR) {
    btnFR.addEventListener("click", () => {
        cambiarIdioma("fr");
    });
}

actualizarBotones();

document.addEventListener("DOMContentLoaded", function () {

    aplicarIdioma();
    document.documentElement.lang = idioma;

    if (typeof actualizarTextosMapa === "function") {
        actualizarTextosMapa();
    }

});
