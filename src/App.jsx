import {lazy, Suspense, useEffect, useState} from 'react';
import {startBeweging, startOvergangen} from './beweging';
import {startMuziekLuisteraar} from './muziek';
import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Icon} from '@astryxdesign/core/Icon';
import {Badge} from '@astryxdesign/core/Badge';
import {Grid} from '@astryxdesign/core/Grid';
import {List, ListItem} from '@astryxdesign/core/List';
import {Link} from '@astryxdesign/core/Link';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Section} from '@astryxdesign/core/Section';
// De lightbox laadt pas als iemand een foto opent.
const Lightbox = lazy(() => import('@astryxdesign/core/Lightbox').then((m) => ({default: m.Lightbox})));
// Het gsm-menu ook, pas bij de eerste keer openen.
const MobileNav = lazy(() => import('@astryxdesign/core/MobileNav').then((m) => ({default: m.MobileNav})));
import Mengpaneel from './Mengpaneel';
import LogoMasker from './LogoMasker';
import Onderbalk from './Onderbalk';
import {dj, logo, mixes, soundcloudProfiel, instagram, tiktok, setup, optredens, ervaring, fotos, letterFotos, back2back, fotograaf, boekingen, socials} from './content';

const fill = {width: '100%', height: '100%', objectFit: 'cover', display: 'block'};
const frame = {borderRadius: 'var(--radius-page)', overflow: 'hidden', border: '2px solid var(--color-border)'};
const tileButton = {
  appearance: 'none',
  background: 'none',
  border: 0,
  padding: 0,
  margin: 0,
  color: 'inherit',
  font: 'inherit',
  cursor: 'zoom-in',
  display: 'block',
  borderRadius: 'var(--radius-page)',
};
const embed = {width: '100%', height: '10.5rem', border: 0, borderRadius: 'var(--radius-page)', display: 'block'};
// Instagram-embeds hebben een vaste breedte nodig (minstens 326px).
const instaPost = {width: '20.5rem', height: '33rem', border: '2px solid var(--color-border)', borderRadius: 'var(--radius-page)', display: 'block', flexShrink: 0, background: 'var(--color-background-card)'};
// De hero: foto en tekst in één cel, de tekst onderaan op een donkere scrim.
const stack = {gridArea: '1 / 1'};
const heroGrid = {height: 'min(calc(100dvh - 4.5rem), 54rem)', minHeight: '34rem', gridTemplateRows: 'minmax(0, 1fr)', overflow: 'clip'};
const heroScrim = {
  ...stack,
  alignSelf: 'end',
  zIndex: 1,
  background:
    'linear-gradient(to top, color-mix(in oklab, var(--color-background-body) 92%, transparent) 0%, color-mix(in oklab, var(--color-background-body) 60%, transparent) 45%, transparent 100%)',
};
const container = {width: '100%', maxWidth: 1120, marginInline: 'auto'};
const logoImg = {display: 'block', width: '100%', height: 'auto'};
const logoSplit = {...logoImg, filter: 'drop-shadow(-1.5px 0 0 var(--color-crt-r)) drop-shadow(1.5px 0 0 var(--color-crt-c))'};
const navLogo = {display: 'block', height: '1.75rem', width: 'auto'};
const heroLogo = {width: 'min(100%, 60rem)'};
const mastLogo = {width: 'clamp(15rem, 72vw, 60rem)'};

const vandaag = new Date().toISOString().slice(0, 10);
const datumFormaat = new Intl.DateTimeFormat('nl-BE', {weekday: 'short', day: 'numeric', month: 'long', year: 'numeric'});
const formatDatum = (iso) => datumFormaat.format(new Date(`${iso}T12:00:00`));
const mailto = `mailto:${boekingen.email}`;

