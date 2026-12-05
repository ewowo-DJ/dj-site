import {useState} from 'react';
import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Grid} from '@astryxdesign/core/Grid';
import {List, ListItem} from '@astryxdesign/core/List';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Section} from '@astryxdesign/core/Section';
import {Lightbox} from '@astryxdesign/core/Lightbox';
import {dj, mixes, optredens, ervaring, fotos, fotograaf, boekingen, socials} from './content';

const fill = {width: '100%', height: '100%', objectFit: 'cover'};
const frame = {borderRadius: 'var(--radius-page)', overflow: 'hidden'};
const tileButton = {all: 'unset', cursor: 'zoom-in', display: 'block'};
const embed = {width: '100%', height: '10rem', border: 0, borderRadius: 'var(--radius-page)'};

const vandaag = new Date().toISOString().slice(0, 10);
const datumFormaat = new Intl.DateTimeFormat('nl-NL', {
  weekday: 'short',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
const formatDatum = (iso) => datumFormaat.format(new Date(`${iso}T12:00:00`));

const navItems = [
  ['Over mij', '#over-mij'],
  ['Mixes', '#mixes'],
  ['Agenda', '#agenda'],
  ["Foto's", '#fotos'],
  ['Boekingen', '#boekingen'],
];

function SectieKop({id, titel, tekst}) {
  return (
    <VStack gap={2}>
      <Heading level={2} id={id}>
        {titel}
      </Heading>
      {tekst && <Text color="secondary">{tekst}</Text>}
    </VStack>
  );
}

function Optredens() {
  const komend = optredens
    .filter((o) => o.datum >= vandaag)
    .sort((a, b) => a.datum.localeCompare(b.datum));

  return (
    <VStack gap={6}>
      <SectieKop id="agenda" titel="Agenda" />
      <VStack gap={2}>
        <Heading level={3}>Komende optredens</Heading>
        {komend.length > 0 ? (
          <List hasDividers edge="flush">
            {komend.map((o) => (
              <ListItem
                key={`${o.datum}-${o.locatie}`}
                label={`${o.locatie} · ${o.stad}`}
                description={formatDatum(o.datum)}
                href={o.ticketUrl || undefined}
                target={o.ticketUrl ? '_blank' : undefined}
                rel={o.ticketUrl ? 'noopener noreferrer' : undefined}
                endContent={o.ticketUrl ? <Text color="accent">Tickets</Text> : undefined}
              />
            ))}
          </List>
        ) : (
          <Text color="secondary">
            Er staan nu geen optredens gepland. Volg me op Instagram voor nieuwe data.
          </Text>
        )}
      </VStack>
      {ervaring.length > 0 && (
        <VStack gap={2}>
          <Heading level={3}>Ervaring</Heading>
          <List hasDividers edge="flush">
            {ervaring.map((e) => (
              <ListItem
                key={`${e.jaar}-${e.titel}`}
                label={e.titel}
                description={String(e.jaar)}
                endContent={
                  e.notitie ? (
                    <Badge label={e.notitie} variant={e.notitie === 'Winnaar' ? 'yellow' : 'neutral'} />
                  ) : undefined
                }
              />
            ))}
          </List>
        </VStack>
      )}
    </VStack>
  );
}

function Fotos() {
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <VStack gap={6}>
      <SectieKop id="fotos" titel="Foto's" />
      <Grid columns={{minWidth: 220}} gap={3}>
        {fotos.map((f, i) => (
          <button
            key={f.src}
            type="button"
            style={tileButton}
            aria-label={`Open ${f.alt}`}
            onClick={() => {
              setIndex(i);
              setIsOpen(true);
            }}>
            <AspectRatio ratio={4 / 3} style={frame}>
              <img src={f.src} alt={f.alt} style={fill} loading="lazy" />
            </AspectRatio>
          </button>
        ))}
      </Grid>
      <Text type="supporting" color="secondary">
        {fotograaf}
      </Text>
      <Lightbox
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        media={fotos}
        index={index}
        onIndexChange={setIndex}
        hasZoom
      />
    </VStack>
  );
}

export default function App() {
  const zichtbareSocials = socials.filter((s) => s.url);

  return (
    <Layout
      content={
        <LayoutContent role="main" padding={6}>
          <VStack hAlign="center">
            <VStack gap={10} width="100%" maxWidth={1040}>
              {/* Navigatie */}
              <HStack gap={3} justify="between" align="center" wrap="wrap">
                <Text type="large" weight="bold">
                  {dj.naam}
                </Text>
                <HStack gap={1} wrap="wrap">
                  {navItems.map(([label, href]) => (
                    <Button key={href} label={label} variant="ghost" size="sm" href={href} />
                  ))}
                </HStack>
              </HStack>

              {/* Hero */}
              <VStack gap={6} hAlign="center">
                <VStack gap={3} hAlign="center">
                  <Heading level={1} type="display-1" justify="center" textWrap="balance">
                    {dj.naam}
                  </Heading>
                  <Text type="large" color="secondary" justify="center" textWrap="balance">
                    {dj.slogan}
                  </Text>
                </VStack>
                <HStack gap={3} wrap="wrap" justify="center">
                  <Button label="Boek mij" variant="primary" href="#boekingen" />
                  <Button label="Luister mixes" variant="secondary" href="#mixes" />
                </HStack>
              </VStack>
              <Section variant="transparent" padding={0}>
                <AspectRatio ratio={16 / 9} style={frame}>
                  <img
                    src={dj.heroFoto.src}
                    alt={dj.heroFoto.alt}
                    style={{...fill, objectPosition: dj.heroFoto.positie}}
                  />
                </AspectRatio>
              </Section>

              {/* Over mij */}
              <Grid columns={{minWidth: 300, max: 2}} gap={8} align="center">
                <AspectRatio ratio={4 / 5} style={frame}>
                  <img
                    src={dj.portret.src}
                    alt={dj.portret.alt}
                    style={{...fill, objectPosition: dj.portret.positie}}
                  />
                </AspectRatio>
                <VStack gap={4}>
                  <SectieKop id="over-mij" titel="Over mij" tekst={dj.intro} />
                  <Text color="secondary">{dj.echteNaam}</Text>
                  {dj.bio.map((alinea) => (
                    <Text key={alinea} as="p" display="block">
                      {alinea}
                    </Text>
                  ))}
                  <HStack gap={2} wrap="wrap">
                    {dj.genres.map((g) => (
                      <Badge key={g} label={g} variant="purple" />
                    ))}
                    {dj.kenmerken.map((k) => (
                      <Badge key={k} label={k} variant="neutral" />
                    ))}
                  </HStack>
                </VStack>
              </Grid>

              <Divider />

              {/* Mixes */}
              <VStack gap={6}>
                <SectieKop id="mixes" titel="Mixes" tekst="Luister terug wat ik onlangs gedraaid heb." />
                <VStack gap={6}>
                  {mixes.map((m) => (
                    <VStack key={m.titel} gap={2}>
                      <HStack gap={3} justify="between" align="center" wrap="wrap">
                        <VStack gap={0.5}>
                          <Heading level={3}>{m.titel}</Heading>
                          <Text color="secondary">{m.omschrijving}</Text>
                        </VStack>
                        <Button
                          label="Open"
                          size="sm"
                          variant="secondary"
                          href={m.url}
                          target="_blank"
                        />
                      </HStack>
                      {m.embedUrl && (
                        <iframe
                          title={m.titel}
                          src={m.embedUrl}
                          style={embed}
                          loading="lazy"
                          allow="autoplay"
                        />
                      )}
                    </VStack>
                  ))}
                </VStack>
              </VStack>

              <Divider />

              <Optredens />

              <Divider />

              <Fotos />

              <Divider />

              {/* Boekingen & socials */}
              <Grid columns={{minWidth: 300, max: 2}} gap={8}>
                <VStack gap={4}>
                  <SectieKop id="boekingen" titel="Boekingen" tekst={boekingen.tekst} />
                  <HStack>
                    <Button
                      label={`Mail ${boekingen.email}`}
                      variant="primary"
                      href={`mailto:${boekingen.email}`}
                    />
                  </HStack>
                </VStack>
                <VStack gap={2}>
                  <Heading level={3}>Volg mij</Heading>
                  <List hasDividers edge="flush">
                    {zichtbareSocials.map((s) => (
                      <ListItem
                        key={s.naam}
                        label={s.naam}
                        description={s.handle || undefined}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    ))}
                  </List>
                </VStack>
              </Grid>

              <Text type="supporting" color="secondary" justify="center">
                © {new Date().getFullYear()} {dj.naam}
              </Text>
            </VStack>
          </VStack>
        </LayoutContent>
      }
    />
  );
}
