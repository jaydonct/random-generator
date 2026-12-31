global.window = { RG_TOOLS: [] };
var RG = {};
RG.randInt = function (a, b) { return a + Math.floor(Math.random * (b - a + 1)); };
RG.pick = function (arr) { return arr[RG.randInt(0, arr.length - 1)]; };
window.RG = RG;

require('./js/tools/dev2.js');

var tools = window.RG_TOOLS;
console.log('jumlah tool:', tools.length);
tools.forEach(function (t) {
  var sample = t.generate;
  console.log(t.id, '=>', sample);
});

var bad = 0;
for (var i = 0; i < 200; i++) {
  tools.forEach(function (t) {
  var v = t.generate;
  if (v === undefined || v === null || v === '') bad++;
  });
}
console.log('nilai kosong:', bad);

var mac = tools[0].generate;
console.log('mac format valid:', /^([0-9A-F]{2}:){5}[0-9A-F]{2}$/.test(mac));
var port = tools[1].generate;
console.log('port valid:', typeof port === 'number' && port >= 1 && port <= 65535);
var sku = tools[3].generate;
console.log('sku valid:', /^PROD-[A-Z]{3}-[0-9]{4}$/.test(sku));
var ua = tools[2].generate;
console.log('ua tanpa placeholder:', ua.indexOf('{versi}') === -1);
