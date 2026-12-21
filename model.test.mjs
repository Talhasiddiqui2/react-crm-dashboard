import test from 'node:test';import assert from 'node:assert/strict';
import {initialLeads,filterLeads,summarize,moveLead} from './src/model.mjs';
test('search and stage filter',()=>{assert.equal(filterLeads(initialLeads,'cedar','New')[0].id,2);assert.equal(filterLeads(initialLeads,'cedar','Won').length,0)});
test('calculates pipeline excluding closed leads',()=>{let m=summarize(initialLeads);assert.equal(m.total,6);assert.equal(m.openValue,34100);assert.equal(m.wonValue,18000);assert.equal(m.winRate,50)});
test('stage edits preserve original source',()=>{let list=moveLead(initialLeads,2,'Won');assert.equal(summarize(list).wonValue,22800);assert.equal(initialLeads[1].stage,'New');assert.throws(()=>moveLead(list,2,'bad'))});
test('handles empty data',()=>{assert.equal(summarize([]).winRate,0);assert.deepEqual(filterLeads([]),[])});
