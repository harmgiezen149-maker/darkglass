var test = require('node:test');
var assert = require('node:assert');
var h = require('./helpers');
var C = require('../shared/catalogus');
var blokken = require('../api/_lib/blokken');
var Referentie = require('../api/_lib/referentie');
var sync = require('../api/_lib/sync');

// Een catalogus zoals die in de praktijk is gegroeid: handmatig verbeterde
// blokken, oude namen, losse secties en een kapotte keuzelijst.
function gegroeid() {
  return C.normaliseerCatalogus([
    { sectie: 'DRIVE', blokken: [
      { naam: 'Microtubes B3K', status: 'handmatig', parameters: 'Drive (0-10), Grunt (On/Off), Level (0-10), Blend (0-10)' }] },
    { sectie: 'COMPRESSOR', blokken: [
      { naam: 'Luminal FET Compressor', uri: 'urn:darkglass:fet', parameters: 'Input [input] (0-10), Output (0-10)' }] },
    { sectie: 'PREAMP / AMP', blokken: [{ naam: 'Peggy Bass', basis: 'Ampeg SVT-VR-stijl', parameters: 'Gain (0-100%), Master (0-100%)' }] },
    { sectie: 'AMP', blokken: [{ naam: 'Peggy Classic', parameters: [] }] },
    { sectie: 'CAB', blokken: [{ naam: 'Peggy Fliptop 1x15"', parameters: [] }] },
    { sectie: 'CABINET / IR', blokken: [{ naam: 'IR Loader', parameters: [
      { naam: 'Cabinet', type: 'keuze', opties: ['Bass: Darkglass Neo 4x10', 'Garden', '1x18'] },
      { naam: 'Position', type: 'keuze', opties: ['Cap On Axis', 'Cone On Axis'] },
      { naam: 'Blend', type: 'knop', min: 0, max: 100, eenheid: '%' }] }] },
    { sectie: 'FILTER', blokken: [{ naam: 'HPF+LPF', parameters: [] }] },
    { sectie: 'ONBEKEND', blokken: [{ naam: 'NA Noise Gate', parameters: [] }] },
    { sectie: 'PITCH / OCTAVE', blokken: [{ naam: 'Sublime Octaver mono', parameters: 'Oct 1 Level (0-100%)' }] },
    { sectie: 'LOADERS & UTILITIES', blokken: [{ naam: 'TONE3000', parameters: [
      { naam: 'Input', type: 'tekst' }, { naam: '6-band EQ', type: 'keuze', opties: ['Ingebouwde zesbands-EQ', 'bereiken niet in bron'] }] }] },
    { sectie: 'UTILITY', blokken: [{ naam: 'Gain', parameters: 'Level (0-200%), Pad (-20 tot 0 dB)' }] }
  ]);
}

function perNaam(voorstellen) {
  var m = {};
  voorstellen.forEach(function(v) { m[v.soort + ':' + v.blok.naam] = v; });
  return m;
}

test('referentie 1.20: hernoemt, verplaatst en vult aan zonder handwerk te overschrijven', function() {
  var v = perNaam(C.referentieVoorstellen(gegroeid(), Referentie.referentie()));
  assert.ok(!v['gewijzigd:Microtubes B3K'], 'handmatig verbeterd blok zonder officiële parameters blijft ongemoeid');

  var peggy = v['gewijzigd:70s Peggy'];
  assert.ok(peggy, Object.keys(v).join());
  assert.strictEqual(peggy.verschillen[0].soort, 'hernoemd');
  assert.strictEqual(peggy.blok.basis, 'Ampeg SVT-VR-stijl', 'eigen omschrijving blijft');
  assert.deepStrictEqual(peggy.blok.parameters.map(function(p) { return p.naam; }), ['Gain', 'Master']);

  var classic = v['gewijzigd:Peggy Classic'];
  assert.strictEqual(classic.naarSectie, 'PREAMP / AMP');
  var hpf = v['gewijzigd:Hi-Pass + Lo-Pass Filter'];
  assert.strictEqual(hpf.naarSectie, 'EQ / FILTER');
  assert.strictEqual(hpf.blok.parameters.length, 4);
  assert.strictEqual(v['gewijzigd:Nembrini Audio Noise Gate'].naarSectie, 'EQ / FILTER');
  assert.ok(v['ontbreekt:Peggy Fliptop 1x15"'], 'kast-IR is geen apart blok');

  var ir = v['gewijzigd:IR Loader'].blok;
  var kast = C.vindParameter(ir, 'Cabinet');
  assert.ok(kast.opties.indexOf('Garden of 1x18') !== -1 && kast.opties.indexOf('Garden') === -1, 'kapotte keuzelijst hersteld');
  assert.ok(kast.opties.length > 40, 'alle kasten passen in de lijst');
  assert.ok(C.vindParameter(ir, 'Microphone'));
  assert.deepStrictEqual(C.vindParameter(ir, 'Position').opties, ['Cap On Axis', 'Cone On Axis'], 'eigen posities blijven');

  var t3k = v['gewijzigd:TONE3000'].blok;
  assert.ok(!C.vindParameter(t3k, '6-band EQ'));
  assert.deepStrictEqual(C.vindParameter(t3k, 'EQ Position').opties, ['Pre', 'Post']);

  var gain = v['gewijzigd:Gain'].blok;
  assert.deepStrictEqual(gain.parameters.map(function(p) { return p.naam; }), ['Level', 'Pad', 'Polarity']);
  assert.ok(v['nieuw:Wauwa'] && v['nieuw:Entropia'] && v['nieuw:FX Loop']);
  assert.strictEqual(v['nieuw:FX Loop'].blok.status, 'geverifieerd');
  assert.strictEqual(v['nieuw:Entropia'].blok.status, 'onbevestigd');
});

