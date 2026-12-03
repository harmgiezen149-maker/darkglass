// Ingebouwde referentie: de officiële bloklijst van KosmOS 1.20 plus wat
// Darkglass publiek over de parameters heeft gepubliceerd. De blok-editor
// vergelijkt de catalogus hiermee (zonder API-kosten) en toont de verschillen
// als voorstellen; niets wordt zonder akkoord overschreven.
//
// Bronnen (allemaal openbaar):
//  - Bloklijst v1.20.0:  https://www.darkglass.com/pages/anagram-manual
//  - Changelogs 1.16–1.20: https://www.darkglass.com/products/anagram
//  - Handleiding (KosmOS 1.17), hoofdstuk Blocks: https://api.darkglass.com/static/Anagram-Manual.pdf
//  - Productpagina's van de originele pedalen op darkglass.com
//
// Parameters staan er alleen in als een van deze bronnen ze noemt. Van de
// meeste effectblokken publiceert Darkglass geen parameterlijst; die blokken
// komen er alleen met naam in (status "onbevestigd"), zodat de AI ze kent maar
// er geen waarden voor verzint.

var VERSIE = '1.20';
var DATUM = '2026-12-03';
var BLOKLIJST = 'https://www.darkglass.com/pages/anagram-manual';
var CHANGELOG = 'https://www.darkglass.com/products/anagram';
var HANDLEIDING = 'https://api.darkglass.com/static/Anagram-Manual.pdf';

function bron(url, kosmos) {
  return { type: 'darkglass', kosmos: kosmos || VERSIE, url: url, datum: DATUM };
}

// Korte schrijfwijze voor parameters.
function knop(naam, min, max, eenheid) {
  var p = { naam: naam, type: 'knop' };
  if (min != null) p.min = min;
  if (max != null) p.max = max;
  if (eenheid) p.eenheid = eenheid;
  return p;
}
function keuze(naam, opties) {
  return { naam: naam, type: 'keuze', opties: opties };
}
function tekst(naam, omschrijving) {
  return { naam: naam, type: 'tekst', omschrijving: omschrijving };
}

var POLARITEIT = keuze('Polarity', ['Normal', 'Inverted']);
var EQ_POSITIE = keuze('EQ Position', ['Pre', 'Post']);

// Alleen een naam bekend: het blok staat in de officiële lijst, de parameters niet.
function alleenNaam(sectie, naam, basis, extra) {
  return Object.assign({ sectie: sectie, naam: naam, basis: basis, status: 'onbevestigd', bron: bron(BLOKLIJST) }, extra || {});
}

var KASTEN_BAS = ['Black and Yellow 4x10', 'California Bass 4x10', 'Darkglass Neo 2x12', 'Darkglass Neo 4x10',
  'Fruity Bass 1x15', 'Fruity Bass 4x10', 'Fruity Bass 8x10', 'Garden of 1x18', 'Garden of 4x10',
  'Modern Bass 1x15', 'Modern Bass 2x10', 'Modern Bass 4x10', 'Modern Bass 8x10', 'Mountainino 6x10',
  'Peggy 1x15', 'Peggy 4x10', 'Peggy 8x10', 'SWIRL 1x15', 'SWIRL 4x10', 'SWIRL 8x10', 'Vintage Peggy 8x10',
  'Peggy Fliptop 1x15', 'SWE Nordline 4x10'];
var KASTEN_GITAAR = ['California Combo 2x12', 'Fashionista 4x12', 'Modern 4x12', 'Panzer 4x12', 'Topper 2x12 Combo', 'Vintage London 4x12'];
var KASTEN_ARTIEST = ['Dave Beta52A', 'Dave D12e', 'Dave MD421', 'Dave MD441', 'Forrester Bitey', 'Forrester Clear',
  'Forrester Monster', 'Forrester Punch', 'Forrester Thick', 'Jon 2x12', 'Jon 4x10', 'Jon 8x10', 'Nolly Blend',
  'Nolly AllTheMids', 'Nolly ScoopyDoo', 'Nolly RolledOff', 'Nolly VintageStack', 'Nolly Mega-Meld-IR'];
var MICROFOONS = ['Condenser 103', 'Condenser 414', 'Condenser 67', 'Dynamic 112', 'Dynamic 421', 'Dynamic 52', 'Dynamic 7',
  'Condenser 184', 'Dynamic 57', 'Dynamic 906', 'Ribbon 121', 'Ribbon 160'];

