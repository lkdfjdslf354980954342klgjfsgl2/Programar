(function(global){
 'use strict';
 const KEY='programar_progreso_comun_v1', intervals=[1,3,7,14,30];
 function read(){try{const x=JSON.parse(localStorage.getItem(KEY));return x&&x.version===1&&Array.isArray(x.events)?x.events:[]}catch{return []}}
 function write(events){try{localStorage.setItem(KEY,JSON.stringify({version:1,events:events.slice(-500)}));return true}catch{return false}}
 function localKey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
 function dayOffset(days){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+days);return localKey(d)}
 function record(input){
  if(!input||typeof input!=='object')return false;
  const event={id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8),at:new Date().toISOString(),source:String(input.source||'desconocido').slice(0,60),topic:String(input.topic||'general').slice(0,80),skill:String(input.skill||'razonamiento').slice(0,80),correct:!!input.correct,difficulty:Math.max(1,Math.min(5,Number(input.difficulty)||1)),note:String(input.note||'').slice(0,180)};
  const events=read();events.push(event);const ok=write(events);if(ok)global.dispatchEvent(new CustomEvent('programar:progress',{detail:event}));return ok;
 }
 function getSummary(){
  const events=read(),byTopic={};events.forEach(e=>{const k=e.topic;byTopic[k]||(byTopic[k]={attempts:0,correct:0,last:null,streak:0});const r=byTopic[k];r.attempts++;if(e.correct){r.correct++;r.streak++}else r.streak=0;r.last=e.at});
  const total=events.length,correct=events.filter(e=>e.correct).length;
  const weak=Object.keys(byTopic).map(topic=>({topic,...byTopic[topic],accuracy:byTopic[topic].correct/byTopic[topic].attempts})).sort((a,b)=>a.accuracy-b.accuracy);
  return {total,correct,accuracy:total?Math.round(correct/total*100):0,topics:Object.keys(byTopic).length,weak,recent:events.slice(-8).reverse()};
 }
 function getDue(){
  const events=read(),groups={};events.forEach(e=>(groups[e.topic]||(groups[e.topic]=[])).push(e));
  const today=localKey(new Date()),due=[];
  Object.keys(groups).forEach(topic=>{const list=groups[topic].sort((a,b)=>a.at.localeCompare(b.at)),last=list[list.length-1];let streak=0;for(let i=list.length-1;i>=0&&list[i].correct;i--)streak++;const days=last.correct?intervals[Math.min(4,Math.max(0,streak-1))]:1;const d=new Date(last.at);d.setDate(d.getDate()+days);const dueDate=localKey(d);if(dueDate<=today)due.push({topic,due:dueDate,correct:last.correct,source:last.source});});
  return due.sort((a,b)=>a.due.localeCompare(b.due));
 }
 function getInsights(){
  const events=read(),groups={};
  events.forEach(e=>{const k=e.topic+'||'+e.skill;(groups[k]||(groups[k]={topic:e.topic,skill:e.skill,attempts:0,correct:0,errors:0,last:null,tail:[]}));const g=groups[k];g.attempts++;if(e.correct)g.correct++;else g.errors++;g.last=e.at;g.tail.push(e.correct);if(g.tail.length>5)g.tail.shift()});
  const patterns=Object.values(groups).map(g=>({...g,accuracy:g.correct/g.attempts,repeatErrors:g.tail.length>=3&&g.tail.slice(-3).every(v=>!v)})).filter(g=>g.attempts>=2||g.errors>0).sort((a,b)=>(a.accuracy-b.accuracy)||(b.errors-a.errors));
  const recent=events.slice(-6),recentErrors=recent.filter(e=>!e.correct);
  const suggestions=[];
  patterns.filter(g=>g.repeatErrors).slice(0,3).forEach(g=>suggestions.push({kind:'repeated',topic:g.topic,skill:g.skill,message:'Hay tres errores recientes seguidos en esta habilidad. Vuelve a un ejemplo sencillo y explica cada paso antes de intentarlo otra vez.'}));
  patterns.filter(g=>g.attempts>=3&&g.accuracy<0.6&&!g.repeatErrors).slice(0,3).forEach(g=>suggestions.push({kind:'reinforce',topic:g.topic,skill:g.skill,message:'La precisión todavía es baja tras varios intentos. Repasa el concepto y practica un problema equivalente con datos distintos.'}));
  if(!suggestions.length&&recent.length>=4&&recentErrors.length===0)suggestions.push({kind:'transfer',topic:'Transferencia',skill:'Aplicación',message:'Tus últimos intentos registrados fueron correctos. Prueba un reto nuevo que combine dos conceptos y explica por qué funciona.'});
  if(!suggestions.length)suggestions.push({kind:'collect',topic:'Más evidencia',skill:'Diagnóstico',message:'Completa más retos variados. Se necesitan varios intentos por habilidad para distinguir un error puntual de una dificultad recurrente.'});
  return {patterns,suggestions:suggestions.slice(0,5),recentErrors:recentErrors.length};
 }
 global.ProgramarProgress={record,getSummary,getDue,getInsights,exportData:()=>({version:1,events:read()})};
})(window);
