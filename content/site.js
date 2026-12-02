/* All page copy. EN = text of the approved PDF "WSO landing (EN)". ES = faithful translation.
   Edit text here, then run `node build.js` (draft) and `PROD=1 node build.js` (production). */
module.exports = {
  en: {
    locale: 'en_GB', htmlLang: 'en',
    seo: {
      title: 'Energy, petrochemicals & industrial supply trading | WSO',
      description: 'WSO connects international producers with industrial buyers in Europe, Latin America and the Gulf: fuels, lubricants, petrochemicals and fertilizers.',
      ogAlt: 'Conceptual image of an LNG terminal at dusk',
      legalTitle: 'Legal information and privacy | WSO',
      legalDescription: 'Legal notice and privacy information for wsonet.com, the website of Worldwide Supply Operation S.L., Madrid.',
      notFoundTitle: 'Page not found | WSO'
    },
    skip: 'Skip to content',
    nav: { products: 'Products', producers: 'For producers', how: 'How we work', compliance: 'Compliance', contact: 'Contact', menu: 'Menu', close: 'Close menu', main: 'Main navigation', lang: 'Language' },
    ids: { what: 'what-we-do', products: 'products', producers: 'for-producers', how: 'how-we-work', compliance: 'compliance', track: 'track-record', contact: 'contact' },
    cta: 'Request a proposal',
    logoSub: ['Worldwide', 'Supply Operations'],
    homeLabel: 'WSO – home',
    hero: {
      eyebrow: 'Energy. Petrochemicals. Industrial supply.',
      title: ['From source.', 'To end user.'],
      text: 'WSO connects international producers with industrial buyers in Europe, Latin America and the Gulf. We source, import and deliver each operation, from full cargoes to smaller lots.',
      secondary: 'Work with us as a producer',
      foot: 'Worldwide Supply Operations · Madrid, Spain',
      discover: 'Discover WSO',
      alt: 'Conceptual image of an LNG terminal with a gas carrier at dusk'
    },
    what: {
      eyebrow: 'What we do', title: ['The link between', 'producer and buyer.'],
      lead: 'A producer needs reliable buyers. A buyer needs reliable supply. We work between the two.',
      paras: [
        'WSO is an international trading and sourcing company based in Madrid. We buy directly from manufacturers and producers, mainly in Asia, and sell to distributors, industrial users and contractors.',
        'We take care of what makes an operation work in the destination market: import, regulatory requirements, documentation, inspection and delivery to the customer.'
      ]
    },
    lines: {
      eyebrow: 'Product lines', title: ['Five lines.', 'One way of working.'],
      text: 'Each line follows the same discipline: verified origin, agreed specifications, independent inspection and full documentation.',
      items: [
        ['Energy and fuels', 'Fuel oil, LPG, petroleum coke and green ammonia. Cargo and parcel sizes agreed per operation.'],
        ['Lubricants and base oils', 'Engine oils, gear oils, greases and base oils for distributors, workshops and industrial users.'],
        ['Petrochemicals and plastics', 'PP, PE, PVC and ABS resins, paraffin wax, PET and LAB for converters and manufacturers.'],
        ['Fertilizers', 'Bulk and bagged fertilizers for agricultural distributors and cooperatives.'],
        ['Industrial and construction supply', 'Shower enclosures, sanitaryware, flat and solar glass, and office furniture, direct from factory.']
      ],
      note: 'Availability, origin and documentation are confirmed for each operation.'
    },
    partners: {
      eyebrow: 'Partnerships', title: ['Two sides.', 'One operation.'],
      text: 'We act as trader, buying and reselling, or as commercial agent, depending on what each operation needs. The model is agreed in writing before the first shipment.',
      producers: { kicker: 'For producers', title: 'A route to market in Europe and Latin America.', items: [
        'Qualified end buyers in our markets, not resellers of resellers.',
        'EU import, customs and product regulation handled locally.',
        'Full cargoes or smaller lots, according to what the market buys.',
        'Clear terms: trading margin or agency commission, with mutual non-circumvention.'] },
      buyers: { kicker: 'For buyers', title: 'Direct access to producers, with one counterpart.', items: [
        'Factory and producer prices, without long chains of intermediaries.',
        'Specifications, origin and documents checked before you commit.',
        'Delivery terms to suit you: FOB, CIF or delivered to your site.',
        'One team in Madrid that answers in Spanish and English.'] }
    },
    how: {
      eyebrow: 'How we work', title: ['From the need', 'to the delivery.'],
      text: 'Every supply requires the full picture: product, commercial terms, regulation and logistics. We stay in the operation until the goods are with the customer.',
      steps: [
        ['Source', "We match the buyer's specification with a producer that can supply it, with verified origin.", 'Product and origin'],
        ['Structure', 'Price, Incoterm, payment terms and volumes, agreed in writing with both sides.', 'Commercial terms'],
        ['Import', 'Customs, product regulation and documents for the destination market, ready before arrival.', 'Regulation and documents'],
        ['Deliver', 'Shipping, inspection and final delivery coordinated until the customer receives the goods.', 'Logistics and follow-up']
      ]
    },
    compliance: {
      eyebrow: 'Compliance', title: ['Checked before', 'the first shipment.'],
      text: 'Large producers and serious buyers ask the same questions. We answer them before they are asked.',
      items: [
        ['Know your counterparty', 'KYC and due diligence on every buyer and supplier.'],
        ['Sanctions screening', 'Parties, vessels, origin and destination checked against EU, UN and US lists.'],
        ['Independent inspection', 'Quantity and quality verified by a recognised inspection company.'],
        ['EU product regulation', 'REACH, customs and labelling requirements reviewed for each product.'],
        ['Complete documentation', 'Invoice, bill of lading, certificate of origin and certificate of analysis for every operation.']
      ],
      captionL: 'Sector view', captionR: 'KYC · AML · Sanctions',
      alt: 'Conceptual image of a bulk carrier loading at an industrial port at sunset'
    },
    track: {
      eyebrow: 'Track record', title: ['Operations,', 'not promises.'],
      text: 'Years of international purchasing and supplier relationships across Asia, with goods delivered to customers in Spain and abroad.',
      stats: ['years in international trade', 'countries of origin', 'operations completed', 'containers or tonnes shipped'],
      draftNote: 'Draft: figures pending confirmation by WSO. Do not publish with placeholders.',
      cards: [
        ['solar-glass', 'Industry and energy', 'Glass and solar solutions', 'Solar glass, low emissivity glass, float glass and mirrors for concentrated solar power.', 'Conceptual image of concentrated solar power mirrors'],
        ['manufacturing', 'Suppliers and competitiveness', 'Sourcing and manufacturing', 'Supplier identification and international manufacturing alternatives to make industrial purchasing more competitive.', 'Conceptual image of an industrial foundry'],
        ['renewables', 'New energies', 'Green ammonia', 'International supply of green ammonia for industrial customers, with technical and renewable origin documentation.', 'Conceptual image of a green ammonia plant by the sea']
      ]
    },
    contact: {
      eyebrow: 'Commercial contact', title: ['The next operation', 'starts here.'],
      text: 'Producer or buyer, tell us what you need. Our team in Madrid will study your request and come back with next steps.',
      country: 'Spain',
      form: {
        iam: 'I am a', iamOptions: ['Producer or manufacturer', 'Buyer or distributor', 'Other'],
        line: 'Product line', lineOther: 'Other',
        name: 'Full name', company: 'Company', email: 'Business email',
        message: 'Product, volume and markets', placeholder: 'Product, estimated volume, origin or destination, timing',
        note: 'Your request goes directly to the WSO team. We use your details only to reply.',
        privacy: 'Legal information and privacy',
        submit: 'Request a proposal',
        subject: 'Proposal request',
        sent: 'Your email app should now open with your request ready to send. If it does not, write to us at',
        aria: 'Proposal request form'
      }
    },
    footer: { tagline: ['We connect markets.', 'We open possibilities.'], legal: 'Legal information and privacy', images: 'Conceptual images of the sector.', nav: 'Footer navigation' },
    draftBar: 'Draft preview – not the live website. Not indexed by search engines.',
    legal: {
      title: 'Legal information and privacy', crumb: 'Legal information and privacy', home: 'Home', back: 'Back to home',
      sections: [
        ['Website operator', ['Worldwide Supply Operation S.L.', '{address}', 'Email: {email} · Telephone: {phone}']],
        ['Purpose of the website', ['This website presents the international trading and sourcing activity of Worldwide Supply Operation S.L. Supply terms, availability and available documentation are confirmed for each operation.']],
        ['Contact form and personal data', ['The contact form does not send data to any server: it opens your own email application with your request ready to send to {email}. We use the details you send us only to reply to your request and, if applicable, to prepare a commercial proposal.', 'You can ask to access, correct or delete your data, or object to its use, by writing to {email}. You may also lodge a complaint with the Spanish Data Protection Agency (www.aepd.es).']],
        ['Cookies and analytics', ['This website does not use its own cookies, advertising or visitor analytics, and does not load content from third parties. Languages are selected through links to separate pages.']],
        ['Images', ['Images are conceptual representations generated with AI. They do not identify facilities, vessels or assets owned by WSO.']],
        ['Intellectual property', ['The texts, design and brand of this website belong to Worldwide Supply Operation S.L. They may not be reproduced without permission.']]
      ]
    },
    notFound: { title: 'Page not found', text: 'The page you are looking for does not exist or has moved.', back: 'Back to home' }
  },

  es: {
    locale: 'es_ES', htmlLang: 'es',
    seo: {
      title: 'Trading de energía, petroquímica y suministro | WSO Madrid',
      description: 'WSO conecta productores internacionales con compradores industriales en Europa, Latinoamérica y el Golfo: combustibles, lubricantes y petroquímica.',
      ogAlt: 'Imagen conceptual de una terminal de GNL al atardecer',
      legalTitle: 'Información legal y privacidad | WSO',
      legalDescription: 'Aviso legal e información de privacidad de wsonet.com, la web de Worldwide Supply Operation S.L., Madrid.',
      notFoundTitle: 'Página no encontrada | WSO'
    },
    skip: 'Saltar al contenido',
    nav: { products: 'Productos', producers: 'Para productores', how: 'Cómo trabajamos', compliance: 'Cumplimiento', contact: 'Contacto', menu: 'Menú', close: 'Cerrar menú', main: 'Navegación principal', lang: 'Idioma' },
    ids: { what: 'que-hacemos', products: 'productos', producers: 'para-productores', how: 'como-trabajamos', compliance: 'cumplimiento', track: 'trayectoria', contact: 'contacto' },
    cta: 'Solicitar propuesta',
    logoSub: ['Worldwide', 'Supply Operations'],
    homeLabel: 'WSO – inicio',
    hero: {
      eyebrow: 'Energía. Petroquímica. Suministro industrial.',
      title: ['Del origen.', 'Al usuario final.'],
      text: 'WSO conecta a productores internacionales con compradores industriales en Europa, Latinoamérica y el Golfo. Compramos, importamos y entregamos cada operación, desde cargamentos completos hasta lotes más pequeños.',
      secondary: 'Trabaja con nosotros como productor',
      foot: 'Worldwide Supply Operations · Madrid, España',
      discover: 'Descubrir WSO',
      alt: 'Imagen conceptual de una terminal de GNL con un buque metanero al atardecer'
    },
    what: {
      eyebrow: 'Qué hacemos', title: ['El enlace entre', 'productor y comprador.'],
      lead: 'Un productor necesita compradores fiables. Un comprador necesita un suministro fiable. Nosotros trabajamos entre los dos.',
      paras: [
        'WSO es una empresa internacional de trading y sourcing con sede en Madrid. Compramos directamente a fabricantes y productores, principalmente en Asia, y vendemos a distribuidores, usuarios industriales y contratistas.',
        'Nos ocupamos de lo que hace que una operación funcione en el mercado de destino: importación, requisitos regulatorios, documentación, inspección y entrega al cliente.'
      ]
    },
    lines: {
      eyebrow: 'Líneas de producto', title: ['Cinco líneas.', 'Una forma de trabajar.'],
      text: 'Cada línea sigue la misma disciplina: origen verificado, especificaciones acordadas, inspección independiente y documentación completa.',
      items: [
        ['Energía y combustibles', 'Fuelóleo, GLP, coque de petróleo y amoniaco verde. Tamaño de cargamento y de partida acordado en cada operación.'],
        ['Lubricantes y aceites base', 'Aceites de motor, aceites de engranajes, grasas y aceites base para distribuidores, talleres y usuarios industriales.'],
        ['Petroquímica y plásticos', 'Resinas de PP, PE, PVC y ABS, cera de parafina, PET y LAB para transformadores y fabricantes.'],
        ['Fertilizantes', 'Fertilizantes a granel y ensacados para distribuidores agrícolas y cooperativas.'],
        ['Suministro industrial y de construcción', 'Mamparas de baño, sanitarios, vidrio float y solar, y mobiliario de oficina, directamente de fábrica.']
      ],
      note: 'La disponibilidad, el origen y la documentación se confirman en cada operación.'
    },
    partners: {
      eyebrow: 'Colaboración', title: ['Dos partes.', 'Una operación.'],
      text: 'Actuamos como trader, comprando y revendiendo, o como agente comercial, según lo que necesite cada operación. El modelo se acuerda por escrito antes del primer envío.',
      producers: { kicker: 'Para productores', title: 'Una vía de entrada al mercado en Europa y Latinoamérica.', items: [
        'Compradores finales cualificados en nuestros mercados, no revendedores de revendedores.',
        'Importación a la UE, aduanas y normativa de producto gestionadas localmente.',
        'Cargamentos completos o lotes más pequeños, según lo que compre el mercado.',
        'Condiciones claras: margen de trading o comisión de agencia, con no elusión mutua.'] },
      buyers: { kicker: 'Para compradores', title: 'Acceso directo a productores, con un único interlocutor.', items: [
        'Precios de fábrica y de productor, sin largas cadenas de intermediarios.',
        'Especificaciones, origen y documentos verificados antes de que te comprometas.',
        'Condiciones de entrega a tu medida: FOB, CIF o entregado en tus instalaciones.',
        'Un equipo en Madrid que responde en español y en inglés.'] }
    },
    how: {
      eyebrow: 'Cómo trabajamos', title: ['De la necesidad', 'a la entrega.'],
      text: 'Cada suministro exige una visión completa: producto, condiciones comerciales, normativa y logística. Seguimos en la operación hasta que la mercancía está en manos del cliente.',
      steps: [
        ['Localizar', 'Unimos la especificación del comprador con un productor que pueda suministrarla, con origen verificado.', 'Producto y origen'],
        ['Estructurar', 'Precio, Incoterm, condiciones de pago y volúmenes, acordados por escrito con ambas partes.', 'Condiciones comerciales'],
        ['Importar', 'Aduanas, normativa de producto y documentos para el mercado de destino, listos antes de la llegada.', 'Normativa y documentos'],
        ['Entregar', 'Transporte, inspección y entrega final coordinados hasta que el cliente recibe la mercancía.', 'Logística y seguimiento']
      ]
    },
    compliance: {
      eyebrow: 'Cumplimiento', title: ['Verificado antes', 'del primer envío.'],
      text: 'Los grandes productores y los compradores serios hacen las mismas preguntas. Nosotros las respondemos antes de que las hagan.',
      items: [
        ['Conoce a tu contraparte', 'KYC y diligencia debida con cada comprador y proveedor.'],
        ['Control de sanciones', 'Partes, buques, origen y destino verificados frente a las listas de la UE, la ONU y EE. UU.'],
        ['Inspección independiente', 'Cantidad y calidad verificadas por una empresa de inspección reconocida.'],
        ['Normativa de producto de la UE', 'Requisitos de REACH, aduanas y etiquetado revisados para cada producto.'],
        ['Documentación completa', 'Factura, conocimiento de embarque, certificado de origen y certificado de análisis en cada operación.']
      ],
      captionL: 'Visión del sector', captionR: 'KYC · AML · Sanciones',
      alt: 'Imagen conceptual de un granelero cargando en un puerto industrial al atardecer'
    },
    track: {
      eyebrow: 'Trayectoria', title: ['Operaciones,', 'no promesas.'],
      text: 'Años de compras internacionales y relaciones con proveedores en Asia, con mercancía entregada a clientes en España y en el extranjero.',
      stats: ['años en comercio internacional', 'países de origen', 'operaciones completadas', 'contenedores o toneladas enviados'],
      draftNote: 'Borrador: cifras pendientes de confirmar por WSO. No publicar con marcadores.',
      cards: [
        ['solar-glass', 'Industria y energía', 'Vidrio y soluciones solares', 'Vidrio solar, vidrio de baja emisividad, vidrio float y espejos para energía termosolar.', 'Imagen conceptual de espejos de una central termosolar'],
        ['manufacturing', 'Proveedores y competitividad', 'Sourcing y fabricación', 'Identificación de proveedores y alternativas de fabricación internacional para hacer más competitivas las compras industriales.', 'Imagen conceptual de una fundición industrial'],
        ['renewables', 'Nuevas energías', 'Amoniaco verde', 'Suministro internacional de amoniaco verde para clientes industriales, con documentación técnica y de origen renovable.', 'Imagen conceptual de una planta de amoniaco verde junto al mar']
      ]
    },
    contact: {
      eyebrow: 'Contacto comercial', title: ['La próxima operación', 'empieza aquí.'],
      text: 'Productor o comprador, cuéntanos qué necesitas. Nuestro equipo en Madrid estudiará tu solicitud y te propondrá los siguientes pasos.',
      country: 'España',
      form: {
        iam: 'Soy', iamOptions: ['Productor o fabricante', 'Comprador o distribuidor', 'Otro'],
        line: 'Línea de producto', lineOther: 'Otra',
        name: 'Nombre y apellidos', company: 'Empresa', email: 'Correo profesional',
        message: 'Producto, volumen y mercados', placeholder: 'Producto, volumen estimado, origen o destino, plazos',
        note: 'Tu solicitud llega directamente al equipo de WSO. Solo usamos tus datos para responderte.',
        privacy: 'Información legal y privacidad',
        submit: 'Solicitar propuesta',
        subject: 'Solicitud de propuesta',
        sent: 'Tu aplicación de correo debería abrirse con la solicitud lista para enviar. Si no se abre, escríbenos a',
        aria: 'Formulario de solicitud de propuesta'
      }
    },
    footer: { tagline: ['Conectamos mercados.', 'Abrimos posibilidades.'], legal: 'Información legal y privacidad', images: 'Imágenes conceptuales del sector.', nav: 'Navegación del pie de página' },
    draftBar: 'Borrador de vista previa: no es la web publicada. Los buscadores no lo indexan.',
    legal: {
      title: 'Información legal y privacidad', crumb: 'Información legal y privacidad', home: 'Inicio', back: 'Volver al inicio',
      sections: [
        ['Titular de la web', ['Worldwide Supply Operation S.L.', '{address}', 'Correo: {email} · Teléfono: {phone}']],
        ['Finalidad de la web', ['Esta web presenta la actividad de trading y sourcing internacional de Worldwide Supply Operation S.L. Las condiciones de suministro, la disponibilidad y la documentación se confirman para cada operación.']],
        ['Formulario de contacto y datos personales', ['El formulario no envía datos a ningún servidor: abre tu propia aplicación de correo con la solicitud lista para enviar a {email}. Usamos los datos que nos envías solo para responder a tu solicitud y, en su caso, preparar una propuesta comercial.', 'Puedes pedir el acceso, la rectificación o la supresión de tus datos, u oponerte a su uso, escribiendo a {email}. También puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).']],
        ['Cookies y analítica', ['Esta web no utiliza cookies propias, publicidad ni analítica de visitantes, y no carga contenidos de terceros. El idioma se selecciona mediante enlaces a páginas independientes.']],
        ['Imágenes', ['Las imágenes son representaciones conceptuales generadas con IA. No identifican instalaciones, buques ni activos propiedad de WSO.']],
        ['Propiedad intelectual', ['Los textos, el diseño y la marca de esta web pertenecen a Worldwide Supply Operation S.L. No pueden reproducirse sin autorización.']]
      ]
    },
    notFound: { title: 'Página no encontrada', text: 'La página que buscas no existe o ha cambiado de dirección.', back: 'Volver al inicio' }
  }
};
