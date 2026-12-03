// Ingebouwde referentie: de officiële bloklijst van KosmOS 1.20 met de
// parameters per blok. De blok-editor vergelijkt de catalogus hiermee (zonder
// API-kosten) en toont de verschillen als voorstellen; niets wordt zonder
// akkoord overschreven.
//
// Bronnen (allemaal openbaar):
//  - Bloklijst v1.20.0: https://www.darkglass.com/pages/anagram-manual
//  - Changelogs 1.16–1.20: https://www.darkglass.com/products/darkglass-suite
//  - Release notes van de testversies ("Pablito"): https://www.darkglass.com/pages/pablito-releases
//  - Handleiding (KosmOS 1.17), hoofdstuk Blocks: https://api.darkglass.com/static/Anagram-Manual.pdf
//  - Open-source blokken van Darkglass op GitHub (exacte parameters, symbolen en id's):
//    Darkglass-Electronics/dark-plugins (Pharos Phaser, Tremora Tremolo),
//    Darkglass-Electronics/dm-Vibrato (Vibralis Vibrato), Darkglass-Electronics/fil4.lv2 (Parametric EQ)
//  - Anagram Marketplace (officiële id's van de marketplace-delays)
//  - Anagram Answers, de blokreferentie van de gebruikerscommunity: per blok de
//    regelaars met bereik en standaardwaarde zoals ze op het apparaat staan
//    (https://anagramanswers.com, sectie "Anagram Block Reference")
//
// Status: "geverifieerd" = uit een bron van Darkglass zelf (handleiding of de
// open-source code); "onbevestigd" = uit de communityreferentie of afgeleid.

var Catalogus = require('../../shared/catalogus');

var VERSIE = '1.20';
var DATUM = '2026-12-03';
var BLOKLIJST = 'https://www.darkglass.com/pages/anagram-manual';
var CHANGELOG = 'https://www.darkglass.com/products/darkglass-suite';
var PABLITO = 'https://www.darkglass.com/pages/pablito-releases';
var HANDLEIDING = 'https://api.darkglass.com/static/Anagram-Manual.pdf';
var GITHUB = 'https://github.com/Darkglass-Electronics';
var FORUM = {
  amps: 'https://anagramanswers.com/forums/amps-cabs.19/',
  drive: 'https://anagramanswers.com/forums/overdrive-distortion.26/',
  eq: 'https://anagramanswers.com/forums/eqs-filters-dynamics.27/',
  delay: 'https://anagramanswers.com/forums/delay-reverbs.29/',
  mod: 'https://anagramanswers.com/forums/modulation-synths-pitch.30/',
  loaders: 'https://anagramanswers.com/forums/loaders-utilities.31/'
};

function bron(url, kosmos, type) {
  return { type: type || 'darkglass', kosmos: kosmos || VERSIE, url: url, datum: DATUM };
}
function community(soort) {
  return bron(FORUM[soort], VERSIE, 'community');
}

// Parameters in de leesbare notatie van de blok-editor, bv. "Drive (0-10), Grunt (On/Off)".
function p(tekst) {
  return Catalogus.parseParameterTekst(tekst);
}
function keuze(naam, opties) {
  return { naam: naam, type: 'keuze', opties: opties };
}
function tekst(naam, omschrijving) {
  return { naam: naam, type: 'tekst', omschrijving: omschrijving };
}

// Instellingen die bij meerdere blokken terugkomen.
var SUBDIVISIE = tekst('Subdivision', 'Tempo ctl off, of een notenwaarde tegen het globale tempo: 1-2, 1-4, 1-8 of 1-16 noot, ook dotted en triplet');
var GALM = 'Mode (Mono/Stereo), Dry (0-10), Wet (0-10), Decay (0-10), Modulation (0-10), Damping (0-10), High Cut (0-10), Low Cut (0-10)';
var DELAY = 'Blend (0-100%), Time (0-10), Range (0.01-0.1 s/0.1-1 s/1-2 s)';
var OCTAVER = 'Clean Level (0-10), Octave Level (0-10), Filter Cutoff (0-10)';
var NIVEAU = '-24 tot 6 dB';

var KASTEN_BAS = ['Black and Yellow 4x10', 'California Bass 4x10', 'Darkglass Neo 2x12', 'Darkglass Neo 4x10',
  'Fruity Bass 1x15', 'Fruity Bass 4x10', 'Fruity Bass 8x10', 'Garden of 1x18', 'Garden of 4x10',
  'Modern Bass 1x15', 'Modern Bass 2x10', 'Modern Bass 4x10', 'Modern Bass 8x10', 'Mountainino 6x10',
  'Peggy 1x15', 'Peggy 4x10', 'Peggy 8x10', 'SWIRL 1x15', 'SWIRL 4x10', 'SWIRL 8x10', 'Vintage Peggy 8x10',
  'Peggy Fliptop 1x15', 'SWE Nordline 4x10'];
