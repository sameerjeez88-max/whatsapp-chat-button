const test=require('node:test'); const assert=require('node:assert/strict');
const { orderBumpTotal }=require('./index.js');
test('orderBumpTotal worked example',()=>{ assert.equal(orderBumpTotal(100,true,15),115); });