const navItems = [
  ['Over mij', '#over-mij'],
  ['Mixes', '#mixes'],
  ['Agenda', '#agenda'],
  ["Foto's", '#fotos'],
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [geladen, setGeladen] = useState(false);
  return (
    <HStack gap={3} justify="between" align="center" wrap="wrap" paddingBlock={3} style={container}>
      <a href="#top" className="logo-link" aria-label={`${dj.naam}, naar boven`}>
        <img src={logo.src} alt={logo.alt} style={navLogo} width={120} height={28} />
      </a>
      <HStack gap={1} align="center" wrap="wrap">
        {navItems.map(([label, href]) => (
          <Button key={href} label={label} variant="ghost" size="sm" href={href} className="nav-link" />
        ))}
        <Button label="Boek EWOWO" variant="primary" size="sm" href="#boekingen" />
        {/* Op een gsm: dezelfde links in een uitschuifmenu. */}
        <HStack className="nav-menu">
          <IconButton label="Open het menu" variant="ghost" icon={<Icon icon="menu" />} onClick={() => {
              setGeladen(true);
              setOpen(true);
            }}
          />
        </HStack>
      </HStack>
      {geladen ? (
        <Suspense fallback={null}>
          <MobileNav isOpen={open} onOpenChange={setOpen} side="end" label="Menu" header={<img src={logo.src} alt={logo.alt} style={navLogo} width={120} height={28} />}>
            <VStack gap={2} paddingBlock={4}>
              {[...navItems, ['Instagram', '#instagram'], ['Boekingen', '#boekingen']].map(([label, href]) => (
                <Button key={href} label={label} variant="ghost" size="lg" href={href} onClick={() => setOpen(false)} />
              ))}
            </VStack>
          </MobileNav>
        </Suspense>
      ) : null}
    </HStack>
  );
}

function Hero() {
  return (
    <Section variant="transparent" padding={0}>
      <Grid columns={1} style={heroGrid}>
        <img
          src={dj.heroFoto.src}
          srcSet={dj.heroFoto.srcSet}
          sizes="100vw"
          alt={dj.heroFoto.alt}
          fetchPriority="high"
          className="hero-photo"
          style={{...fill, ...stack, minHeight: 0, objectPosition: dj.heroFoto.positie}}
        />
        {/* De gloed op de lampen: even groot als de foto en op dezelfde manier bijgesneden, dus altijd op zijn plaats. */}
        <img
          src={`${import.meta.env.BASE_URL}lampen.svg`}
          alt=""
          className="hero-photo"
          style={{...fill, ...stack, minHeight: 0, objectPosition: dj.heroFoto.positie, mixBlendMode: 'screen'}}
        />
        <VStack gap={5} paddingInline={6} paddingBlockStart={10} paddingBlockEnd={8} style={heroScrim}>
          <VStack gap={4} style={container} className="hero-tekst">
            <Heading level={1} style={heroLogo}>
              <LogoMasker fotos={letterFotos} alt={logo.alt} style={logoSplit} />
            </Heading>
            <Text type="large" textWrap="balance" className="grow-in">
              {dj.slogan}
            </Text>
            <HStack gap={4} wrap="wrap" className="grow-in">
              <Button label="Boek EWOWO" variant="primary" size="lg" href="#boekingen" />
              <Button label="Luister mixes" variant="secondary" size="lg" href="#mixes" />
            </HStack>
          </VStack>
        </VStack>
      </Grid>
    </Section>
  );
}

// Twee genrebanden die tegen elkaar in schuiven terwijl je scrolt. Puur sfeer: verborgen voor schermlezers.
// Twee gelijke helften, zodat de lus naadloos doorloopt (-50% = één helft).
const bandHelft = Array(4).fill(dj.genres.join(' / ')).join(' / ') + ' / ';
const bandTekst = bandHelft + bandHelft;

function Banden() {
  return (
    <VStack gap={2} paddingBlock={8} style={{overflow: 'clip'}} aria-hidden="true">
      <Text type="display-2" className="band">
        {bandTekst}
      </Text>
      <Text type="display-2" className="band band-r" style={{color: 'var(--color-acid)'}}>
        {bandTekst}
      </Text>
    </VStack>
  );
}

function Mixes() {
  useMuziek();
  return (
    <VStack gap={6} className="reveal">
      <Grid columns={{minWidth: 300, max: 2}} gap={8} align="center">
        <VStack gap={4}>
          <Heading level={2} id="mixes">
            Mixes
          </Heading>
          <Text type="large" color="secondary">
            Luister terug wat ik onlangs gedraaid heb.
          </Text>
          <HStack gap={2} wrap="wrap">
            {dj.genres.map((g) => (
              <Badge key={g} label={g} variant="orange" />
            ))}
          </HStack>
          <HStack>
            <Button label="Alles op SoundCloud" variant="secondary" href={soundcloudProfiel} target="_blank" />
          </HStack>
        </VStack>
        <Mengpaneel />
      </Grid>
      <VStack gap={8}>
        {mixes.map((m) => (
          <VStack key={m.url} gap={3}>
            <HStack gap={4} align="center" wrap="wrap">
              <Text type="figure">{String(m.jaar)}</Text>
              <VStack gap={1}>
                <Heading level={3}>{m.titel}</Heading>
                {m.omschrijving ? <Text color="secondary">{m.omschrijving}</Text> : null}
              </VStack>
              {m.genre ? <Badge label={m.genre} variant="orange" /> : null}
            </HStack>
            <iframe
              title={`${m.titel}, SoundCloud-speler`}
              data-titel={m.titel}
              src={m.embedUrl}
              style={embed}
              loading="lazy"
              allow="autoplay"
            />
          </VStack>
        ))}
      </VStack>
    </VStack>
  );
}

