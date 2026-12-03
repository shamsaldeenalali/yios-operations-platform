const test=require('node:test');
const assert=require('node:assert/strict');
const {Operations}=require('./operations');
const agent={id:'A1',role:'agent'}, other={id:'A2',role:'agent'}, supplier={id:'S1',role:'supplier'}, outsider={id:'S2',role:'supplier'}, staff={id:'E1',role:'employee'}, manager={id:'M1',role:'manager'};
function fixture(){const app=new Operations(), t=app.create(agent,'Synthetic service request'); return {app,id:t.id};}
test('agent creates open ticket',()=>{const {app,id}=fixture();assert.equal(app.view(agent,id).status,'open')});
test('other agent denied',()=>{const {app,id}=fixture();assert.throws(()=>app.view(other,id))});
test('supplier denied before assignment',()=>{const {app,id}=fixture();assert.throws(()=>app.view(supplier,id))});
test('employee assigns supplier',()=>{const {app,id}=fixture();app.assign(staff,id,supplier);assert.equal(app.view(supplier,id).status,'assigned')});
test('agent cannot assign',()=>{const {app,id}=fixture();assert.throws(()=>app.assign(agent,id,supplier));assert.equal(app.view(agent,id).status,'open')});
test('unassigned supplier cannot resolve',()=>{const {app,id}=fixture();app.assign(staff,id,supplier);assert.throws(()=>app.resolve(outsider,id));assert.equal(app.view(staff,id).status,'assigned')});
test('assigned supplier resolves',()=>{const {app,id}=fixture();app.assign(staff,id,supplier);assert.equal(app.resolve(supplier,id).status,'resolved')});
test('manager sees successful mutations',()=>{const {app,id}=fixture();app.assign(staff,id,supplier);app.resolve(supplier,id);assert.deepEqual(app.audit(manager).map(x=>x.action),['create','assign','resolve'])});
test('agent cannot review audit',()=>{const {app}=fixture();assert.throws(()=>app.audit(agent))});
test('resolved ticket cannot resolve twice',()=>{const {app,id}=fixture();app.assign(staff,id,supplier);app.resolve(supplier,id);assert.throws(()=>app.resolve(supplier,id))});
