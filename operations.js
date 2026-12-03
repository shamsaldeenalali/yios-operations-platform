'use strict';
// Synthetic role and ticket model. No external systems or production identities.
class Operations {
  #tickets = new Map();
  #audit = [];
  #next = 1;
  #require(condition) { if (!condition) throw new Error('Access denied or invalid transition'); }
  #staff(actor) { return ['employee','manager'].includes(actor.role); }
  #record(actor, action, ticket) {
    this.#audit.push({actor:actor.id,action,ticketId:ticket.id,time:new Date().toISOString()});
  }
  #get(id) {
    const ticket = this.#tickets.get(id);
    this.#require(ticket);
    return ticket;
  }
  create(actor, subject) {
    this.#require(actor.role==='agent' && typeof subject==='string' && subject.trim());
    const ticket={id:this.#next++,owner:actor.id,supplier:null,subject:subject.trim(),status:'open'};
    this.#tickets.set(ticket.id,ticket);
    this.#record(actor,'create',ticket);
    return {...ticket};
  }
  view(actor,id) {
    const t=this.#get(id);
    this.#require(this.#staff(actor) || (actor.role==='agent' && actor.id===t.owner) ||
      (actor.role==='supplier' && actor.id===t.supplier));
    return {...t};
  }
  assign(actor,id,supplier) {
    const t=this.#get(id);
    this.#require(this.#staff(actor) && t.status==='open' && supplier.role==='supplier' && typeof supplier.id==='string' && supplier.id.trim());
    t.supplier=supplier.id; t.status='assigned';
    this.#record(actor,'assign',t);
    return {...t};
  }
  resolve(actor,id) {
    const t=this.#get(id);
    this.#require(t.status==='assigned' && (this.#staff(actor) || (actor.role==='supplier' && actor.id===t.supplier)));
    t.status='resolved'; this.#record(actor,'resolve',t);
    return {...t};
  }
  audit(actor) {
    this.#require(actor.role==='manager');
    return this.#audit.map(event=>({...event}));
  }
}
module.exports={Operations};
