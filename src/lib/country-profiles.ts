// ============================================
// BizDays Global — Country editorial profiles
// Hand-written, source-backed context for the main
// country pages (see official-holiday-sources.ts).
// ============================================

import type { Locale } from "@/types";

type Localized = Record<Locale, string>;

export interface CountryProfile {
  /** What makes this country's calendar different (1–2 sentences) */
  intro: Localized;
  /** Usual work week and legal framework */
  workWeek: Localized;
  /** What happens when a holiday falls on a weekend */
  weekendHolidays: Localized;
  /** Regional or local holidays the calculator does not deduct */
  regional: Localized;
  /** Banking, legal or practical particularities */
  notes: Localized;
}

const profiles: Record<string, CountryProfile> = {
  US: {
    intro: {
      en: "The United States has no holiday calendar that private employers must follow. The 11 federal holidays apply to federal employees and set the schedule of the Federal Reserve and most banks; each state and each company decides the rest.",
      es: "En Estados Unidos no hay un calendario de festivos obligatorio para las empresas privadas. Los 11 festivos federales se aplican a los empleados federales y marcan el calendario de la Reserva Federal y de la mayoría de bancos; cada estado y cada empresa deciden el resto.",
    },
    workWeek: {
      en: "The usual work week is Monday to Friday. Federal law does not require private employers to give paid holidays, and overtime under the Fair Labor Standards Act starts after 40 hours a week. Many private companies close only on some federal holidays — typically New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving and Christmas — so check which calendar the other party follows.",
      es: "La semana laboral habitual es de lunes a viernes. La ley federal no obliga a las empresas privadas a dar festivos retribuidos, y las horas extra de la Fair Labor Standards Act empiezan a partir de 40 horas semanales. Muchas empresas privadas solo cierran algunos festivos federales —normalmente Año Nuevo, Memorial Day, el 4 de julio, Labor Day, Acción de Gracias y Navidad—, así que conviene confirmar qué calendario sigue la otra parte.",
    },
    weekendHolidays: {
      en: "When a federal holiday falls on a Saturday, federal employees get the preceding Friday off; when it falls on a Sunday, the following Monday. The Federal Reserve Banks apply the Sunday rule but stay open on the Friday before a Saturday holiday. The calculator deducts the observed days included in date-holidays, which follow the federal-employee rule.",
      es: "Cuando un festivo federal cae en sábado, los empleados federales libran el viernes anterior; si cae en domingo, el lunes siguiente. Los bancos de la Reserva Federal aplican la regla del domingo, pero abren el viernes previo a un festivo en sábado. La calculadora descuenta los días observados que incluye date-holidays, que siguen la regla de los empleados federales.",
    },
    regional: {
      en: "States add their own days off, which the calculator does not deduct: for example Patriots' Day in Massachusetts and Maine (third Monday in April), Cesar Chavez Day in California (31 March) or the day after Thanksgiving, which many state governments give their employees.",
      es: "Los estados añaden sus propios días libres, que la calculadora no descuenta: por ejemplo, el Patriots' Day en Massachusetts y Maine (tercer lunes de abril), el Día de César Chávez en California (31 de marzo) o el viernes posterior a Acción de Gracias, que muchos gobiernos estatales dan a sus empleados.",
    },
    notes: {
      en: "In payments, a “business day” usually follows the Federal Reserve calendar: ACH and Fedwire do not settle on weekends or Federal Reserve holidays. Contracts often define a business day by reference to banks being open in a specific city, commonly New York.",
      es: "En pagos, el «día hábil» suele seguir el calendario de la Reserva Federal: ACH y Fedwire no liquidan en fin de semana ni en sus festivos. Los contratos suelen definir el día hábil como aquel en que los bancos abren en una ciudad concreta, a menudo Nueva York.",
    },
  },
  GB: {
    intro: {
      en: "The United Kingdom has three bank-holiday calendars: England and Wales, Scotland, and Northern Ireland. The calculator uses the holidays date-holidays lists for the whole country — New Year's Day, Good Friday, Easter Monday, the early May and spring bank holidays, Christmas Day and Boxing Day — plus their substitute days.",
      es: "Reino Unido tiene tres calendarios de festivos bancarios: Inglaterra y Gales, Escocia e Irlanda del Norte. La calculadora usa los que date-holidays recoge para todo el país —Año Nuevo, Viernes Santo, Lunes de Pascua, los festivos bancarios de principios de mayo y de primavera, Navidad y Boxing Day— y sus días sustitutivos.",
    },
    workWeek: {
      en: "Monday to Friday is the norm. Workers have no automatic legal right to paid time off on bank holidays: employers can count them as part of the 5.6 weeks of statutory annual leave, which is 28 days for someone working five days a week.",
      es: "Lo normal es trabajar de lunes a viernes. No existe un derecho legal automático a librar los festivos bancarios: la empresa puede contarlos dentro de las 5,6 semanas de vacaciones legales, que equivalen a 28 días para quien trabaja cinco días a la semana.",
    },
    weekendHolidays: {
      en: "If a bank holiday falls on a Saturday or Sunday, a substitute weekday — normally the following Monday — becomes the bank holiday. When Christmas Day and Boxing Day both fall on a weekend, as in 2027, the substitute days are 27 and 28 December.",
      es: "Si un festivo bancario cae en sábado o domingo, un día laborable sustitutivo —normalmente el lunes siguiente— pasa a ser festivo. Cuando Navidad y Boxing Day caen en fin de semana, como en 2027, los días sustitutivos son el 27 y el 28 de diciembre.",
    },
    regional: {
      en: "Not deducted by the calculator: the summer bank holiday (last Monday in August in England, Wales and Northern Ireland; first Monday in August in Scotland), 2 January and St Andrew's Day (30 November) in Scotland, and St Patrick's Day (17 March) and the Battle of the Boyne (12 July) in Northern Ireland. Scotland does not have Easter Monday as a bank holiday.",
      es: "La calculadora no descuenta: el festivo bancario de verano (último lunes de agosto en Inglaterra, Gales e Irlanda del Norte; primer lunes de agosto en Escocia), el 2 de enero y San Andrés (30 de noviembre) en Escocia, ni San Patricio (17 de marzo) y la Batalla del Boyne (12 de julio) en Irlanda del Norte. En Escocia, el Lunes de Pascua no es festivo bancario.",
    },
    notes: {
      en: "Contracts governed by English law usually define a business day as a day, other than a Saturday or Sunday, on which banks are open for general business in London — so bank holidays in England are excluded even for counterparties elsewhere.",
      es: "Los contratos sujetos a derecho inglés suelen definir el día hábil como un día, que no sea sábado ni domingo, en que los bancos abren al público en Londres; por eso excluyen los festivos de Inglaterra aunque la otra parte esté en otro lugar.",
    },
  },
  ES: {
    intro: {
      en: "Spain combines national, regional and local holidays. There are at most 14 paid public holidays a year, two of them local, and each autonomous community can replace some national holidays with its own.",
      es: "En España conviven festivos nacionales, autonómicos y locales. Cada año hay como máximo 14 fiestas laborales retribuidas, dos de ellas locales, y cada comunidad autónoma puede sustituir algunas fiestas nacionales por otras propias.",
    },
    workWeek: {
      en: "The usual week is Monday to Friday, with a maximum of 40 hours of actual work per week averaged over the year and a minimum weekly rest of a day and a half (Workers' Statute, articles 34 and 37). Saturday work is common in retail and hospitality.",
      es: "La semana habitual es de lunes a viernes, con un máximo de 40 horas semanales de trabajo efectivo en cómputo anual y un descanso semanal mínimo de día y medio (Estatuto de los Trabajadores, artículos 34 y 37). En comercio y hostelería es frecuente trabajar en sábado.",
    },
    weekendHolidays: {
      en: "Holidays that fall on a Saturday are not moved. When a national holiday falls on a Sunday, the regions may move it to Monday: in 2026, All Saints' Day (1 November) and Constitution Day (6 December) fall on a Sunday and several regions move the day off to Monday 2 November and Monday 7 December. The calculator does not deduct those Mondays because they depend on the region.",
      es: "Los festivos que caen en sábado no se trasladan. Cuando una fiesta nacional cae en domingo, las comunidades pueden pasarla al lunes: en 2026, Todos los Santos (1 de noviembre) y el Día de la Constitución (6 de diciembre) caen en domingo y varias comunidades trasladan el descanso al lunes 2 de noviembre y al lunes 7 de diciembre. La calculadora no descuenta esos lunes porque dependen de cada comunidad.",
    },
    regional: {
      en: "Regional days not deducted include Andalusia Day (28 February), Balearic Islands Day (1 March), Saint George in Aragon and Castile and León Day (23 April), Madrid's 2 May, Canary Islands Day (30 May), Murcia Day (9 June), Saint James in Galicia (25 July), Catalonia's National Day (11 September) and Valencian Community Day (9 October), plus two local holidays in every municipality.",
      es: "Entre las fiestas autonómicas que no se descuentan están el Día de Andalucía (28 de febrero), el de las Illes Balears (1 de marzo), San Jorge en Aragón y el Día de Castilla y León (23 de abril), el 2 de mayo en Madrid, el Día de Canarias (30 de mayo), el de la Región de Murcia (9 de junio), Santiago Apóstol en Galicia (25 de julio), la Diada de Cataluña (11 de septiembre) y el Día de la Comunitat Valenciana (9 de octubre), además de dos fiestas locales en cada municipio.",
    },
    notes: {
      en: "For administrative deadlines counted in days, Law 39/2015 (article 30) excludes Saturdays, Sundays and holidays, and a deadline ending on a non-working day moves to the next working day. In the courts, August and the period from 24 December to 6 January are non-working for procedural purposes, except for urgent matters.",
      es: "En los plazos administrativos por días, la Ley 39/2015 (artículo 30) excluye sábados, domingos y festivos, y si el último día es inhábil el plazo pasa al siguiente día hábil. En los juzgados, agosto y el periodo del 24 de diciembre al 6 de enero son inhábiles a efectos procesales, salvo actuaciones urgentes.",
    },
  },
  MX: {
    intro: {
      en: "Mexico's mandatory rest days are set by the Federal Labour Law (article 74). Several are moved to a Monday by law to create long weekends: the first Monday in February (Constitution Day), the third Monday in March (Benito Juárez's birthday) and the third Monday in November (Revolution Day).",
      es: "En México, los días de descanso obligatorio los fija la Ley Federal del Trabajo (artículo 74). Varios se celebran por ley en lunes para crear fines de semana largos: el primer lunes de febrero (Constitución), el tercer lunes de marzo (natalicio de Benito Juárez) y el tercer lunes de noviembre (Revolución).",
    },
    workWeek: {
      en: "The law grants one day of rest for every six days worked (article 69), so Saturday is a working day in many companies. If that is your case, turn on “Include Saturdays as working days” in the calculator.",
      es: "La ley establece un día de descanso por cada seis de trabajo (artículo 69), así que en muchas empresas el sábado es laborable. Si es tu caso, activa «Incluir sábados como laborables» en la calculadora.",
    },
    weekendHolidays: {
      en: "Holidays that fall on a weekend are not moved. Employees who work on a mandatory rest day receive double pay for that day on top of their regular salary (article 75). Every six years, 1 October — when the presidency changes hands — is also a mandatory rest day (the next one is in 2030), as are federal and local election days set by electoral law.",
      es: "Los festivos que caen en fin de semana no se trasladan. Quien trabaja un día de descanso obligatorio cobra, además de su salario, un salario doble por ese día (artículo 75). Cada seis años, el 1 de octubre en que cambia la Presidencia también es descanso obligatorio (el próximo, en 2030), igual que las jornadas electorales que fijen las leyes electorales.",
    },
    regional: {
      en: "Many people also take days that are not mandatory rest days under federal labour law, such as Holy Thursday and Good Friday, 2 November or 12 December (Our Lady of Guadalupe), and states set their own non-working days for their public administration. The calculator does not deduct them.",
      es: "Mucha gente libra además días que no son de descanso obligatorio en la ley federal, como el Jueves y el Viernes Santo, el 2 de noviembre o el 12 de diciembre (Virgen de Guadalupe), y los estados fijan sus propios días inhábiles para su administración. La calculadora no los descuenta.",
    },
    notes: {
      en: "Banks follow the calendar published each year by the National Banking and Securities Commission (CNBV), which includes closing days that are not mandatory rest days for other employers, such as Holy Thursday and Good Friday.",
      es: "Los bancos siguen el calendario que publica cada año la Comisión Nacional Bancaria y de Valores (CNBV), que incluye cierres que no son descanso obligatorio para el resto de empresas, como el Jueves y el Viernes Santo.",
    },
  },
  FR: {
    intro: {
      en: "France has 11 legal public holidays (jours fériés) nationwide, but only 1 May is a mandatory day off for all employees. Whether the others are days off depends on the collective agreement or the employer.",
      es: "Francia tiene 11 festivos legales (jours fériés) en todo el país, pero solo el 1 de mayo es obligatoriamente no laborable para todos los asalariados. Que el resto se libre depende del convenio colectivo o de la empresa.",
    },
    workWeek: {
      en: "The legal working week is 35 hours, and weekly rest is in principle given on Sunday. Most offices work Monday to Friday.",
      es: "La duración legal del trabajo es de 35 horas semanales y el descanso semanal se da, en principio, en domingo. La mayoría de oficinas trabaja de lunes a viernes.",
    },
    weekendHolidays: {
      en: "A holiday that falls on a Saturday or Sunday is not made up on another day, so some years have fewer weekday holidays: in 2026, for example, 15 August falls on a Saturday and 1 November on a Sunday.",
      es: "Un festivo que cae en sábado o domingo no se recupera otro día, así que algunos años hay menos festivos entre semana: en 2026, por ejemplo, el 15 de agosto cae en sábado y el 1 de noviembre en domingo.",
    },
    regional: {
      en: "In Alsace and Moselle, 26 December is also a holiday, and so is Good Friday in municipalities with a Protestant church. Overseas departments have their own date commemorating the abolition of slavery. The “solidarity day”, often Whit Monday, may be a working day depending on the employer.",
      es: "En Alsacia y el Mosela también es festivo el 26 de diciembre, y el Viernes Santo en los municipios con templo protestante. Los departamentos de ultramar tienen su propia fecha de conmemoración de la abolición de la esclavitud. La «jornada de solidaridad», a menudo el lunes de Pentecostés, puede ser laborable según la empresa.",
    },
    notes: {
      en: "Bridge days (ponts) between a holiday and the weekend are not mandatory: the employer decides whether to grant them.",
      es: "Los puentes (ponts) entre un festivo y el fin de semana no son obligatorios: los decide la empresa.",
    },
  },
  DE: {
    intro: {
      en: "In Germany public holidays are set by the 16 federal states. Only German Unity Day (3 October) is set by federal law; the calculator deducts the nine holidays that every state observes.",
      es: "En Alemania los festivos los fijan los 16 estados federados. Solo el Día de la Unidad Alemana (3 de octubre) está establecido por ley federal; la calculadora descuenta los nueve festivos que celebran todos los estados.",
    },
    workWeek: {
      en: "Offices work Monday to Friday, but German law treats Monday to Saturday as working days (Werktage): the statutory minimum leave of 24 Werktage equals four weeks, or 20 days in a five-day week. Work on Sundays and public holidays is banned except in permitted cases (section 9 of the Working Hours Act).",
      es: "Las oficinas trabajan de lunes a viernes, pero la ley alemana considera días laborables (Werktage) de lunes a sábado: las vacaciones mínimas de 24 Werktage equivalen a cuatro semanas, es decir, 20 días en una semana de cinco. Trabajar en domingo o festivo está prohibido salvo excepciones (artículo 9 de la Ley de Jornada).",
    },
    weekendHolidays: {
      en: "There are no substitute days: a holiday that falls on a weekend is simply lost. In 2026, for example, 26 December falls on a Saturday.",
      es: "No existen días sustitutivos: si un festivo cae en fin de semana, se pierde. En 2026, por ejemplo, el 26 de diciembre cae en sábado.",
    },
    regional: {
      en: "State holidays not deducted: Epiphany (Baden-Württemberg, Bavaria, Saxony-Anhalt), International Women's Day (Berlin, Mecklenburg-Western Pomerania), Corpus Christi (Baden-Württemberg, Bavaria, Hesse, North Rhine-Westphalia, Rhineland-Palatinate, Saarland and parts of Saxony and Thuringia), Assumption (Saarland and parts of Bavaria), World Children's Day (Thuringia), Reformation Day (Brandenburg, Bremen, Hamburg, Mecklenburg-Western Pomerania, Lower Saxony, Saxony, Saxony-Anhalt, Schleswig-Holstein, Thuringia), All Saints' Day (Baden-Württemberg, Bavaria, North Rhine-Westphalia, Rhineland-Palatinate, Saarland) and the Day of Repentance and Prayer (Saxony).",
      es: "Festivos regionales que no se descuentan: Epifanía (Baden-Wurtemberg, Baviera, Sajonia-Anhalt), Día de la Mujer (Berlín, Mecklemburgo-Pomerania Occidental), Corpus Christi (Baden-Wurtemberg, Baviera, Hesse, Renania del Norte-Westfalia, Renania-Palatinado, Sarre y parte de Sajonia y Turingia), Asunción (Sarre y parte de Baviera), Día de la Infancia (Turingia), Día de la Reforma (Brandeburgo, Bremen, Hamburgo, Mecklemburgo-Pomerania Occidental, Baja Sajonia, Sajonia, Sajonia-Anhalt, Schleswig-Holstein, Turingia), Todos los Santos (Baden-Wurtemberg, Baviera, Renania del Norte-Westfalia, Renania-Palatinado, Sarre) y el Día de Penitencia y Oración (Sajonia).",
    },
    notes: {
      en: "For deliveries inside Germany, check the state of both sender and recipient: a parcel sent from Berlin to Munich can be held up by Corpus Christi, which is a holiday in Bavaria but not in Berlin.",
      es: "En entregas dentro de Alemania, revisa el estado de origen y el de destino: un envío de Berlín a Múnich puede retrasarse por el Corpus Christi, festivo en Baviera pero no en Berlín.",
    },
  },
  IT: {
    intro: {
      en: "Italy has had 12 national public holidays since 2026, when 4 October (Saint Francis of Assisi) became a national holiday again under Law 151/2025. Each municipality adds its patron saint's day.",
      es: "Italia tiene 12 festivos nacionales desde 2026, cuando el 4 de octubre (San Francisco de Asís) volvió a ser festivo nacional por la Ley 151/2025. Cada municipio añade el día de su santo patrón.",
    },
    workWeek: {
      en: "Normal working time is 40 hours a week (Legislative Decree 66/2003). Most offices work Monday to Friday, while shops also open on Saturday.",
      es: "La jornada normal es de 40 horas semanales (Decreto Legislativo 66/2003). La mayoría de oficinas trabaja de lunes a viernes y el comercio abre también en sábado.",
    },
    weekendHolidays: {
      en: "Holidays that fall on a weekend are not moved. The new Saint Francis holiday falls on a Sunday in 2026, so its first effect on working days comes in 2027, when 4 October is a Monday.",
      es: "Los festivos que caen en fin de semana no se trasladan. El nuevo festivo de San Francisco cae en domingo en 2026, así que su primer efecto en los días laborables llega en 2027, cuando el 4 de octubre es lunes.",
    },
    regional: {
      en: "Each municipality takes its patron saint's day off, which the calculator does not deduct: for example Rome on 29 June (Saints Peter and Paul), Milan on 7 December (Saint Ambrose), Turin and Florence on 24 June (Saint John) and Naples on 19 September (Saint Januarius).",
      es: "Cada municipio libra el día de su santo patrón, que la calculadora no descuenta: por ejemplo, Roma el 29 de junio (San Pedro y San Pablo), Milán el 7 de diciembre (San Ambrosio), Turín y Florencia el 24 de junio (San Juan) y Nápoles el 19 de septiembre (San Jenaro).",
    },
    notes: {
      en: "Many companies close for part of August around Ferragosto (15 August). It is not a legal requirement, but it often affects delivery and response times.",
      es: "Muchas empresas cierran parte de agosto en torno a Ferragosto (15 de agosto). No lo exige la ley, pero suele afectar a los plazos de entrega y de respuesta.",
    },
  },
  BR: {
    intro: {
      en: "Brazil's national holidays are set by federal law and, since 2024, include 20 November (National Day of Zumbi and Black Awareness, Law 14.759/2023). States and municipalities add their own dates.",
      es: "En Brasil los festivos nacionales los fija la ley federal y, desde 2024, incluyen el 20 de noviembre (Día Nacional de Zumbi y de la Conciencia Negra, Ley 14.759/2023). Los estados y los municipios añaden sus propias fechas.",
    },
    workWeek: {
      en: "The Constitution limits normal working time to 8 hours a day and 44 hours a week. Many companies work Monday to Friday with longer days, while others include Saturday morning.",
      es: "La Constitución limita la jornada normal a 8 horas diarias y 44 semanales. Muchas empresas trabajan de lunes a viernes con jornadas más largas y otras incluyen el sábado por la mañana.",
    },
    weekendHolidays: {
      en: "Holidays that fall on a weekend are not moved. Carnival and Corpus Christi are not national holidays but optional days (ponto facultativo) for the federal administration, although they are holidays in some states and cities.",
      es: "Los festivos que caen en fin de semana no se trasladan. El Carnaval y el Corpus Christi no son festivos nacionales, sino días opcionales (ponto facultativo) en la administración federal, aunque sí son festivos en algunos estados y ciudades.",
    },
    regional: {
      en: "Each municipality may declare up to four religious holidays, including Good Friday (Law 9.093/1995), and each state its own main date — for example 9 July in São Paulo state or Saint George's Day (23 April) in Rio de Janeiro state. Cities add their own, such as 25 January in São Paulo and 20 January in Rio de Janeiro.",
      es: "Cada municipio puede declarar hasta cuatro festivos religiosos, entre ellos el Viernes Santo (Ley 9.093/1995), y cada estado su fecha principal: por ejemplo, el 9 de julio en el estado de São Paulo o San Jorge (23 de abril) en el de Río de Janeiro. Las ciudades añaden las suyas, como el 25 de enero en São Paulo o el 20 de enero en Río de Janeiro.",
    },
    notes: {
      en: "Elections are always held on Sundays. date-holidays marks election days in the calendar, but they do not change the business-day count.",
      es: "Las elecciones se celebran siempre en domingo. date-holidays marca las jornadas electorales en el calendario, pero no cambian el recuento de días hábiles.",
    },
  },
  CA: {
    intro: {
      en: "In Canada each province and territory has its own list of statutory holidays, and federally regulated sectors — banks, telecommunications, interprovincial transport — follow the 10 general holidays of the Canada Labour Code. The calculator only deducts the holidays shared by the whole country.",
      es: "En Canadá cada provincia y territorio tiene su propia lista de festivos legales, y los sectores regulados a nivel federal —bancos, telecomunicaciones, transporte interprovincial— siguen los 10 festivos generales del Código del Trabajo de Canadá. La calculadora solo descuenta los festivos comunes a todo el país.",
    },
    workWeek: {
      en: "The standard week is Monday to Friday. The overtime threshold is 40 hours a week for federally regulated employers and varies by province (44 hours in Ontario, for example).",
      es: "La semana estándar es de lunes a viernes. Las horas extra empiezan a partir de 40 horas semanales en las empresas reguladas a nivel federal y el umbral varía según la provincia (44 horas en Ontario, por ejemplo).",
    },
    weekendHolidays: {
      en: "Whether another day is given when a holiday falls on a weekend depends on each province's employment standards or, for federally regulated employers, on the Canada Labour Code. The calculator only deducts the substitute days that date-holidays includes.",
      es: "Si se libra otro día cuando un festivo cae en fin de semana depende de la normativa laboral de cada provincia o, en las empresas reguladas a nivel federal, del Código del Trabajo de Canadá. La calculadora solo descuenta los días sustitutivos que incluye date-holidays.",
    },
    regional: {
      en: "Beyond the shared holidays, dates vary widely: Family Day (third Monday in February) exists in Alberta, British Columbia, Ontario, Saskatchewan and New Brunswick; Quebec has its National Holiday on 24 June and National Patriots' Day on the Monday before 25 May; Victoria Day, Thanksgiving and Remembrance Day are not statutory in every province.",
      es: "Fuera de los festivos comunes, las fechas cambian mucho: el Family Day (tercer lunes de febrero) existe en Alberta, Columbia Británica, Ontario, Saskatchewan y Nuevo Brunswick; Quebec celebra su Fiesta Nacional el 24 de junio y la Journée nationale des patriotes el lunes anterior al 25 de mayo; Victoria Day, Acción de Gracias y el Remembrance Day no son festivo legal en todas las provincias.",
    },
    notes: {
      en: "The 10 general holidays of the Canada Labour Code are New Year's Day, Good Friday, Victoria Day, Canada Day, Labour Day, the National Day for Truth and Reconciliation (30 September), Thanksgiving Day, Remembrance Day, Christmas Day and Boxing Day.",
      es: "Los 10 festivos generales del Código del Trabajo de Canadá son Año Nuevo, Viernes Santo, Victoria Day, el Día de Canadá, el Día del Trabajo, el Día Nacional de la Verdad y la Reconciliación (30 de septiembre), Acción de Gracias, el Remembrance Day, Navidad y Boxing Day.",
    },
  },
  AU: {
    intro: {
      en: "In Australia public holidays are declared by the states and territories. The National Employment Standards recognise New Year's Day, Australia Day, Good Friday, Easter Monday, Anzac Day, the King's Birthday, Christmas Day and Boxing Day, plus any day a state declares.",
      es: "En Australia los festivos los declaran los estados y territorios. Las National Employment Standards reconocen Año Nuevo, el Día de Australia, Viernes Santo, Lunes de Pascua, el Anzac Day, el cumpleaños del Rey, Navidad y Boxing Day, además de los días que declare cada estado.",
    },
    workWeek: {
      en: "The National Employment Standards set a maximum of 38 ordinary hours a week, usually worked Monday to Friday.",
      es: "Las National Employment Standards fijan un máximo de 38 horas ordinarias semanales, normalmente de lunes a viernes.",
    },
    weekendHolidays: {
      en: "When Christmas Day or Boxing Day falls on a weekend, a substitute weekday is declared (in 2026, Monday 28 December). For other holidays, such as Anzac Day, whether a substitute day is given depends on the state.",
      es: "Cuando Navidad o Boxing Day caen en fin de semana se declara un día sustitutivo (en 2026, el lunes 28 de diciembre). Para otros festivos, como el Anzac Day, que haya día sustitutivo depende del estado.",
    },
    regional: {
      en: "Not deducted because the date differs by state: Labour Day (March in Western Australia and Victoria, May in Queensland and the Northern Territory, October in New South Wales, the ACT and South Australia), the King's Birthday (second Monday in June in most states, but on other dates in Queensland and Western Australia) and Melbourne Cup Day (first Tuesday in November in metropolitan Melbourne).",
      es: "No se descuentan porque la fecha cambia según el estado: el Día del Trabajo (marzo en Australia Occidental y Victoria, mayo en Queensland y el Territorio del Norte, octubre en Nueva Gales del Sur, el Territorio de la Capital y Australia Meridional), el cumpleaños del Rey (segundo lunes de junio en la mayoría de estados, pero en otras fechas en Queensland y Australia Occidental) y la Melbourne Cup (primer martes de noviembre en el área metropolitana de Melbourne).",
    },
    notes: {
      en: "date-holidays also lists Easter Saturday and Easter Sunday, which are public holidays in several states. They only affect the result if you count Saturday as a working day.",
      es: "date-holidays también incluye el Sábado y el Domingo de Pascua, festivos en varios estados. Solo afectan al resultado si cuentas el sábado como laborable.",
    },
  },
  IN: {
    intro: {
      en: "India has only three national holidays: Republic Day (26 January), Independence Day (15 August) and Gandhi Jayanti (2 October). The rest are set by each state, and many — Diwali, Holi, Eid — follow lunar calendars and change date every year.",
      es: "La India solo tiene tres festivos nacionales: el Día de la República (26 de enero), el Día de la Independencia (15 de agosto) y Gandhi Jayanti (2 de octubre). El resto los fija cada estado, y muchos —Diwali, Holi, Eid— siguen calendarios lunares y cambian de fecha cada año.",
    },
    workWeek: {
      en: "Central government offices work Monday to Friday, but many private companies, factories and shops work Monday to Saturday. In that case, turn on “Include Saturdays as working days”.",
      es: "Las oficinas de la administración central trabajan de lunes a viernes, pero muchas empresas privadas, fábricas y comercios trabajan de lunes a sábado. En ese caso, activa «Incluir sábados como laborables».",
    },
    weekendHolidays: {
      en: "Because most holidays depend on the state and the year, date-holidays only includes a few days for India (the three national holidays, Good Friday, Ambedkar Jayanti and Christmas). The calculator's result can therefore be too early: add the holidays of the state you work with by hand.",
      es: "Como la mayoría de festivos dependen del estado y del año, date-holidays solo incluye unos pocos días para la India (los tres nacionales, Viernes Santo, Ambedkar Jayanti y Navidad). Por eso el resultado de la calculadora puede quedarse corto: añade a mano los festivos del estado con el que trabajes.",
    },
    regional: {
      en: "Each year the central government publishes a list of compulsory holidays for its offices plus optional ones employees can choose from, and each state publishes its own list, which is the one most private employers follow.",
      es: "Cada año la administración central publica una lista de festivos obligatorios para sus oficinas y otra de opcionales entre los que el personal puede elegir, y cada estado publica la suya, que es la que siguen la mayoría de empresas privadas.",
    },
    notes: {
      en: "Banks are closed on the second and fourth Saturdays of every month, in addition to the holidays the Reserve Bank of India publishes for each regional office.",
      es: "Los bancos cierran el segundo y el cuarto sábado de cada mes, además de los festivos que publica el Banco de la Reserva de la India para cada oficina regional.",
    },
  },
};

export function getCountryProfile(code: string): CountryProfile | undefined {
  return profiles[code.toUpperCase()];
}

export function getProfiledCountryCodes(): string[] {
  return Object.keys(profiles);
}
