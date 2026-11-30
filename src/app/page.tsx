import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Café de tostador local y repostería casera',
  description:
    'Cafetería de barrio con café de tostador local, desayunos, bollería casera, bocadillos y menú del día. Lunes a viernes de 7:00 a 20:00 y sábados de 8:00 a 15:00.',
};

const img = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const photo = {
  hero: '1770739538932-433941c1267e',
  pizarra: '1545418314-7ce0b9b53901',
  croissants: '1623334044303-241021148842',
  espresso: '1776548736734-0654a4d8b7ec',
  lattes: '1780495419766-6f59f08d465f',
  barra: '1551887196-72e32bfc7bf3',
  pulso: '1736813132132-7cd457c12ea6',
  dulces: '1787639231954-237f566b049a',
  banco: '1565650839149-2c48a094196c',
  sala: '1783621444511-9abb20405421',
  barista: '1763343030530-d76455f7526f',
  vitrina: '1773027270919-8714e0af1172',
};

type Item = { name: string; price: string; note?: string };
const carta: { title: string; items: Item[] }[] = [
  {
    title: 'Cafés',
    items: [
      { name: 'Café solo', price: '1,40 €' },
      { name: 'Cortado', price: '1,50 €' },
      { name: 'Café con leche', price: '1,80 €' },
      { name: 'Capuchino', price: '2,20 €', note: 'Con espuma de leche cremosa' },
      { name: 'Flat white', price: '2,60 €', note: 'Doble de café, leche sedosa' },
    ],
  },
  {
    title: 'Desayunos y tostadas',
    items: [
      { name: 'Tostada con tomate y aceite', price: '2,20 €', note: 'Pan de masa madre' },
      { name: 'Tostada de jamón ibérico', price: '3,80 €' },
      { name: 'Tostada de aguacate y huevo', price: '4,50 €' },
      { name: 'Desayuno completo', price: '4,90 €', note: 'Café, zumo de naranja natural y tostada' },
    ],
  },
  {
    title: 'Bollería casera',
    items: [
      { name: 'Croissant de mantequilla', price: '1,80 €' },
      { name: 'Napolitana de chocolate', price: '2,00 €' },
      { name: 'Bizcocho de limón', price: '2,50 €', note: 'Porción' },
      { name: 'Tarta de queso del día', price: '3,80 €', note: 'Porción' },
    ],
  },
  {
    title: 'Bocadillos',
    items: [
      { name: 'Tortilla de patata', price: '4,50 €' },
      { name: 'Jamón y queso', price: '4,20 €' },
      { name: 'Lomo con queso', price: '5,20 €' },
      { name: 'Pollo, lechuga y mayonesa', price: '4,80 €' },
    ],
  },
];

const opiniones = [
  {
    quote:
      'Bajo cada mañana a por mi cortado y un croissant. Me saben el nombre, me guardan el periódico y el café es de los buenos. Ya no concibo el barrio sin este sitio.',
    name: 'Marta G.',
    role: 'Vecina de la calle',
  },
  {
    quote: 'El bizcocho de limón es adictivo. Y el menú del día, de lo mejor que he comido por ese precio.',
    name: 'Joaquín R.',
    role: 'Trabaja en la zona',
  },
  {
    quote: 'Un rincón tranquilo para leer con calma. Nunca hay prisas, y se nota que lo hacen con cariño.',
    name: 'Lucía P.',
    role: 'Clienta de los sábados',
  },
];

const horario = [
  { dia: 'Lunes a viernes', horas: '7:00 a 20:00' },
  { dia: 'Sábados', horas: '8:00 a 15:00' },
  { dia: 'Domingos', horas: 'Cerrado' },
];

const btnPrimary =
  'inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 text-sm font-medium tracking-wide text-stone-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40';
const btnGhost =
  'inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-medium tracking-wide text-stone-50 transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40';

function Leader({ item }: { item: Item }) {
  return (
    <li>
      <div className="flex items-baseline gap-3">
        <span className="min-w-0 text-base text-stone-100">{item.name}</span>
        <span aria-hidden className="flex-1 -translate-y-1 border-b border-dotted border-stone-600" />
        <span className="shrink-0 tabular-nums text-brand">{item.price}</span>
      </div>
      {item.note ? <p className="mt-0.5 text-sm text-stone-400">{item.note}</p> : null}
    </li>
  );
}

