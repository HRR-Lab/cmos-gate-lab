// Each inner array is a series path. Separate paths are in parallel.
// P devices conduct on a zero input, N devices on a one.
const networks = {
  INV:  {p:[['A']], n:[['A']]},
  NAND: {p:[['A'],['B']], n:[['A','B']]},
  NOR:  {p:[['A','B']], n:[['A'],['B']]}
};
function evaluate(gate, A, B) {
  const inputs = {A,B};
  const paths = networks[gate];
  function active(side, level) {
    return paths[side].filter(path => path.every(key=>inputs[key]===level));
  }
  const up = active('p',0), down = active('n',1);
  if (Boolean(up.length) === Boolean(down.length)) throw Error('Floating or conflicting output');
  return {up,down,y:Number(up.length>0)};
}
// Ideal switch network followed by a one-pole RC approximation.
// R in kilohms times C in femtofarads gives picoseconds.
function transient(gate, A, B, capacitance) {
  const result = evaluate(gate,A,B);
  const paths = result.y ? result.up : result.down;
  const resistance = 1/paths.reduce((sum,path)=>sum+1/path.length,0);
  const tau = resistance * capacitance;
  const voltage = t => result.y + (1-2*result.y)*Math.exp(-t/tau);
  return {...result,resistance,tau,voltage};
}
if (typeof module !== 'undefined') module.exports = {evaluate,transient};
