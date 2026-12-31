const test=require('node:test'); const assert=require('node:assert/strict');
const { isLockedOut }=require('./index.js');
test('isLockedOut worked example',()=>{ assert.equal(isLockedOut(5),true); });
