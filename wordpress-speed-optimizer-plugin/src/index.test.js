const test=require('node:test'); const assert=require('node:assert/strict');
const { shouldLazyLoad }=require('./index.js');
test('shouldLazyLoad worked example',()=>{ assert.equal(shouldLazyLoad(5),true); });