var KASTEN_GITAAR = ['California Combo 2x12', 'Fashionista 4x12', 'Modern 4x12', 'Panzer 4x12', 'Topper 2x12 Combo', 'Vintage London 4x12'];
var KASTEN_ARTIEST = ['Dave Beta52A', 'Dave D12e', 'Dave MD421', 'Dave MD441', 'Forrester Bitey', 'Forrester Clear',
  'Forrester Monster', 'Forrester Punch', 'Forrester Thick', 'Jon 2x12', 'Jon 4x10', 'Jon 8x10', 'Nolly Blend',
  'Nolly AllTheMids', 'Nolly ScoopyDoo', 'Nolly RolledOff', 'Nolly VintageStack', 'Nolly Mega-Meld-IR'];
var MIC_BAS = ['Condenser 103', 'Condenser 414', 'Condenser 67', 'Dynamic 112', 'Dynamic 421', 'Dynamic 52', 'Dynamic 7'];
var MIC_GITAAR = ['Condenser 184', 'Dynamic 421', 'Dynamic 57', 'Dynamic 906', 'Ribbon 121', 'Ribbon 160'];
var POSITIES = ['Cap On Axis', 'Cone On Axis', 'Edge On Axis', 'Cap Off Axis', 'Cone Off Axis', 'Edge Off Axis'];

var AMP = 'PREAMP / AMP', DRIVE = 'DRIVE', COMP = 'COMPRESSOR', EQ = 'EQ / FILTER', MOD = 'MODULATIE',
  PITCH = 'PITCH / OCTAVE', SYNTH = 'SYNTH', DEL = 'DELAY', REVERB = 'REVERB', CAB = 'CABINET / IR',
  LOADERS = 'LOADERS & UTILITIES', UTIL = 'UTILITY';

// Blok met de regelaars uit de communityreferentie (vervangt de parameters).
function forum(soort, sectie, naam, parameters, extra) {
  return Object.assign({ sectie: sectie, naam: naam, modus: 'vervang', status: 'onbevestigd', bron: community(soort),
    parameters: typeof parameters === 'string' ? p(parameters) : parameters }, extra || {});
}
// Blok waarvan alleen de naam bekend is.
function alleenNaam(sectie, naam, basis, extra) {
  return Object.assign({ sectie: sectie, naam: naam, basis: basis, status: 'onbevestigd', bron: bron(BLOKLIJST) }, extra || {});
}

