const test=require('node:test'); const assert=require('node:assert/strict');
const { shouldShowChat }=require('./index.js');
test('shouldShowChat worked example',()=>{ assert.equal(shouldShowChat(2,false),true); });