var AMP = 'PREAMP / AMP', DRIVE = 'DRIVE', COMP = 'COMPRESSOR', EQ = 'EQ / FILTER', MOD = 'MODULATIE',
  PITCH = 'PITCH / OCTAVE', DELAY = 'DELAY', REVERB = 'REVERB', CAB = 'CABINET / IR', LOADERS = 'LOADERS & UTILITIES', UTIL = 'UTILITY';

var BLOKKEN = [
  // ---------- Amps & Cabs ----------
  { sectie: AMP, naam: '70s Peggy', vorigeNamen: ['Peggy Bass'], basisNieuw: 'Basversterker uit de Peggy-familie (jaren 70)',
    reden: 'In bloklijst v1.5 heette dit blok "Peggy Bass"; in v1.20 staat op die plek "70s Peggy".', bron: bron(BLOKLIJST) },
  { sectie: AMP, naam: 'Peggy Classic', verplaats: true, basisNieuw: 'Klassieke basversterker uit de Peggy-familie (sinds 1.16)', status: 'onbevestigd', bron: bron(CHANGELOG, '1.16'), reden: 'Versterker hoort bij Amps (stond in een losse sectie).' },
  { sectie: AMP, naam: 'Peggy Fliptop', verplaats: true, basisNieuw: 'Vintage flip-top basversterker (sinds 1.16)', status: 'onbevestigd', bron: bron(CHANGELOG, '1.16'), reden: 'Versterker hoort bij Amps (stond in een losse sectie).' },
  alleenNaam(AMP, 'Super California', 'Basversterker (Amps, sinds de eerste KosmOS-versies)'),
  alleenNaam(AMP, 'Kallinen Kruukkeri', 'Basversterker (Amps, sinds de eerste KosmOS-versies)'),
  alleenNaam(AMP, 'Tiny Lark III', 'Basversterker (Amps)'),
  alleenNaam(AMP, 'SWE TC650', 'Basversterker (Amps)'),
  alleenNaam(AMP, 'Modern ISOBRICK 750', 'Basversterker (Amps)'),
  alleenNaam(AMP, 'Modern ISOBRICK 750 OD', 'Basversterker met overdrive-kanaal (Amps)'),
  alleenNaam(AMP, 'Fruity HB 500', 'Basversterker (Amps)'),
  alleenNaam(AMP, 'Hi-Five 103', 'Basversterker (Amps)'),

  { sectie: CAB, naam: 'IR Loader', modus: 'samenvoegen', vereistParameter: 'Cabinet', alleenBestaand: true, bron: bron(BLOKLIJST),
    reden: 'Volledige kastenlijst van v1.20 (o.a. Black and Yellow, California Bass, Darkglass Neo 2x12, Peggy Fliptop 1x15, SWE Nordline, Nolly VintageStack/Mega-Meld) en de juiste microfoons: baskasten Condenser 103/414/67 en Dynamic 112/421/52/7, gitaarkasten Condenser 184, Dynamic 421/57/906 en Ribbon 121/160.',
    parameters: [
      keuze('Cabinet', KASTEN_BAS.concat(KASTEN_GITAAR, KASTEN_ARTIEST)),
      keuze('Microphone', MICROFOONS)
    ] },

  // ---------- Overdrive & Distortion ----------
  { sectie: DRIVE, naam: 'Microtubes X', modus: 'vervang', status: 'onbevestigd', bron: bron('https://www.darkglass.com/products/microtubes-x'),
    reden: 'Bediening van het originele Microtubes X-pedaal (darkglass.com) in plaats van Bass/Treble. Controleer de schaal op het apparaat.',
    notitie: 'Parameters volgens het originele pedaal; schaal van Drive/Level/Mix nog controleren op de Anagram.',
    parameters: [knop('Drive', 0, 10), knop('Level', 0, 10), knop('Mix', 0, 100, '%'),
      knop('High-Pass Freq', 100, 1000, 'Hz'), knop('Low-Pass Freq', 50, 500, 'Hz'), knop('Mids', -12, 12, 'dB')] },
  alleenNaam(DRIVE, 'Entropia', 'Darkglass multiband-distortion: drie banden (laag, midden, hoog) met elk een eigen vervorming'),
  alleenNaam(DRIVE, 'Atomic Sans', 'Overdrive/distortion (Overdrive & Distortion)'),
  alleenNaam(DRIVE, 'Green PiRate Fuzz', 'Fuzz'),
  alleenNaam(DRIVE, 'Mood Fuzz', 'Fuzz'),

  // ---------- EQs, Filters & Dynamics ----------
  { sectie: COMP, naam: 'FET Compressor', vorigeNamen: ['Luminal FET Compressor'], basisNieuw: 'FET-compressor', status: 'onbevestigd', bron: bron(BLOKLIJST), reden: 'Officiële naam in de bloklijst v1.20.' },
  alleenNaam(EQ, 'Amp EQ', 'EQ in de stijl van een versterker-toonregeling'),
  alleenNaam(EQ, 'Generic 6-Band EQ', 'Grafische 6-bands-EQ (naast de Darkglass 6-Band EQ)'),
  { sectie: EQ, naam: 'Hi-Pass + Lo-Pass Filter', vorigeNamen: ['HPF+LPF', 'HPF + LPF'], verplaats: true, modus: 'samenvoegen', status: 'onbevestigd', bron: bron(CHANGELOG, '1.16'),
    basis: 'Hi-Pass en Lo-Pass Filter gecombineerd in één blok (sinds 1.16)',
    reden: 'Officiële naam; parameters zoals de losse Hi-Pass en Lo-Pass blokken.',
    parameters: [knop('HPF Frequency', 20, 500, 'Hz'), keuze('HPF Slope', ['6 dB/oct', '12 dB/oct', '18 dB/oct', '24 dB/oct']),
      knop('LPF Frequency', 1, 20, 'kHz'), keuze('LPF Slope', ['6 dB/oct', '12 dB/oct', '18 dB/oct', '24 dB/oct'])] },
  alleenNaam(EQ, 'Gravitron', 'Envelope filter'),
  alleenNaam(EQ, 'mo**erf***r', 'Envelope filter'),
  { sectie: EQ, naam: 'Nembrini Audio Noise Gate', vorigeNamen: ['NA Noise Gate'], verplaats: true, basis: 'Noise gate van Nembrini Audio',
    reden: 'Volledige naam uit de bloklijst; hoort bij EQs, Filters & Dynamics.', bron: bron(BLOKLIJST) },
  { sectie: EQ, naam: 'Wauwa', status: 'onbevestigd', modus: 'samenvoegen', bron: bron(CHANGELOG),
    basis: 'Wah-blok (EQs, Filters & Dynamics); sinds 1.20 met Intensity en Bypass Position',
    notitie: 'Alleen de in 1.20 toegevoegde regelaars zijn gepubliceerd; overige parameters nog aanvullen vanaf het apparaat.',
    parameters: [knop('Intensity'), tekst('Bypass Position', 'stand van het pedaal waarbij het blok uitschakelt')] },

  // ---------- Modulation & Pitch ----------
  { sectie: PITCH, naam: 'Sublime Octaver', vorigeNamen: ['Sublime Octaver mono'], basisNieuw: 'Monofone octaver', status: 'onbevestigd', bron: bron(BLOKLIJST), reden: 'Officiële naam (monofoon).' },
  { sectie: PITCH, naam: 'Subcitri Octaver', vorigeNamen: ['Subcitri Octaver poly'], basisNieuw: 'Polyfone octaver', status: 'onbevestigd', bron: bron(BLOKLIJST), reden: 'Officiële naam (polyfoon).' },
  alleenNaam(PITCH, 'Sublemon Octaver', 'Monofone octaver'),
  alleenNaam(PITCH, 'Pitch Shifter', 'Polyfone pitch shifter'),
  { sectie: PITCH, naam: 'Pitch Bender', status: 'onbevestigd', modus: 'samenvoegen', bron: bron(CHANGELOG), basis: 'Pitch bender; sinds 1.20 met Dry Level',
    notitie: 'Alleen Dry Level is gepubliceerd; overige parameters nog aanvullen vanaf het apparaat.',
    parameters: [knop('Dry Level')] },
  alleenNaam(MOD, 'Vibralis Vibrato', 'Vibrato'),
  alleenNaam(MOD, 'Pheral 91 Phaser', 'Phaser'),

  // ---------- Delays & Reverbs ----------
  alleenNaam(DELAY, 'Modulation Delay', 'Delay met modulatie'),
  alleenNaam(REVERB, 'Shimmer Reverb', 'Shimmer-galm (mono/stereo)'),

  // ---------- Utilities & Loaders (handleiding KosmOS 1.17) ----------
  { sectie: LOADERS, naam: 'User Cabinet', status: 'geverifieerd', modus: 'vervang', bron: bron(HANDLEIDING, '1.17'),
    basis: 'Laadt eigen kast-IR\'s (Cabinet Loader in de handleiding)',
    parameters: [tekst('Cabinet', 'eigen IR-bestand, via de Darkglass Suite op het apparaat gezet'), knop('Blend'), knop('Level')] },
  { sectie: LOADERS, naam: 'Neural Amp', status: 'geverifieerd', modus: 'samenvoegen', bron: bron(HANDLEIDING, '1.17'), basisNieuw: 'Laadt NAM/AIDA-X-modellen van versterkers, met ingebouwde Amp EQ',
    reden: 'Regelaars volgens de handleiding: input/output gain, model en een Amp EQ voor of na het model.',
    parameters: [tekst('Model', 'NAM- of AIDA-X-model (A2 Full of Lite)'), knop('Input Gain'), knop('Output Gain'),
      knop('Low'), knop('Low-Mid'), knop('High-Mid'), knop('Treble'), EQ_POSITIE] },
  { sectie: LOADERS, naam: 'Neural Pedal', status: 'geverifieerd', modus: 'samenvoegen', bron: bron(HANDLEIDING, '1.17'), basisNieuw: 'Laadt NAM/AIDA-X-modellen van pedalen en preamps, met Blend',
    reden: 'Regelaars volgens de handleiding: input/output gain, model en Blend.',
    parameters: [tekst('Model', 'NAM- of AIDA-X-model van een pedaal of preamp'), knop('Input Gain'), knop('Output Gain'), knop('Blend')] },
  { sectie: LOADERS, naam: 'Neural Loader', status: 'geverifieerd', modus: 'samenvoegen', bron: bron(HANDLEIDING, '1.17'), basisNieuw: 'Algemene loader voor NAM/AIDA-X-modellen',
    reden: 'Regelaars volgens de handleiding: alleen input/output gain en model.',
    parameters: [tekst('Model', 'NAM- of AIDA-X-model'), knop('Input Gain'), knop('Output Gain')] },
  { sectie: LOADERS, naam: 'TONE3000', modus: 'vervang', status: 'onbevestigd', bron: bron(CHANGELOG, '1.18.1'), basisNieuw: 'Loader voor TONE3000-Tonepacks (NAM A2-modellen en IR\'s)',
    reden: 'Blend en EQ Position zijn in 1.18.1 toegevoegd; de kapotte "6-band EQ"-keuze vervalt.',
    parameters: [tekst('Model', 'NAM A2-model of IR uit een TONE3000-Tonepack'), knop('Input'), knop('Output'), knop('Blend'), knop('Level'), EQ_POSITIE] },

  { sectie: UTIL, naam: 'Gain', modus: 'samenvoegen', bron: bron(BLOKLIJST), reden: 'Volgens de bloklijst heeft Gain een polariteitsschakelaar.',
    parameters: [POLARITEIT] },
  alleenNaam(UTIL, 'Volume Pedal', 'Volumepedaal (te bedienen met een expressiepedaal)'),
  { sectie: UTIL, naam: 'Output', status: 'geverifieerd', modus: 'vervang', bron: bron(HANDLEIDING, '1.17'),
    basis: 'Stuurt het signaal op dit punt in de keten naar een uitgangspaar (slaat de Global EQ over)',
    parameters: [keuze('Output', ['Out 1-2 XLR', 'Out 3-4 Jack'])] },
  { sectie: UTIL, naam: 'Send', status: 'geverifieerd', modus: 'vervang', bron: bron(HANDLEIDING, '1.17'),
    basis: 'Stuurt (een deel van) het signaal naar de Send-uitgang',
    parameters: [knop('Send Level'), knop('Through Level')] },
  { sectie: UTIL, naam: 'Return', status: 'geverifieerd', modus: 'vervang', bron: bron(HANDLEIDING, '1.17'),
    basis: 'Haalt een extern signaal binnen via de Return-ingang',
    parameters: [knop('Blend'), knop('Output Level'), POLARITEIT] },
  { sectie: UTIL, naam: 'FX Loop', status: 'geverifieerd', modus: 'vervang', bron: bron(HANDLEIDING, '1.17'),
    basis: 'Send en Return in één blok, voor een extern effect in de keten',
    parameters: [knop('Send Level'), knop('Blend'), knop('Output Level'), POLARITEIT] }
];

var VERWIJDER = [
  { naam: 'Peggy Fliptop 1x15"', reden: 'Dit is een kast-IR (keuze "Peggy Fliptop 1x15" in de IR Loader), geen apart blok.' }
];

function referentie() {
  return { versie: VERSIE, datum: DATUM, bronnen: [BLOKLIJST, CHANGELOG, HANDLEIDING], blokken: BLOKKEN, verwijder: VERWIJDER };
}

module.exports = { VERSIE: VERSIE, referentie: referentie };