var BLOKKEN = [
  // ---------- Preamps ----------
  forum('amps', AMP, 'Harmonic Booster', 'Boost (0-10), Character (0-10), Mid Gain (0-10), Mid Frequency (0-10), Bass (0-10), Treble (0-10)',
    { basisNieuw: 'Darkglass Harmonic Booster (schone preamp met Character en semi-parametrisch midden)' }),
  forum('amps', AMP, 'Leo Bass', 'Volume (0-10), Master (0-10), Bass (0-10), Middle (0-10), Treble (0-10)'),
  forum('amps', AMP, 'Jim Bass', 'Volume (0-10), Master (0-10), Bass (0-10), Middle (0-10), Treble (0-10)'),
  forum('amps', AMP, 'Gentle', 'Bass (0-10), Treble (0-10), Low Cut (On/Off)',
    { basisNieuw: 'Buizen-DI-preamp in Noble-stijl', reden: 'Gentle heeft volgens de blokreferentie alleen Bass, Treble en Low Cut (de lage-tonenfilter kwam erbij in een vroege KosmOS-versie).' }),

  // ---------- Amps ----------
  forum('amps', AMP, '70s Peggy', 'Ultra Lo (On/Off), Ultra Hi (On/Off), Bass (0-10), Midrange (0-10), Mid Shift (1/2/3), Treble (0-10), Level (+/-12 dB)',
    { vorigeNamen: ['Peggy Bass'], basisNieuw: 'Ampeg SVT "Blue Line" (1969–1972)', reden: 'Heette tot bloklijst v1.5 "Peggy Bass" (Blue Line-SVT uit 1969–1972); in v1.20 heet het "70s Peggy".' }),
  forum('amps', AMP, 'Peggy Classic', 'Input (0/-15 dB), Gain (0-10), Ultra Lo (On/Off), Ultra Hi (On/Off), Bass (0-10), Midrange (0-10), Mid Frequency (1/2/3/4/5), Treble (0-10), Master (0-10), Level (0-10)',
    { verplaats: true, basisNieuw: 'Klassieke Ampeg SVT (sinds 1.16)' }),
  forum('amps', AMP, 'Peggy Fliptop', 'Volume (0-10), Bass (0-10), Treble (0-10), Output Level (0-10)',
    { verplaats: true, basisNieuw: 'Ampeg B-15 flip-top (sinds 1.16)' }),
  forum('amps', AMP, 'Super California', 'Volume (-24 tot 0), Bass (0-10), Middle (0-10), Treble (0-10), Master (+/-12 dB)',
    { basisNieuw: 'Basversterker in Fender-stijl' }),
  forum('amps', AMP, 'Kallinen Kruukkeri', 'Mid Contour (On/Off), Bass (0-10), Lo-Mid (0-10), Hi-Mid (0-10), Treble (0-10), Level (+/-12 dB)',
    { vorigeNamen: ['Kallinen-Kruukkeri', 'Gallen-Kallinen'], basisNieuw: 'Gallien-Krueger 800RB' }),
  alleenNaam(AMP, 'Tiny Lark III', 'Basversterker (Amps)'),
  forum('amps', AMP, 'SWIRL-900', 'Gain (0-10), Aura Shaper (0-10), Bass (0-10), Low Mid (0-10), Low Mid Freq (40-200 Hz), Mid (0-10), Mid Freq (200-1500 Hz), Hi Mid (0-10), Hi Mid Freq (1500-6000 Hz), Treble (0-10), Level (0-10)',
    { vorigeNamen: ['Swirl'], basisNieuw: 'SWR SM-900' }),
  forum('amps', AMP, 'SWE TC650', 'Character (On/Off), Gain (0-10), Bass (0-10), Mid (0-10), Mid Freq (57-4000 Hz), Treble (0-10), Bright (0-10), Tube Mode (On/Off), Boost Drive (On/Off), Drive (0-10), Level (0-10)',
    { basisNieuw: 'Basversterker met buizen- en boostfunctie (sinds 1.10)' }),
  forum('amps', AMP, 'Modern ISOBRICK 750', 'Gain (0-10), Bass (0-10), Passive Mid (0-10), Active Mid (0-10), Mid Freq (220-2500 Hz), Treble (0-10), Level (0-10)',
    { vorigeNamen: ['ISOBRICK 750'], basisNieuw: 'Moderne basversterker met passief en actief midden (sinds 1.10)' }),
  forum('amps', AMP, 'Modern ISOBRICK 750 OD', 'Gain (0-10), Overdrive (0-10), Bass (0-10), Passive Mid (0-10), Active Mid (0-10), Mid Freq (220-2500 Hz), Treble (0-10), Level (0-10)',
    { vorigeNamen: ['ISOBRICK 750 OD'], basisNieuw: 'Als ISOBRICK 750, met overdrive (sinds 1.10)' }),
  forum('amps', AMP, 'Fruity HB 500', 'Gain (0-10), Overdrive (On/Off), Bass (0-10), Middle (0-10), Treble (0-10), Level (0-10)',
    { vorigeNamen: ['Fruity Horror Bass 500'], basisNieuw: 'Basversterker met overdrive-schakelaar (sinds 1.11)' }),
  forum('amps', AMP, 'Hi-Five 103', 'Master (0-10), Gain (0-10), Bass (0-10), Middle (0-10), Treble (0-10), Presence (0-10), Output Level (0-10)',
    { basisNieuw: 'Hiwatt DR103 (sinds 1.19)' }),

  // ---------- Kasten (in de testversies: Bass, Guitar, Artists en User Cabinet) ----------
  { sectie: CAB, naam: 'Bass Cabinet', vorigeNamen: ['IR Loader', 'Cabinet'], modus: 'samenvoegen', status: 'onbevestigd', bron: bron(BLOKLIJST),
    basisNieuw: 'Ingebouwde baskasten met keuze uit microfoon en positie', vervalt: ['IR File', 'Low Cut', 'High Cut'],
    reden: 'Op het apparaat heet dit blok "Bass Cabinet" (gitaar- en artiestenkasten zijn aparte blokken); de oude naam blijft werken. Alleen de baskasten met hun 7 microfoons.',
    parameters: [keuze('Cabinet', KASTEN_BAS), keuze('Microphone', MIC_BAS), keuze('Position', POSITIES), { naam: 'Blend', type: 'knop', min: 0, max: 100, eenheid: '%' }] },
  { sectie: CAB, naam: 'Guitar Cabinet', modus: 'vervang', status: 'onbevestigd', bron: bron(PABLITO, '0.1'),
    basisNieuw: 'Ingebouwde gitaarkasten (3 microfoonposities)',
    parameters: [keuze('Cabinet', KASTEN_GITAAR), keuze('Microphone', MIC_GITAAR), tekst('Position', 'een van de 3 microfoonposities'), { naam: 'Blend', type: 'knop', min: 0, max: 100, eenheid: '%' }] },
  { sectie: CAB, naam: 'Artist Cabinet', vorigeNamen: ['Artists Cabinet'], modus: 'vervang', status: 'onbevestigd', bron: bron(PABLITO, '0.1'),
    basisNieuw: 'IR\'s van artiesten (Dave, Forrester, Jon, Nolly), microfoon zit in de IR',
    parameters: [keuze('Cabinet', KASTEN_ARTIEST), { naam: 'Blend', type: 'knop', min: 0, max: 100, eenheid: '%' }] },

  // ---------- Overdrive & Distortion ----------
  forum('drive', DRIVE, 'Microtubes B3K', 'Drive (0-10), Grunt (On/Off), Mid Boost (On/Off), Tone (0-10), Level (0-10), Blend (0-100%)'),
  forum('drive', DRIVE, 'Vintage Microtubes', 'Drive (0-10), Era (0-10), Level (0-10), Blend (0-100%)'),
  forum('drive', DRIVE, 'Alpha Omicron', 'Drive (0-10), Growl (On/Off), Bite (On/Off), Mod (0-10), Level (0-10), Blend (0-100%)'),
  forum('drive', DRIVE, 'Duality Fuzz', 'Duality (0-10), Filter (0-10), Level (+/-12 dB), Blend (0-100%)',
    { basisNieuw: 'Darkglass Duality Fuzz' }),
  forum('drive', DRIVE, 'Chinchilla', 'Distortion (0-10), Tone (0-10), Blend (0-100%), Volume (0-10)'),
  forum('drive', DRIVE, 'Microtubes X', 'Low Pass (50-500 Hz), Low Comp (0-10), Low Level (0-10), High Level (0-10), High Drive (0-10), High Pass (100-1000 Hz)',
    { reden: 'Regelaars zoals op de Anagram: gescheiden laag (compressie) en hoog (vervorming) met eigen filters.' }),
  forum('drive', DRIVE, 'Bee Kolme OD', 'Gain (0-10), Blend (0-100%), High (0-10), Low (0-10), Level (0-10)'),
  forum('drive', DRIVE, 'Arc Dreamer', 'Drive (0-10), Blend (0-100%), Treble (0-10), Bass (0-10), Level (0-10)'),
  forum('drive', DRIVE, 'Atomic Sans', 'Drive (0-10), Presence (0-10), Blend (0-100%), Treble (0-10), Mid Shift (500/1000 Hz), Mid (0-10), Bass Shift (40/80 Hz), Bass (0-10), Level (0-10)',
    { basisNieuw: 'Overdrive met verschuifbaar midden en laag (sinds 1.5)' }),
  forum('drive', DRIVE, 'Green PiRate Fuzz', 'Distortion (0-10), Tone Enable (On/Off), Tone (0-10), Level (0-10), Blend (0-100%)',
    { basisNieuw: 'Electro-Harmonix Green Russian Big Muff (sinds 1.5)' }),
  forum('drive', DRIVE, 'Mood Fuzz', 'Gain (0-10), Bass (0-10), Middle (0-10), Treble (0-10), Level (0-10), Blend (0-10)',
    { vorigeNamen: ['Mood 2'], basisNieuw: 'Fuzz/overdrive (sinds 1.11)', reden: 'Regelaars uit de communityreferentie, waar het blok "Mood 2" heet.' }),
  forum('drive', DRIVE, 'Entropia', 'Comp Type (Bypass/FET/SCI), Low Comp (0-10), Comp Ratio (4:1/8:1/12:1/20:1), Low Level (-24 tot 12 dB), Low Lo-Pass Freq (40-19900 Hz of Off), '
    + 'Mid Drive (0-10), Mid Level (-24 tot 12 dB), Mid Hi-Pass Freq (20-16000 Hz of Off), Mid Lo-Pass Freq (100-19900 Hz of Off), '
    + 'High Drive (0-10), High Level (-24 tot 12 dB), High Hi-Pass Freq (20-16000 Hz of Off), High Lo-Pass Freq (1000-19900 Hz of Off)',
    { basisNieuw: 'Darkglass multiband-distortion: laag gecomprimeerd, midden en hoog met eigen vervorming (16 templates, o.a. Glass Drive, Alpha and Omega, Modern Metal)' }),

  // ---------- EQs, Filters & Dynamics ----------
  forum('eq', COMP, 'FET Compressor', 'Input (0-10), Output (0-10), Attack (0-10), Release (0-10), Ratio (4:1/8:1/12:1/20:1/All), Blend (0-100%)',
    { vorigeNamen: ['Luminal FET Compressor'], basisNieuw: 'Darkglass Hyper Luminal (FET-stand), UREI 1176' }),
  forum('eq', COMP, 'BUS Compressor', 'Threshold (-60 tot 0 dB), Ratio (1.5:1/2:1/4:1/10:1), Attack (0.1/0.3/1/3/10/30 ms), Release (0.1/0.3/0.6/1.2 s), Output Gain (+/-12 dB), Blend (0-100%)'),
  forum('eq', COMP, 'Compressor/Limiter', 'Threshold (-60 tot 0 dB), Ratio (2:1/4:1/8:1/12:1/20:1/100:1), Knee (0-10 dB), Attack (0.01-100 ms), Release (1-2000 ms), Output Gain (+/-12 dB), Blend (0-100%)'),
  forum('eq', COMP, 'Ignissor', 'Low Threshold (-60 tot 0 dB), Low Level (-30 tot 12 dB), Mid Threshold (-60 tot 0 dB), Mid Level (-30 tot 12 dB), High Threshold (-60 tot 0 dB), High Level (-30 tot 12 dB), '
    + 'Low Ratio (2:1/4:1/8:1/12:1/20:1/100:1), Mid Ratio (2:1/4:1/8:1/12:1/20:1/100:1), High Ratio (2:1/4:1/8:1/12:1/20:1/100:1), Crossover 1 (25-11000 Hz), Crossover 2 (36-16000 Hz)',
    { reden: 'Hoofdregelaars per band plus de geavanceerde ratio\'s en crossovers (6 templates: Neutral Ground, Studio Glue, Slap \'n\' Pop, Demudifier, Cordial, Pick Metal).' }),
  forum('eq', EQ, 'Amp EQ', 'Low (+/-12 dB), Low Mid (+/-12 dB), Low Mid Frequency (250/500/1000 Hz), High Mid (+/-12 dB), High Mid Frequency (750/1500/3000 Hz), High (+/-12 dB)',
    { basisNieuw: 'Toonregeling in versterkerstijl (Ampeg SVT, Fender Bassman)' }),
  forum('eq', EQ, 'Darkglass 6-Band EQ', 'Low Shelf (+/-12 dB), 250 Hz (+/-12 dB), 500 Hz (+/-12 dB), 1.5 kHz (+/-12 dB), 3 kHz (+/-12 dB), High Shelf (+/-12 dB), Level (+/-12 dB)'),
  forum('eq', EQ, 'Generic 6-Band EQ', '100 Hz (+/-12 dB), 200 Hz (+/-12 dB), 400 Hz (+/-12 dB), 800 Hz (+/-12 dB), 1.6 kHz (+/-12 dB), 3.2 kHz (+/-12 dB)',
    { basisNieuw: 'Grafische EQ in de stijl van Boss GE-7 / MXR M109S' }),
  { sectie: EQ, naam: 'Parametric EQ', modus: 'vervang', status: 'geverifieerd', uri: 'urn:darkglass:fil4#mono', bron: bron(GITHUB + '/fil4.lv2', '1.7'),
    basisNieuw: '4 parametrische banden plus low/high shelf, high- en low-pass (Darkglass, open source)',
    parameters: p('Gain [gain] (+/-18 dB), Highpass [HighPass] (On/Off), Highpass Frequency [HPfreq] (5-1250 Hz), Highpass Resonance [HPQ] (0-1.4), '
      + 'Lowpass [LowPass] (On/Off), Lowpass Frequency [LPfreq] (500-20000 Hz), Lowpass Resonance [LPQ] (0-1.4), '
      + 'Lowshelf Freq [LSfreq] (25-300 Hz), Lowshelf Width [LSwidth] (0-1), Lowshelf Gain [LSgain] (+/-18 dB), '
      + 'Frequency 1 [freq1] (20-320 Hz), Width 1 [width1] (0-1), Gain 1 [gain1] (+/-18 dB), '
      + 'Frequency 2 [freq2] (80-1250 Hz), Width 2 [width2] (0-1), Gain 2 [gain2] (+/-18 dB), '
      + 'Frequency 3 [freq3] (320-5000 Hz), Width 3 [width3] (0-1), Gain 3 [gain3] (+/-18 dB), '
      + 'Frequency 4 [freq4] (1250-20000 Hz), Width 4 [width4] (0-1), Gain 4 [gain4] (+/-18 dB), '
      + 'Highshelf Freq [HSfreq] (1500-16000 Hz), Highshelf Width [HSwidth] (0-1), Highshelf Gain [HSgain] (+/-18 dB)'),
    reden: 'Exacte parameters, symbolen en id uit de open-source code van Darkglass (fil4.lv2).' },
  forum('eq', EQ, 'Hi-Pass Filter', 'Cutoff Frequency (20-20000 Hz), Slope (6/12/18/24 dB/oct)'),
  forum('eq', EQ, 'Lo-Pass Filter', 'Cutoff Frequency (20-20000 Hz), Slope (6/12/18/24 dB/oct)'),
  forum('eq', EQ, 'Hi-Pass + Lo-Pass Filter', 'HP Freq (20-20000 Hz of Off), HP Slope (6/12/18/24 dB/oct), LP Freq (20-20000 Hz of Off), LP Slope (6/12/18/24 dB/oct)',
    { vorigeNamen: ['HPF+LPF', 'HPF + LPF'], verplaats: true, basisNieuw: 'Hi-Pass en Lo-Pass Filter in één blok (sinds 1.16)' }),
  forum('eq', EQ, 'Gravitron', 'Sensitivity (0-10), Attack (0-10), Release (0-10), Cutoff Frequency (0-10), Mode (Low Pass/Band Pass/High Pass)',
    { vorigeNamen: ['Gravitron Envelope Filter'], basisNieuw: 'Envelope filter (Electro-Harmonix Q-Tron, MXR Bass Envelope Filter)' }),
  forum('eq', EQ, 'mo**erf***r', 'Envelope Amount (0-10), Envelope Mix (0-10), Drive (0-10), Filter Cutoff (0-10), Filter Resonance (0-10), Filter Poles (4-Pole/2-Pole), Envelope Decay (Smooth/Fast)',
    { basisNieuw: 'Envelope filter met drive (Moog MF-101-stijl)' }),
  forum('eq', EQ, 'Noise Suppressor', 'Threshold (-80 tot 0 dB), Amount (Less/More)'),
  forum('eq', EQ, 'Nembrini Audio Noise Gate', 'Threshold (-120 tot 0 dB), Range (0-100 dB), Gate (0-100%)',
    { vorigeNamen: ['NA Noise Gate'], verplaats: true, basisNieuw: 'Nembrini Audio Analog Rack Noise Gate (sinds 1.15)' }),
  forum('eq', EQ, 'Wauwa', 'Position (0-10), Intensity (0-10), Output Level (+/-12 dB), Bypass at Pos (On/Off), Bypass Position (0-10)',
    { basisNieuw: 'Wah-pedaal; Position met het expressiepedaal bedienen (sinds 1.12, Bypass Position sinds 1.20)' }),

  // ---------- Modulation, Synths & Pitch ----------
  forum('mod', MOD, 'Mint Chocolate Chorus', 'Rate (0-10), Depth (0-10), Mix (0-100%), Tone (Dark/Bright)',
    { basisNieuw: 'Boss CE-2B Bass Chorus; mono/stereo kies je bovenin het blok' }),
  forum('mod', MOD, 'Flamingo Flanger', 'Rate (0-10), Depth (0-10), Feedback (0-10), Mix (0-100%)'),
  { sectie: MOD, naam: 'Pharos Phaser', modus: 'vervang', status: 'geverifieerd', uri: 'urn:darkglass:dark-phaser', bron: bron(GITHUB + '/dark-plugins', '1.7'),
    basisNieuw: 'Phaser (MXR Phase 90/100-stijl), open source van Darkglass',
    parameters: p('Rate [rate] (0.01-20 Hz), Depth [depth] (0-10800 cents), Feedback [feedback] (0-10), Color [Color] (250 Hz=250/500 Hz=500/750 Hz=750/1 kHz=1000/1.5 kHz=1500), Stages [stages] (2=2/4=4/6=6/8=8), Stereo Phase [stphase] (0-180)'),
    reden: 'Exacte parameters, symbolen en id uit de open-source code van Darkglass (dark-plugins).' },
  { sectie: MOD, naam: 'Tremora Tremolo', modus: 'vervang', status: 'geverifieerd', uri: 'urn:darkglass:dark-tremolo', bron: bron(GITHUB + '/dark-plugins', '1.7'),
    basisNieuw: 'Tremolo, open source van Darkglass',
    parameters: p('Rate [rate] (0.1-20 Hz), Shape [shape] (0-10), Depth [depth] (0-100%), Stereo Phase [stphase] (0-180)'),
    reden: 'Exacte parameters, symbolen en id uit de open-source code van Darkglass (dark-plugins).' },
  { sectie: MOD, naam: 'Vibralis Vibrato', modus: 'vervang', status: 'geverifieerd', uri: 'urn:darkglass:dm-Vibrato', bron: bron(GITHUB + '/dm-Vibrato', '1.7'),
    basisNieuw: 'Vibrato, open source van Darkglass',
    parameters: p('Rate [rate] (0.1-20 Hz), Depth [depth] (0-100%), Shape [shape] (Sine=1/Triangle=2)'),
    reden: 'Exacte parameters, symbolen en id uit de open-source code van Darkglass (dm-Vibrato).' },
  forum('mod', MOD, 'Pheral 91 Phaser', 'Speed (0-10), Mode (45/90), Dialogue (On/Off), Level (0-10)',
    { verplaats: true, basisNieuw: 'MXR Phase 95 (Phase 45/90 in één, sinds 1.19)' }),
  forum('mod', PITCH, 'Sublime Octaver', OCTAVER, { vorigeNamen: ['Sublime Octaver mono'], basisNieuw: 'Monofone octaver' }),
  forum('mod', PITCH, 'Sublemon Octaver', OCTAVER, { basisNieuw: 'Monofone octaver (Boss OC-5-stijl)' }),
  forum('mod', PITCH, 'Subcitri Octaver', OCTAVER, { vorigeNamen: ['Subcitri Octaver poly', 'Subcitri Poly Octave'], basisNieuw: 'Polyfone octaver' }),
  forum('mod', PITCH, 'Pitch Shifter', 'Semitone (-12 tot 12), Fine Tune (+/-50 cents), Dry Level (0-10), Wet Level (0-10), Filter Cutoff (0-10)',
    { basisNieuw: 'Polyfone pitch shifter (DigiTech Drop, EHX Pitch Fork)' }),
  forum('mod', PITCH, 'Pitch Bender', 'Shift Amount (0-10), Max Shift (-2 oct/-1 oct/-5th/-4th/-2nd/+2nd/+4th/+5th/+1 oct/+2 oct), Wet Level (0-10), Dry Level (0-10)',
    { basisNieuw: 'Pitch bender voor het expressiepedaal (sinds 1.12; Wet en Dry Level sinds 1.20)' }),
  forum('mod', SYNTH, 'Axioma', 'Osc 1 Vol (0-10), Osc 2 Vol (0-10), Sub Osc Vol (0-10), Cutoff (0-10), Resonance (0-10), Envelope (0-10), Synth Level (0-10), Osc 2 Wave (Sawtooth/Square/Triangle), '
    + 'Arpeggiator (On/Off), Scale (Major/Minor/Major 7/Minor 7/Minor Maj7), Pattern (Up/Down/Up-Down/Random), Octave Range (1/2/3), Instrument (4-String Bass/5-String Bass/6-String Bass/Guitar/Full Range)',
    { basisNieuw: 'Monofone synth (sinds 1.18) met arpeggiator en 12 templates, o.a. Mougish, Acid Reptile, 808 Sub Bass' }),

  // ---------- Delays & Reverbs ----------
  forum('delay', DEL, 'Digital Delay', p(DELAY).concat([SUBDIVISIE], p('Feedback (0-10), Trails (On/Off)'))),
  forum('delay', DEL, 'Analog Delay', p(DELAY).concat([SUBDIVISIE], p('Feedback (0-10), Trails (On/Off)'))),
  forum('delay', DEL, 'Modulation Delay', p(DELAY).concat([SUBDIVISIE], p('Feedback (0-10), Low Pass Cutoff (200-20000 Hz), High Pass Cutoff (20-2000 Hz), Mod Depth (0-10), Mod Rate (0.2-2 Hz), Trails (On/Off)')),
    { basisNieuw: 'Delay met modulatie (TC Flashback, Strymon Timeline)' }),
  forum('delay', DEL, 'Tape Delay', p('Mode (Mono/Stereo), Delay Level (0-10), Blend (0-100%), Repeat Rate (0-10), Head Mode (Head 1/Head 2/Head 3/Heads 1+2/Heads 2+3/Heads 1+3/Heads 1+2+3), Feedback (0-10)')
    .concat([SUBDIVISIE], p('Wow & Flutter (0-10), Tape Age (0-10), Drive (0-10), Trails (On/Off)')),
    { vorigeNamen: ['Tape Delay (mono/stereo)'], alleenBestaand: true, uri: 'urn:darkglass:tapedelay', reden: 'Marketplace-plugin van Darkglass; officiële naam en id uit de Marketplace.' }),
  forum('delay', DEL, 'Reverse Delay', p('Mode (Mono/Stereo), Blend (0-100%), Time (60-2000 ms), Feedback (0-10)').concat([SUBDIVISIE], p('Mod (0-10), Trails (On/Off)')),
    { vorigeNamen: ['Reverse Delay (mono/stereo)'], alleenBestaand: true, uri: 'urn:darkglass:reversedelay', reden: 'Marketplace-plugin van Darkglass; officiële naam en id uit de Marketplace.' }),
  forum('delay', DEL, 'Ping Pong Delay', p('Mode (Digital/Analog), Blend (0-100%), Time (10-2000 ms), Feedback (0-10)').concat([SUBDIVISIE], p('Filter (0-10), Stereo Image (0-10), Movement (0-10), Mod (0-10), Trails (On/Off)')),
    { vorigeNamen: ['Ping-Pong Delay'], alleenBestaand: true, uri: 'urn:darkglass:pingpongdelay', reden: 'Marketplace-plugin van Darkglass; officiële naam en id uit de Marketplace.' }),
  forum('delay', DEL, 'Ping Pong Reverse Delay', p('Mode (Digital/Analog), Blend (0-100%), Time (10-2000 ms), Feedback (0-10)').concat([SUBDIVISIE], p('Filter (0-10), Stereo Image (0-10), Movement (0-10), Mod (0-10), Trails (On/Off)')),
    { vorigeNamen: ['Ping-Pong Reverse Delay'], alleenBestaand: true, uri: 'urn:darkglass:reversepingpong', reden: 'Marketplace-plugin van Darkglass; officiële naam en id uit de Marketplace.' }),
  forum('delay', REVERB, 'Room Reverb', GALM + ', Trails (On/Off)'),
  forum('delay', REVERB, 'Plate Reverb', GALM + ', Trails (On/Off)'),
  forum('delay', REVERB, 'Hall Reverb', GALM + ', Trails (On/Off)'),
  forum('delay', REVERB, 'Shimmer Reverb', GALM + ', Pitch (Dark/Bright), Trails (On/Off)', { basisNieuw: 'Shimmer-galm (Strymon BigSky-stijl)' }),
  forum('delay', REVERB, 'Spring Reverb', 'Mode (Mono/Stereo), Dry (0-10), Wet (0-10), Length (0-10), Tension (0-10), Tone (0-10), Modulation (0-10), Trails (On/Off)',
    { basisNieuw: 'Veergalm (sinds 1.15)' }),

  // ---------- Loaders & Utilities ----------
  forum('loaders', LOADERS, 'Neural Amp', [tekst('Model', 'NAM- of AIDA-X-model (A2 Full of Lite)')].concat(p('Input (+/-15 dB), Output (+/-15 dB), Low (+/-12 dB), Low Mid (+/-12 dB), Low Mid Freq (250/500/1000 Hz), High Mid (+/-12 dB), High Mid Freq (750/1500/3000 Hz), High (+/-12 dB), EQ Position (Pre/Post)')),
    { basisNieuw: 'Laadt NAM/AIDA-X-versterkermodellen, met ingebouwde Amp EQ' }),
  forum('loaders', LOADERS, 'Neural Pedal', [tekst('Model', 'NAM- of AIDA-X-model van een pedaal of preamp')].concat(p('Input (+/-15 dB), Output (+/-15 dB), Blend (0-100%)')),
    { basisNieuw: 'Laadt NAM/AIDA-X-modellen van pedalen en preamps, met Blend' }),
  forum('loaders', LOADERS, 'Neural Loader', [tekst('Model', 'NAM- of AIDA-X-model, ook eigen modellen')].concat(p('Input (+/-15 dB), Output (+/-15 dB)')),
    { basisNieuw: 'Algemene loader voor NAM/AIDA-X-modellen' }),
  forum('loaders', LOADERS, 'TONE3000', [tekst('Model', 'NAM A2-model of IR uit een TONE3000-Tonepack')].concat(p('Input (+/-20 dB), Output (+/-20 dB), Size (Full/Lite), 100 Hz (+/-12 dB), 200 Hz (+/-12 dB), 400 Hz (+/-12 dB), 800 Hz (+/-12 dB), 1.6 kHz (+/-12 dB), 3.2 kHz (+/-12 dB), Blend (0-100%), EQ Position (Pre/Post)')),
    { basisNieuw: 'Loader voor TONE3000-Tonepacks met 6-bands-EQ (sinds 1.17)' }),
  { sectie: LOADERS, naam: 'User Cabinet', status: 'geverifieerd', modus: 'vervang', bron: bron(HANDLEIDING, '1.17'),
    basisNieuw: 'Laadt eigen kast-IR\'s (Cabinet Loader in de handleiding)',
    parameters: [tekst('Cabinet', 'eigen IR-bestand, via de Darkglass Suite op het apparaat gezet'), { naam: 'Blend', type: 'knop', min: 0, max: 100, eenheid: '%' }, { naam: 'Level', type: 'knop' }] },
  forum('loaders', UTIL, 'Gain', 'Gain (-40 tot 20 dB), Invert Polarity (On/Off)',
    { basisNieuw: 'Niveau in dB met polariteitsschakelaar', reden: 'Op het apparaat regelt Gain het niveau in dB (-40 tot +20, helemaal links is -Inf) met een schakelaar voor de polariteit.' }),
  forum('loaders', UTIL, 'Volume Pedal', 'Volume (0-10)', { basisNieuw: 'Volumepedaal voor het expressiepedaal (sinds 1.12)' }),
  forum('loaders', UTIL, 'Split', 'Level Row 1 (' + NIVEAU + '), Level Row 2 (' + NIVEAU + '), Crossover (Off/1 Lo, 2 Hi/1 Hi, 2 Lo), Crossover Frequency (20-20000 Hz)'),
  forum('loaders', UTIL, 'Merge', 'Blend (0-100%), Level (' + NIVEAU + ')'),
  forum('loaders', UTIL, 'Output', 'Out 1 XLR (On/Off), Out 2 XLR (On/Off), Out 3 Jack (On/Off), Out 4 Jack (On/Off), Headphones (On/Off)',
    { basisNieuw: 'Stuurt het signaal op dit punt in de keten naar de gekozen uitgangen (slaat de Global EQ over)' }),
  forum('loaders', UTIL, 'Send', 'Send Level (' + NIVEAU + '), Through Level (' + NIVEAU + ')',
    { basisNieuw: 'Stuurt (een deel van) het signaal naar de Send-uitgang' }),
  forum('loaders', UTIL, 'Return', 'Blend (0-100%), Output Level (' + NIVEAU + '), Return Polarity (Normal/Inverted)',
    { basisNieuw: 'Haalt een extern signaal binnen via de Return-ingang' }),
  forum('loaders', UTIL, 'FX Loop', 'Send Level (' + NIVEAU + '), Blend (0-100%), Output Level (' + NIVEAU + '), Return Polarity (Normal/Inverted)',
    { basisNieuw: 'Send en Return in één blok, voor een extern effect in de keten' })
];

var VERWIJDER = [
  { naam: 'Peggy Fliptop 1x15"', reden: 'Dit is een kast-IR (keuze "Peggy Fliptop 1x15" in de Bass Cabinet), geen apart blok.' },
  { naam: 'Hi-Five 103 Tube Amplifier', reden: 'Dubbel: dit is hetzelfde blok als "Hi-Five 103".' }
];

function referentie() {
  return { versie: VERSIE, datum: DATUM, bronnen: [BLOKLIJST, CHANGELOG, PABLITO, HANDLEIDING, GITHUB, 'https://anagramanswers.com'], blokken: BLOKKEN, verwijder: VERWIJDER };
}

module.exports = { VERSIE: VERSIE, referentie: referentie };
