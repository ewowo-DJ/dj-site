// Wat onderaan blijft staan terwijl je scrolt: op een gsm de boekknop, en zodra je een mix opzet de speler.
import {useEffect, useState} from 'react';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Icon} from '@astryxdesign/core/Icon';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {pauzeer, wissel} from './muziek';

const vast = {position: 'fixed', insetInline: 0, bottom: 0, zIndex: 10, pointerEvents: 'none'};
const balk = {pointerEvents: 'auto', background: 'var(--color-background-popover)', borderBlockStart: '2px solid var(--color-border)', paddingBlockEnd: 'calc(var(--spacing-3) + env(safe-area-inset-bottom))'};
const midden = {width: '100%', maxWidth: 1120, marginInline: 'auto'};

// De boekknop is weg zolang de hero, de boekingen of de footer al in beeld zijn.
function useBoekknop() {
  const [toon, setToon] = useState(false);
  useEffect(() => {
    const inBeeld = new Set();
    const io = new IntersectionObserver((items) => {
      items.forEach((it) => (it.isIntersecting ? inBeeld.add(it.target) : inBeeld.delete(it.target)));
      setToon(inBeeld.size === 0);
    });
    document.querySelectorAll('.hero-photo, #boekingen, footer').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return toon;
}

export default function Onderbalk() {
  const toonBoek = useBoekknop();
  const [mix, setMix] = useState(null); // {speelt, titel}, of null zolang er niets opstaat
  const [stand, setStand] = useState(0);

  useEffect(() => {
    const opMuziek = (e) => setMix((m) => (e.detail.speelt || m ? e.detail : m));
    const opStand = (e) => setStand(Math.round(e.detail * 1000) / 10);
    window.addEventListener('ewowo-muziek', opMuziek);
    window.addEventListener('ewowo-stand', opStand);
    return () => {
      window.removeEventListener('ewowo-muziek', opMuziek);
      window.removeEventListener('ewowo-stand', opStand);
    };
  }, []);

  return (
    <>
      {/* Ruimte onder de footer, zodat de spelerbalk er niets van afdekt. */}
      {mix ? <VStack style={{height: '5.5rem'}} /> : null}
      <VStack style={vast}>
        <HStack justify="end" paddingInline={5} paddingBlockEnd={5} className={toonBoek ? 'boek-zweef toon' : 'boek-zweef'}>
          <Button label="Boek EWOWO" variant="primary" size="lg" href="#boekingen" />
        </HStack>
        {mix ? (
          <VStack as="section" aria-label="Muziekspeler" paddingInline={6} paddingBlock={3} style={balk}>
            <HStack gap={4} align="center" style={midden}>
              <Button label={mix.speelt ? 'Pauze' : 'Speel'} variant="primary" size="sm" onClick={wissel} />
              <VStack gap={2} style={{flex: 1, minWidth: 0}}>
                <Text weight="bold" maxLines={1}>
                  {mix.titel}
                </Text>
                <ProgressBar label="Hoe ver de mix is" isLabelHidden value={stand} />
              </VStack>
              <IconButton
                label="Stop en sluit de speler"
                variant="ghost"
                icon={<Icon icon="close" />}
                onClick={() => {
                  pauzeer();
                  setMix(null);
                }}
              />
            </HStack>
          </VStack>
        ) : null}
      </VStack>
    </>
  );
}
