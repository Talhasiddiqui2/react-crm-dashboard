import React, {useMemo,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {initialLeads,stages,filterLeads,summarize,moveLead} from './model.mjs';
import './styles.css';
const h=React.createElement;
const currency=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const money=v=>currency.format(v);
function App(){
  const [leads,setLeads]=useState(initialLeads); const [q,setQ]=useState(''); const [stage,setStage]=useState('All');
  const metrics=useMemo(()=>summarize(leads),[leads]); const visible=useMemo(()=>filterLeads(leads,q,stage),[leads,q,stage]);
  const cards=[['Total leads',metrics.total],['Open pipeline',money(metrics.openValue)],['Won revenue',money(metrics.wonValue)],['Win rate',metrics.winRate+'%']];
  return h('main',{className:'app'},
    h('header',{className:'top'},h('div',null,h('p',{className:'eyebrow'},'Orbit CRM'),h('h1',null,'Sales pipeline'),h('p',{className:'muted'},'A focused overview of your pipeline.')),h('span',{className:'demo'},'Sample workspace')),
    h('section',{className:'metrics','aria-label':'Pipeline metrics'},cards.map(([label,value])=>h('article',{className:'metric',key:label},h('p',null,label),h('strong',null,value)))),
    h('section',{className:'panel'},h('h2',null,'Pipeline by stage'),h('div',{className:'stages'},stages.map(s=>h('button',{key:s,className:stage===s?'stage active':'stage',onClick:()=>setStage(stage===s?'All':s),'aria-pressed':stage===s},h('span',null,s),h('strong',null,metrics.counts[s]),h('div',{className:'track'},h('div',{style:{width:(metrics.total?metrics.counts[s]/metrics.total*100:0)+'%'}})))))),
    h('section',{className:'panel'},h('div',{className:'toolbar'},h('div',null,h('h2',null,'Leads'),h('p',{className:'muted','aria-live':'polite'},visible.length+' of '+leads.length+' records')),
      h('div',{className:'controls'},h('label',null,'Search',h('input',{placeholder:'Company or contact',value:q,onChange:e=>setQ(e.target.value)})),h('label',null,'Stage',h('select',{value:stage,onChange:e=>setStage(e.target.value)},['All',...stages].map(s=>h('option',{key:s},s)))),h('button',{className:'secondary',onClick:()=>{setQ('');setStage('All')}},'Reset'))),
      h('div',{className:'tablewrap'},h('table',null,h('thead',null,h('tr',null,['Company','Contact','Stage','Value','Owner'].map(c=>h('th',{key:c,scope:'col'},c)))),
      h('tbody',null,visible.map(l=>h('tr',{key:l.id},h('td',{className:'company'},l.company),h('td',null,l.contact),h('td',null,h('select',{'aria-label':'Stage for '+l.company,value:l.stage,onChange:e=>setLeads(old=>moveLead(old,l.id,e.target.value))},stages.map(s=>h('option',{key:s},s)))),h('td',null,money(l.value)),h('td',null,l.owner))),!visible.length?h('tr',null,h('td',{colSpan:5,className:'empty'},'No matching leads.')):null))),
      h('p',{className:'footnote'},'Fictional records · Changes stay in this browser session.')));
}
createRoot(document.getElementById('root')).render(h(App));