// De mixes melden het mengpaneel wanneer er muziek speelt.
function useMuziek() {
  useEffect(() => startMuziekLuisteraar(), []);
}

// Achter de decks: je materiaal, als lijst. Staat pas op de site als src/data/setup.json gevuld is.
function AchterDeDecks() {
  if (setup.length === 0) return null;
  return (
    <VStack gap={4} className="reveal">
      <Heading level={2} id="setup">
        Achter de decks
      </Heading>
      <List hasDividers edge="flush" density="spacious">
        {setup.map((s) => (
          <ListItem
            key={`${s.onderdeel}-${s.model}`}
            label={
              <Text size="xl" weight="bold">
                {s.model}
              </Text>
            }
            description={s.notitie ? `${s.onderdeel}: ${s.notitie}` : s.onderdeel}
          />
        ))}
      </List>
    </VStack>
  );
}

// TikTok: video's van TikTok zelf. Staat pas op de site als src/data/tiktok.json gevuld is.
function TikTok() {
  if (tiktok.length === 0) return null;
  return (
    <VStack gap={5} className="reveal">
      <Heading level={2} id="tiktok">
        TikTok
      </Heading>
      <HStack gap={3} paddingBlockEnd={3} style={{overflowX: 'auto', scrollSnapType: 'x mandatory'}}>
        {tiktok.map((id) => (
          <iframe
            key={id}
            title={`TikTok-video ${id}`}
            src={`https://www.tiktok.com/embed/v2/${id}`}
            style={{...instaPost, height: '36rem', scrollSnapAlign: 'start'}}
            loading="lazy"
            allow="encrypted-media; fullscreen"
          />
        ))}
      </HStack>
    </VStack>
  );
}

function Instagram() {
  return (
    <VStack gap={5} className="reveal">
      <HStack gap={4} justify="between" align="end" wrap="wrap">
        <VStack gap={2}>
          <Heading level={2} id="instagram">
            Instagram
          </Heading>
          <Text type="large" color="secondary">
            Nieuwe data en sfeerbeelden komen eerst hier.
          </Text>
        </VStack>
        <Button label={`Volg ${instagram.handle}`} variant="primary" href={instagram.profiel} target="_blank" />
      </HStack>
      {/* Een rij die je opzij kunt scrollen of swipen; elke post is Instagrams eigen embed. */}
      <HStack gap={3} paddingBlockEnd={3} style={{overflowX: 'auto', scrollSnapType: 'x mandatory'}}>
        {instagram.posts.map((code) => (
          <iframe
            key={code}
            title={`Instagram-post ${code}`}
            src={`https://www.instagram.com/p/${code}/embed/`}
            style={{...instaPost, scrollSnapAlign: 'start'}}
            loading="lazy"
            scrolling="no"
          />
        ))}
      </HStack>
    </VStack>
  );
}

function OverMij() {
  return (
    <Grid columns={{minWidth: 300, max: 2}} gap={8} align="center" className="reveal">
      <AspectRatio ratio={4 / 5} style={frame}>
        <img src={dj.portret.src} srcSet={dj.portret.srcSet} sizes="(max-width: 44rem) 100vw, 34rem" loading="lazy" decoding="async" alt={dj.portret.alt} style={{...fill, objectPosition: dj.portret.positie}} />
      </AspectRatio>
      <VStack gap={4}>
        <Heading level={2} id="over-mij">
          Over mij
        </Heading>
        <Text type="large" as="p" display="block">
          {dj.intro}
        </Text>
        {dj.bio.map((alinea) => (
          <Text key={alinea} as="p" display="block" color="secondary">
            {alinea}
          </Text>
        ))}
        <Text color="secondary">{dj.echteNaam}</Text>
        <HStack gap={2} wrap="wrap">
          {dj.kenmerken.map((k) => (
            <Badge key={k} label={k} variant="neutral" />
          ))}
        </HStack>
      </VStack>
    </Grid>
  );
}

