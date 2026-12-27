// Instagram-sjablonen: kies een soort en een foto, pas de tekst aan en bewaar het beeld.
// Staat op /sjablonen.html. Alles gebeurt in de browser; er wordt niets verstuurd.
import {useEffect, useRef, useState} from 'react';
import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {TextInput} from '@astryxdesign/core/TextInput';
import {FileInput} from '@astryxdesign/core/FileInput';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {dj, fotos, letterFotos, logo} from './content';
import {laadBeeld, teken} from './tekenSjabloon';

const soorten = {
  optreden: {label: 'Optreden', kader: false, titel: 'Naam van het feest', regel: 'za 14 maart, 22u', balk: 'Tot op de dansvloer!'},
  mix: {label: 'Nieuwe mix', kader: true, titel: 'Nieuwe mix', regel: 'Nu op SoundCloud', balk: 'Luister via de link in bio'},
  bedankt: {label: 'Bedankt', kader: false, titel: 'Merci!', regel: 'Naam van het feest', balk: 'Wie was erbij?'},
  boek: {label: 'Boek mij', kader: true, titel: 'Dj nodig?', regel: dj.genres.join(' / '), balk: 'Stuur een DM of mail'},
};
const keuzes = [{src: dj.heroFoto.src, klein: dj.heroFoto.src.replace('w_2000', 'w_640'), alt: dj.heroFoto.alt}, {src: dj.portret.src, klein: letterFotos[2], alt: dj.portret.alt}, ...fotos];

const fotoKnop = {appearance: 'none', padding: 0, border: 0, background: 'none', cursor: 'pointer', borderRadius: 'var(--radius-page)', overflow: 'hidden', aspectRatio: '1'};
const fotoBeeld = {width: '100%', height: '100%', objectFit: 'cover', display: 'block'};
const voorbeeld = {width: '100%', maxHeight: '80dvh', objectFit: 'contain', objectPosition: 'top left', display: 'block'};
const container = {width: '100%', maxWidth: 1120, marginInline: 'auto'};
const tekstVan = ({titel, regel, balk}) => ({titel, regel, balk});

export default function Sjablonen() {
  const canvas = useRef(null);
  const [soort, setSoort] = useState('optreden');
  const [formaat, setFormaat] = useState('post');
  const [tekst, setTekst] = useState(tekstVan(soorten.optreden));
  const [bron, setBron] = useState(keuzes[0].src);
  const [bestand, setBestand] = useState(null);
  const [beelden, setBeelden] = useState({});
  const [fout, setFout] = useState('');

  // De letters en het logo één keer laden, de foto telkens als je een andere kiest.
  useEffect(() => {
    Promise.all([laadBeeld(logo.src), ...['400 40px Bungee', '700 40px Silkscreen', '700 40px Chivo'].map((f) => document.fonts.load(f))]).then(([l]) => setBeelden((b) => ({...b, logo: l})));
  }, []);
  useEffect(() => {
    let weg = false;
    laadBeeld(bron)
      .then((foto) => {
        if (weg) return;
        setFout('');
        setBeelden((b) => ({...b, foto}));
      })
      .catch(() => !weg && setFout('Deze foto kan niet geladen worden. Kies een andere, liefst een jpg of png.'));
    return () => {
      weg = true;
    };
  }, [bron]);
  useEffect(() => {
    if (beelden.logo) teken(canvas.current, {formaat, kader: soorten[soort].kader, ...tekst, ...beelden});
  }, [formaat, soort, tekst, beelden]);

  const kiesBestand = (f) => {
    setBestand(f);
    if (bron.startsWith('blob:')) URL.revokeObjectURL(bron);
    setBron(f ? URL.createObjectURL(f) : keuzes[0].src);
  };

  // Op een gsm opent het deelmenu (daar zit ook 'Bewaar'); op een computer wordt het een download.
  const bewaar = async () => {
    const blob = await new Promise((r) => canvas.current.toBlob(r, 'image/png'));
    const naam = `ewowo-${soort}-${formaat}.png`;
    const file = new File([blob], naam, {type: 'image/png'});
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({files: [file]})) {
      await navigator.share({files: [file]}).catch(() => {});
      return;
    }
    const url = URL.createObjectURL(blob);
    Object.assign(document.createElement('a'), {href: url, download: naam}).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const veld = (naam, label) => <TextInput label={label} value={tekst[naam]} onChange={(v) => setTekst((t) => ({...t, [naam]: v}))} />;

  return (
    <Layout
      content={
        <LayoutContent role="main" padding={0} style={{background: 'var(--color-background-body)', overflow: 'visible'}}>
          <VStack gap={6} paddingInline={6} paddingBlock={8}>
            <VStack gap={6} style={container}>
              <Heading level={1}>Instagram-sjablonen</Heading>
              <Grid columns={{minWidth: 300, max: 2}} gap={8}>
                <VStack gap={5}>
                  <HStack gap={3} wrap="wrap">
                    <SegmentedControl
                      label="Soort"
                      value={soort}
                      onChange={(s) => {
                        setSoort(s);
                        setTekst(tekstVan(soorten[s]));
                      }}>
                      {Object.entries(soorten).map(([k, s]) => (
                        <SegmentedControlItem key={k} value={k} label={s.label} />
                      ))}
                    </SegmentedControl>
                    <SegmentedControl label="Formaat" value={formaat} onChange={setFormaat}>
                      <SegmentedControlItem value="post" label="Post" />
                      <SegmentedControlItem value="story" label="Story" />
                    </SegmentedControl>
                  </HStack>
                  {veld('titel', 'Titel')}
                  {veld('regel', 'Regel eronder')}
                  {veld('balk', 'Oranje balk (mag leeg)')}
                  <VStack gap={2}>
                    <Text weight="bold">Foto</Text>
                    <Grid columns={4} gap={2}>
                      {keuzes.map((f) => (
                        <button key={f.src} type="button" className="keuze" style={fotoKnop} aria-label={f.alt} aria-pressed={bron === f.src} onClick={() => { setBestand(null); setBron(f.src); }}>
                          <img src={f.klein} alt="" style={fotoBeeld} loading="lazy" />
                        </button>
                      ))}
                    </Grid>
                  </VStack>
                  <FileInput label="Of een eigen foto" value={bestand} onChange={kiesBestand} accept="image/*" placeholder="Kies een foto" status={fout ? {type: 'error', message: fout} : undefined} />
                </VStack>
                <VStack gap={5}>
                  <canvas ref={canvas} role="img" aria-label="Voorbeeld van je beeld" style={voorbeeld} />
                  <HStack>
                    <Button label="Bewaar het beeld" variant="primary" size="lg" isDisabled={!beelden.foto || !beelden.logo} onClick={bewaar} />
                  </HStack>
                </VStack>
              </Grid>
            </VStack>
          </VStack>
        </LayoutContent>
      }
    />
  );
}
