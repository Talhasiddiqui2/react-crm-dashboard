export const stages = ['New', 'Contacted', 'Qualified', 'Won', 'Lost'];
export const initialLeads = [
  {id:1, company:'Northstar Studio', contact:'Avery Morgan', stage:'Qualified', value:12500, owner:'Sales', date:'2026-12-16'},
  {id:2, company:'Cedar Works', contact:'Jordan Lee', stage:'New', value:4800, owner:'Sales', date:'2026-12-19'},
  {id:3, company:'Atlas Fabrication', contact:'Morgan Chen', stage:'Won', value:18000, owner:'Account', date:'2026-12-12'},
  {id:4, company:'Willow Design', contact:'Riley James', stage:'Contacted', value:7600, owner:'Sales', date:'2026-12-20'},
  {id:5, company:'Summit Supply', contact:'Taylor Quinn', stage:'Lost', value:3200, owner:'Account', date:'2026-12-10'},
  {id:6, company:'Brightfield Co.', contact:'Casey Rivera', stage:'Qualified', value:9200, owner:'Sales', date:'2026-12-21'},
];
export function filterLeads(leads, query='', stage='All') {
  const q=query.trim().toLowerCase();
  return leads.filter(l => (stage==='All'||l.stage===stage) && [l.company,l.contact,l.owner].some(v=>v.toLowerCase().includes(q)))
    .sort((a,b)=>b.date.localeCompare(a.date)||a.id-b.id);
}
export function summarize(leads) {
  const open=leads.filter(l=>!['Won','Lost'].includes(l.stage));
  const closed=leads.filter(l=>['Won','Lost'].includes(l.stage));
  const won=leads.filter(l=>l.stage==='Won');
  return {total:leads.length, openValue:open.reduce((sum,l)=>sum+l.value,0), wonValue:won.reduce((sum,l)=>sum+l.value,0),
    winRate:closed.length ? Math.round(won.length/closed.length*100) : 0,
    counts:Object.fromEntries(stages.map(s=>[s,leads.filter(l=>l.stage===s).length]))};
}
export function moveLead(leads,id,stage) {
  if(!stages.includes(stage)) throw new Error('Unknown stage');
  if(!leads.some(l=>l.id===id)) throw new Error('Lead not found');
  return leads.map(l=>l.id===id?{...l,stage}:l);
}