function Agenda() {
  // De cursorrij: alleen de rij onder de muis kleurt oranje.
  const [hover, setHover] = useState(null);
  const komend = optredens
    .filter((o) => o.datum >= vandaag)
    .sort((a, b) => a.datum.localeCompare(b.datum));

  const gepland = (
    <VStack key="gepland" gap={2}>
      <Heading level={3}>Komende optredens</Heading>
      {komend.length > 0 ? (
        <List hasDividers edge="flush">
          {komend.map((o) => (
            <ListItem
              key={`${o.datum}-${o.locatie}`}
              label={`${o.locatie}, ${o.stad}`}
              description={formatDatum(o.datum)}
              href={o.ticketUrl || undefined}
              target={o.ticketUrl ? '_blank' : undefined}
              rel={o.ticketUrl ? 'noopener noreferrer' : undefined}
              endContent={o.ticketUrl ? <Text color="accent">Tickets</Text> : undefined}
            />
          ))}
        </List>
      ) : (
        <VStack gap={4}>
          <Text color="secondary">Nog niets gepland. Jouw fuif, bar of feest kan de volgende op het lijstje zijn.</Text>
          <HStack>
            <Button label="Zet jouw feest op het lijstje" variant="primary" href="#boekingen" />
          </HStack>
        </VStack>
      )}
    </VStack>
  );
  const gedaan = (
    <VStack key="gedaan" gap={2}>
      <Heading level={3}>Ervaring</Heading>
      <List hasDividers edge="flush" density="spacious" onMouseLeave={() => setHover(null)}>
        {ervaring.map((e, i) => (
          <ListItem
            key={`${e.jaar}-${e.titel}`}
            isSelected={hover === i}
            onMouseEnter={() => setHover(i)}
            startContent={<Text type="figure">{String(e.jaar)}</Text>}
            label={
              <Text size="xl" weight="bold">
                {e.titel}
              </Text>
            }
            endContent={
              e.notitie ? (
                <Badge label={e.notitie} variant={e.notitie === 'Winnaar' ? 'yellow' : 'neutral'} />
              ) : undefined
            }
          />
        ))}
      </List>
    </VStack>
  );

  return (
    <VStack gap={6} className="reveal">
      <Heading level={2} id="agenda">
        Agenda
      </Heading>
      {/* Is er niets gepland, dan komt je ervaring eerst. */}
      {komend.length > 0 ? [gepland, gedaan] : [gedaan, gepland]}
    </VStack>
  );
}

// Back2back: de dj's waarmee je samen draait. Staat pas op de site als src/data/back2back.json gevuld is.
function Back2back() {
  if (back2back.length === 0) return null;
  return (
    <VStack gap={5} className="reveal">
      <VStack gap={2}>
        <Heading level={2} id="back2back">
          Back2back
        </Heading>
        <Text type="large" color="secondary">
          {back2back.length === 1 ? 'Met deze dj deel ik de decks.' : "Met deze dj's deel ik de decks."}
        </Text>
      </VStack>
      <Grid columns={{minWidth: 240, max: 3}} gap={6}>
        {back2back.map((d) => (
          <VStack key={d.naam} gap={3}>
            {d.foto ? (
              <AspectRatio ratio={1} style={frame}>
                <img src={d.foto} alt={d.naam} style={fill} loading="lazy" decoding="async" />
              </AspectRatio>
            ) : null}
            {d.logo ? (
              <img src={d.logo} alt={d.naam} style={{display: 'block', width: '100%', aspectRatio: '568 / 173', objectFit: 'contain', objectPosition: 'left'}} />
            ) : (
              <Text type="display-3" maxLines={2}>
                {d.naam}
              </Text>
            )}
            {d.notitie ? <Text color="secondary">{d.notitie}</Text> : null}
            {d.link ? (
              <Link href={d.link} isExternalLink>
                {d.handle}
              </Link>
            ) : null}
          </VStack>
        ))}
      </Grid>
    </VStack>
  );
}

const stripFotos = fotos.slice(2);
const stripTile = {...tileButton, flexShrink: 0, width: 'clamp(11rem, 24vw, 17rem)', marginInlineEnd: 'var(--spacing-3)'};