test('referentie 1.20: overnemen houdt oude namen, symbolen en id\'s vindbaar', function() {
  var cat = gegroeid();
  var besluiten = C.referentieVoorstellen(cat, Referentie.referentie()).map(function(v) {
    return { voorstel: v, besluit: v.soort === 'ontbreekt' ? 'verwijderen' : 'overnemen' };
  });
  var na = C.pasToe(cat, besluiten);
  var fet = C.vindBlok(na, 'Luminal FET Compressor');
  assert.strictEqual(fet.naam, 'FET Compressor', 'oude presets vinden het hernoemde blok');
  assert.strictEqual(fet.uri, 'urn:darkglass:fet');
  assert.strictEqual(C.vindParameter(fet, 'Input').symbol, 'input');
  assert.strictEqual(C.vindBlok(na, 'Sublime Octaver mono').naam, 'Sublime Octaver');
  assert.ok(!C.vindBlok(na, 'Peggy Fliptop 1x15"'));
  var secties = {};
  na.forEach(function(s) { s.blokken.forEach(function(b) { secties[b.naam] = s.sectie; }); });
  assert.strictEqual(secties['Peggy Classic'], 'PREAMP / AMP');
  assert.strictEqual(secties['Hi-Pass + Lo-Pass Filter'], 'EQ / FILTER');
  assert.ok(na.every(function(s) { return ['AMP', 'CAB', 'FILTER', 'ONBEKEND'].indexOf(s.sectie) === -1; }), 'losse secties zijn leeg en verdwenen');
  // Tweede keer vergelijken: niets meer te doen.
  assert.deepStrictEqual(C.referentieVoorstellen(na, Referentie.referentie()), []);
});

test('referentie 1.20: startlijst is bijgewerkt en volumepedaal is geen eindvolume', function() {
  var std = blokken.standaard();
  assert.deepStrictEqual(C.referentieVoorstellen(std, Referentie.referentie()), [], 'startlijst volgt de referentie');
  assert.strictEqual(blokken.volumeBlok(std).naam, 'Gain');
  assert.ok(C.vindBlok(std, 'Volume Pedal'));
  assert.ok(/nog niet bekend/.test(C.promptTekst(std)), 'blokken zonder parameters krijgen geen verzonnen waarden');
});

test('parser: "of" in een keuze blijft heel, knop zonder bereik blijft een knop', function() {
  var p = C.parseParameterTekst('Cabinet (Garden of 1x18/Peggy 8x10), Time (1-2000 ms of BPM-sync), Intensity (knop)');
  assert.deepStrictEqual(p[0].opties, ['Garden of 1x18', 'Peggy 8x10']);
  assert.deepStrictEqual(p[1].opties, ['BPM-sync']);
  assert.strictEqual(p[2].type, 'knop');
  assert.strictEqual(C.formatParameters(p.slice(2)), 'Intensity (knop)');
});

test('blok-sync: referentie vergelijken is gratis en zet de catalogus op 1.20', async function() {
  h.resetRedis();
  process.env.ADMIN_WACHTWOORD = 'geheim';
  var auth = require('../api/_lib/auth');
  var cookie = 'dg_admin=' + encodeURIComponent(auth._teken('admin', Math.floor(Date.now() / 1000) + 600));
  var handler = require('../api/blocks-sync');
  var post = function(body) { return h.roep(handler, { method: 'POST', body: body, headers: { cookie: cookie } }); };
  await blokken.bewaar(gegroeid(), { kosmos: '1.13' });

  var st0 = await h.roep(handler, { method: 'GET', headers: { cookie: cookie } });
  assert.ok(st0.body.updateBeschikbaar, 'nieuwere bloklijst wordt gemeld');
  assert.strictEqual(st0.body.referentieVersie, '1.20');

  var r = await post({ actie: 'referentie' });
  assert.strictEqual(r.statusCode, 200, JSON.stringify(r.body));
  assert.ok(r.body.voorstellen.length > 20);
  assert.ok(r.body.voorstellen.every(function(v) { return v.bronSoort === 'referentie'; }));

  var keuzes = r.body.voorstellen.map(function(v) { return { key: v.key, besluit: v.soort === 'ontbreekt' ? 'verwijderen' : 'overnemen' }; });
  var toe = await post({ actie: 'toepassen', besluiten: keuzes });
  assert.strictEqual(toe.statusCode, 200, JSON.stringify(toe.body));
  assert.strictEqual(toe.body.open, 0);
  assert.strictEqual((await blokken.laadMeta()).kosmos, '1.20');
  var st = await sync.toestand();
  st.updateBeschikbaar = sync.updateBeschikbaar(st);
  assert.ok(!st.updateBeschikbaar);
});