export default function Home() {
  return (
    <main>
      {/* Portada */}
      <section className="relative flex min-h-svh flex-col justify-end overflow-hidden">
        <img
          alt="Interior de la cafetería con mesas, sillas y luz cálida al atardecer"
          className="absolute inset-0 size-full object-cover object-[50%_40%]"
          fetchPriority="high"
          src={img(photo.hero, 1600)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/55 to-stone-950/50" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-32 sm:px-6 sm:pb-14">
          <p className="mb-5 text-sm tracking-[0.25em] text-brand uppercase">Cafetería de barrio</p>
          <h1 className="max-w-4xl font-display text-5xl font-light leading-[1.02] tracking-tight text-stone-50 sm:text-7xl lg:text-8xl">
            El café de siempre, <em className="text-brand">hecho con calma.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-stone-200">
            Café de tostador local, bollería del día y una mesa libre para ti en el callejón de siempre.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className={btnPrimary} href="#carta">
              Ver la carta
            </a>
            <a className={btnGhost} href="#visita">
              Cómo llegar
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-1 gap-2 border-t border-white/20 pt-5 text-sm text-stone-200 sm:grid-cols-3">
            {horario.map((h) => (
              <div className="flex gap-2" key={h.dia}>
                <dt className="text-stone-400">{h.dia}</dt>
                <dd>{h.horas}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Nosotros */}
      <section className="scroll-mt-16 py-20 sm:py-32" id="nosotros">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-t-full">
              <img
                alt="Máquina de espresso, molinillo y pizarra con la carta de cafés"
                className="size-full object-cover"
                loading="lazy"
                src={img(photo.pizarra, 900)}
              />
            </div>
            <div className="absolute -bottom-8 -right-2 hidden aspect-square w-40 overflow-hidden rounded-full border-8 border-stone-950 sm:block md:w-48 lg:-right-10">
              <img
                alt="Croissants de mantequilla recién horneados"
                className="size-full object-cover"
                loading="lazy"
                src={img(photo.croissants, 500)}
              />
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <p className="text-sm tracking-[0.25em] text-brand uppercase">Nosotros</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight text-stone-50 sm:text-5xl">
              Un sitio donde <em className="text-brand">saben tu nombre</em> y tu café.
            </h2>
            <p className="mt-6 max-w-prose text-lg leading-8 text-stone-300">
              Somos una cafetería pequeña, de las de toda la vida. Abrimos temprano para el primer café del día y
              cerramos cuando se va el último vecino.
            </p>
            <ul className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
              {[
                ['Café de tostador local', 'Grano fresco, molido en el momento y servido a su punto.'],
                ['Repostería casera', 'Bizcochos, tartas y bollería que salen del horno cada mañana.'],
                ['Trato cercano', 'Sin prisas ni cartas complicadas: pasa, siéntate y charla.'],
              ].map(([t, d]) => (
                <li key={t}>
                  <h3 className="font-display text-2xl text-stone-50">{t}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone-400">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Carta */}
      <section className="scroll-mt-16 bg-stone-900/60 py-20 sm:py-32" id="carta">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm tracking-[0.25em] text-brand uppercase">La carta</p>
              <h2 className="mt-4 font-display text-4xl font-light leading-tight text-stone-50 sm:text-5xl">
                Pocas cosas, <em className="text-brand">bien hechas.</em>
              </h2>
              <div className="mt-8 aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[4/5]">
                <img
                  alt="Dos cafés con leche con dibujo de corazón y un croissant de chocolate"
                  className="size-full object-cover"
                  loading="lazy"
                  src={img(photo.lattes, 900)}
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-12 sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-1 xl:grid-cols-2">
              {carta.map((c) => (
                <div key={c.title}>
                  <h3 className="border-b border-brand/40 pb-3 font-display text-3xl text-stone-50">{c.title}</h3>
                  <ul className="mt-6 space-y-5">
                    {c.items.map((i) => (
                      <Leader item={i} key={i.name} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-14 rounded-2xl border border-brand/30 bg-stone-950 p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="font-display text-3xl text-stone-50">
                  Menú del día <span className="text-base text-stone-400">de lunes a viernes</span>
                </h3>
                <p className="font-display text-4xl text-brand">13,50 €</p>
              </div>
              <p className="mt-4 max-w-prose leading-7 text-stone-300">
                Primer plato, segundo plato y postre casero o café. Pan y bebida incluidos. El menú cambia cada día y
                lo escribimos en la pizarra a primera hora.
              </p>
            </div>
            <p className="mt-6 text-xs text-stone-500">Precios de ejemplo, IVA incluido. Sustitúyelos por los de tu carta.</p>
          </div>
        </div>
      </section>

      {/* Banda de imagen */}
      <section className="relative flex min-h-[70svh] items-center overflow-hidden">
        <img
          alt="Chorro de espresso cayendo del portafiltros"
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
          src={img(photo.espresso, 1600)}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/50 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="max-w-xl font-display text-4xl font-light leading-tight text-stone-50 sm:text-6xl">
            Cada café, <em className="text-brand">a su punto.</em>
          </p>
        </div>
      </section>

      {/* Galería */}
      <section className="scroll-mt-16 py-20 sm:py-32" id="galeria">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm tracking-[0.25em] text-brand uppercase">La casa</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight text-stone-50 sm:text-5xl">
              Luz baja, madera y el olor a café recién hecho.
            </h2>
          </div>
          <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] md:grid-cols-4 md:gap-4">
            {[
              [photo.barra, 'La barra con lámparas de filamento y plantas', 'col-span-2 md:row-span-2'],
              [photo.pulso, 'Espresso cayendo en un vaso de cristal', 'row-span-2'],
              [photo.dulces, 'Bollería y tartas sobre la mesa', ''],
              [photo.banco, 'Banco de cuero y mesas de madera junto a la ventana', ''],
              [photo.sala, 'La sala llena de vecinos', 'col-span-2'],
              [photo.barista, 'El barista preparando cafés tras la máquina', ''],
              [photo.vitrina, 'Croissants rellenos en la vitrina', ''],
            ].map(([id, alt, cls]) => (
              <figure className={`group overflow-hidden rounded-xl ${cls}`} key={id}>
                <img
                  alt={alt}
                  className="size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                  loading="lazy"
                  src={img(id, 800)}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Opiniones */}
      <section className="scroll-mt-16 bg-stone-900/60 py-20 sm:py-32" id="opiniones">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm tracking-[0.25em] text-brand uppercase">Opiniones</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight text-stone-50 sm:text-5xl">
            Lo dicen los vecinos.
          </h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-5">
            <figure className="flex flex-col justify-between rounded-2xl border border-white/10 bg-stone-950 p-8 sm:p-10 lg:col-span-3">
              <blockquote className="font-display text-2xl font-light leading-snug text-stone-50 sm:text-3xl">
                “{opiniones[0].quote}”
              </blockquote>
              <Person name={opiniones[0].name} role={opiniones[0].role} />
            </figure>
            <div className="grid gap-6 lg:col-span-2">
              {opiniones.slice(1).map((o) => (
                <figure className="flex flex-col justify-between rounded-2xl border border-white/10 bg-stone-950 p-6" key={o.name}>
                  <blockquote className="leading-7 text-stone-300">“{o.quote}”</blockquote>
                  <Person name={o.name} role={o.role} />
                </figure>
              ))}
            </div>
          </div>
          <p className="mt-6 text-xs text-stone-500">Opiniones de ejemplo: sustitúyelas por las de tus clientes.</p>
        </div>
      </section>

      {/* Horario y dirección */}
      <section className="scroll-mt-16 py-20 sm:py-32" id="visita">
        <div className="mx-auto grid max-w-6xl items-stretch gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[28rem]">
            <img
              alt="La barra de la cafetería con luces colgantes"
              className="size-full object-cover"
              loading="lazy"
              src={img(photo.barra, 1000)}
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm tracking-[0.25em] text-brand uppercase">Visítanos</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight text-stone-50 sm:text-5xl">
              Te esperamos en <em className="text-brand">el callejón.</em>
            </h2>
            <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {horario.map((h) => (
                <div className="flex items-baseline justify-between gap-4 py-4" key={h.dia}>
                  <dt className="text-stone-300">{h.dia}</dt>
                  <dd className="tabular-nums text-stone-50">{h.horas}</dd>
                </div>
              ))}
            </dl>
            <address className="mt-8 not-italic leading-7 text-stone-300">
              <span className="text-stone-50">Calle Mayor, 12</span>, 28000 Madrid
              <br />
              Tel. 910 00 00 00
              <br />
              <span className="text-xs text-stone-500">Dirección y teléfono de ejemplo: sustitúyelos por los reales.</span>
            </address>
            <div className="mt-8">
              <a
                className={btnPrimary}
                href="https://maps.google.com/?q=Calle+Mayor+12+28000+Madrid"
                rel="noopener noreferrer"
                target="_blank"
              >
                Abrir en el mapa
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className="relative overflow-hidden bg-brand py-20 text-stone-950 sm:py-28">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center">
          <h2 className="max-w-2xl font-display text-4xl font-light leading-tight sm:text-6xl">
            Pasa a por tu café de la mañana.
          </h2>
          <a
            className="inline-flex items-center justify-center rounded-full bg-stone-950 px-8 py-4 text-sm font-medium tracking-wide text-brand transition-colors hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950/40"
            href="#visita"
          >
            Cómo llegar
          </a>
        </div>
      </section>
    </main>
  );
}

function Person({ name, role }: { name: string; role: string }) {
  return (
    <figcaption className="mt-8 flex items-center gap-3">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand font-display text-xl text-stone-950">
        {name.charAt(0)}
      </span>
      <span className="min-w-0">
        <span className="block text-stone-50">{name}</span>
        <span className="block text-sm text-stone-400">{role}</span>
      </span>
    </figcaption>
  );
}
