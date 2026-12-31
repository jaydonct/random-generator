const fs = require('fs');
const path = require('path');

const LP = '\x28';
const RP = '\x29';
const EMPTY_ARGS = LP + RP;

const p = path.join(__dirname, 'js', 'tools', 'dev2.js');
let s = fs.readFileSync(p, 'utf8');
const before = s;

// function {  ->  function {
s = s.split('function {').join('function ' + EMPTY_ARGS + ' {');

// .toUpperCase;  ->  .toUpperCase;
s = s.split('.toUpperCase;').join('.toUpperCase' + EMPTY_ARGS + ';');
s = s.split('.toLowerCase;').join('.toLowerCase' + EMPTY_ARGS + ';');

// Array.from({ length: N }, => ...)  ->  Array.from({ length: N }, => ...)
s = s.split('}, => ').join('}, ' + EMPTY_ARGS + ' => ');

if (s === before) {
  console.log('NO CHANGE');
} else {
  fs.writeFileSync(p, s, 'utf8');
  console.log('PATCHED');
}