function Fotos() {
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <VStack gap={5} className="reveal">
      <Heading level={2} id="fotos">
        Foto&apos;s
      </Heading>
      <Grid columns={{minWidth: 320, max: 2}} gap={3}>
        {fotos.slice(0, 2).map((f, i) => (
          <button
            key={f.src}
            type="button"
            className="tile pop"
            style={tileButton}
            aria-label={`Open ${f.alt}`}
            onClick={() => {
              setIndex(i);
              setIsOpen(true);
            }}>
            <AspectRatio ratio={4 / 5} style={frame}>
              <img src={f.src} srcSet={f.srcSet} sizes="(max-width: 44rem) 100vw, 34rem" alt={f.alt} style={fill} loading="lazy" decoding="async" />
            </AspectRatio>
          </button>
        ))}
      </Grid>
      {/* De fotostrip: twee keer dezelfde rij, zodat de lus naadloos is; de kopie is onzichtbaar voor toetsenbord en schermlezer. */}
      <HStack paddingBlock={3} style={{overflow: 'clip'}}>
        <HStack className="strip" style={{width: 'max-content'}}>
          {[...stripFotos, ...stripFotos].map((f, k) => {
            const i = 2 + (k % stripFotos.length);
            const kopie = k >= stripFotos.length;
            return (
              <button
                key={`${f.src}-${k}`}
                type="button"
                className="tile pop"
                style={stripTile}
                aria-label={`Open ${f.alt}`}
                aria-hidden={kopie || undefined}
                tabIndex={kopie ? -1 : undefined}
                onClick={() => {
                  setIndex(i);
                  setIsOpen(true);
                }}>
                <AspectRatio ratio={1} style={frame}>
                  <img src={f.klein} alt={f.alt} style={fill} loading="lazy" decoding="async" />
                </AspectRatio>
              </button>
            );
          })}
        </HStack>
      </HStack>
      {isOpen ? (
        <Suspense fallback={null}>
          <Lightbox isOpen={isOpen} onOpenChange={setIsOpen} media={fotos} index={index} onIndexChange={setIndex} hasZoom />
        </Suspense>
      ) : null}
    </VStack>
  );
}

function Boekingen() {
  return (
    <Section variant="ember" paddingBlock={10} paddingInline={6}>
      <VStack gap={5} style={container} className="reveal">
        <Heading level={2} id="boekingen" type="display-2" style={{textShadow: 'none'}}>
          Boekingen
        </Heading>
        <Text type="large" as="p" display="block" textWrap="pretty">
          {boekingen.tekst}
        </Text>
        <HStack gap={4} wrap="wrap">
          <Button label={`Mail ${boekingen.email}`} variant="secondary" size="lg" href={mailto} />
          <Button label="Stuur een DM op Instagram" variant="secondary" size="lg" href={boekingen.instagramDm} target="_blank" />
        </HStack>
      </VStack>
    </Section>
  );
}

function Footer() {
  const zichtbareSocials = socials.filter((s) => s.url);
  return (
    <VStack gap={6} paddingBlock={8} paddingInline={6} style={container} as="footer">
      <img src={logo.src} alt={logo.alt} style={{...logoImg, ...mastLogo}} loading="lazy" width={745} height={173} />
      <Grid columns={{minWidth: 240, max: 2}} gap={6}>
        <VStack gap={2}>
          <Heading level={3}>Volg mij</Heading>
          <HStack gap={5} wrap="wrap">
            {zichtbareSocials.map((s) => (
              <Link key={s.naam} href={s.url} isExternalLink>
                {s.handle ? `${s.naam}: ${s.handle}` : s.naam}
              </Link>
            ))}
          </HStack>
        </VStack>
        <VStack gap={1}>
          <Text type="supporting" color="secondary">
            {fotograaf}
          </Text>
          <Text type="supporting" color="secondary">
            © {new Date().getFullYear()} {dj.naam}, {dj.echteNaam}
          </Text>
        </VStack>
      </Grid>
    </VStack>
  );
}

export default function App() {
  useEffect(() => startBeweging(), []);
  useEffect(() => startOvergangen(), []);
  return (
    <Layout
      content={
        <LayoutContent role="main" padding={0} style={{background: 'var(--color-background-body)', overflow: 'visible'}}>
          <VStack paddingInline={6} id="top">
            <Nav />
          </VStack>
          <Hero />
          <Banden />
          <VStack paddingInline={6} paddingBlock={10}>
            <VStack gap={10} style={container}>
              <Mixes />
              <OverMij />
              <AchterDeDecks />
              <Agenda />
              <Back2back />
              <Fotos />
              <Instagram />
              <TikTok />
            </VStack>
          </VStack>
          <Boekingen />
          <Footer />
          <Onderbalk />
        </LayoutContent>
      }
    />
  );
}
