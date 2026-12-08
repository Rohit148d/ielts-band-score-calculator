const assert = require('node:assert/strict');
const {overallBand} = require('./calculator');
for (const [scores,expected] of [[[7,6.5,6,7.5],7],[[6,6,6,7],6.5],[[6,6,6,6.5],6],[[8,8,7,8],8],[[0,0,0,0],0],[[9,9,9,9],9]]) assert.equal(overallBand(scores).band,expected);
for(const bad of [[1,2,3],[1,2,3,10],[1,2,3,3.1],[1,2,3,NaN]]) assert.throws(()=>overallBand(bad),RangeError);
let count=0; for(let a=0;a<=18;a++)for(let b=0;b<=18;b++)for(let c=0;c<=18;c++)for(let d=0;d<=18;d++){assert.equal(overallBand([a/2,b/2,c/2,d/2]).band,Math.floor((a+b+c+d+2)/4)/2);count++;}
console.log('Passed boundary, invalid input, and '+count+' valid score combinations.');
