var FinanceAppBundle=function(ya){"use strict";function se(e){const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${o}`}function J(e){const[t,a,o]=e.split("-").map(Number);return new Date(t,a-1,o)}function oe(){return se(new Date)}function $a(e,t){return new Date(e,t+1,0).getDate()}function xo(e,t,a){return se(new Date(e,t,Math.min(a,$a(e,t))))}function Wt(e,t,a){if(!a)return null;if(a.startsWith("dia:")){const o=a.slice(4);if(o==="ultimo")return se(new Date(e,t+1,0));const s=parseInt(o);if(!isNaN(s))return xo(e,t,s)}if(a.startsWith("nthweekday:")){const o=a.split(":"),s=parseInt(o[1]),n=parseInt(o[2]);if(s===-1){const r=new Date(e,t+1,0);for(;r.getDay()!==n;)r.setDate(r.getDate()-1);return se(r)}const i=new Date(e,t,1);for(;i.getDay()!==n;)i.setDate(i.getDate()+1);return i.setDate(i.getDate()+(s-1)*7),i.getMonth()!==t&&i.setDate(i.getDate()-7),se(i)}return null}function Io(e,t){if(!t)return e;const a=J(e);return Wt(a.getFullYear(),a.getMonth(),t)??e}const _n=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],Fn={"-1":"último",1:"1º",2:"2º",3:"3º",4:"4º",5:"5º"};function xa(e){if(!e)return"";if(e.startsWith("dia:")){const t=e.slice(4);return t==="ultimo"?"Último día del mes":`Día ${t} del mes`}if(e.startsWith("nthweekday:")){const t=e.split(":"),a=t[1],o=parseInt(t[2]);return`${Fn[a]||a+"º"} ${_n[o]} del mes`}return e}function Pt(e,t){const a=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()),o=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate());return Math.round((o-a)/864e5)}function _t(e){const t=J(e),a=t.getDay()===0?0:7-t.getDay();return t.setDate(t.getDate()+a),se(t)}function Oe(e,t){const a=J(e);return a.setDate(a.getDate()+t),se(a)}function rt(e,t,a){const o=Math.max(1,a),s=e.getFullYear(),n=e.getMonth(),i=(t.getFullYear()-s)*12+(t.getMonth()-n);if(i<=0)return{year:s,month:n};const r=n+Math.floor(i/o)*o;return{year:s+Math.floor(r/12),month:r%12}}function Kt(e,t,a,o){return!(e&&e>o||t&&t<a)}function wo(e,t){const a=Math.max(1,Math.round(t??1));return e==="extraordinario"?"una vez":e==="diaria"?a===1?"cada día":a===7?"cada semana":a===14?"cada 2 semanas":`cada ${a} días`:a===1?"cada mes":a===3?"cada trimestre":a===6?"cada semestre":a===12?"cada año":`cada ${a} meses`}function Ce(e){return Math.sign(e)*Math.round(Math.abs(e)*100)}function ne(e){return e/100}function Z(e){return ne(Ce(e))}function F(e){return new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(e||0)}function So(e){return(e||0).toFixed(2)+"%"}function Xe(e,t,a){const o=t/100/12;return o===0?e/a:e*o*Math.pow(1+o,a)/(Math.pow(1+o,a)-1)}function Co(e,t,a,o=0){const s=Xe(e,t,a),n=e*(1-o/100);let i=t/100/12;for(let r=0;r<200;r++){const l=s*(1-Math.pow(1+i,-a))/i-n,u=s*(a*Math.pow(1+i,-(a+1))/i-(1-Math.pow(1+i,-a))/(i*i)),d=i-l/u;if(Math.abs(d-i)<1e-10){i=d;break}i=d}return(Math.pow(1+i,12)-1)*100}function Mo(e,t,a,o,s=0,n=[],i={}){const r=[];let c=e;const l=J(o),u=t/100/12;let d=a,p=Xe(c,t,d);const v=[...n].sort((b,y)=>b.fecha.localeCompare(y.fecha));let g=0;for(let b=1;b<=a*2&&c>.01;b++){const y=new Date(l);l.setMonth(l.getMonth()+1);const f=Io(se(y),i.diaPago||"");for(;g<v.length&&v[g].fecha<=f;){const S=v[g],x=S.cantidad*(s/100);if(c-=S.cantidad,c=Math.max(0,c),S.tipo==="plazo"?d=Math.ceil(-Math.log(1-c*u/p)/Math.log(1+u)):(d=a-b+1,p=Xe(c,t,d)),r.push({mes:"AMORT",fecha:S.fecha,cuota:0,interes:0,amortizacion:S.cantidad,comisionAmort:x,capitalPendiente:c,esAmortizacion:!0,simulacion:S.simulacion||!1}),g++,c<.01)break}if(c<.01)break;const h=c*u,C=Math.min(p-h,c);if(c-=C,c<.01&&(c=0),r.push({mes:b,fecha:f,cuota:p,interes:h,amortizacion:C,comisionAmort:0,capitalPendiente:c,esAmortizacion:!1,simulacion:!1}),d--,d<=0||c<.01)break}return r}const Eo=new Map;function ve(e){var y;const t=e.amortizaciones||[],a=`${e.capital}|${e.tin}|${e.meses}|${e.fechaInicio}|${e.comisionAmort||0}|${e.comisionApertura||0}|${e.diaPago||""}|${t.slice().sort((f,h)=>`${f.fecha}|${f.cantidad}|${f.tipo||""}`.localeCompare(`${h.fecha}|${h.cantidad}|${h.tipo||""}`)).map(f=>`${f.fecha}:${f.cantidad}:${f.tipo||""}`).join(";")}`,o=Eo.get(a);if(o)return o;const{capital:s,tin:n,meses:i,fechaInicio:r,comisionAmort:c,comisionApertura:l}=e,u=Mo(s,n,i,r,c||0,t,e),d=u.reduce((f,h)=>f+h.interes,0),p=u.reduce((f,h)=>f+h.comisionAmort,0),v=s*((l||0)/100),g=u.filter(f=>!f.esAmortizacion),b={cuota:Xe(s,n,i),totalIntereses:d,tae:Co(s,n,i,l||0),costoTotal:d+p+v,comAp:v,totalComAm:p,fechaFin:((y=g.slice(-1)[0])==null?void 0:y.fecha)||"",mesesReales:g.length,tabla:u};return Eo.set(a,b),b}function Ao(e){const t=ve(e),a=ve({...e,amortizaciones:[]}),o=a.totalIntereses-t.totalIntereses,s=a.mesesReales-t.mesesReales,n=t.totalComAm;return{...t,sinAmort:a,ahorroIntereses:o,ahorroTiempo:s,costeTotalAmort:n,ahorroNeto:o-n,totalPagado:e.capital+t.totalIntereses+t.comAp+t.totalComAm}}function Be(e,t,a){if(!e||e.length===0)return 1;const o=J(t),s=J(a);if(s<=o)return 1;const n=[...e].sort((c,l)=>c.year-l.year);let i=1,r=new Date(o);for(;r<s;){const c=r.getFullYear(),l=n.filter(b=>b.year<=c),u=l.length>0?l[l.length-1]:n[0],d=(u?u.tasa:0)/100,p=new Date(c+1,0,1),v=p<s?p:s,g=Pt(r,v);i*=Math.pow(1+d,g/365.25),r=v}return i}function Po(e,t,a,o=0){const s=J(t),n=J(a);if(n<=s)return o;const i=Pt(s,n),r=e?[...e].sort((u,d)=>u.year-d.year):[];let c=0,l=new Date(s);for(;l<n;){const u=l.getFullYear(),d=new Date(u+1,0,1),p=d<n?d:n,v=Pt(l,p),g=r.filter(f=>f.year<=u),b=g.length>0?g[g.length-1]:null,y=b!==null?b.tasa:o;c+=y*v,l=p}return i>0?c/i:o}function _o(e,t){return((1+e/100)/(1+t/100)-1)*100}function Dn(e,t,a,o){const s=Be(t,a,o);return s>0?e/s:e}function Tn(e,t){const a=t.saludUmbralAhorroVerde??20,o=t.saludUmbralAhorroAmarillo??10,s=t.saludUmbralDTIVerde??30,n=t.saludUmbralDTIAmarillo??40,i=t.saludRegla||[50,30,20],r=t.saludExcluirHipoteca||!1,{ingresos:c=0,cuotas:l=0,cuotasHipoteca:u=0,gastosBasicos:d=0,gastosOtros:p=0,amortizaciones:v=0}=e,g=c-l-v-d-p,b=g,y=c>0?b/c*100:null,f=r?l-u:l,h=c>0?f/c*100:null,C=c>0?l/c*100:null,S=c>0?(d+l+v)/c*100:null,x=c>0?p/c*100:null,M=(w,P,_)=>w===null?"neutral":w>=P?"verde":w>=_?"amarillo":"rojo",E=(w,P,_)=>w===null?"neutral":w<=P?"verde":w<=_?"amarillo":"rojo";return{ingresos:c,cuotas:l,cuotasHipoteca:u,gastosBasicos:d,gastosOtros:p,amortizaciones:v,ahorroBruto:g,ahorroReal:b,tasaAhorro:y,dti:h,dtiTotal:C,excluyeHipoteca:r,pctNecesidades:S,pctDeseos:x,semAhorro:M(y,a,o),semDTI:E(h,s,n),semNecesidades:E(S,i[0],i[0]+15),semDeseos:E(x,i[1],i[1]+10),semAhorroRegla:M(y,i[2],i[2]*.5),umbralAhorroVerde:a,umbralAhorroAmarillo:o,umbralDTIVerde:s,umbralDTIAmarillo:n,regla:i}}function Me(e){return(e==null?void 0:e.modeloFondo)||(e!=null&&e.esFondoPension?"pension":"cuenta")}function He(e){const t=[...e.historicoSaldos||[]].sort((a,o)=>o.fecha.localeCompare(a.fecha));return t.length>0?t[0].saldo:e.saldoInicial||0}function Ft(e,t){const a=Ia(e,t);return a?a.saldo:t>=(e.fechaInicialSaldo||"")&&e.saldoInicial||0}function Ia(e,t){const a=e.fechaInicialSaldo||"";if(!a||t>=a){const o=[];return a&&o.push({fecha:a,saldo:e.saldoInicial||0,prioridad:-1}),(e.historicoSaldos||[]).forEach((s,n)=>{s.fecha>=a&&o.push({...s,prioridad:n})}),o.sort((s,n)=>n.fecha.localeCompare(s.fecha)||n.prioridad-s.prioridad),o.find(s=>s.fecha<=t)??null}else return[...e.historicoSaldos||[]].sort((s,n)=>n.fecha.localeCompare(s.fecha)).find(s=>s.fecha<=t)??null}function Fo(e,t){let a="";for(const o of e){const s=Ia(o,t);s&&s.fecha>a&&(a=s.fecha)}return a}function qn(e){const t=a=>!a.simulacion;return{loans:e.loans.filter(t).map(a=>({...a,amortizaciones:(a.amortizaciones||[]).filter(t)})),expenses:e.expenses.filter(t),nominas:e.nominas.filter(t),accounts:e.accounts.filter(t)}}function zn(e){const t=a=>!!a.simulacion;return e.loans.some(a=>t(a)||(a.amortizaciones||[]).some(t))||e.expenses.some(t)||e.nominas.some(t)||e.accounts.some(t)}function Jt(e){var t,a;return((t=e.find(o=>o.esPorDefecto))==null?void 0:t._id)??((a=e[0])==null?void 0:a._id)??"default"}function jn(e,t){if(t<=0)return[];const a=e<0?-1:1,o=Math.abs(e),s=Math.floor(o/t),n=o-s*t;return Array.from({length:t},(i,r)=>a*(s+(r<n?1:0)))}function Nn(e,t,a,o){if(a===0)return{ids:e,cts:t};const s=e.indexOf(o);if(s>=0){const n=[...t];return n[s]+=a,{ids:e,cts:n}}return{ids:[...e,o],cts:[...t,a]}}function ct(e,t,a){const o=Ce(e);if(!t||t.participantes.length===0)return[{personaId:a,importe:ne(o)}];const s=t.participantes.map(d=>d.personaId);if(t.modo==="partesIguales"){const d=jn(o,s.length);return s.map((p,v)=>({personaId:p,importe:ne(d[v])}))}const n=t.participantes.map(d=>{const p=Math.max(0,d.valor??0);return t.modo==="porcentaje"?Math.round(o*p/100):Ce(p)}),i=n.reduce((d,p)=>d+p,0);if(Math.abs(i)>Math.abs(o)&&i!==0){const d=o/i,p=n.map(g=>Math.round(g*d)),v=p.reduce((g,b)=>g+b,0);return p.length>0&&(p[0]+=o-v),s.map((g,b)=>({personaId:g,importe:ne(p[b])}))}const c=o-i,{ids:l,cts:u}=Nn(s,n,c,a);return l.map((d,p)=>({personaId:d,importe:ne(u[p])}))}function wa(e,t){return e.find(a=>a._id===t||t.startsWith(`${a._id}_`))}function Rn(e,t,a){const o=Jt(a),s=new Map,n=i=>{let r=s.get(i);return r||(r={personaId:i,pago:0,consumo:0,ingresos:0},s.set(i,r)),r};for(const i of a)n(i._id);for(const i of e){const r=Math.abs(i.cuantia);if(r!==0){if(i.sourceType==="expense"&&i.tipo==="gasto"){const c=wa(t.expenses,i.sourceId);for(const l of ct(r,c==null?void 0:c.repartoPago,o))n(l.personaId).pago+=l.importe;for(const l of ct(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).consumo+=l.importe}else if(i.sourceType==="loan"){const c=wa(t.loans,i.sourceId);for(const l of ct(r,c==null?void 0:c.repartoPago,o))n(l.personaId).pago+=l.importe;for(const l of ct(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).consumo+=l.importe}else if(i.sourceType==="nomina"&&i.tipo==="ingreso"){const c=wa(t.nominas,i.sourceId);for(const l of ct(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).ingresos+=l.importe}}}return[...s.values()]}function Sa(e,t,a){const o=s=>!s||s.participantes.length===0?[a]:s.participantes.map(n=>n.personaId);return new Set([...o(e),...o(t)])}const Ge=[[0,19],[12450,24],[20200,30],[35200,37],[6e4,45],[3e5,47]];function Pe(e,t){const a=[...t].sort((n,i)=>n[0]-i[0]);let o=0,s=e;for(let n=a.length-1;n>=0;n--){const[i,r]=a[n];s<=i||(o+=(s-i)*(r/100),s=i)}return o}function Do(e,t){const a=Math.max(0,e-(t||0)),o=e*.0635,s=Math.min(2e3,a),n=Math.max(0,a-o-s),i=n<=15876?7302:n<=21622?Math.max(0,7302-1.75*(n-15876)):0;return{baseIRPF:a,cotizSS:o,gastosArt19:s,RNT:n,reducArt20:i,baseImponible:Math.max(0,n-i)}}function Ve(e,t){return Do(e,t).baseImponible}function To(e,t){return Pe(e,t)/12}const Dt=[[0,19],[6e3,21],[5e4,23],[2e5,27],[3e5,28]];function Ca(e,t){if(!e||e<=0)return 0;const a=t||Dt;let o=0,s=e;for(let n=0;n<a.length;n++){const[i,r]=a[n],c=n<a.length-1?a[n+1][0]:1/0,l=Math.min(s,c-i);if(!(l<=0)&&(o+=l*(r/100),s-=l,s<=0))break}return o}function Qt(e,t){if(Me(e)!=="inversion")return null;const a=He(e),o=(e.aportaciones||[]).reduce((i,r)=>i+r.cantidad,0)||e.saldoInicial||0,s=Math.max(0,a-o),n=Ca(s,t);return{saldo:a,costBase:o,plusvalia:s,impuesto:n,neto:a-n}}function Ma(e,t=new Date){var p;if(Me(e)!=="pension")return null;const a=e.bloqueoMeses||120,o=He(e),s=se(new Date(t.getFullYear(),t.getMonth()-a,t.getDate())),n=[...e.aportaciones||[]].sort((v,g)=>v.fecha.localeCompare(g.fecha));let i=0;const r=n.reduce((v,g)=>v+g.cantidad,0);for(const v of n)v.fecha<=s&&(i+=v.cantidad);const c=Math.max(0,o-r),l=r>0?i/r:0,u=Math.min(o,i+c*l),d=Math.max(0,o-u);return{saldo:o,disponible:u,bloqueado:d,costBase:r,beneficio:c,numAportaciones:n.length,proxDesbloqueo:((p=n.find(v=>v.fecha>s))==null?void 0:p.fecha)||null}}function qo(e,t,a){const o=a!==void 0?a:e.impuestoRetirada;if(Me(e)!=="pension"||!o)return 0;const s=He(e);if(s<=0)return 0;const n=(e.aportaciones||[]).reduce((l,u)=>l+u.cantidad,0),i=Math.max(0,s-n);if(i<=0)return 0;const r=i/s;return+(t*r*o/100).toFixed(2)}function Ea(e,t,a){var c;const o=e.grupoNomina;if(!o)return e.impuestoRetirada||0;const n=(t||[]).filter(l=>(l.grupoNomina||"")===o&&l.activo!==!1).reduce((l,u)=>l+(u.bruto||0)*(u.nPagas||12),0),i=[...a||[]].sort((l,u)=>l[0]-u[0]);let r=((c=i[0])==null?void 0:c[1])||19;for(const[l,u]of i)if(n>=l)r=u;else break;return r}const Ln=Object.freeze(Object.defineProperty({__proto__:null,TRAMOS_AHORRO_DEFAULT:Dt,TRAMOS_IRPF_DEFAULT:Ge,agregarPorPersona:Rn,ajustarFechaPago:Io,ajustarPrecioReal:Dn,arranqueMensual:rt,calcBaseImponibleTrabajo:Ve,calcFactorInflacion:Be,calcFondoInversion:Qt,calcFondosPension:Ma,calcGananciasCapital:Ca,calcIRPF:Pe,calcImpuestoPension:qo,calcInflacionMediaAnual:Po,calcSaludFinanciera:Tn,calcTAE:Co,calcTipoMarginalPension:Ea,calcTipoRealFisher:_o,calcularReparto:ct,clampedDate:xo,cuotaMensual:Xe,desgloseBaseTrabajo:Do,diasEntre:Pt,entradaSaldo:Ia,etiquetaPeriodicidad:wo,fechaUltimoSaldoConocido:Fo,finDeSemana:_t,formatEUR:F,formatLocalDate:se,formatPct:So,fromCents:ne,haySimulaciones:zn,idPersonaPorDefecto:Jt,labelDiaPago:xa,lastDayOfMonth:$a,modeloFondoDe:Me,parseLocalDate:J,personasImplicadas:Sa,resolverDiaEfectivo:Wt,resumenPrestamo:ve,resumenPrestamoConAhorro:Ao,retencionMensual:To,roundMoney:Z,saldoEnFecha:Ft,saldoRealCuenta:He,sinSimulaciones:qn,sumarDias:Oe,tablaAmortizacion:Mo,toCents:Ce,todayISO:oe,vigenteEnRango:Kt},Symbol.toStringTag,{value:"Module"}));function Tt(e,t,a=null){const o=[],s=J(t.start),n=J(t.end);for(const i of e){if(!i.activo||a&&a.length>0&&!a.includes(i.cuenta||"default"))continue;const r=J(i.fechaInicio||t.start),c=i.fechaFin?J(i.fechaFin):n,l=i.cuantia,u=d=>o.push({fecha:d,concepto:i.concepto,cuantia:l,tipo:i.tipo,tags:i.tags||[],cuenta:i.cuenta||"default",sourceId:i._id,sourceType:"expense"});if(i.tipoFrecuencia==="extraordinario")r>=s&&r<=n&&r<=c&&u(i.fechaInicio);else if(i.tipoFrecuencia==="mensual"){const d=Math.max(1,i.frecuencia||1);let{year:p,month:v}=rt(r,s,d);const g=Math.ceil(240/d)+2;for(let b=0;b<g;b++){const y=Wt(p,v,i.diaPago||"")||(()=>{const h=r.getDate(),C=new Date(p,v+1,0).getDate();return se(new Date(p,v,Math.min(h,C)))})(),f=J(y);if(f>n||f>c)break;f>=s&&f>=r&&u(y),v+=d,v>=12&&(p+=Math.floor(v/12),v=v%12)}}else if(i.tipoFrecuencia==="diaria"){const d=Math.max(1,i.frecuencia||1)*864e5;let p=new Date(Math.max(r.getTime(),s.getTime()));if(r<s){const v=Math.ceil((s.getTime()-r.getTime())/d);p=new Date(r.getTime()+v*d)}for(;p<=n&&p<=c;)u(se(p)),p=new Date(p.getTime()+d)}}return o}function Aa(e,t,a=null){const o=[];for(const s of e){if(!s.activo||a&&a.length>0&&!a.includes(s.cuenta||"default"))continue;const{tabla:n}=ve(s);for(const i of n)i.fecha>=t.start&&i.fecha<=t.end&&(i.esAmortizacion?o.push({fecha:i.fecha,concepto:`Amort. ${s.nombre}`,cuantia:-(i.amortizacion+i.comisionAmort),tipo:"gasto",tags:["amortizacion",...s.tags||[]],cuenta:s.cuenta||"default",sourceId:s._id,sourceType:"loan-amort",simulacion:i.simulacion||!1}):o.push({fecha:i.fecha,concepto:`Cuota ${s.nombre}`,cuantia:-i.cuota,tipo:"gasto",tags:["prestamo",...s.tags||[]],cuenta:s.cuenta||"default",sourceId:s._id,sourceType:"loan",simulacion:s.simulacion||!1}))}return o}function zo(e,t,a=null,o={accounts:[]}){const s=[],n=J(t.start),i=J(t.end),r=o.accounts||[],c=o.nominas||[],l=o.resolverTramosIRPF||(()=>Ge),u=o.resolverTramosGanancias||(()=>Dt),d=p=>{var v;return((v=r.find(g=>g._id===p))==null?void 0:v.nombre)??p};for(const p of e){if(!p.activo||p.tipo!=="transferencia"||a&&a.length>0&&!(a.includes(p.cuenta||"default")||a.includes(p.cuentaDestino||"default")))continue;const v=J(p.fechaInicio||t.start),g=p.fechaFin?J(p.fechaFin):i,b=y=>{const f=r.find(A=>A._id===(p.cuenta||"default")),h=r.find(A=>A._id===(p.cuentaDestino||"default")),C=Me(f),S=Me(h),x=C==="inversion"&&S==="inversion"||C==="pension"&&S==="pension",M=["transferencia",...x?["traspaso"]:[],...p.tags||[]],E=x?"traspaso-out":"transfer-out",w=x?"traspaso-in":"transfer-in",P=!a||a.length===0||a.includes(p.cuenta||"default"),_=!a||a.length===0||a.includes(p.cuentaDestino||"default");if(P&&s.push({fecha:y,concepto:`Transf. → ${d(p.cuentaDestino||"default")}: ${p.concepto}`,cuantia:p.cuantia,tipo:"gasto",tags:M,cuenta:p.cuenta||"default",sourceId:p._id,sourceType:E}),_&&s.push({fecha:y,concepto:`Transf. ← ${d(p.cuenta||"default")}: ${p.concepto}`,cuantia:p.cuantia,tipo:"ingreso",tags:M,cuenta:p.cuentaDestino||"default",sourceId:p._id,sourceType:w}),P&&!x&&f){if(C==="inversion"){const A=parseInt(y.slice(0,4)),I=Qt(f,u(A));if(I&&I.saldo>0&&I.plusvalia>0){const $=Math.min(1,p.cuantia/I.saldo),D=I.plusvalia*$*.19;D>.01&&s.push({fecha:y,concepto:`Retención IRPF reembolso ${f.nombre} (19% s/plusvalía)`,cuantia:D,tipo:"gasto",tags:["impuesto","capital-mobiliario","retencion"],cuenta:p.cuenta||"default",sourceId:p._id,sourceType:"investment-tax"})}}else if(C==="pension"){const A=l(parseInt(y.slice(0,4))),I=Ea(f,c,A),$=qo(f,p.cuantia,I||void 0);if($>0){const z=f.grupoNomina?`IRPF rescate ${f.nombre} (tipo marginal grupo "${f.grupoNomina}": ${I}%)`:`Retención rescate ${f.nombre} (${f.impuestoRetirada}% s/beneficio)`;s.push({fecha:y,concepto:z,cuantia:$,tipo:"gasto",tags:["impuesto","rendimientos-trabajo","pension"],cuenta:p.cuenta||"default",sourceId:p._id,sourceType:"pension-tax"})}}}};if(p.tipoFrecuencia==="extraordinario")v>=n&&v<=i&&v<=g&&b(p.fechaInicio);else if(p.tipoFrecuencia==="mensual"){const y=Math.max(1,p.frecuencia||1);let{year:f,month:h}=rt(v,n,y);const C=Math.ceil(240/y)+2;for(let S=0;S<C;S++){const x=Wt(f,h,p.diaPago||"")||(()=>{const E=v.getDate(),w=new Date(f,h+1,0).getDate();return se(new Date(f,h,Math.min(E,w)))})(),M=J(x);if(M>i||M>g)break;M>=n&&M>=v&&b(x),h+=y,h>=12&&(f+=Math.floor(h/12),h=h%12)}}else if(p.tipoFrecuencia==="diaria"){const y=Math.max(1,p.frecuencia||1)*864e5;let f=new Date(Math.max(v.getTime(),n.getTime()));if(v<n){const h=Math.ceil((n.getTime()-v.getTime())/y);f=new Date(v.getTime()+h*y)}for(;f<=i&&f<=g;)b(se(f)),f=new Date(f.getTime()+y)}}return s}function jo(e,t,a=null){const o=[],s=J(t.start),n=J(t.end);for(const i of e){const r=Me(i);if(r==="cuenta"||!i.activo)continue;const c=i.planAportaciones||[];for(const l of c){if(!l.importe||l.importe<=0)continue;const u=J(l.fechaInicio||t.start),d=l.fechaFin?J(l.fechaFin):n,p=l.cuentaOrigen||"default",v=!a||!a.length||a.includes(p),g=!a||!a.length||a.includes(i._id),b=r==="pension"?"pension":"capital-mobiliario",y=x=>{v&&o.push({fecha:x,concepto:`Aportación → ${i.nombre}`,cuantia:l.importe,tipo:"gasto",tags:["aportacion","transferencia",b],cuenta:p,sourceId:l._id,sourceType:"aportacion-out"}),g&&o.push({fecha:x,concepto:`Aportación ${i.nombre} (${l.periodicidad||"mensual"})`,cuantia:l.importe,tipo:"ingreso",tags:["aportacion","transferencia",b],cuenta:i._id,sourceId:l._id,sourceType:"aportacion-in"})},f={mensual:1,trimestral:3,semestral:6,anual:12}[l.periodicidad||"mensual"]||1;let{year:h,month:C}=rt(u,s,f);const S=Math.ceil(240/f)+2;for(let x=0;x<S;x++){const M=new Date(h,C+1,0).getDate(),E=se(new Date(h,C,Math.min(u.getDate(),M))),w=J(E);if(w>n||w>d)break;w>=s&&w>=u&&y(E),C+=f,C>=12&&(h+=Math.floor(C/12),C=C%12)}}}return o}function No(e,t,a=null,o=[]){const s=[];for(const n of e){if(!n.activo||!n.interes||n.interes<=0||a&&a.length>0&&!a.includes(n._id))continue;const i=J(t.start),r=J(t.end),c=n.periodoCobro||"mensual",l=c==="mensual",u=l?null:{diario:864e5,semanal:7*864e5}[c]||864e5,d=l?1/12:u/(365.25*864e5);let p=Ft(n,t.start);const v=o.filter(y=>y.cuenta===n._id).map(y=>({fecha:y.fecha,delta:y.tipo==="ingreso"?Math.abs(y.cuantia):-Math.abs(y.cuantia)})).sort((y,f)=>y.fecha.localeCompare(f.fecha));let g=0,b=new Date(i);for(;b<=r;){const y=l?new Date(b.getFullYear(),b.getMonth()+1,b.getDate()):new Date(b.getTime()+u),f=new Date(Math.min(y.getTime(),r.getTime()+1)),h=se(f);let C=0;for(;g<v.length&&v[g].fecha<h;)C+=v[g].delta,g++;const S=p,x=p+C,M=Math.max(0,(S+x)/2);p=x;const E=l?d:(f.getTime()-b.getTime())/(365.25*864e5),w=M*(Math.pow(1+n.interes/100,E)-1);w>.001&&s.push({fecha:se(b),concepto:`Interés ${n.nombre}`,cuantia:w,tipo:"ingreso",tags:["interes","cuenta"],cuenta:n._id,sourceId:n._id,sourceType:"account-interest"}),b=y}}return s}function Ro(e,t,a,o=null){const s=[],n=t||Ge;for(const i of e){if(!i.activo||i.tipo!=="ingreso"||!i.sujetoIRPF)continue;const r=i.cuantia*(i.tipoFrecuencia==="mensual"?12:1),c=To(r,n),l={...i,_id:i._id+"_irpf",concepto:`IRPF salario ${i.concepto}`,tipo:"gasto",cuantia:c,tags:["irpf","fiscal"]};s.push(...Tt([l],a,o))}return s}const kn=[5,11,2,8],On={transporte:"Transporte",restaurante:"Restaurante",otros:"Beneficio"};function Pa(e,t,a=null,o=[],s=()=>Ge){const n=[],i=J(t.start),r=J(t.end),c=o.length>0,l={};for(const p of e){const v=p.grupoNomina||"";l[v]||(l[v]=[]),l[v].push(p)}for(const p of Object.keys(l))l[p].sort((v,g)=>(g.bruto||0)-(v.bruto||0));function u(p,v){if(!c||!p.mesActualizacionIPC)return p.bruto||0;const g=p.fechaInicio||t.start,b=J(g),y=J(v);let f=0;for(let C=b.getFullYear();C<=y.getFullYear();C++){const S=new Date(C,p.mesActualizacionIPC-1,1);S>b&&S<=y&&f++}if(f===0)return p.bruto||0;const h=se(new Date(b.getFullYear()+f,0,1));return(p.bruto||0)*Be(o,g,h)}function d(p,v){const g=u(p,v),b=(p.retribucionFlexible||[]).reduce((A,I)=>A+(I.importe||0)*12,0),y=Math.max(0,g-b);if(p.irpfModo==="manual")return y*((p.irpfPct||0)/100);const f=s(parseInt(v.slice(0,4))),h=p.grupoNomina||"";if(!h)return Pe(Ve(g,b),f);const C=l[h].filter(A=>A.activo),S=C.reduce((A,I)=>A+u(I,v),0),x=C.reduce((A,I)=>A+(I.retribucionFlexible||[]).reduce(($,z)=>$+(z.importe||0)*12,0),0),M=Math.max(0,S-x),E=Ve(S,x),w=Math.max(0,g-b),P=M>0?E*(w/M):0,_=C.filter(A=>A._id!==p._id&&(A.bruto||0)>(p.bruto||0)).reduce((A,I)=>{const $=(I.retribucionFlexible||[]).reduce((D,q)=>D+(q.importe||0)*12,0),z=Math.max(0,u(I,v)-$);return A+(M>0?E*(z/M):0)},0);return Pe(_+P,f)-Pe(_,f)}for(const p of e){if(!p.activo)continue;const v=p.cuenta||"default";if(a&&a.length>0&&!a.includes(v))continue;const g=Math.max(1,p.nPagas||12),b=J(p.fechaInicio||t.start),y=p.fechaFin?J(p.fechaFin):r,f=h=>{const C=u(p,h),S=d(p,h),x=(p.retribucionFlexible||[]).reduce(($,z)=>$+(z.importe||0)*12,0),M=Math.max(0,C-x),E=(p.ssPct??6.35)/100,w=M*E,P=M/g,_=S/g,A=w/g,I=p.representacion==="simplificado"?P-A-_:P;n.push({fecha:h,concepto:p.nombre,cuantia:I,tipo:"ingreso",cuenta:v,tags:p.tags||[],sourceId:p._id,sourceType:"nomina"}),p.representacion==="detallado"&&(A>0&&n.push({fecha:h,concepto:`SS ${p.nombre}`,cuantia:A,tipo:"gasto",cuenta:v,tags:["seguridad-social","fiscal"],sourceId:p._id+"_ss",sourceType:"nomina"}),_>0&&n.push({fecha:h,concepto:`IRPF ${p.nombre}`,cuantia:_,tipo:"gasto",cuenta:v,tags:["irpf","fiscal"],sourceId:p._id+"_irpf",sourceType:"nomina"}));for(const $ of p.retribucionFlexible||[])!$.cuenta||!($.importe>0)||a&&a.length>0&&!a.includes($.cuenta)||n.push({fecha:h,concepto:`${p.nombre} — ${On[$.tipo]||$.tipo}`,cuantia:$.importe,tipo:"ingreso",cuenta:$.cuenta,tags:["retribucion-flexible",$.tipo],sourceId:`${p._id}_flex_${$._id||$.tipo}`,sourceType:"nomina"})};if(g<=12){const h=g===12?1:Math.round(12/g),C=b.getDate();let{year:S,month:x}=rt(b,i,h);for(let M=0;M<300;M++){const E=new Date(S,x+1,0).getDate(),w=new Date(S,x,Math.min(C,E));if(w>r||w>y)break;w>=i&&w>=b&&f(se(w)),x+=h,x>=12&&(S+=Math.floor(x/12),x=x%12)}}else{const h=g-12,C=b.getDate();let{year:S,month:x}=rt(b,i,1);for(let w=0;w<300;w++){const P=new Date(S,x+1,0).getDate(),_=new Date(S,x,Math.min(C,P));if(_>r||_>y)break;_>=i&&_>=b&&f(se(_)),x++,x>=12&&(S++,x=0)}const M=Math.max(b.getFullYear(),i.getFullYear()),E=Math.min((p.fechaFin?y:r).getFullYear(),r.getFullYear());for(let w=M;w<=E;w++)for(const P of kn.slice(0,h)){const _=new Date(w,P,15);_>=i&&_<=r&&_>=b&&_<=y&&f(se(_))}}}return n}function Lo(e,t,a,o=null,s="default"){const n=[];if(!t||t.length===0)return n;const i=J(a.start),r=J(a.end),c=oe(),l=e.filter(d=>d.activo&&d.tipo==="gasto"&&d.tipoFrecuencia==="mensual");let u=new Date(i.getFullYear(),i.getMonth(),1);for(;u<=r;){const d=u.getFullYear(),p=u.getMonth(),v=d+"-"+String(p+1).padStart(2,"0"),g=v+"-01",b=se(new Date(d,p+1,0)),y=se(new Date(d,p,15));let f=0;for(const h of l){if(o&&o.length>0&&!o.includes(h.cuenta||"default")||h.fechaInicio&&h.fechaInicio>b||h.fechaFin&&h.fechaFin<g)continue;const C=h.fechaInicio||c,S=Be(t,C,y);if(S<=1)continue;const x=Math.max(1,h.frecuencia||1);f+=h.cuantia*(S-1)/x}f>.01&&n.push({fecha:y,concepto:"Incremento coste de vida",cuantia:f,tipo:"gasto",tags:["inflacion"],cuenta:s,sourceId:"inflacion_vida_"+v,sourceType:"inflacion"}),u=new Date(d,p+1,1)}return n}function ko(e,t,a,o="default"){const s=[];if(!t||t.length===0||e<=0)return s;const n=J(a.start),i=J(a.end),r=[...t].sort((l,u)=>l.year-u.year);let c=new Date(n.getFullYear(),n.getMonth(),1);for(;c<=i;){const l=c.getFullYear(),u=c.getMonth(),d=l+"-"+String(u+1).padStart(2,"0"),p=se(new Date(l,u,15)),v=r.filter(h=>h.year<=l),g=v.length>0?v[v.length-1]:r[0],b=g?g.tasa/100:0,y=Math.pow(1+b,1/12)-1,f=e*y;f>.01&&s.push({fecha:p,concepto:"Pérdida ahorro por inflación",cuantia:f,tipo:"gasto",tags:["inflacion"],cuenta:o,sourceId:"inflacion_ahorro_"+d,sourceType:"inflacion"}),c=new Date(l,u+1,1)}return s}function Oo(e,t){const a=t.fechaReferencia||t.dashboardStart,o=a<t.dashboardStart?t.dashboardStart:a>t.dashboardEnd?t.dashboardEnd:a,s=e.reduce((i,r)=>i+Ft(r,o),0),n=Fo(e,o);return{fecha:n&&n<o?n:o,saldo:s,pedida:o}}function Bo(e,t,a){const{fecha:o,saldo:s}=Oo(t,a),n=e.filter(u=>u.fecha<o),i=e.filter(u=>u.fecha>=o),r=[];let c=s;for(const u of[...n].reverse()){const d=u.tipo==="ingreso"?Math.abs(u.cuantia):-Math.abs(u.cuantia);r.unshift({...u,delta:d,saldoAcum:c}),c-=d}const l=[];c=s;for(const u of i){const d=u.tipo==="ingreso"?Math.abs(u.cuantia):-Math.abs(u.cuantia);c+=d,l.push({...u,delta:d,saldoAcum:c})}return[...r,...l]}function Bn(e,t,a,o=null){const s=t.filter(n=>n.activo&&(!o||o.length===0||o.includes(n._id)));return Bo([...e].sort((n,i)=>n.fecha.localeCompare(i.fecha)),s,a)}function Ho(e){const{loans:t,expenses:a,accounts:o,config:s}=e,n=e.filtroAccounts??null,i=e.nominas??[],r=e.inflacionPeriodos??[],c=o.filter(y=>y.activo&&(!n||n.length===0||n.includes(y._id))),l=Oo(c,s),u={start:l.fecha<s.dashboardStart?l.fecha:s.dashboardStart,end:s.dashboardEnd},d=a.filter(y=>y.tipo!=="transferencia"),p=a.filter(y=>y.tipo==="transferencia"),v={accounts:o,nominas:i,resolverTramosIRPF:e.resolverTramosIRPF,resolverTramosGanancias:e.resolverTramosGanancias};let g=[];g=g.concat(Tt(d,u,n)),g=g.concat(Aa(t,u,n)),g=g.concat(zo(p,u,n,v)),g=g.concat(jo(o,u,n));const b=No(o,u,n,g);if(g=g.concat(b),g=g.concat(Ro(a,s.tramos_irpf,u,n)),g=g.concat(Pa(i,u,n,r,e.resolverTramosIRPF)),s.usarInflacion&&r.length>0){const y=(o.find(C=>C.activo&&C.esCuentaPrincipal)||o.find(C=>C.activo)||{_id:"default"})._id;g=g.concat(Lo(d,r,u,n,y));const h=o.filter(C=>C.activo&&(!n||n.length===0||n.includes(C._id))).reduce((C,S)=>C+Ft(S,s.dashboardStart),0);g=g.concat(ko(h,r,u,y))}return g.sort((y,f)=>y.fecha.localeCompare(f.fecha)),Bo(g,c,s).filter(y=>y.fecha>=s.dashboardStart)}function Hn(e,t,a=null){const o=oe(),n=t.filter(r=>r.activo&&(!a||a.length===0||a.includes(r._id))).reduce((r,c)=>r+He(c),0),i=e.filter(r=>r.fecha<=o);return i.length===0?n:i[i.length-1].saldoAcum}function Go(e,t){const a=new Map;for(const o of e)if(o.tipo===t&&!(o.sourceType==="transfer-out"||o.sourceType==="transfer-in"||o.sourceType==="loan-amort"))for(const s of o.tags||["sin_tag"])a.set(s,(a.get(s)||0)+Math.abs(o.cuantia));return a}function Gn(e,t){const a=[];let o=!1;for(let s=0;s<e.length;s++){const n=e[s],i=n.saldoAcum;i<0&&(s===0||e[s-1].saldoAcum>=0)&&a.push({tipo:"saldo_negativo",fecha:n.fecha,saldo:i,mensaje:`Saldo negativo (${F(i)}) a partir del ${n.fecha}`}),t>0&&(i<t&&!o?(o=!0,a.push({tipo:"bajo_colchon",fecha:n.fecha,saldo:i,mensaje:`Saldo por debajo del colchón (${F(i)} < ${F(t)}) desde ${n.fecha}`})):i>=t&&o&&(o=!1,a.push({tipo:"recuperacion_colchon",fecha:n.fecha,saldo:i,mensaje:`Recuperación del colchón el ${n.fecha} (${F(i)})`})))}return a}function Vn(e,t){const a=e.filter(i=>i.tipo==="gasto"&&i.sourceType!=="loan-amort").reduce((i,r)=>i+Math.abs(r.cuantia),0),o=J(t.dashboardStart),s=J(t.dashboardEnd),n=Math.max(1,(s.getTime()-o.getTime())/(30.44*864e5));return a/n}function Un(e,t,a=oe()){const o=new Set,s=t.map(r=>{const c=r.fechaInicialSaldo||"",l={};c&&c<=a&&(l[c]=r.saldoInicial||0);for(const u of r.historicoSaldos||[])u.fecha<=a&&(!c||u.fecha>=c)&&(l[u.fecha]=u.saldo);return Object.keys(l).forEach(u=>o.add(u)),l}),n={};for(const r of[...o].sort()){let c=0;for(let l=0;l<t.length;l++){const u=Object.entries(s[l]).filter(([d])=>d<=r);u.length>0?(u.sort(([d],[p])=>p.localeCompare(d)),c+=u[0][1]):c+=t[l].saldoInicial||0}n[r]=c}const i=[];for(const[r,c]of Object.entries(n).sort(([l],[u])=>l.localeCompare(u))){const l=e.filter(v=>v.fecha<=r),u=l.length>0?l[l.length-1].saldoAcum:null;if(u===null)continue;const d=c-u,p=u!==0?d/Math.abs(u)*100:0;i.push({cuenta:"Total",fecha:r,estimado:u,real:c,desv:d,pct:p})}return i}const Yn=Object.freeze(Object.defineProperty({__proto__:null,calcDesviacion:Un,detectarPuntosCriticos:Gn,mediaMensualGastos:Vn},Symbol.toStringTag,{value:"Module"}));function qt(e,t=new Date){const a=se(t),o=new Date(t);o.setMonth(o.getMonth()+1);const s=se(o),n=e.filter(r=>r.basico&&r.activo&&r.tipo==="gasto");return Tt(n,{start:a,end:s}).reduce((r,c)=>r+Math.abs(c.cuantia),0)}function Wn(e){return(e||[]).filter(t=>t.basico&&t.activo&&!t.simulacion).reduce((t,a)=>t+Xe(a.capital,a.tin,a.meses),0)}function Kn(e,t){return ve(e).tabla.filter(a=>!a.esAmortizacion&&a.fecha>=t).length}function Vo(e,t,a){return(e||[]).filter(o=>o.basico&&o.activo&&!o.simulacion).reduce((o,s)=>o+Xe(s.capital,s.tin,s.meses)*Math.min(t,Kn(s,a)),0)}function Uo(e,t,a,o=new Date){if(t.colchonTipo==="fijo"&&(t.colchonFijo||0)>0)return t.colchonFijo;const s=qt(e,o),n=t.colchonMeses||6;return s*n+Vo(a,n,se(o))}function Jn(e,t,a,o,s){const i=[...t.colchonPuntos||[]].sort((l,u)=>l.fecha.localeCompare(u.fecha)).filter(l=>l.fecha<=o).pop();if(!i)return Uo(e,t,a,s);if(i.tipo==="fijo")return i.importe||0;const r=qt(e,s),c=i.meses||6;return r*c+Vo(a,c,o)}function _a(e,t,a,o,s,n=!1,i){const r=[...e.puntos||[]].sort((u,d)=>u.fecha.localeCompare(d.fecha)),c=r.filter(u=>u.fecha<=s).pop()||(n?r[0]:null);return c?c.tipo==="fijo"?c.importe||0:(qt(t,i)+Wn(o))*(c.meses||1):0}function Qn(e){return typeof e.delta=="number"?e.delta:e.tipo==="ingreso"?Math.abs(e.cuantia):-Math.abs(e.cuantia)}function Xn(e,t){const a={};for(const o of t)a[o._id]=He(o);return e.map(o=>(o.cuenta&&a[o.cuenta]!==void 0&&(a[o.cuenta]+=Qn(o)),{fecha:o.fecha,saldos:{...a}}))}function Zn(e,t,a,o,s,n,i){const r=[];for(const c of(e||[]).filter(l=>l.activo!==!1)){let l=!1;for(let u=0;u<t.length;u++){const d=t[u],p=_a(c,o,s,n,d.fecha,!1,i);if(p<=0){l=!1;continue}const v=!c.cuentas||c.cuentas.length===0?d.saldoAcum:c.cuentas.reduce((g,b)=>{var y,f;return g+(((f=(y=a[u])==null?void 0:y.saldos)==null?void 0:f[b])||0)},0);v<p&&!l?(l=!0,r.push({tipo:"bajo_margen",fecha:d.fecha,saldo:v,target:p,nombre:c.nombre,mensaje:`⚠ ${c.nombre}: ${F(v)} < ${F(p)} desde ${d.fecha}`})):v>=p&&l&&(l=!1,r.push({tipo:"recuperacion_margen",fecha:d.fecha,saldo:v,target:p,nombre:c.nombre,mensaje:`✓ ${c.nombre}: recuperado el ${d.fecha}`}))}}return r}const ei=Object.freeze(Object.defineProperty({__proto__:null,calcColchon:Uo,calcColchonEnFecha:Jn,calcGastoBasicoMensual:qt,calcMargenEnFecha:_a,detectarCrucesMargenes:Zn,saldosPorCuentaEnExtracto:Xn},Symbol.toStringTag,{value:"Module"}));function ti(e){if(!e||e.showColchon===!1)return null;const t=e.colchonPuntos??[];return t.length>0?{nombre:"Colchón",puntos:[...t]}:e.colchonTipo==="fijo"&&(e.colchonFijo||0)>0?{nombre:"Colchón",puntos:[{fecha:"1970-01-01",tipo:"fijo",importe:e.colchonFijo}]}:{nombre:"Colchón",puntos:[{fecha:"1970-01-01",tipo:"meses",meses:e.colchonMeses||6}]}}function Yo(e,t){return Pt(J(e),J(t))}const ai=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];function Wo(e,t){const[a,o,s]=e.split("-").map(Number),n=e.slice(0,4)===t.slice(0,4);return`${s} de ${ai[o-1]}${n?"":` de ${a}`}`}function Ko(e){return e<=0?"hoy":e===1?"mañana":e<7?`en ${e} días`:e<14?"en una semana":e<31?`en ${Math.round(e/7)} semanas`:e<45?"en un mes":`en ${Math.round(e/30)} meses`}function oi(e,t={}){const{hoy:a=oe(),horizonteCritico:o=365,horizonteAviso:s=120,maximo:n=4,incertidumbre:i}=t,r=[];for(const d of e.puntosCriticos??[])d.tipo==="saldo_negativo"?r.push({id:"saldo-negativo",gravedad:"critico",fecha:d.fecha,distancia:Math.abs(d.saldo),titulo:p=>p?"Podrías quedarte en números rojos":"Te quedas en números rojos",detalle:p=>`El ${p} el saldo proyectado baja a ${F(d.saldo)}.`}):d.tipo==="bajo_colchon"&&r.push({id:"bajo-colchon",gravedad:"aviso",fecha:d.fecha,distancia:Math.abs(d.saldo),titulo:p=>p?"Podrías bajar de tu colchón":"Bajas de tu colchón",detalle:p=>`El ${p} el saldo queda en ${F(d.saldo)}, por debajo del colchón.`});for(const d of e.crucesMargenes??[])d.tipo==="bajo_margen"&&r.push({id:`margen:${d.nombre}`,gravedad:"aviso",fecha:d.fecha,distancia:Math.max(0,d.target-d.saldo),titulo:p=>p?`Podrías bajar de «${d.nombre}»`:`Bajas de «${d.nombre}»`,detalle:p=>`El ${p} tendrías ${F(d.saldo)}, y el margen pide ${F(d.target)}.`});const c=new Map;for(const d of r){const p=c.get(d.id);(!p||d.fecha<p.fecha)&&c.set(d.id,d)}const l=[];for(const d of c.values()){const p=Yo(a,d.fecha);if(p<0||p>(d.gravedad==="critico"?o:s))continue;const v=i?i(p):0,g=v>0&&d.distancia<v;l.push({id:d.id,gravedad:d.gravedad,fecha:d.fecha,dias:p,plazo:Ko(p),titulo:d.titulo(g),detalle:d.detalle(Wo(d.fecha,a)),incierto:g})}const u={critico:0,aviso:1};return l.sort((d,p)=>d.fecha.localeCompare(p.fecha)||u[d.gravedad]-u[p.gravedad]),l.slice(0,n)}const si=Object.freeze(Object.defineProperty({__proto__:null,colchonComoMargen:ti,construirAvisos:oi,describirPlazo:Ko,diasEntreISO:Yo,fechaEnPalabras:Wo},Symbol.toStringTag,{value:"Module"})),ni=30.44*864e5;function Jo(e){const t=e.getFullYear(),a=e.getMonth();return{desde:se(new Date(t,a,1)),hasta:se(new Date(t,a,$a(t,a)))}}function Qo(e){const[t,a]=e.split("-").map(Number);return Jo(new Date(t,a-1,1))}function ii(e,t){return Math.max(1,(J(t).getTime()-J(e).getTime())/ni)}const ri=e=>e.filter(t=>t.sourceType!=="transfer-out"&&t.sourceType!=="transfer-in"),Ue=e=>e.reduce((t,a)=>t+Math.abs(a.cuantia),0);function ci(e,t){const a=new Map(t.map(n=>[n._id,n.clasificacion]));let o=0,s=0;for(const n of e){if(n.tipo!=="gasto"||n.sourceType!=="expense")continue;const i=a.get(n.sourceId??"");i!==null&&(i==="deseo"?s+=Math.abs(n.cuantia):o+=Math.abs(n.cuantia))}return{basicos:o,deseo:s}}function li(e,t){const a=t.entreMeses&&t.entreMeses>0?t.entreMeses:1,o=p=>p.sourceType==="loan"&&p.tipo==="gasto",s=t.loanIdsIniciados,n=Ue(e.filter(p=>p.tipo==="ingreso")),i=Ue(e.filter(p=>o(p)&&(!s||s.has(p.sourceId??"")))),r=Ue(e.filter(p=>o(p)&&t.hipotecaIds.has(p.sourceId??""))),c=Ue(e.filter(p=>p.sourceType==="loan-amort")),l=Ue(e.filter(p=>p.sourceType==="account-interest")),{basicos:u,deseo:d}=ci(e,t.expenses);return{ingresos:n/a,cuotas:i/a,cuotasHipoteca:r/a,amortizaciones:c/a,gastosBasicos:u/a,gastosDeseo:d/a,gastosTotales:(i+u+d)/a,intereses:l/a}}function Xo(e,t){return e.reduce((a,o)=>{const s=ve(o).tabla.filter(n=>!n.esAmortizacion&&n.fecha<=t);return a+(s.length>0?s[s.length-1].capitalPendiente:o.capital||0)},0)}function di(e,t,a,o){const s=e.filter(l=>l.activo&&!l.simulacion&&(l.fechaInicio||"")<=a),n=s.reduce((l,u)=>{if((u.amortizaciones||[]).filter(g=>g.fecha>=t&&g.fecha<=a).length===0)return l;const p=ve(u).totalIntereses,v=ve({...u,amortizaciones:(u.amortizaciones||[]).filter(g=>g.fecha<t||g.fecha>a)}).totalIntereses;return l+Math.max(0,v-p)},0),i=s.filter(l=>l.mostrarFechaFinEnDashboard!==!1).map(l=>({loan:l,fechaFin:ve(l).fechaFin})).filter(l=>!!l.fechaFin&&l.fechaFin>=t&&l.fechaFin<=a),r=s.map(l=>ve(l).tabla),c=l=>{const{desde:u,hasta:d}=Qo(l);return r.reduce((p,v)=>{const g=v.find(b=>!b.esAmortizacion&&b.fecha>=u&&b.fecha<=d);return p+(g?g.cuota:0)},0)};return{deudaInicio:Xo(s,t),deudaFin:Xo(s,a),ahorroIntereses:n,ahorroInteresesMes:o>0?n/o:0,cuotasInicio:c(t.slice(0,7)),cuotasFin:c(a.slice(0,7)),finEnPeriodo:i}}function ui(e,t){return t.filter(a=>a.activo&&(a.interes??0)>0).map(a=>({nombre:a.nombre,interes:a.interes,total:Ue(e.filter(o=>o.sourceType==="account-interest"&&o.sourceId===a._id))})).filter(a=>a.total>0).sort((a,o)=>o.total-a.total)}function Zo(e,t=new Set,a="desglosado"){if(t.size===0)return Go(e,"gasto");const o=new Map;for(const s of e){if(s.tipo!=="gasto")continue;const n=s.tags||[],i=n.filter(l=>t.has(l)),r=n.filter(l=>!t.has(l)),c=a==="porgrupos"&&i.length>0?i:r;for(const l of c)o.set(l,(o.get(l)||0)+Math.abs(s.cuantia))}return o}function pi(e,t={}){const a=t.activos,o=t.entreMeses&&t.entreMeses>0?t.entreMeses:1;return[...Zo(e,t.grupoTags,t.modo).entries()].filter(([s])=>!a||a.size===0||a.has(s)).map(([s,n])=>({tag:s,total:n/o})).sort((s,n)=>n.total-s.total)}function mi(e,t){const a=t.reduce((o,s)=>o+He(s),0);return{saldoBase:a,saldoFinal:e.length>0?e[e.length-1].saldoAcum??a:a,totalGastos:Ue(e.filter(o=>o.tipo==="gasto")),totalIngresos:Ue(e.filter(o=>o.tipo==="ingreso")),tags:[...new Set(e.flatMap(o=>o.tags||[]))]}}function fi(e,t){return e.filter(a=>a.activo&&(!t||t.length===0||t.includes(a._id)))}function gi(e,t="hipoteca"){return new Set(e.filter(a=>(a.tags||[]).includes(t)).map(a=>a._id))}function vi(e,t){return new Set(e.filter(a=>(a.fechaInicio||"")<=t).map(a=>a._id))}function bi(e,t){if(e.length===0)return[];const a=l=>t==="mes"?l.slice(0,7):l.slice(0,4),o=l=>t==="mes"?`${l}-01`:`${l}-01-01`,s=e[0],n=s.delta??(s.tipo==="ingreso"?Math.abs(s.cuantia):-Math.abs(s.cuantia));let i=(s.saldoAcum??0)-n;const r=[];let c=null;for(const l of e){const u=a(l.fecha),d=l.saldoAcum??i;(!c||c.periodo!==u)&&(c&&(i=c.cierre),c={periodo:u,inicio:o(u),apertura:i,cierre:d,maximo:Math.max(i,d),minimo:Math.min(i,d),eventos:0},r.push(c)),c.cierre=d,d>c.maximo&&(c.maximo=d),d<c.minimo&&(c.minimo=d),c.eventos+=1}return r}const hi=Object.freeze(Object.defineProperty({__proto__:null,agruparOHLC:bi,cuentasVisibles:fi,gastoPorTagOrdenado:pi,idsHipoteca:gi,idsPrestamosIniciados:vi,interesesPorCuenta:ui,mesesDelPeriodo:ii,metricasFlujo:li,rangoMes:Qo,rangoMesDe:Jo,resumenPrestamosPeriodo:di,sinTransferencias:ri,sumarGastosPorTag:Zo,totalesPeriodo:mi},Symbol.toStringTag,{value:"Module"}));function es(e){return e.imprevisto===!0&&e.importeCts<0&&e.tipo!=="transferencia"&&!e.estimacionId}const yi=["luz","electricidad","gas","agua","internet","fibra","movil","telefono","telefonia","seguro","seguros","comunidad","alquiler","ibi","basura","basuras","suscripcion","suscripciones","recibo","recibos","factura","facturas","suministro","suministros","colegio","guarderia","academia","gimnasio","cuota","mutua","hipoteca","netflix","spotify","hbo","disney","prime","icloud","youtube","iberdrola","endesa","naturgy","repsol","movistar","vodafone","orange","digi","yoigo","masmovil","pepephone","calefaccion","alarma","parking","garaje"],ts=e=>e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),$i=new Set(yi);function xi(e){return ts([e.concepto??"",...e.tags??[]].join(" ")).split(/[^a-z0-9]+/).some(a=>$i.has(a))}function Xt(e){return e?e.esFactura===!0?!0:e.esFactura===!1||(e.tipoFrecuencia??"mensual")!=="mensual"?!1:xi(e)?!0:!!e.diaPago&&e.diaPago!==""&&(e.basico===!0||e.clasificacion==="necesidad"):!1}const Ii=new Set(["transfer-out","transfer-in","aportacion-out","aportacion-in"]),as=new Set(["account-interest"]),lt="imprevisto-estimado",os=e=>e.sourceType==="nomina"&&e.tipo==="gasto",ce=e=>Math.round(Math.abs(e)*100);function Zt(e,t,a){const o=new Map;for(const r of e){const c=r.sourceId??r.concepto,l=o.get(c)??{concepto:a(r),total:0,vencido:0,fechas:[]},u=ce(r.cuantia);l.total+=u,r.fecha<=t&&(l.vencido+=u),l.fechas.push(r.fecha),o.set(c,l)}const s=[...o.entries()].map(([r,c])=>({id:r,concepto:c.concepto,total:c.total/100,vencido:c.vencido/100,fechas:c.fechas.sort()})).sort((r,c)=>c.total-r.total||r.concepto.localeCompare(c.concepto)),n=[...o.values()].reduce((r,c)=>r+c.total,0),i=[...o.values()].reduce((r,c)=>r+c.vencido,0);return{total:n/100,vencido:i/100,pendiente:(n-i)/100,partidas:s}}function ea(e,t,a,o,s={}){const n=new Map(t.map(A=>[A._id,A])),i=new Map(a.map(A=>[A._id,A])),r=e.filter(A=>!Ii.has(A.sourceType??"")&&!as.has(A.sourceType??"")&&A.sourceType!==lt),c=e.filter(A=>as.has(A.sourceType??"")).reduce((A,I)=>A+(I.tipo==="ingreso"?ce(I.cuantia):-ce(I.cuantia)),0),l=e.filter(A=>A.sourceType===lt),u=r.filter(A=>A.tipo==="ingreso").reduce((A,I)=>A+ce(I.cuantia),0),d=r.filter(os).reduce((A,I)=>A+ce(I.cuantia),0),p=[],v=[],g=[],b=[];for(const A of r){if(A.tipo!=="gasto"||os(A))continue;const I=A.sourceType==="expense"?n.get(A.sourceId??""):void 0;A.sourceType==="loan"||A.sourceType==="loan-amort"?p.push(A):I!=null&&I.imprevisto?g.push(A):I&&Xt(I)?v.push(A):b.push(A)}for(const A of s.movimientos??[]){if(!es(A))continue;const I=ts(A.concepto).replace(/\s+/g," ").trim();g.push({fecha:A.fecha,concepto:A.concepto,cuantia:A.importeCts/100,tipo:"gasto",tags:[],cuenta:"",sourceId:`mov:${I}`,sourceType:"movimiento"})}const y=A=>{var I;return((I=n.get(A.sourceId??""))==null?void 0:I.concepto)??A.concepto},f=Zt(p,o,A=>{var I;return((I=i.get(A.sourceId??""))==null?void 0:I.nombre)??A.concepto}),h=Zt(v,o,y),C=Zt(b,o,y),S=Zt(g,o,y),x=u-d,M=ce(f.total)+ce(h.total)+ce(C.total)+ce(S.total),E=s.estimacionImprevistos??null,w=l.length>0?l.reduce((A,I)=>A+ce(I.cuantia),0):E!==null?Math.max(0,ce(E)-ce(S.total)):0,P=x/100,_=(x-M-w)/100;return{ingresosNetos:P,prestamos:f,facturas:h,otros:C,imprevistos:S,gastosTotales:M/100,estimacionImprevistos:E,reservaImprevistos:w/100,margen:_,margenPct:P>0?_/P*100:null,rendimientos:c/100}}function wi(e,t){const[a,o,s]=e.split("-").map(Number),[n,i,r]=t.split("-").map(Number);if(![a,o,s,n,i,r].every(Number.isFinite)||t<e)return 1;const c=new Date(n,i-1,r+1);let l=(c.getFullYear()-a)*12+(c.getMonth()+1-o);const u=g=>{const b=new Date(a,o-1+g,1),y=new Date(b.getFullYear(),b.getMonth()+1,0).getDate();return new Date(b.getFullYear(),b.getMonth(),Math.min(s,y))};u(l).getTime()>c.getTime()&&(l-=1);const d=u(l),p=Math.round((c.getTime()-d.getTime())/864e5),v=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return Math.max(.03225806451612903,l+p/v)}function _e(e,t){const[a,o]=e.split("-").map(Number),[s,n]=t.split("-").map(Number);if(![a,o,s,n].every(Number.isFinite))return[];const i=[];for(let r=a,c=o;(r<s||r===s&&c<=n)&&(i.push(`${r}-${String(c).padStart(2,"0")}`),!(i.length>240));c===12?(c=1,r++):c++);return i}function pe(e,t){const[a,o]=e.split("-").map(Number),s=new Date(a,o-1+t,1);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}`}function Fa(e,t,a,o,s,n={}){var c,l;const i=new Map(o.map(u=>[u,[]]));for(const u of e)(c=i.get(u.fecha.slice(0,7)))==null||c.push(u);const r=new Map(o.map(u=>[u,[]]));for(const u of n.movimientos??[])(l=r.get(u.fecha.slice(0,7)))==null||l.push(u);return o.map(u=>{var d;return{mes:u,desglose:ea(i.get(u)??[],t,a,s,{movimientos:r.get(u),estimacionImprevistos:n.estimacionPorMes?n.estimacionPorMes(u):((d=n.estimacion)==null?void 0:d.mes)===u?n.estimacion.importe:null})}})}function ta(e){const t=new Map;for(const n of e)for(const i of n.partidas){const r=t.get(i.id)??{concepto:i.concepto,total:0,vencido:0,fechas:[]};r.total+=ce(i.total),r.vencido+=ce(i.vencido),r.fechas.push(...i.fechas),t.set(i.id,r)}const a=[...t.entries()].map(([n,i])=>({id:n,concepto:i.concepto,total:i.total/100,vencido:i.vencido/100,fechas:i.fechas.sort()})).sort((n,i)=>i.total-n.total||n.concepto.localeCompare(i.concepto)),o=[...t.values()].reduce((n,i)=>n+i.total,0),s=[...t.values()].reduce((n,i)=>n+i.vencido,0);return{total:o/100,vencido:s/100,pendiente:(o-s)/100,partidas:a}}function dt(e){const t=ta(e.map(d=>d.prestamos)),a=ta(e.map(d=>d.facturas)),o=ta(e.map(d=>d.otros)),s=ta(e.map(d=>d.imprevistos)),n=e.reduce((d,p)=>d+Math.round(p.ingresosNetos*100),0),i=ce(t.total)+ce(a.total)+ce(o.total)+ce(s.total),r=e.reduce((d,p)=>d+ce(p.reservaImprevistos),0),c=e.reduce((d,p)=>d+Math.round((p.rendimientos??0)*100),0),l=n/100,u=(n-i-r)/100;return{ingresosNetos:l,prestamos:t,facturas:a,otros:o,imprevistos:s,gastosTotales:i/100,estimacionImprevistos:null,reservaImprevistos:r/100,margen:u,margenPct:l>0?u/l*100:null,rendimientos:c/100}}function ss(e){const t=dt(e),a=e.length;if(a<=1)return t;const o=g=>Math.round(g*100/a)/100,s=g=>{const b=o(g.total),y=o(g.vencido);return{total:b,vencido:y,pendiente:Math.round((b-y)*100)/100,partidas:g.partidas.map(f=>({...f,total:o(f.total),vencido:o(f.vencido)}))}},n=s(t.prestamos),i=s(t.facturas),r=s(t.otros),c=s(t.imprevistos),l=ce(o(t.ingresosNetos)),u=ce(n.total)+ce(i.total)+ce(r.total)+ce(c.total),d=ce(o(t.reservaImprevistos)),p=l/100,v=(l-u-d)/100;return{ingresosNetos:p,prestamos:n,facturas:i,otros:r,imprevistos:c,gastosTotales:u/100,estimacionImprevistos:null,reservaImprevistos:d/100,margen:v,margenPct:p>0?v/p*100:null,rendimientos:Math.round(t.rendimientos*100/a)/100}}function ns(e,t,a){const o={mediaMensual:0,total:0,meses:0,desde:null,hasta:null};if(!a)return o;const s=pe(t,-12),n=pe(t,-1),i=a.slice(0,7)>s?a.slice(0,7):s;if(i>n)return o;const r=_e(i,n),c=e.filter(l=>l.mes>=i&&l.mes<=n).reduce((l,u)=>l+ce(u.desglose.imprevistos.total),0);return{mediaMensual:Math.round(c/r.length)/100,total:c/100,meses:r.length,desde:i,hasta:n}}function Ye(e){const[t,a]=e.split("-").map(Number);return`${e}-${String(new Date(t,a,0).getDate()).padStart(2,"0")}`}function is(e){let t=null;for(const a of e.movimientos)(!t||a.fecha<t)&&(t=a.fecha);for(const a of e.gastos)a.imprevisto&&a.fechaInicio&&(!t||a.fechaInicio<t)&&(t=a.fechaInicio);return t}function Da(e,t){const a=_e(pe(e,-12),pe(e,-1)),o=t.generarExtracto(`${a[0]}-01`,Ye(a[a.length-1])),s=Fa(o,t.gastos,t.prestamos,a,t.hoy,{movimientos:t.movimientos});return ns(s,e,is(t))}function Ta(e,t,a=!0){const o=e.hoy.slice(0,7),s=Da(o,e),n=e.movimientos.filter(r=>r.fecha.startsWith(o));return{desglose:ea(a?t:t.filter(r=>r.sourceType!==lt),e.gastos,e.prestamos,e.hoy,{movimientos:n,estimacionImprevistos:a&&s.meses>0?s.mediaMensual:null}),estimacion:s}}function rs(e,t){const a=t.filter(n=>n.sourceType!==lt),{desglose:o,estimacion:s}=Ta(e,a);return s.meses<=0||s.mediaMensual<=0?null:{mediaMensual:s.mediaMensual,hoy:e.hoy,pendienteMesActual:o.reservaImprevistos}}const Si=Object.freeze(Object.defineProperty({__proto__:null,RESERVA_IMPREVISTOS:lt,desgloseDelMes:ea,desglosePorMeses:Fa,esFactura:Xt,esMovimientoImprevisto:es,estimacionImprevistosPara:Da,estimarImprevistos:ns,finDeMes:Ye,mediaDeDesgloses:ss,mesEnCurso:Ta,mesesDeCalendario:wi,mesesEntre:_e,primerDatoDeSeguimiento:is,reservaParaProyeccion:rs,sumarDesgloses:dt,sumarMesesA:pe},Symbol.toStringTag,{value:"Module"})),qa=3,Ci=20,Mi=45,Ei=3.5,Ai=.3,Pi=100,cs=new Set(["transfer-out","transfer-in","aportacion-out","aportacion-in","ajuste-saldo-real"]),ut=e=>Date.UTC(Number(e.slice(0,4)),Number(e.slice(5,7))-1,Number(e.slice(8,10)))/864e5,ls=e=>{const t=[...e].sort((o,s)=>o-s),a=t.length>>1;return t.length%2?t[a]:(t[a-1]+t[a])/2},zt=e=>Math.round(e*100)/100;function _i(e,t){const a=[];for(const l of e){if(l.sourceType!=="ajuste-saldo-real"||!l.desdeSaldoReal||l.fecha>t)continue;const u=ut(l.fecha)-ut(l.desdeSaldoReal);u<Ci||u>Mi||a.push({fecha:l.fecha,desde:l.desdeSaldoReal,dias:u,previsto:zt(l.saldoPrevisto??0),real:zt(l.saldoReal??0),error:zt(l.delta??0)})}const o=[];let s=a;if(a.length>=4){const l=ls(a.map(b=>b.error)),u=1.4826*ls(a.map(b=>Math.abs(b.error-l))),d=e.map(b=>b.fecha).sort(),p=d.length?Math.max(1,(ut(d[d.length-1])-ut(d[0]))/30.44):1,v=e.filter(b=>b.tipo==="ingreso"&&!cs.has(b.sourceType??"")&&b.sourceType!=="account-interest").reduce((b,y)=>b+Math.abs(y.cuantia??0),0),g=Math.max(Ei*u,Ai*(v/p),Pi);s=[];for(const b of a){if(Math.abs(b.error-l)<=g){s.push(b);continue}const y=e.filter(f=>!cs.has(f.sourceType??"")&&(f.tipo==="ingreso"||f.tipo==="gasto")&&Math.abs(ut(f.fecha)-ut(b.fecha))<=3&&Math.abs(f.cuantia??0)>=Math.abs(b.error-l)*.5).sort((f,h)=>Math.abs(h.cuantia??0)-Math.abs(f.cuantia??0))[0];o.push({...b,descartado:y?`posible desfase de fechas con «${y.concepto??"un movimiento"}» (previsto el ${y.fecha})`:"mes atípico"})}}const n=s.length,i=n?s.reduce((l,u)=>l+u.error,0)/n:0,r=n>=2?Math.sqrt(s.reduce((l,u)=>l+(u.error-i)**2,0)/(n-1)):0,c=n>=qa;return{errores:s,atipicos:o,sesgo:zt(i),dispersion:zt(r),variabilidad:{sigmaMensual:c?r:0,sigmaDeriva:c?Math.sqrt(i**2+r**2/n):0,estimaciones:n,mesesMinimos:n,mesesMaximos:n,fiable:c}}}const za=e=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(Math.abs(e));function Fi(e){const t=e.errores.length;if(!e.variabilidad.fiable)return`Para medir cuánto se desvía la previsión hacen falta al menos ${qa} meses seguidos con saldo real anotado${t?` (hay ${t})`:""}: se compara lo que se preveía a un mes con el saldo que hubo.`;const a=Math.abs(e.sesgo)<.5?"de media, acabas el mes justo en lo previsto":`de media, acabas el mes ${za(e.sesgo)} ${e.sesgo>0?"mejor":"peor"} de lo previsto`,o=e.atipicos.length?` Se apartan ${e.atipicos.length} ${e.atipicos.length===1?"mes atípico":"meses atípicos"}: ${e.atipicos.map(r=>`${r.fecha} (${r.error>0?"+":"−"}${za(r.error)}, ${r.descartado})`).join("; ")}.`:"",s=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],n=r=>`${s[Number(r.slice(5,7))-1]} ${r.slice(0,4)}`,i=`${n(e.errores[0].fecha)} – ${n(e.errores[t-1].fecha)}`;return`Margen de error medido con tu saldo real en ${t} meses (${i}): ${a}, con una dispersión de ±${za(e.dispersion)} al mes. La banda (±1 desviación típica, el 68 % de los casos) se ensancha con el tiempo, y más deprisa si hay sesgo: un error que se repite se acumula cada mes.`+o}const Di=Object.freeze(Object.defineProperty({__proto__:null,MESES_MINIMOS_SALDO:qa,describirPrecisionSaldo:Fi,medirPrecisionConSaldo:_i},Symbol.toStringTag,{value:"Module"}));function m(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function We(e){return`<span style="color:${e<0?"var(--red)":e>0?"var(--accent)":"var(--text2)"}">${m(F(e))}</span>`}function Ti(e){return e===null?'<span style="color:var(--text3);font-size:12px">sin datos</span>':`<span style="color:${e>=90?"var(--accent)":e>=70?"var(--yellow)":"var(--red)"};font-weight:600">${e.toFixed(1)}%</span>`}function ds(e){return e.length===0?'<span style="color:var(--text3);font-size:11px">—</span>':e.map(t=>`<span class="tag">${m(t)}</span>`).join(" ")}const qi=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];function be(e){const[t,a]=e.split("-").map(Number);return`${qi[a-1]} ${t}`}function U(e,t="ok"){const a=globalThis.UI;if(a!=null&&a.toast)return a.toast(e,t);console.info("[FinanceApp]",e)}function $e(e){const t=globalThis.UI;return t!=null&&t.confirm?t.confirm(e):typeof confirm=="function"?confirm(e):!0}function ze(e=document){var o;const t=e.getElementById("modal-content");if(!t)return null;const a=t.cloneNode(!1);return t.replaceWith(a),(o=e.getElementById("modal-box"))==null||o.classList.remove("modal-box--ancho"),a}function B(e,t,a){e.addEventListener("click",o=>{var n;const s=(n=o.target)==null?void 0:n.closest(t);s&&e.contains(s)&&a(s,o)})}function te(e,t,a){e.addEventListener("change",o=>{var n;const s=(n=o.target)==null?void 0:n.closest(t);s&&e.contains(s)&&a(s,o)})}function Ee(e,t){var a;return((a=e.querySelector(t))==null?void 0:a.value)??""}function us(e,t){const a=parseFloat(Ee(e,t));return Number.isFinite(a)?a:0}const he={prestamos:"#9085e9",facturas:"#d95926",otros:"#3987e5",imprevistos:"#d55181"},zi=e=>String(Number(e.slice(8,10))),ji=e=>`${e>=0?"+":"−"}${F(Math.abs(e))}`;function ps(e){return`<label class="mes-toggle-imp" title="Si está activo, la previsión aparta cada mes, desde hoy, la media de lo que has marcado como imprevisto en los últimos 12 meses: baja el margen y también la línea de saldo del cuadro de mando.">
    <span class="toggle"><input type="checkbox" data-contar-imprevistos${e?" checked":""} aria-label="Contar con la estimación de imprevistos"/><span class="toggle-slider"></span></span>
    <span>Contar imprevistos</span>
  </label>`}function ms(e,t){if(e.partidas.length===0)return"";const a=e.partidas.map(o=>{const s=t.meses!==void 0||t.media?`${o.fechas.length} ${o.fechas.length===1?"cargo":"cargos"}`:o.fechas.length>4?`${o.fechas.length} cargos`:`día ${o.fechas.map(zi).join(", ")}`;return`<div class="mes-fila${t.meses===void 0&&!t.media&&o.fechas.every(i=>i<=t.hoy)?" mes-fila--hecha":""}">
        <span class="mes-fila-nombre" title="${m(o.concepto)}">${m(o.concepto)}</span>
        <span class="mes-fila-dia">${m(s)}</span>
        <span class="mes-fila-importe">${m(F(o.total))}</span>
      </div>`}).join("");return`<details class="mes-detalle"${t.abierto?" open":""}><summary>${e.partidas.length} ${e.partidas.length===1?"concepto":"conceptos"}</summary>${a}</details>`}function aa(e,t,a,o,s,n,i=""){const r=a.total>0?Math.min(100,a.vencido/a.total*100):0;let c;a.total<=0?c="<span>Nada previsto</span>":o.media&&n?c=`<span>Al mes · <strong>${m(F(o.media.acumulado[n].total))}</strong> en ${o.media.meses} meses</span>`:o.meses!==void 0?c=`<span>Media <strong>${m(F(a.total/Math.max(1,o.meses)))}</strong>/mes</span>`:a.pendiente<=.004?c="<span>Ya cargado todo</span>":c=`<span>Quedan <strong>${m(F(a.pendiente))}</strong></span><span>cargado ${m(F(a.vencido))}</span>`;const l=o.meses!==void 0||o.media?"":`<div class="mes-barra" role="img" aria-label="${Math.round(r)} % ya cargado"><span style="width:${r.toFixed(1)}%"></span></div>`;return`<section class="mes-bloque ${s}" aria-label="${m(e)}">
    <div class="mes-bloque-titulo" title="${m(t)}"><span class="mes-punto" aria-hidden="true"></span>${m(e)}</div>
    <div class="mes-bloque-total">${m(F(a.total))}</div>
    ${l}
    <div class="mes-bloque-pie">${c}</div>
    ${i}
    ${ms(a,o)}
  </section>`}function Ni(e,t){const a=e.imprevistos,o=t.estimacion;if(!(t.meses===void 0&&!t.media&&o&&o.meses>0)){const u=e.reservaImprevistos>0?`<div class="mes-bloque-pie mes-bloque-nota"><span>+ ${m(F(e.reservaImprevistos))}${t.media?"/mes":""} reservados para los que aún no han llegado</span></div>`:"",d=a.partidas.filter(v=>v.id.startsWith("mov:")).reduce((v,g)=>v+g.total,0),p=d>.004&&t.meses===void 0&&!t.media?`<div class="mes-bloque-pie mes-bloque-nota" title="Son movimientos registrados en Cuentas y marcados como imprevisto. La previsión del cuadro de mando sale de tus gastos configurados, así que no los incluye."><span>${m(F(d))} son movimientos reales: no están en la previsión del cuadro de mando</span></div>`:"";return aa("Imprevistos","Gastos marcados como imprevisto: en el gasto o en el movimiento real",a,t,"mes-bloque--imprevistos","imprevistos",u+p)}const n=o.mediaMensual,i=n>0?Math.min(100,a.total/n*100):a.total>0?100:0,r=a.total>n+.004,c=r?`<span>Te has pasado <strong>${m(F(a.total-n))}</strong></span>`:t.contarImprevistos===!1?"<span>No se aparta nada: «Contar imprevistos» está apagado</span>":e.reservaImprevistos>0?`<span>Reservado <strong>${m(F(e.reservaImprevistos))}</strong></span>`:"<span>Sin imprevistos previstos</span>",l=`Estimación ${F(n)}/mes · media de ${o.meses} ${o.meses===1?"mes":"meses"}`;return`<section class="mes-bloque mes-bloque--imprevistos${r?" es-excedido":""}" aria-label="Imprevistos">
    <div class="mes-bloque-titulo" title="Gastos marcados como imprevisto: en el gasto o en el movimiento real. La estimación es la media de lo marcado en los últimos 12 meses."><span class="mes-punto" aria-hidden="true"></span>Imprevistos</div>
    <div class="mes-bloque-total">${m(F(a.total))}<span class="mes-bloque-de"> de ${m(F(n))}</span></div>
    <div class="mes-barra" role="img" aria-label="${Math.round(i)} % de la estimación"><span style="width:${i.toFixed(1)}%"></span></div>
    <div class="mes-bloque-pie">${c}</div>
    <div class="mes-bloque-pie mes-bloque-nota"><span>${m(l)}</span></div>
    ${ms(a,t)}
  </section>`}function oa(e,t){const a=e.margen>=0,o=e.margenPct===null?"":` · ${Math.abs(e.margenPct).toFixed(0)} % de lo que entra`,s=t.meses!==void 0&&t.meses>1?`<div class="mes-bloque-pie"><span>Media ${a?"+":"−"}${m(F(Math.abs(e.margen)/t.meses))}/mes</span></div>`:"",n=e.reservaImprevistos>0?`<div class="mes-bloque-pie"><span>${t.media?"Incluye":"Ya descontados"} ${m(F(e.reservaImprevistos))}${t.media?"/mes":""} para imprevistos</span></div>`:"",i=t.media?`<div class="mes-bloque-pie"><span>En ${t.media.meses} meses: <strong>${t.media.acumulado.margen>=0?"+":"−"}${m(F(Math.abs(t.media.acumulado.margen)))}</strong></span></div>`:"",r=Math.abs(e.rendimientos??0)>=.005?e.rendimientos:0,c=e.margen+r,l=r?`<div class="mes-bloque-pie mes-bloque-nota" title="Intereses de cuentas y rentabilidad de fondos: no cuentan en el margen (no es dinero para gastar), pero sí mueven el saldo. Es la cifra que verás en la gráfica de saldo."><span>Con ${m(ji(r))}${t.media?"/mes":""} de intereses y rentabilidad, el saldo ${c>=0?"sube":"baja"} <strong>${m(F(Math.abs(c)))}</strong>${t.media?"/mes":""}</span></div>`:"";return`<div class="mes-rejilla">
      ${aa("Préstamos","Cuotas y amortizaciones previstas",e.prestamos,t,"mes-bloque--prestamos","prestamos")}
      ${aa("Facturas","Gastos fijos y recurrentes: recibos, alquiler, seguros, suscripciones. Se puede marcar a mano en cada gasto.",e.facturas,t,"mes-bloque--facturas","facturas")}
      ${aa("Otros gastos","El resto de gastos previstos: compra, ocio, puntuales",e.otros,t,"mes-bloque--otros","otros")}
      ${Ni(e,t)}
      <section class="mes-bloque mes-bloque--margen ${a?"es-positivo":"es-negativo"}" aria-label="Margen de ahorro esperado">
        <div class="mes-bloque-titulo" title="Ingresos netos menos préstamos, facturas, otros gastos e imprevistos, y menos lo que queda por reservar para imprevistos">Margen de ahorro</div>
        <div class="mes-bloque-total">${a?"+":"−"}${m(F(Math.abs(e.margen)))}</div>
        <div class="mes-bloque-pie"><span>${a?"Te sobra":"Te falta"}${m(o)}</span></div>
        ${s}
        ${i}
        ${n}
        <div class="mes-bloque-pie"><span>Gastos previstos: ${m(F(e.gastosTotales))}${t.media?"/mes":""}</span></div>
        ${l}
      </section>
    </div>`}function Ri(e,t,a,o=null,s=!0){return`<div class="card mes-card" data-mes-card>
    <div class="mes-cabecera">
      <div class="card-title" style="margin:0">Este mes · ${m(be(t))}</div>
      <div class="mes-cabecera-der">
        <span class="mes-ingresos">Entran <strong>${m(F(e.ingresosNetos))}</strong> netos</span>
        ${ps(s)}
        <button type="button" class="btn-secondary btn-sm" data-mes-historico title="Meses anteriores y previsión de los próximos">Otros meses</button>
      </div>
    </div>
    ${oa(e,{hoy:a,estimacion:o,contarImprevistos:s})}
  </div>`}const ie={preset:"6",vista:"mes"},fs=36,Li=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],ja=e=>`${Li[Number(e.slice(5,7))-1]} ${e.slice(2,4)}`,ki=new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",notation:"compact",maximumFractionDigits:1}),pt=e=>`${e>=0?"+":"−"}${F(Math.abs(e))}`;let jt=[];function Oi(){for(const e of jt)try{e.destroy()}catch{}jt=[]}function Bi(e,t,a,o){const s=t.slice(0,4);switch(e){case"anio":return _e(`${s}-01`,t);case"aniocompleto":return _e(`${s}-01`,`${s}-12`);case"f3":case"f6":case"f12":return _e(pe(t,1),pe(t,Number(e.slice(1))));case"personalizado":if(a&&o){const[n,i]=a<=o?[a,o]:[o,a],r=_e(n,i);return n>t?r.slice(0,fs):r.slice(-fs)}return _e(pe(t,-5),t);default:{const n=Number(e)||6;return _e(pe(t,-(n-1)),t)}}}function Hi(e){var L;let t=e;const a=()=>t.contarImprevistos!==!1,o=t.doc??document,s=o.getElementById("modal-overlay"),n=ze(o);if(!s||!n)return null;const i=n;(L=o.getElementById("modal-box"))==null||L.classList.add("modal-box--ancho");const r=t.hoy.slice(0,7);let c=[],l=pe(r,-1),u=t.movimientos??[],d=null;try{d=Da(r,{...t,movimientos:u})}catch(j){console.error("[Otros meses] No se ha podido estimar los imprevistos:",j)}function p(){const j=Bi(ie.preset,r,ie.desde,ie.hasta);if(j.length===0){c=[];return}const k=j[j.length-1],[O,N]=k.split("-").map(Number),G=`${k}-${String(new Date(O,N,0).getDate()).padStart(2,"0")}`,V=t.generarExtracto(`${j[0]}-01`,G);if(c=Fa(V,t.gastos,t.prestamos,j,t.hoy,{movimientos:u,estimacionPorMes:K=>a()&&d&&d.meses>0&&K>=r?d.mediaMensual:null}),!j.includes(l)){const K=j.filter(Q=>Q<r);l=K.length?K[K.length-1]:j[0]}}function v(){const j=(O,N)=>`<button type="button" class="period-btn${ie.preset===O?" active":""}" data-hist-preset="${O}" aria-pressed="${ie.preset===O}">${N}</button>`,k=ie.preset==="personalizado"?`<div class="hist-rango">
            <label>Desde <input class="form-input" type="month" data-hist-desde value="${m(ie.desde??"")}"/></label>
            <label>Hasta <input class="form-input" type="month" data-hist-hasta value="${m(ie.hasta??r)}"/></label>
          </div>`:"";return`<div class="hist-periodos">
        <div class="hist-filtros" role="group" aria-label="Periodo pasado">
          <span class="hist-filtros-etq">Pasado</span>
          ${j("3","3 meses")}${j("6","6 meses")}${j("12","12 meses")}${j("anio","Este año")}
        </div>
        <div class="hist-filtros" role="group" aria-label="Previsión">
          <span class="hist-filtros-etq">Previsión</span>
          ${j("f3","Próximos 3")}${j("f6","Próximos 6")}${j("f12","Próximos 12")}${j("aniocompleto",`Todo ${r.slice(0,4)}`)}
          ${j("personalizado","Elegir…")}
        </div>
      </div>${k}`}function g(){return c.map(({mes:j,desglose:k})=>{const O=ie.vista==="mes"&&j===l,N=j===r,G=j>r;return`<button type="button" class="hist-ficha${O?" activa":""}${G?" es-futuro":""}" data-hist-mes="${j}" aria-pressed="${O}"
            title="${m(be(j))}${N?" (en curso)":G?" (previsión)":""}: gastos ${m(F(k.gastosTotales))}, margen ${m(pt(k.margen))}">
          <span class="hist-ficha-mes">${m(ja(j))}${N?"*":""}</span>
          <span class="hist-ficha-margen ${k.margen>=0?"es-positivo":"es-negativo"}">${m(pt(k.margen))}</span>
        </button>`}).join("")}function b(){if(c.length===0)return"";if(ie.vista==="media"){const N=c.map(Q=>Q.desglose),G=ss(N),V=dt(N),K=`${be(c[0].mes)} – ${be(c[c.length-1].mes)}`;return`<div class="hist-detalle-cab">
          <div><div class="card-title" style="margin:0">Media mensual · ${c.length} ${c.length===1?"mes":"meses"}</div>
          <div class="text-sm" style="color:var(--text3)">${m(K)}${y()}</div></div>
          <span class="mes-ingresos">Entran <strong>${m(F(G.ingresosNetos))}</strong> netos al mes</span>
        </div>
        ${oa(G,{hoy:t.hoy,media:{meses:c.length,acumulado:V},contarImprevistos:a()})}`}if(ie.vista==="acumulado"){const N=dt(c.map(V=>V.desglose)),G=`${be(c[0].mes)} – ${be(c[c.length-1].mes)}`;return`<div class="hist-detalle-cab">
          <div><div class="card-title" style="margin:0">Acumulado · ${c.length} ${c.length===1?"mes":"meses"}</div>
          <div class="text-sm" style="color:var(--text3)">${m(G)}${y()}</div></div>
          <span class="mes-ingresos">${c.every(V=>V.mes>r)?"Entrarán":"Entran"} <strong>${m(F(N.ingresosNetos))}</strong> netos</span>
        </div>
        ${oa(N,{hoy:t.hoy,meses:c.length,contarImprevistos:a()})}`}const j=c.find(N=>N.mes===l)??c[c.length-1],k=j.mes===r,O=j.mes>r;return`<div class="hist-detalle-cab">
        <div class="card-title" style="margin:0">${m(be(j.mes))}${k?" · en curso":O?" · previsión":""}</div>
        <span class="mes-ingresos">${O?"Entrarán":k?"Entran":"Entraron"} <strong>${m(F(j.desglose.ingresosNetos))}</strong> netos</span>
      </div>
      ${oa(j.desglose,{hoy:t.hoy,abierto:!0,estimacion:k||O?d:null,contarImprevistos:a()})}`}function y(){const j=c.filter(N=>N.mes>r).length,k=c.some(N=>N.mes===r);if(j===c.length)return" · todo previsión";const O=[k?"incluye el mes en curso":"",j?`${j} ${j===1?"mes":"meses"} de previsión`:""].filter(Boolean);return O.length?` · ${O.join(" y ")}`:""}function f(){if(c.length===0)return{gastos:"",ahorro:""};const j=dt(c.map(N=>N.desglose)),k=c.reduce((N,G)=>G.desglose.margen<N.desglose.margen?G:N),O=c.reduce((N,G)=>G.desglose.gastosTotales>N.desglose.gastosTotales?G:N);return{gastos:`Gastos por mes, de ${be(c[0].mes)} a ${be(c[c.length-1].mes)}. El mes de más gasto es ${be(O.mes)}, con ${F(O.desglose.gastosTotales)}.`,ahorro:`Margen de ahorro de cada mes y acumulado. En el periodo: ${pt(j.margen)}. El peor mes es ${be(k.mes)}, con ${pt(k.desglose.margen)}.`}}function h(){Oi(),p();const j=f(),k=c.length?dt(c.map(N=>N.desglose)):null,O=typeof globalThis.Chart=="function";i.innerHTML=`
      <div class="modal-title">Otros meses</div>
      ${v()}
      ${c.length===0?'<p class="text-sm" style="margin-top:14px">Elige un mes de inicio anterior o igual al de fin.</p>':`
      <section class="hist-grafica">
        <div class="hist-grafica-cab">
          <h3 class="hist-titulo">Gastos por mes</h3>
          <span class="text-sm" style="color:var(--text3)">Toca un mes para ver su desglose</span>
        </div>
        <div class="hist-estimacion">${d&&d.meses>0?`<span><span class="mes-punto" style="--grupo:${he.imprevistos}" aria-hidden="true"></span>Imprevistos estimados: <strong>${m(F(d.mediaMensual))}/mes</strong> · media de lo marcado en ${d.meses} ${d.meses===1?"mes":"meses"} (${m(F(d.total))} en total)</span>${ps(a())}`:"Marca gastos o movimientos como «Imprevisto» y aquí aparecerá cuánto suelen costarte al mes."}
        </div>
        ${O?`<div class="hist-lienzo"><canvas data-hist-gastos role="img" aria-label="${m(j.gastos)}"></canvas></div>`:""}
      </section>
      <section class="hist-grafica">
        <div class="hist-grafica-cab">
          <h3 class="hist-titulo">Impacto en el ahorro</h3>
          <span class="hist-total ${k&&k.margen>=0?"es-positivo":"es-negativo"}">Acumulado ${m(pt((k==null?void 0:k.margen)??0))}</span>
        </div>
        ${O?`<div class="hist-lienzo hist-lienzo--bajo"><canvas data-hist-ahorro role="img" aria-label="${m(j.ahorro)}"></canvas></div>`:""}
      </section>
      <div class="hist-fichas" role="group" aria-label="Meses del periodo">${g()}</div>
      ${c.some(N=>N.mes===r)?'<div class="text-sm" style="color:var(--text3);margin-top:4px">* Mes en curso: incluye lo que queda por cargar.</div>':""}
      ${c.some(N=>N.mes>r)?`<div class="text-sm" style="color:var(--text3);margin-top:4px">Los meses de la zona «Previsión» salen de lo que tienes configurado (gastos, nóminas y préstamos)${a()&&d&&d.meses>0?`, y cada uno reserva ${m(F(d.mediaMensual))} para imprevistos`:""}.</div>`:""}
      <div class="hist-filtros hist-vista" role="group" aria-label="Qué desglose ver">
        <button type="button" class="period-btn${ie.vista==="mes"?" active":""}" data-hist-vista="mes" aria-pressed="${ie.vista==="mes"}">Mes seleccionado</button>
        <button type="button" class="period-btn${ie.vista==="media"?" active":""}" data-hist-vista="media" aria-pressed="${ie.vista==="media"}">Media del periodo</button>
        <button type="button" class="period-btn${ie.vista==="acumulado"?" active":""}" data-hist-vista="acumulado" aria-pressed="${ie.vista==="acumulado"}">Acumulado del periodo</button>
      </div>
      <div data-hist-detalle>${b()}</div>`}`,O&&c.length>0&&R()}function C(j){l=j,ie.vista="mes";const k=i.querySelector(".hist-fichas");k&&(k.innerHTML=g()),i.querySelectorAll("[data-hist-vista]").forEach(N=>{const G=N.dataset.histVista==="mes";N.classList.toggle("active",G),N.setAttribute("aria-pressed",String(G))});const O=i.querySelector("[data-hist-detalle]");O&&(O.innerHTML=b()),D()}const S="#8b98ad",x="rgba(255,255,255,0.06)",M="#141b27",E="#2ee6a8",w="#ff6b6b",P="#c9d3e3",_="#e5b73b",A=(j,k)=>{const O=parseInt(j.slice(1),16);return`rgba(${O>>16&255}, ${O>>8&255}, ${O&255}, ${k})`},I=(j,k,O=1)=>{var N;return ie.vista!=="mes"||((N=c[k])==null?void 0:N.mes)===l?A(j,O):A(j,O*.4)},$=.38,z=()=>c.some(j=>j.desglose.reservaImprevistos>0);function D(){const[j,k]=jt;if(j){const O=[he.prestamos,he.facturas,he.otros,he.imprevistos,he.imprevistos],N=[1,1,1,1,$];j.data.datasets.forEach((G,V)=>G.backgroundColor=c.map((K,Q)=>I(O[V],Q,N[V]))),j.update("none")}if(k){const O=k.data.datasets[0];O.backgroundColor=c.map((N,G)=>I(N.desglose.margen>=0?E:w,G)),k.update("none")}}const q=j=>({position:"top",align:"start",labels:{color:"#c9d3e3",boxWidth:10,boxHeight:10,usePointStyle:!0,font:{size:12},generateLabels:k=>k.data.datasets.map((O,N)=>({text:O.label??"",fillStyle:j[N],strokeStyle:j[N],lineWidth:0,pointStyle:"rectRounded",fontColor:"#c9d3e3",hidden:!k.isDatasetVisible(N),datasetIndex:N}))}}),T={id:"zonaPrevision",beforeDatasetsDraw(j){const k=c.findIndex(K=>K.mes>r);if(k<0)return;const{ctx:O,chartArea:N,scales:G}=j,V=k===0?N.left:(G.x.getPixelForValue(k-1)+G.x.getPixelForValue(k))/2;O.save(),O.fillStyle="rgba(255,255,255,0.035)",O.fillRect(V,N.top,N.right-V,N.bottom-N.top),O.strokeStyle="rgba(255,255,255,0.18)",O.setLineDash([3,3]),O.beginPath(),O.moveTo(V,N.top),O.lineTo(V,N.bottom),O.stroke(),O.setLineDash([]),O.fillStyle=S,O.font="11px system-ui, sans-serif",O.textBaseline="bottom",O.fillText("Previsión",V+6,N.bottom-4),O.restore()}};function R(){const j=globalThis.Chart,k=c.map(W=>W.mes===r?`${ja(W.mes)}*`:ja(W.mes)),O=W=>({x:{stacked:W,grid:{display:!1},ticks:{color:S,font:{size:11}},border:{color:x}},y:{stacked:W,grid:{color:x},border:{display:!1},ticks:{color:S,font:{size:11},maxTicksLimit:5,callback:X=>ki.format(X)}}}),G={responsive:!0,maintainAspectRatio:!1,animation:{duration:250},interaction:{mode:"index",intersect:!1},onClick:(W,X,de)=>{const we=de.getElementsAtEventForMode(W,"index",{intersect:!1},!0);we.length>0&&c[we[0].index]&&C(c[we[0].index].mes)},onHover:(W,X)=>{var we;const de=(we=W.native)==null?void 0:we.target;de&&(de.style.cursor=X.length?"pointer":"default")}},V=W=>({backgroundColor:"#0d131d",borderColor:"rgba(255,255,255,0.12)",borderWidth:1,titleColor:"#eef3fb",bodyColor:"#c9d3e3",footerColor:"#8b98ad",padding:10,callbacks:{title:X=>be(c[X[0].dataIndex].mes),label:X=>` ${X.dataset.label}: ${F(X.raw)}`,...W?{footer:X=>W(X[0].dataIndex)}:{}}}),K=i.querySelector("[data-hist-gastos]");if(K){const W=(X,de,we,st,H=1)=>({label:X,data:we,backgroundColor:c.map((Y,ee)=>I(de,ee,H)),borderColor:M,borderWidth:{top:2},borderSkipped:"bottom",borderRadius:st?{topLeft:4,topRight:4}:0,maxBarThickness:38});jt.push(new j(K,{type:"bar",data:{labels:k,datasets:[W("Préstamos",he.prestamos,c.map(X=>X.desglose.prestamos.total),!1),W("Facturas",he.facturas,c.map(X=>X.desglose.facturas.total),!1),W("Otros gastos",he.otros,c.map(X=>X.desglose.otros.total),!1),W("Imprevistos",he.imprevistos,c.map(X=>X.desglose.imprevistos.total),!z()),...z()?[W("Imprevistos estimados",he.imprevistos,c.map(X=>X.desglose.reservaImprevistos),!0,$)]:[]]},plugins:[T],options:{...G,scales:O(!0),plugins:{legend:q([he.prestamos,he.facturas,he.otros,he.imprevistos,A(he.imprevistos,$)]),tooltip:V(X=>`Total: ${F(c[X].desglose.gastosTotales+c[X].desglose.reservaImprevistos)}`)}}}))}const Q=i.querySelector("[data-hist-ahorro]");if(Q){let W=0;const X=c.map(H=>W=Math.round((W+H.desglose.margen)*100)/100),de=c.some(H=>Math.abs(H.desglose.rendimientos??0)>=.005);let we=0;const st=c.map(H=>we=Math.round((we+H.desglose.margen+(H.desglose.rendimientos??0))*100)/100);jt.push(new j(Q,{type:"bar",data:{labels:k,datasets:[{type:"bar",label:"Margen del mes",data:c.map(H=>H.desglose.margen),backgroundColor:c.map((H,Y)=>I(H.desglose.margen>=0?E:w,Y)),borderRadius:4,borderSkipped:!1,maxBarThickness:38,order:2},{type:"line",label:"Ahorro acumulado",data:X,borderColor:P,backgroundColor:P,borderWidth:2,pointRadius:4,pointHoverRadius:6,pointBorderColor:M,pointBorderWidth:2,tension:0,order:1},...de?[{type:"line",label:"Saldo (con intereses)",data:st,borderColor:_,backgroundColor:_,borderWidth:2,borderDash:[6,4],pointRadius:3,pointHoverRadius:5,pointBorderColor:M,pointBorderWidth:2,tension:0,order:0}]:[]]},plugins:[T],options:{...G,scales:O(!1),plugins:{legend:q([E,P,_]),tooltip:V(H=>{const Y=c[H].desglose,ue=[Y.margenPct===null?"":`${Y.margenPct.toFixed(0)} % de lo que ${c[H].mes>r?"entrará":"entra"}`];return Y.reservaImprevistos>0&&ue.push(`Descontados ${F(Y.reservaImprevistos)} para imprevistos`),Math.abs(Y.rendimientos??0)>=.005&&ue.push(`Intereses y rentabilidad: ${pt(Y.rendimientos)} (fuera del margen)`),ue.filter(Boolean).join(`
`)})}}}))}}return B(i,"[data-hist-preset]",j=>{const k=j.getAttribute("data-hist-preset");if(ie.preset=k,k==="personalizado"){const O=c.map(N=>N.mes);ie.desde=ie.desde??O[0]??pe(r,-5),ie.hasta=ie.hasta??O[O.length-1]??pe(r,6)}h()}),te(i,"[data-hist-desde], [data-hist-hasta]",()=>{var O,N;const j=(O=i.querySelector("[data-hist-desde]"))==null?void 0:O.value,k=(N=i.querySelector("[data-hist-hasta]"))==null?void 0:N.value;j&&(ie.desde=j),k&&(ie.hasta=k),h()}),te(i,"[data-contar-imprevistos]",j=>{var N;const k=j.checked;let O=null;try{O=(N=t.onContarImprevistos)==null?void 0:N.call(t,k)}catch(G){console.error("[Otros meses] No se ha podido cambiar «Contar imprevistos»:",G)}t=O?{...O,doc:t.doc}:{...t,contarImprevistos:k},u=t.movimientos??[],h()}),B(i,"[data-hist-mes]",j=>C(j.getAttribute("data-hist-mes"))),B(i,"[data-hist-vista]",j=>{ie.vista=j.getAttribute("data-hist-vista"),i.querySelectorAll("[data-hist-vista]").forEach(N=>{const G=N.dataset.histVista===ie.vista;N.classList.toggle("active",G),N.setAttribute("aria-pressed",String(G))});const k=i.querySelector(".hist-fichas");k&&(k.innerHTML=g());const O=i.querySelector("[data-hist-detalle]");O&&(O.innerHTML=b()),D()}),h(),s.classList.remove("hidden"),i}const me={preset:"alrededor"};function Na(e,t,a,o){const s=t.slice(0,7);switch(e){case"ultimos12":return{desde:`${pe(s,-11)}-01`,hasta:t};case"anio":return{desde:`${t.slice(0,4)}-01-01`,hasta:`${t.slice(0,4)}-12-31`};case"proximos12":return{desde:Oe(t,1),hasta:Ye(pe(s,12))};case"personalizado":return a&&o?a<=o?{desde:a,hasta:o}:{desde:o,hasta:a}:{desde:`${pe(s,-6)}-01`,hasta:Ye(pe(s,6))};default:return{desde:`${pe(s,-6)}-01`,hasta:Ye(pe(s,6))}}}const Gi=(e,t,a)=>`informe-${e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"financeapp"}-${t}-a-${a}.html`;function Vi(e){const t=e.doc??document,a=e.win??window,o=t.getElementById("modal-overlay"),s=ze(t);if(!o||!s)return null;const n=s;function i(){const l=Na(me.preset,e.hoy,me.desde,me.hasta),u=(d,p,v)=>`<label class="inf-opcion${me.preset===d?" activa":""}">
        <input type="radio" name="inf-periodo" value="${d}"${me.preset===d?" checked":""}/>
        <span><strong>${p}</strong><em>${v}</em></span>
      </label>`;n.innerHTML=`
      <div class="modal-title">Crear informe</div>
      <p class="text-sm" style="color:var(--text2);line-height:1.6;margin:0 0 14px">
        Un documento para leer con calma o imprimir: une lo que ha pasado en tus cuentas con lo que está previsto,
        cuadrado al céntimo, y compara lo que preveías con lo que pasó de verdad.
      </p>
      <fieldset class="inf-opciones">
        <legend class="form-label">Periodo</legend>
        ${u("alrededor","Seis meses atrás y seis adelante","El pasado real y la previsión, con hoy en medio")}
        ${u("ultimos12","Los últimos 12 meses","Solo pasado: lo previsto frente a lo real")}
        ${u("anio",`Todo ${e.hoy.slice(0,4)}`,"Del 1 de enero al 31 de diciembre")}
        ${u("proximos12","Los próximos 12 meses","Solo previsión, desde mañana")}
        ${u("personalizado","Elegir fechas","Cualquier periodo, antes o después de hoy")}
      </fieldset>
      ${me.preset==="personalizado"?`<div class="grid-2 mt-8">
              <div class="form-group"><label class="form-label" for="inf-desde">Desde</label><input class="form-input" type="date" id="inf-desde" value="${m(l.desde)}"/></div>
              <div class="form-group"><label class="form-label" for="inf-hasta">Hasta</label><input class="form-input" type="date" id="inf-hasta" value="${m(l.hasta)}"/></div>
            </div>`:`<p class="text-sm mt-8" style="color:var(--text3)">Del ${m(l.desde)} al ${m(l.hasta)}</p>`}
      <div class="flex gap-8 mt-16" style="justify-content:flex-end;flex-wrap:wrap">
        <button type="button" class="btn-secondary" data-inf-descargar>Descargar</button>
        <button type="button" class="btn-primary" data-inf-ver>Ver informe</button>
      </div>`}function r(){const l=Na(me.preset,e.hoy,me.desde,me.hasta);try{return{html:e.construir(l.desde,l.hasta),...l}}catch(u){return console.error("[informe] No se ha podido generar:",u),U("No se ha podido generar el informe","err"),null}}function c(l){const u=URL.createObjectURL(new Blob([l.html],{type:"text/html;charset=utf-8"})),d=t.createElement("a");d.href=u,d.download=Gi(e.proyecto,l.desde,l.hasta),t.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(u),6e4)}return te(n,'input[name="inf-periodo"]',l=>{if(me.preset=l.value,me.preset==="personalizado"&&!me.desde){const u=Na("alrededor",e.hoy);me.desde=u.desde,me.hasta=u.hasta}i()}),te(n,"#inf-desde, #inf-hasta",()=>{var l,u;me.desde=((l=n.querySelector("#inf-desde"))==null?void 0:l.value)||me.desde,me.hasta=((u=n.querySelector("#inf-hasta"))==null?void 0:u.value)||me.hasta}),B(n,"[data-inf-ver]",()=>{const l=r();if(!l)return;const u=URL.createObjectURL(new Blob([l.html],{type:"text/html;charset=utf-8"}));a.open(u,"_blank")||(c(l),U("El navegador no ha dejado abrir una pestaña: el informe se ha descargado")),setTimeout(()=>URL.revokeObjectURL(u),6e4)}),B(n,"[data-inf-descargar]",()=>{const l=r();l&&(c(l),U("Informe descargado"))}),i(),o.classList.remove("hidden"),n}const Se=e=>Math.round(e*100),ae=e=>e/100,Ra=e=>e.tipo==="ingreso"?Math.abs(e.cuantia):-Math.abs(e.cuantia),sa=(e,t)=>e<t?e:t,Ui=(e,t)=>e>t?e:t,Yi=e=>`${e<0?"−":"+"}${F(Math.abs(e))}`;function Wi(e){const t=e.hoy??oe(),a=e.desde,o=e.hasta<e.desde?e.desde:e.hasta,s=Oe(o,1),n=(H,Y)=>Se(e.saldoEnFecha(H,Y)),i=H=>e.cuentas.reduce((Y,ee)=>Y+n(ee,H),0),r=(H,Y)=>e.ultimoSaldoConocido(H,Y)||null,c=e.cuentas.map(H=>r(H,t)??"").reduce((H,Y)=>Y>H?Y:H,""),l=!c||c<a?a:sa(c,s),u=l>a,d=l<=o,p=e.generarExtracto(a,o,t).filter(H=>H.fecha>=a&&H.fecha<=o).sort((H,Y)=>H.fecha.localeCompare(Y.fecha)),v=H=>H.reduce((Y,ee)=>Y+Se(Ra(ee)),0),g=(H,Y)=>p.filter(ee=>ee.fecha>=H&&ee.fecha<Y),b=H=>{const Y=ea(H,e.gastos,e.prestamos,t),ee=v(H),ue=Se(Y.ingresosNetos),nt=Se(Y.gastosTotales),ke=H.filter(it=>it.sourceType===lt).reduce((it,At)=>it+Se(Math.abs(At.cuantia)),0);return{d:Y,total:ee,ingresos:ue,gastos:nt,reserva:ke,otros:ee-(ue-nt-ke)}},y=i(a),f=b(g(a,l)),h=b(g(l,s)),C=y+f.total,S=u?i(l):y,x=u?S-C:0,M=S+h.total,E=h.reserva,w=[{concepto:`Saldo real al empezar (${a})`,importe:ae(y),saldo:!0}],P=(H,Y)=>{const ee=Y?` ${Y}`:"";w.push({concepto:`Ingresos previstos${ee}`,nota:"netos de retenciones de nómina",importe:ae(H.ingresos)},{concepto:`Gastos previstos${ee}`,importe:-ae(H.gastos)}),H.otros&&w.push({concepto:`Intereses y traspasos previstos${ee}`,importe:ae(H.otros)}),H.reserva&&w.push({concepto:"Reserva para imprevistos",nota:e.imprevistos&&e.imprevistos.meses>0?`media de ${e.imprevistos.meses} ${e.imprevistos.meses===1?"mes":"meses"}`:void 0,importe:-ae(H.reserva)})};let _=0;u&&(P(f,"hasta el corte"),w.push({concepto:`Saldo previsto al ${l}`,importe:ae(C),saldo:!0}),w.push({concepto:"Diferencia con el saldo real",nota:x>=0?"tienes más de lo que preveías":"tienes menos de lo que preveías",importe:ae(x)}),_=w.length,w.push({concepto:`Saldo real al ${l}`,nota:"último saldo real conocido",importe:ae(S),saldo:!0}));let A=w.length;d&&(P(h,u?"desde el corte":""),A=w.length,w.push({concepto:`Saldo previsto al final (${o})`,importe:ae(M),saldo:!0}));const I=u?[{nombre:"Ingresos netos",importe:ae(f.ingresos)},{nombre:"Préstamos",importe:-f.d.prestamos.total},{nombre:"Facturas",importe:-f.d.facturas.total},{nombre:"Otros gastos",importe:-f.d.otros.total},{nombre:"Imprevistos",importe:-f.d.imprevistos.total},{nombre:"Intereses y traspasos",importe:ae(f.otros)}].filter(H=>Se(H.importe)!==0):[],$=[];let z=y,D=y;for(const H of _e(a.slice(0,7),o.slice(0,7))){const Y=Ui(`${H}-01`,a),ee=sa(Oe(Ye(H),1),s),ue=b(g(Y,ee)),nt=z;let ke,it=0,At;if(ee<=l)At="real",ke=i(ee),it=ke-nt-ue.total;else if(Y>=l)At="previsto",ke=nt+ue.total;else{At="en-curso";const ha=v(g(Y,l));it=S-(nt+ha),ke=S+(ue.total-ha)}D+=ue.total;const Zd=Oe(ee,-1);$.push({mes:H,tipo:At,saldoInicial:ae(nt),ingresos:ae(ue.ingresos),gastos:ae(ue.gastos+ue.reserva),reserva:ae(ue.reserva),otros:ae(ue.otros),desviacion:ae(it),saldoFinal:ae(ke),saldoPrevistoDesdeInicio:ae(D),conSaldoReal:e.cuentas.some(ha=>{const $o=r(ha,sa(ee,l));return!!$o&&$o>Y&&$o<=Oe(Zd,1)})}),z=ke}const q=H=>{const Y=new Map;for(const ee of H)Y.set(ee.cuenta||"",(Y.get(ee.cuenta||"")??0)+Se(Ra(ee)));return Y},T=q(g(a,l)),R=q(g(l,s)),L=new Set(e.cuentas.map(H=>H._id)),j=H=>[...H].filter(([Y])=>!L.has(Y)).reduce((Y,[,ee])=>Y+ee,0),k=e.cuentas.map(H=>{const Y=n(H,a),ee=u?n(H,l):Y,ue=Y+(T.get(H._id)??0);return{_id:H._id,nombre:H.nombre,saldoInicio:ae(Y),saldoReal:ae(ee),saldoPrevisto:ae(u?ue:Y),diferencia:u?ae(ee-ue):0,saldoFinal:ae(ee+(R.get(H._id)??0)),ultimoDato:r(H,t)}});let O=null;if(d){let H=S,Y={saldo:H,fecha:l};for(const ee of g(l,s))H+=Se(Ra(ee)),H<Y.saldo&&(Y={saldo:H,fecha:ee.fecha});O={saldo:ae(Y.saldo),fecha:Y.fecha}}const N=[{fecha:a,real:ae(y),previstoInicio:ae(y)}];u||(N[0]={fecha:a,prevision:ae(y)});for(const H of $){const Y=sa(Ye(H.mes),o);H.tipo==="real"?N.push({fecha:Y,real:H.saldoFinal,previstoInicio:H.saldoPrevistoDesdeInicio}):H.tipo==="en-curso"?(N.push({fecha:l,real:ae(S),previstoInicio:ae(C),prevision:ae(S)}),N.push({fecha:Y,previstoInicio:H.saldoPrevistoDesdeInicio,prevision:H.saldoFinal})):N.push({fecha:Y,prevision:H.saldoFinal})}const G=[...N].reverse().find(H=>H.real!==void 0);G&&d&&G.prevision===void 0&&(G.prevision=G.real);const V=(H,Y)=>Math.abs(H-Y)<=1,K=H=>H.reduce((Y,ee)=>Y+(ee.saldo?0:Se(ee.importe)),0),Q=[];u&&Q.push({ok:V(y+K(w.slice(1,_)),S),texto:"El saldo real al empezar más lo previsto y la diferencia da el saldo real del corte."}),d&&Q.push({ok:V(S+K(w.slice(_+1,A)),M),texto:`El saldo ${u?"real del corte":"real al empezar"} más lo previsto da el saldo final.`});const W=$[$.length-1];Q.push({ok:!W||V(Se(W.saldoFinal),M),texto:"La tabla mes a mes acaba en el mismo saldo que el puente."});const X=H=>k.reduce((Y,ee)=>Y+Se(ee[H]),0);if(Q.push({ok:V(X("saldoReal"),S)&&V(X("saldoPrevisto")+(u?j(T):0),C)&&V(X("saldoFinal")+j(R),M),texto:"La suma de las cuentas da el saldo total: el real, el previsto y el final."}),e.cuadroDeMando&&d){const H=e.cuadroDeMando,Y=V(Se(H.saldoFinal),M);Q.push({ok:Y,texto:Y?"El saldo final coincide con el del cuadro de mando.":`El cuadro de mando prevé ${F(H.saldoFinal)} al final (${Yi(H.saldoFinal-ae(M))} respecto al informe).`})}const de=[],we=Oe(t,-30);for(const H of k)H.ultimoDato?H.ultimoDato<we&&de.push(`«${H.nombre}»: el último saldo real es del ${H.ultimoDato}. Actualízalo en Cuentas para que la comparación llegue hasta hoy.`):de.push(`«${H.nombre}» no tiene ningún saldo real: cuenta como 0 €.`);const st=$.filter(H=>H.tipo==="real"&&!H.conSaldoReal).map(H=>H.mes);return st.length&&u&&de.push(`Sin ningún saldo real anotado en ${st.join(", ")}: la diferencia de ${st.length===1?"ese mes":"esos meses"} aparece en el siguiente que sí lo tiene.`),u&&l<t&&l<=o&&de.push(`El último saldo real es del ${l}: desde ese día hasta hoy el informe ya es previsión.`),{proyecto:e.proyecto,generadoEl:oe(),desde:a,hasta:o,hoy:t,corte:l,tienePasado:u,tieneFuturo:d,saldoInicio:ae(y),saldoPrevistoCorte:ae(C),saldoCorte:ae(S),diferencia:ae(x),saldoFinal:ae(M),reservaImprevistos:ae(E),puente:w,previstoPasado:I,meses:$,cuentas:k,minimo:O,serie:N,comprobaciones:Q,avisos:de,imprevistos:e.imprevistos??null,contarImprevistos:e.contarImprevistos!==!1}}const re=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Ki=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],gs=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],ye=e=>{const[t,a,o]=e.split("-").map(Number);return`${o} ${gs[a-1]} ${t}`},Ji=e=>{const[t,a]=e.split("-").map(Number);return`${Ki[a-1]} ${t}`},le=e=>re(F(e)),je=e=>`${e>.004?"+":e<-.004?"−":""}${re(F(Math.abs(e)))}`,Ke=e=>e>.004?"pos":e<-.004?"neg":"",Ne={real:"#1f6fd1",previstoInicio:"#8a94a6",prevision:"#0f9d6b",hoy:"#b4232c"};function Qi(e){const t=e.serie;if(t.length<2)return"";const a=760,o=260,s={izq:70,der:16,arr:14,aba:30},n=w=>new Date(`${w}T00:00:00`).getTime(),i=n(t[0].fecha),r=n(t[t.length-1].fecha),c=t.flatMap(w=>[w.real,w.previstoInicio,w.prevision].filter(P=>P!==void 0));e.minimo&&c.push(e.minimo.saldo);let l=Math.min(...c),u=Math.max(...c);const d=(u-l)*.08||Math.abs(u)*.05||1;l-=d,u+=d;const p=w=>s.izq+(n(w)-i)/Math.max(1,r-i)*(a-s.izq-s.der),v=w=>s.arr+(1-(w-l)/(u-l))*(o-s.arr-s.aba),g=(w,P)=>{const _=t.filter($=>$[w]!==void 0);if(_.length<2)return"";const A=_.map(($,z)=>`${z?"L":"M"}${p($.fecha).toFixed(1)},${v($[w]).toFixed(1)}`).join(" "),I=_.map($=>`<circle cx="${p($.fecha).toFixed(1)}" cy="${v($[w]).toFixed(1)}" r="3" fill="${Ne[w]}"/>`).join("");return`<path d="${A}" fill="none" stroke="${Ne[w]}" stroke-width="2" ${P}/>${I}`},b=new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",notation:"compact",maximumFractionDigits:1}),f=Array.from({length:5},(w,P)=>l+(u-l)*P/4).map(w=>`<line x1="${s.izq}" x2="${a-s.der}" y1="${v(w).toFixed(1)}" y2="${v(w).toFixed(1)}" stroke="#e6e9ef"/><text x="${s.izq-8}" y="${(v(w)+4).toFixed(1)}" text-anchor="end" class="eje">${re(b.format(w))}</text>`).join(""),h=t.map(w=>w.fecha),C=Math.max(1,Math.ceil(h.length/8)),S=h.filter((w,P)=>P%C===0||P===h.length-1).map(w=>{const[P,_]=w.split("-").map(Number);return`<text x="${p(w).toFixed(1)}" y="${o-8}" text-anchor="middle" class="eje">${gs[_-1]} ${String(P).slice(2)}</text>`}).join(""),x=e.tienePasado&&e.tieneFuturo?`<line x1="${p(e.corte).toFixed(1)}" x2="${p(e.corte).toFixed(1)}" y1="${s.arr}" y2="${o-s.aba}" stroke="${Ne.hoy}" stroke-dasharray="3 3"/><text x="${(p(e.corte)+4).toFixed(1)}" y="${s.arr+10}" class="eje" fill="${Ne.hoy}">último saldo real</text>`:"",M=e.minimo?`<circle cx="${p(e.minimo.fecha).toFixed(1)}" cy="${v(e.minimo.saldo).toFixed(1)}" r="5" fill="none" stroke="${Ne.hoy}" stroke-width="2"/>`:"",E=`Saldo real de ${le(e.saldoInicio)} al empezar${e.tienePasado?` y ${le(e.saldoCorte)} el ${re(ye(e.corte))}`:""}; previsto ${le(e.saldoFinal)} al final.`;return`<figure class="grafica">
    <svg viewBox="0 0 ${a} ${o}" role="img" aria-label="${E}">
      ${f}${S}${x}
      ${g("previstoInicio",'stroke-dasharray="2 4"')}
      ${g("real","")}
      ${g("prevision",'stroke-dasharray="7 4"')}
      ${M}
    </svg>
    <figcaption>
      <span><i style="background:${Ne.real}"></i>Saldo real</span>
      ${e.tienePasado?`<span><i class="punteada" style="border-color:${Ne.previstoInicio}"></i>Lo previsto al empezar el periodo</span>`:""}
      ${e.tieneFuturo?`<span><i class="discontinua" style="border-color:${Ne.prevision}"></i>Previsión desde el último saldo real</span>`:""}
      ${e.minimo?'<span><i class="anillo"></i>Saldo mínimo previsto</span>':""}
    </figcaption>
  </figure>`}function Xi(e){return`<div class="tabla-ancha"><table class="puente"><tbody>${e.map(a=>a.saldo?`<tr class="saldo"><th scope="row">${re(a.concepto)}</th><td class="num">${le(a.importe)}</td></tr>`:`<tr><th scope="row">${re(a.concepto)}${a.nota?`<span class="nota">${re(a.nota)}</span>`:""}</th><td class="num ${Ke(a.importe)}">${je(a.importe)}</td></tr>`).join("")}</tbody></table></div>`}function Zi(e){const t={real:"Real","en-curso":"Real + previsto",previsto:"Previsto"},a=e.some(s=>s.tipo!=="previsto"),o=e.map(s=>`<tr class="${s.tipo}">
      <th scope="row">${re(Ji(s.mes))}<span class="nota">${t[s.tipo]}${s.tipo!=="previsto"&&!s.conSaldoReal?" · sin saldo anotado":""}${s.reserva>0?` · gastos con ${le(s.reserva)} de reserva para imprevistos`:""}</span></th>
      <td class="num">${le(s.saldoInicial)}</td>
      <td class="num pos">${le(s.ingresos)}</td>
      <td class="num neg">${le(s.gastos)}</td>
      <td class="num tenue">${je(s.otros)}</td>
      ${a?`<td class="num ${Ke(s.desviacion)}">${s.tipo==="previsto"?"—":je(s.desviacion)}</td>`:""}
      <td class="num fuerte">${le(s.saldoFinal)}</td>
    </tr>`).join("");return`<div class="tabla-ancha"><table class="datos meses">
    <thead><tr>
      <th>Mes</th><th class="num">Saldo inicial</th><th class="num" title="Ingresos previstos, netos">Ingresos</th><th class="num" title="Gastos previstos">Gastos</th>
      <th class="num" title="Intereses y traspasos previstos: lo que mueve el saldo sin ser ingreso ni gasto">Otros</th>
      ${a?'<th class="num" title="Saldo real menos el saldo que daban las previsiones">Diferencia</th>':""}
      <th class="num">Saldo final</th>
    </tr></thead>
    <tbody>${o}</tbody>
  </table></div>
  <p class="pie-tabla">Ingresos y gastos son siempre los previstos. En cada fila, saldo inicial + ingresos − gastos + otros${a?" + diferencia":""} = saldo final. ${a?"En los meses pasados el saldo final es el real de tus cuentas, y la diferencia es lo que no explican las previsiones.":""} En los meses de previsión, el saldo final es el previsto.</p>`}function er(e){if(!e.tienePasado)return"";const t=e.previstoPasado.map(o=>`<tr><th scope="row">${re(o.nombre)}</th><td class="num ${Ke(o.importe)}">${je(o.importe)}</td></tr>`).join(""),a=e.saldoPrevistoCorte-e.saldoInicio;return`<section>
    <h2>2 · El pasado: saldo previsto frente a saldo real</h2>
    <p class="intro">Del ${re(ye(e.desde))} al ${re(ye(e.corte))}, el último saldo real que tienes anotado. Lo real es el saldo de tus cuentas; lo previsto, lo que tus estimaciones, nóminas y préstamos decían que pasaría con él. No se mira movimiento a movimiento: solo si el saldo cuadra.</p>
    <div class="cifras">
      <div><span>Debías tener</span><strong>${le(e.saldoPrevistoCorte)}</strong><em>saldo al empezar + lo previsto</em></div>
      <div><span>Tienes</span><strong>${le(e.saldoCorte)}</strong><em>saldo real · ${re(ye(e.corte))}</em></div>
      <div class="${Ke(e.diferencia)}"><span>Diferencia</span><strong>${je(e.diferencia)}</strong><em>${e.diferencia>=0?"mejor de lo previsto":"peor de lo previsto"}</em></div>
    </div>
    ${t?`<h3>Lo que estaba previsto en ese tramo</h3>
    <div class="tabla-ancha"><table class="datos"><thead><tr><th>Grupo</th><th class="num">Previsto</th></tr></thead>
      <tbody>${t}</tbody>
      <tfoot><tr><th scope="row">Total previsto</th><td class="num ${Ke(a)}">${je(a)}</td></tr></tfoot>
    </table></div>
    <p class="pie-tabla">Solo previsto: el informe no reparte la diferencia entre grupos, porque se hace contra el saldo de las cuentas. Mira en la tabla mes a mes en qué meses aparece.</p>`:""}
  </section>`}function tr(e){const t=e.tienePasado,a=e.cuentas.map(i=>`<tr><th scope="row">${re(i.nombre)}</th>
      <td class="num">${le(i.saldoInicio)}</td>
      ${t?`<td class="num">${le(i.saldoPrevisto)}</td><td class="num">${le(i.saldoReal)}</td><td class="num ${Ke(i.diferencia)}">${je(i.diferencia)}</td>`:""}
      <td class="num">${e.tieneFuturo?le(i.saldoFinal):"—"}</td>
      <td>${i.ultimoDato?re(ye(i.ultimoDato)):"ninguno"}</td></tr>`).join(""),o=e.cuentas.reduce((i,r)=>i+r.saldoPrevisto,0),s=e.cuentas.reduce((i,r)=>i+r.saldoFinal,0),n=t&&Math.abs(o-e.saldoPrevistoCorte)>=.01||Math.abs(s-e.saldoFinal)>=.01;return`<section>
    <h2>4 · Cuentas</h2>
    <div class="tabla-ancha"><table class="datos"><thead><tr><th>Cuenta</th><th class="num">Al empezar</th>
      ${t?`<th class="num">Previsto al ${re(ye(e.corte))}</th><th class="num">Real al ${re(ye(e.corte))}</th><th class="num">Diferencia</th>`:""}
      <th class="num">Al final (previsto)</th><th>Último saldo anotado</th></tr></thead>
      <tbody>${a}</tbody>
      <tfoot><tr><th scope="row">Total</th><td class="num">${le(e.saldoInicio)}</td>
      ${t?`<td class="num">${le(e.saldoPrevistoCorte)}</td><td class="num">${le(e.saldoCorte)}</td><td class="num ${Ke(e.diferencia)}">${je(e.diferencia)}</td>`:""}
      <td class="num">${e.tieneFuturo?le(e.saldoFinal):"—"}</td><td></td></tr></tfoot>
    </table></div>
    ${n?'<p class="pie-tabla">El total no es la suma de las filas porque hay previsiones sin cuenta asignada o de cuentas archivadas: cuentan en el total, no en ninguna fila.</p>':""}
  </section>`}function ar(e){const t=`Informe · ${e.proyecto} · ${ye(e.desde)} – ${ye(e.hasta)}`,a=e.comprobaciones.map(n=>`<li class="${n.ok?"ok":"mal"}"><span aria-hidden="true">${n.ok?"✓":"✗"}</span> ${re(n.texto)}${n.ok?"":" <strong>No cuadra.</strong>"}</li>`).join(""),o=e.avisos.map(n=>`<li>${re(n)}</li>`).join(""),s=e.tieneFuturo?`<div><span>Previsto al final</span><strong>${le(e.saldoFinal)}</strong><em>${re(ye(e.hasta))}${e.reservaImprevistos>0?` · apartados ${le(e.reservaImprevistos)} para imprevistos`:""}</em></div>

       ${e.minimo?`<div class="${e.minimo.saldo<0?"neg":""}"><span>Saldo mínimo previsto</span><strong>${le(e.minimo.saldo)}</strong><em>${re(ye(e.minimo.fecha))}</em></div>`:""}`:"";return`<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${re(t)}</title>
<style>
  :root { --tinta:#1b2330; --suave:#5b6577; --tenue:#8a94a6; --linea:#e3e7ee; --fondo:#ffffff; --zona:#f5f7fa; --pos:#0f7a52; --neg:#b4232c; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #eef1f5; color: var(--tinta); font: 14px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  .hoja { max-width: 900px; margin: 24px auto; background: var(--fondo); padding: 40px 44px; border-radius: 10px; box-shadow: 0 2px 18px rgba(20,30,50,.08); }
  .acciones { max-width: 900px; margin: 16px auto 0; display: flex; gap: 8px; justify-content: flex-end; padding: 0 16px; }
  .acciones button { font: inherit; padding: 8px 14px; border-radius: 8px; border: 1px solid #c9d1dd; background: #fff; cursor: pointer; }
  .acciones button.principal { background: #1b2330; color: #fff; border-color: #1b2330; }
  header { border-bottom: 2px solid var(--tinta); padding-bottom: 14px; margin-bottom: 22px; }
  header h1 { font-size: 24px; margin: 0 0 4px; letter-spacing: -.01em; }
  header p { margin: 0; color: var(--suave); }
  h2 { font-size: 17px; margin: 30px 0 8px; padding-top: 8px; border-top: 1px solid var(--linea); }
  h3 { font-size: 14px; margin: 20px 0 6px; }
  .intro, .pie-tabla { color: var(--suave); font-size: 12.5px; margin: 4px 0 12px; }
  .pie-tabla { margin-top: 6px; }
  .cifras { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; margin: 12px 0 16px; }
  .cifras div { background: var(--zona); border-radius: 8px; padding: 10px 12px; display: flex; flex-direction: column; }
  .cifras span { font-size: 11.5px; color: var(--suave); text-transform: uppercase; letter-spacing: .04em; }
  .cifras strong { font-size: 20px; font-variant-numeric: tabular-nums; margin: 2px 0; }
  .cifras em { font-style: normal; font-size: 12px; color: var(--tenue); }
  .cifras .pos strong { color: var(--pos); } .cifras .neg strong { color: var(--neg); }
  table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
  th, td { padding: 6px 8px; text-align: left; vertical-align: top; }
  thead th { font-size: 11.5px; color: var(--suave); text-transform: uppercase; letter-spacing: .03em; border-bottom: 1px solid var(--tinta); font-weight: 600; }
  tbody tr { border-bottom: 1px solid var(--linea); }
  tbody th { font-weight: 500; }
  tfoot th, tfoot td { border-top: 2px solid var(--tinta); font-weight: 700; }
  .num { text-align: right; white-space: nowrap; }
  .pos { color: var(--pos); } .neg { color: var(--neg); } .tenue { color: var(--tenue); } .fuerte { font-weight: 700; }
  .nota { display: block; font-size: 11.5px; color: var(--tenue); font-weight: 400; }
  .puente { max-width: 620px; }
  .puente tr.saldo th, .puente tr.saldo td { font-weight: 700; background: var(--zona); border-top: 1px solid var(--tinta); }
  .meses tr.previsto th, .meses tr.previsto td { color: #3d4757; background: #fafbfc; }
  .meses tr.en-curso { background: #fff8e8; }
  .meses td, .meses th { font-size: 12.5px; padding: 5px 6px; }
  .grafica { margin: 8px 0 4px; }
  .grafica svg { width: 100%; height: auto; display: block; }
  .grafica .eje { font-size: 11px; fill: var(--suave); }
  figcaption { display: flex; gap: 16px; flex-wrap: wrap; font-size: 12px; color: var(--suave); margin-top: 4px; }
  figcaption i { display: inline-block; width: 18px; height: 3px; vertical-align: middle; margin-right: 6px; }
  figcaption i.punteada { height: 0; border-top: 2px dotted; } figcaption i.discontinua { height: 0; border-top: 2px dashed; }
  figcaption i.anillo { width: 10px; height: 10px; border: 2px solid ${Ne.hoy}; border-radius: 50%; }
  ul.comprobaciones { list-style: none; padding: 0; margin: 8px 0; }
  ul.comprobaciones li { padding: 3px 0; } ul.comprobaciones li.ok span { color: var(--pos); font-weight: 700; } ul.comprobaciones li.mal { color: var(--neg); }
  ul.avisos { margin: 8px 0; padding-left: 20px; color: #6b4e00; }
  footer { margin-top: 28px; padding-top: 10px; border-top: 1px solid var(--linea); font-size: 11.5px; color: var(--tenue); }
  .tabla-ancha { overflow-x: auto; -webkit-overflow-scrolling: touch; }
  @media (max-width: 640px) {
    .hoja { margin: 0; padding: 22px 16px; border-radius: 0; }
    th, td { padding: 5px 5px; font-size: 12px; }
    .cifras strong { font-size: 17px; }
    h2 { font-size: 16px; }
  }
  @media print {
    body { background: #fff; } .hoja { box-shadow: none; margin: 0; padding: 0; max-width: none; } .acciones { display: none; }
    h2 { break-after: avoid; } table, figure, .cifras { break-inside: avoid; } @page { margin: 16mm 14mm; }
  }
</style>
</head>
<body>
<div class="acciones"><button type="button" class="principal" onclick="window.print()">Imprimir o guardar como PDF</button></div>
<main class="hoja">
  <header>
    <h1>Informe financiero · ${re(e.proyecto)}</h1>
    <p>Del ${re(ye(e.desde))} al ${re(ye(e.hasta))} · ${e.tienePasado&&e.tieneFuturo?`saldo real hasta el ${re(ye(e.corte))}, previsión desde entonces`:e.tieneFuturo?"todo el periodo es previsión":"todo el periodo tiene saldo real"} · generado el ${re(ye(e.generadoEl))}</p>
  </header>

  <section>
    <h2 style="border-top:0;margin-top:0">1 · Resumen: del saldo inicial al final</h2>
    <div class="cifras">
      <div><span>Saldo al empezar</span><strong>${le(e.saldoInicio)}</strong><em>real</em></div>
      ${e.tienePasado?`<div><span>Último saldo real</span><strong>${le(e.saldoCorte)}</strong><em>${re(ye(e.corte))}</em></div><div class="${Ke(e.diferencia)}"><span>Frente a lo previsto</span><strong>${je(e.diferencia)}</strong><em>${e.diferencia>=0?"mejor":"peor"} de lo previsto</em></div>`:""}
      ${s}
    </div>
    ${Qi(e)}
    <h3>El puente de saldo</h3>
    <p class="intro">Cada línea suma a la anterior. Lo real es el saldo de tus cuentas; lo previsto, tus estimaciones, nóminas y préstamos. El último saldo real anotado cierra el pasado y abre la previsión.</p>
    ${Xi(e.puente)}
  </section>

  ${er(e)}

  <section>
    <h2>3 · Mes a mes</h2>
    ${Zi(e.meses)}
  </section>

  ${tr(e)}

  <section>
    <h2>5 · Comprobaciones</h2>
    <ul class="comprobaciones">${a}</ul>
    ${o?`<h3>A tener en cuenta</h3><ul class="avisos">${o}</ul>`:""}
  </section>

  <footer>Generado con FinanceApp. Las cifras previstas son estimaciones: dependen de los gastos, nóminas y préstamos que tengas dados de alta.${e.imprevistos&&e.imprevistos.meses>0&&e.tieneFuturo?` ${e.contarImprevistos?`La previsión aparta para imprevistos la media de lo marcado como imprevisto en ${e.imprevistos.meses} meses (${le(e.imprevistos.mediaMensual)}/mes).`:`«Contar imprevistos» está apagado: la previsión no aparta nada para imprevistos (la media de lo marcado es ${le(e.imprevistos.mediaMensual)}/mes).`}`:""}</footer>
</main>
</body>
</html>`}const or=[6,12,24],La=12;function vs(e,t){const a=J(e),o=new Date(a.getFullYear(),a.getMonth()+t,1),s=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();return o.setDate(Math.min(a.getDate(),s)),se(o)}function sr(e){return or.includes(Number(e))?Number(e):La}function bs(e,t){const a=sr(t);return{desde:vs(e,-a),hasta:vs(e,a)}}function nr(e,t){if(e.periodoModo==="especifico")return e;const{desde:a,hasta:o}=bs(t,e.periodoMeses??La);return e.dashboardStart===a&&e.dashboardEnd===o?e:{...e,dashboardStart:a,dashboardEnd:o}}function ir(e,t,a){if(t.periodoModo!==e.periodoModo||t.periodoModo==="especifico"||!(t.dashboardStart!==e.dashboardStart||t.dashboardEnd!==e.dashboardEnd))return t;const{desde:s,hasta:n}=bs(a,t.periodoMeses??La);return t.dashboardStart===s&&t.dashboardEnd===n?t:{...t,periodoModo:"especifico"}}function rr(e,t,a){const o=e||[];if(!o.length)return t;const s=o.find(i=>i.año===a);if(s)return s.tramos;const n=o.filter(i=>i.año<a).sort((i,r)=>r.año-i.año);return n.length?n[0].tramos:t}function mt(e,t){return a=>rr(e,t,a)}const Ze=11,hs=[[0,19],[12450,24],[20200,30],[35200,37],[6e4,45],[3e5,47]],ys=[[0,19],[6e3,21],[5e4,23],[2e5,27],[3e5,28]];function ka(e){return{_id:"default",nombre:"Default",descripcion:"Cuenta principal",saldo:0,saldoInicial:0,fechaInicialSaldo:e,historicoSaldos:[],interes:0,periodoCobro:"mensual",activo:!0,simulacion:!1,esCuentaPrincipal:!0,modeloFondo:"cuenta",aportaciones:[],planAportaciones:[]}}const $s="default";function xs(){return{_id:$s,nombre:"Yo",esPorDefecto:!0,activo:!0}}function Oa(e,t){return{dashboardStart:e,dashboardEnd:t,fechaReferencia:e,colchonMeses:6,colchonTipo:"meses",colchonFijo:0,colchonPuntos:[],showColchon:!0,margenesSeguridad:[],usarInflacion:!1,tramos_irpf:hs,tramosGananciasCapital:ys,showExecSummary:!0,showCriticos:!0,showHistorico:!0,histCuenta:"",analisisCollapsed:!1,activeTagsFilter:[],cierreOmitidos:[],tagCategorias:[],tagGrupos:[],saludUmbralAhorroVerde:20,saludUmbralAhorroAmarillo:10,saludUmbralDTIVerde:30,saludUmbralDTIAmarillo:40,saludRegla:[50,30,20],saludExcluirHipoteca:!1,saludTagHipoteca:"hipoteca",storageMode:"local",autoSave:!1,autoSaveInterval:15,autoLogoutMinutos:0,onboardingDone:!1,features:{}}}function Ba(e,t){return{loans:[],expenses:[],accounts:[ka(e)],nominas:[],transacciones:[],puntosControl:[],inflacion:[],tramosIRPFHistorico:[],tramosGananciasCapitalHistorico:[],personas:[xs()],config:Oa(e,t)}}const Fe=e=>Array.isArray(e)?e:[],cr=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:{};function Nt(e){if(Array.isArray(e.escenarioIds))return e;const t=e.escenarioId?[e.escenarioId]:[],{escenarioId:a,...o}=e;return{...o,escenarioIds:t}}function Is(e){if(!e||typeof e!="string")return"";if(e.startsWith("dia:")||e.startsWith("nthweekday:"))return e;if(e==="ultimo")return"dia:ultimo";if(e==="primer-lunes")return"nthweekday:1:1";const t=parseInt(e);return isNaN(t)?"":`dia:${t}`}function Ha(e){const{varianza:t,inflacion:a,...o}=e;return o}function lr(e,t){const{hoyISO:a,finISO:o}=t,s={...e},n=cr(e.config),r={...Oa(a,o)};for(const[u,d]of Object.entries(n))d!=null&&(r[u]=d);delete r.saldoInicial,delete r.saldoInicialFecha,delete r.inflacionGlobal,delete r.showMC,delete r.mcIteraciones,(!Array.isArray(r.tramos_irpf)||r.tramos_irpf.length===0)&&(r.tramos_irpf=hs),(!Array.isArray(r.tramosGananciasCapital)||r.tramosGananciasCapital.length===0)&&(r.tramosGananciasCapital=ys),(!Array.isArray(r.saludRegla)||r.saludRegla.length!==3)&&(r.saludRegla=[50,30,20]),(typeof r.features!="object"||r.features===null||Array.isArray(r.features))&&(r.features={}),s.config=r;let c=Fe(e.accounts).map(u=>{const d={saldoInicial:0,fechaInicialSaldo:a,historicoSaldos:[],interes:0,periodoCobro:"mensual",activo:!0,simulacion:!1,esCuentaPrincipal:!1,aportaciones:[],planAportaciones:[],bloqueoMeses:120,impuestoRetirada:0,grupoNomina:"",...u};return d.modeloFondo||(d.modeloFondo=d.esFondoPension?"pension":"cuenta"),delete d.esFondoPension,Array.isArray(d.historicoSaldos)||(d.historicoSaldos=[]),Nt(d)});c.length===0&&(c=[ka(a)]);const l=c.filter(u=>u.esCuentaPrincipal);if(l.length===0){const u=c.find(d=>d._id==="default")||c[0];c=c.map(d=>({...d,esCuentaPrincipal:d._id===u._id}))}else if(l.length>1){let u=!1;c=c.map(d=>d.esCuentaPrincipal?u?{...d,esCuentaPrincipal:!1}:(u=!0,d):d)}return s.accounts=c,s.expenses=Fe(e.expenses).map(u=>{const d={basico:!1,activo:!0,tags:[],historialPrecios:[],...u};return Array.isArray(d.tags)||(d.tags=[]),Array.isArray(d.historialPrecios)||(d.historialPrecios=[]),d.diaPago=Is(d.diaPago),Ha(Nt(d))}),s.loans=Fe(e.loans).map(u=>{const d={tipoTasa:"fijo",mostrarFechaFinEnDashboard:!0,basico:!0,tags:[],activo:!0,amortizaciones:[],...u};return Array.isArray(d.tags)||(d.tags=[]),d.diaPago=Is(d.diaPago),d.amortizaciones=Fe(d.amortizaciones).map(p=>Nt(p)),Ha(Nt(d))}),s.nominas=Fe(e.nominas).map(u=>{const d={activo:!0,nPagas:12,irpfModo:"auto",irpfPct:0,bruto:0,representacion:"detallado",tags:[],fechaFin:null,cuenta:"default",grupoNomina:"",mesActualizacionIPC:null,retribucionFlexible:[],...u};return Array.isArray(d.tags)||(d.tags=[]),Array.isArray(d.retribucionFlexible)||(d.retribucionFlexible=[]),Ha(Nt(d))}),s.goals=Fe(e.goals).map((u,d)=>{const p=Array.isArray(u.cuentaIds)?u.cuentaIds:u.cuentaId?[u.cuentaId]:[],{cuentaId:v,...g}=u;return{prioridad:d+1,completado:!1,usarColchon:!0,targetAmount:0,...g,cuentaIds:p}}),s.inflacion=Fe(e.inflacion),s.tramosIRPFHistorico=Fe(e.tramosIRPFHistorico),s.tramosGananciasCapitalHistorico=Fe(e.tramosGananciasCapitalHistorico),s.escenarios=Fe(e.escenarios).map(({inversiones:u,...d})=>d),s}const ft=e=>Array.isArray(e)?e:[];let Ga=0;function dr(e){return Ga+=1,`${e}_${Ga.toString(36)}`}const ur=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e),pr=e=>typeof e=="number"&&Number.isFinite(e);function mr(e,t){const a={...e};Ga=0;const o=ft(e.transacciones),s=ft(e.puntosControl),n=[...s],i=new Set(s.map(l=>`${l.cuentaId}|${l.fecha}`)),r=(l,u,d,p)=>{if(!ur(u)||!pr(d))return;const v=`${l}|${u}`;i.has(v)||(i.add(v),n.push({_id:dr("pc"),fecha:u,cuentaId:l,saldoCts:Ce(d),...typeof p=="string"&&p?{nota:p}:{}}))};for(const l of ft(e.accounts)){const u=typeof l._id=="string"?l._id:null;if(u)for(const d of ft(l.historicoSaldos))r(u,d.fecha,d.saldo,d.nota)}const c=ft(e.history);if(c.length>0){const l=ft(e.accounts),u=l.find(p=>p.esCuentaPrincipal)||l.find(p=>p.activo)||l[0],d=typeof(u==null?void 0:u._id)=="string"?u._id:"default";for(const p of c){const v=typeof p.cuenta=="string"?p.cuenta:typeof p.cuentaId=="string"?p.cuentaId:d;r(v,p.fecha,p.saldo,p.nota)}}return delete a.history,a.transacciones=o,a.puntosControl=n.sort((l,u)=>String(l.fecha).localeCompare(String(u.fecha))),a}const Va=e=>Array.isArray(e)?e:[],fr=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e),gr=e=>typeof e=="number"&&Number.isFinite(e)&&e>0;let Ua=0;function vr(){return Ua+=1,`tx_hp_${Ua.toString(36)}`}function br(e,t){const a={...e};Ua=0;const o=[...Va(e.transacciones)],s=new Set(o.map(i=>`${i.estimacionId}|${i.fecha}|${i.importeCts}`)),n=Va(e.expenses).map(i=>{const r=Va(i.historialPrecios),c=typeof i._id=="string"?i._id:null,l=typeof i.cuenta=="string"&&i.cuenta?i.cuenta:"default",u=i.tipo==="ingreso"?"ingreso":"gasto",d=Array.isArray(i.tags)?i.tags.filter(g=>typeof g=="string"):[];if(c)for(const g of r){if(!g||!fr(g.fecha)||!gr(g.cuantia))continue;const b=u==="ingreso"?Ce(g.cuantia):-Ce(g.cuantia),y=`${c}|${g.fecha}|${b}`;s.has(y)||(s.add(y),o.push({_id:vr(),fecha:g.fecha,cuentaId:l,importeCts:b,concepto:typeof i.concepto=="string"?i.concepto:"Movimiento",tags:d,estimacionId:c,tipo:u,origen:"importado",nota:typeof g.nota=="string"&&g.nota?g.nota:"Importado del historial de precios"}))}const{historialPrecios:p,...v}=i;return v});return a.expenses=n,a.transacciones=o.sort((i,r)=>String(i.fecha).localeCompare(String(r.fecha))),a}const ws=e=>Array.isArray(e)?e:[],Je=(e,t="")=>typeof e=="string"&&e.trim()?e:t,gt=(e,t=0)=>typeof e=="number"&&Number.isFinite(e)?e:t,hr=e=>typeof e=="string"&&/^\d{4}-\d{2}/.test(e)?e.slice(0,7):null;function yr(e,t){var u;const a={...e};if(Array.isArray(a.planes))return a;const o=ws(a.goals),s=ws(a.accounts),n=s.map(d=>{const p=gt(d.bloqueoMeses,0);return{_id:`veh_${Je(d._id,"x")}`,nombre:Je(d.nombre,"Cuenta"),rentabilidadRealAnual:gt(d.interes,0)/100,liquidez:d.modeloFondo==="pension"?"BLOQUEADA_HASTA_JUBILACION":p>0?"MEDIA":"INMEDIATA",fiscalidadRetirada:gt(d.impuestoRetirada,0)/100,topeAportacionAnual:d.modeloFondo==="pension"?Ce(1500):null,riesgo:d.modeloFondo==="pension"?"MEDIO":"NULO",cuentaId:Je(d._id,""),prestamoId:null,esDeuda:!1,revisarRentabilidad:gt(d.interes,0)>0}}),i=new Map(s.map((d,p)=>[Je(d._id,""),n[p]._id])),r=((u=n[0])==null?void 0:u._id)??"",c=o.map((d,p)=>{const v=Array.isArray(d.cuentaIds)?d.cuentaIds.map(b=>Je(b,"")):[],g=hr(d.targetDate);return{_id:Je(d._id,`obj_mig_${p}`),nombre:Je(d.nombre,`Objetivo ${p+1}`),tipo:"AHORRO_OBJETIVO",importeObjetivo:Ce(gt(d.targetAmount,0)),fechaLimite:g,prioridad:gt(d.prioridad,p+1),modoAsignacion:g?"CUOTA_POR_FECHA":"ABSORBE_TODO",vehiculoId:i.get(v[0])??r,saldoActual:0,estado:d.completado===!0?"COMPLETADO":"PENDIENTE",notas:Je(d.notas,"")}}),l={_id:"plan_base",nombre:"Plan base",fechaInicio:t.hoyISO.slice(0,7),horizonteMeses:480,pctDisfrute:0,notas:o.length>0?"Creado al migrar los objetivos de ahorro anteriores. Revisa los saldos de partida y las rentabilidades reales.":"",activo:!0,perfil:{netoMensual:0,gastosFijosMensuales:0,manual:!1},vehiculos:n,objetivos:c,eventos:[],creadoEn:t.hoyISO};return a.planes=[l],a}function $r(e,t){const a={...e},o=Array.isArray(a.personas)?a.personas:[];return o.some(s=>(s==null?void 0:s._id)===$s)||(a.personas=[xs(),...o]),a}const Rt=e=>Array.isArray(e)?e:[];function na(e){const{escenarioIds:t,...a}=e;return Array.isArray(a.amortizaciones)&&(a.amortizaciones=a.amortizaciones.map(o=>{const{escenarioIds:s,...n}=o;return n})),a}function xr(e){return e._id!=="plan_base"?!0:Array.isArray(e.objetivos)&&e.objetivos.length>0}function Ir(e,t){const a={...e};if(a.escenarios===void 0&&a.planes===void 0&&a.goals===void 0)return a;if(a.loans=Rt(a.loans).map(na),a.expenses=Rt(a.expenses).map(na),a.nominas=Rt(a.nominas).map(na),a.accounts=Rt(a.accounts).map(na),delete a.escenarios,a.config&&typeof a.config=="object"){const{escenarioActivo:s,...n}=a.config;a.config=n}delete a.goals;const o=Rt(a.planes).filter(xr);return o.length>0&&(console.warn(`[migración 010] Se archivan ${o.length} plan(es) del planificador retirado en _migracion010_planesArchivados.`),a._migracion010_planesArchivados=o),delete a.planes,a}const Ss="supuesto-archivado",vt=e=>Array.isArray(e)?e:[],Cs=e=>Array.isArray(e.escenarioIds)&&e.escenarioIds.length>0;function wr(e){return e._id!=="plan_base"?!0:Array.isArray(e.objetivos)&&e.objetivos.length>0}function Sr(e,t){const a={...e};let o=0;const s=[],n=c=>{const{escenarioIds:l,...u}=c;if(!Cs(c))return u;o+=1;const d=Array.isArray(u.tags)?u.tags:[];return{...u,activo:!1,tags:d.includes(Ss)?d:[...d,Ss]}};a.expenses=vt(a.expenses).map(n),a.nominas=vt(a.nominas).map(n),a.accounts=vt(a.accounts).map(c=>{if(c._id==="default"||c.esCuentaPrincipal){const{escenarioIds:l,...u}=c;return u}return n(c)}),a.loans=vt(a.loans).map(c=>{const l=n(c);if(Array.isArray(l.amortizaciones)){const u=[];for(const d of l.amortizaciones){const{escenarioIds:p,...v}=d;Cs(d)?s.push({...v,loanId:String(c._id??""),loanNombre:c.nombre}):u.push(v)}l.amortizaciones=u}return l});const i=[...vt(a._migracion010_planesArchivados),...vt(a.planes).filter(wr)];delete a._migracion010_planesArchivados,delete a.planes,delete a.goals,delete a.escenarios;const r=a.config&&typeof a.config=="object"?{...a.config}:{};if(delete r.escenarioActivo,i.length>0||s.length>0||o>0){const c=r.archivoMigracion011??{},l={planes:[...c.planes??[],...i],amortizaciones:[...c.amortizaciones??[],...s],desactivados:(c.desactivados??0)+o};r.archivoMigracion011=l}return(a.config!==void 0||r.archivoMigracion011)&&(a.config=r),a}const Cr=[{version:5,describe:"Formaliza el esquema; limpia restos de features eliminadas; añade config.features",migrate:lr},{version:6,describe:"Contabilidad real: crea transacciones y puntosControl (importa historicoSaldos y la clave history)",migrate:mr},{version:7,describe:"Retira historialPrecios: cada entrada pasa a ser una transacción real enlazada a su estimación",migrate:br},{version:8,describe:"Gestor de objetivos: absorbe `goals` dentro de un Plan, con un vehículo por cuenta",migrate:yr},{version:9,describe:"Personas: siembra la persona por defecto («Yo») donde ya caía todo implícitamente",migrate:$r},{version:10,describe:"Simplificación: retira escenarios/supuestos, objetivos de ahorro antiguos y el planificador financiero",migrate:Ir},{version:11,describe:"Termina la 010: desactiva lo que solo existía en un supuesto, archiva planes y retira las claves huérfanas",migrate:Sr}],Ms=["history","escenarios","planes","goals"],Mr=["escenarios","planes","goals"];function Es(e,t,a){let o=e;const s=[];for(const n of[...Cr].sort((i,r)=>i.version-r.version))(t??0)>=n.version||(o=n.migrate(o,a),s.push(n.version));return{state:o,applied:s}}const Ae="state_",Lt="state__schemaVersion",bt="financeapp_",Ya="state__modificadoEn",As="financeapp:sin-espacio";function Er(){try{typeof window<"u"&&window.dispatchEvent(new CustomEvent(As))}catch{}}function Ps(e=localStorage,t=bt){const a=o=>`${t}${o}`;return{get(o){try{const s=e.getItem(a(o));return s===null?null:JSON.parse(s)}catch{return null}},set(o,s){try{e.setItem(a(o),JSON.stringify(s)),o!==Ya&&e.setItem(a(Ya),JSON.stringify(Date.now()))}catch(n){console.error("No se pudo guardar en localStorage:",o,n),Er()}},remove(o){try{e.removeItem(a(o))}catch{}},keys(){const o=[];for(let s=0;s<e.length;s++){const n=e.key(s);n!=null&&n.startsWith(t)&&o.push(n.slice(t.length))}return o}}}function Ar(e=localStorage,t=bt){const a=[];for(let s=0;s<e.length;s++){const n=e.key(s);n!=null&&n.startsWith(Ae)&&!n.startsWith(t)&&a.push(n)}const o=[];for(const s of a)try{const n=e.getItem(s);n!==null&&e.getItem(`${t}${s}`)===null&&(e.setItem(`${t}${s}`,n),o.push(s)),e.removeItem(s)}catch{}return o}function Pr({ventanaMs:e=15e3,ahora:t=()=>Date.now()}={}){let a=null;function o(){return a?t()-a.cuando>e?(a=null,null):a:null}return{registrar(s){a={...s,cuando:t()}},pendiente:o,tomar(){const s=o();return a=null,s},limpiar(){a=null}}}const _r={expenses:{articulo:"El",que:"gasto"},accounts:{articulo:"La",que:"cuenta"},loans:{articulo:"El",que:"préstamo"},nominas:{articulo:"La",que:"nómina"},inflacion:{articulo:"El",que:"periodo de inflación"},transacciones:{articulo:"El",que:"movimiento"},puntosControl:{articulo:"El",que:"punto de control"}};function Fr(e,t){const a=_r[e]??{articulo:"El",que:"elemento"},o=t.concepto??t.nombre??t.titulo??(t.year!==void 0?String(t.year):null);return o?`${a.articulo} ${a.que} «${String(o)}»`:`${a.articulo} ${a.que}`}function Dr(e){return se(new Date(e.getFullYear()+1,e.getMonth(),e.getDate()))}function Tr({adapter:e,hoy:t}){const a=t??new Date,o=se(a),s=()=>t?o:oe(),n=Dr(a);let i=Ba(o,n);const r=new Set;let c=[];const l=Pr();function u(T){for(const R of r)R(T)}function d(T){e.set(`${Ae}${T}`,i[T])}function p(){const T={};for(const k of Object.keys(i)){const O=e.get(`${Ae}${k}`);O!==null&&(T[k]=O)}for(const k of Ms){const O=e.get(`${Ae}${k}`);O!==null&&(T[k]=O)}const R=e.get(Lt),{state:L,applied:j}=Es(T,R,{hoyISO:o,finISO:n});if(i=v(L),g(),j.length>0){for(const k of Object.keys(i))d(k);e.set(Lt,Ze);for(const k of Mr)e.remove(`${Ae}${k}`)}return c=j,{applied:j}}function v(T){const R=Ba(o,n),L={...R,...T};for(const k of Object.keys(R))k!=="config"&&(Array.isArray(L[k])||(L[k]=R[k]));const j=T.config&&typeof T.config=="object"?T.config:{};return L.config={...Oa(o,n),...j},L}function g(){if(!Array.isArray(i.accounts)||i.accounts.length===0){i.accounts=[ka(o)],d("accounts");return}const T=i.accounts.filter(R=>R.esCuentaPrincipal);if(T.length===0)i.accounts=i.accounts.map((R,L)=>L===0?{...R,esCuentaPrincipal:!0}:R),d("accounts");else if(T.length>1){let R=!1;i.accounts=i.accounts.map(L=>L.esCuentaPrincipal?R?{...L,esCuentaPrincipal:!1}:(R=!0,L):L),d("accounts")}}let b=null;function y(){const T=s();if(b&&b.origen===i.config&&b.dia===T)return b.config;const R=nr(i.config,T);return b={origen:i.config,dia:T,config:R},R}function f(T){return T==="config"?y():i[T]}function h(T,R){i[T]=T==="config"?ir(y(),R,s()):R,d(T),u(T)}function C(T){h("config",{...y(),...T})}function S(T){return r.add(T),()=>r.delete(T)}function x(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function M(T,R){const L=[...i[T]],j={...R,_id:x()};return L.push(j),h(T,L),j}function E(T,R,L){const j=i[T].map(k=>k._id===R?{...k,...L}:k);h(T,j)}function w(T,R){const L=i[T],j=L.findIndex(k=>k._id===R);j<0||(l.registrar({col:T,item:L[j],indice:j}),h(T,L.filter((k,O)=>O!==j)))}function P(){const T=l.tomar();if(!T)return null;const R=[...i[T.col]];return R.splice(Math.min(T.indice,R.length),0,T.item),h(T.col,R),T}function _(){return l.pendiente()}function A(){const T=i.accounts||[],R=T.find(L=>L.esCuentaPrincipal&&L.activo)||T.find(L=>L.activo);return R?R._id:"default"}function I(T){var R;return((R=i.accounts.find(L=>L._id===T))==null?void 0:R.nombre)??T}function $(){return mt(i.tramosIRPFHistorico,i.config.tramos_irpf)}function z(){return mt(i.tramosGananciasCapitalHistorico,i.config.tramosGananciasCapital)}function D(){return structuredClone(i)}function q(T,R=null){const{state:L,applied:j}=Es(T,R,{hoyISO:o,finISO:n});i=v(L),g();for(const k of Object.keys(i))d(k);e.set(Lt,Ze);for(const k of Object.keys(i))u(k);return{applied:j}}return{load:p,get:f,set:h,patchConfig:C,subscribe:S,addItem:M,updateItem:E,removeItem:w,deshacerBorrado:P,borradoPendiente:_,getPrincipalAccountId:A,accountName:I,resolverTramosIRPF:$,resolverTramosGanancias:z,snapshot:D,replaceAll:q,get schemaVersion(){return Ze},get migrationsApplied(){return[...c]},get today(){return o||oe()}}}function qr(){let e=0,t=null;const a=new Set;function o(s){e+=1,t=s;for(const n of a)try{n(e,s)}catch(i){console.error("[cambios] un suscriptor ha fallado:",i)}return e}return{revision:()=>e,ultimoOrigen:()=>t,marcar:o,suscribir(s){return a.add(s),()=>a.delete(s)},crearMarca(s){let n=e;return{nombre:s,pendiente:()=>e>n,alDia:i=>{n=Math.max(n,i??e)},vista:()=>n}}}}const et=Object.keys(Ba("1970-01-01","1970-01-01"));function _s(e){const t={};for(const a of et){const o=e.get(`${Ae}${a}`);o!=null&&(t[a]=o)}return t}function zr(e,t){const a=[];for(const o of et){const s=t[o];s!=null&&(e(`${Ae}${o}`,s),a.push(o))}return a}function jr(e){return et.filter(t=>e[t]===void 0||e[t]===null)}function Nr(e){var i;const t=r=>{const c=e[r];return Array.isArray(c)?c:[]};if(!et.filter(r=>r!=="config"&&r!=="accounts"&&r!=="personas").every(r=>t(r).length===0))return!1;const o=t("personas");return o.length===0||o.length===1&&((i=o[0])==null?void 0:i._id)==="default"?t("accounts").every(r=>r._id==="default"&&!(typeof r.saldoInicial=="number"&&r.saldoInicial!==0)&&!(Array.isArray(r.historicoSaldos)&&r.historicoSaldos.length>0)):!1}const Fs="_schemaVersion";function Rr(e,t){const a=e[Fs];if(typeof a=="number"&&Number.isFinite(a))return Math.min(a,t);const o=r=>Array.isArray(e[r])?e[r]:[],s=e.config&&typeof e.config=="object"?e.config:null;if(s&&s.features===void 0)return 4;if(e.transacciones===void 0&&e.expenses!==void 0)return 5;if(o("expenses").some(r=>Array.isArray(r.historialPrecios)&&r.historialPrecios.length>0))return 6;if(e.personas===void 0&&e.expenses!==void 0)return 8;const n=r=>r.some(c=>Array.isArray(c.escenarioIds)&&c.escenarioIds.length>0);return e.escenarios!==void 0||e.planes!==void 0||e.goals!==void 0||n(o("expenses"))||n(o("loans"))||n(o("nominas"))||n(o("accounts"))||o("loans").some(r=>n(Array.isArray(r.amortizaciones)?r.amortizaciones:[]))?Math.min(10,t):t}const Ds=`${bt}meta_proyectos`,Ts=`${bt}meta_proyectoActivo`,tt="default",Lr="Mis finanzas";function Wa(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function ht(e){return e===tt?bt:`${bt}p_${e}_`}function qs(){return[...et.map(e=>`${Ae}${e}`),Lt,Ya]}function kr(e=localStorage){function t(){try{const d=e.getItem(Ds);if(!d)return[];const p=JSON.parse(d);return Array.isArray(p)?p:[]}catch{return[]}}function a(d){e.setItem(Ds,JSON.stringify(d))}function o(){const d=t();if(d.some(g=>g._id===tt))return d;const p=Date.now(),v=[{_id:tt,nombre:Lr,creadoEn:p,actualizadoEn:p},...d];return a(v),v}function s(){try{const d=e.getItem(Ts);if(!d)return tt;const p=JSON.parse(d);return typeof p=="string"&&p?p:tt}catch{return tt}}function n(d){e.setItem(Ts,JSON.stringify(d))}function i(d){const p=d.trim()||"Proyecto sin nombre",v=Date.now(),g={_id:Wa(),nombre:p,creadoEn:v,actualizadoEn:v};return a([...o(),g]),g}function r(d,p){const v=p.trim();v&&a(o().map(g=>g._id===d?{...g,nombre:v,actualizadoEn:Date.now()}:g))}function c(d,p){const v=o().find(f=>f._id===d);if(!v)throw new Error("Proyecto no encontrado.");const g=ht(d),b={_id:Wa(),nombre:(p==null?void 0:p.trim())||`${v.nombre} (copia)`,creadoEn:Date.now(),actualizadoEn:Date.now()},y=ht(b._id);for(const f of qs()){const h=e.getItem(`${g}${f}`);h!==null&&e.setItem(`${y}${f}`,h)}return a([...o(),b]),b}function l(d){if(d===tt)throw new Error("No se puede eliminar el proyecto original.");if(d===s())throw new Error("No se puede eliminar el proyecto activo. Cambia a otro primero.");const p=o();if(!p.some(g=>g._id===d))return;const v=ht(d);for(const g of qs())e.removeItem(`${v}${g}`);a(p.filter(g=>g._id!==d))}function u(d){const p=new Map(o().map(g=>[g._id,g]));for(const g of d){if(!g||typeof g._id!="string")continue;const b=p.get(g._id);(!b||(g.actualizadoEn??0)>b.actualizadoEn)&&p.set(g._id,g)}const v=[...p.values()];return a(v),v}return{listar:o,activo:s,establecerActivo:n,crear:i,renombrar:r,duplicar:c,eliminar:l,fusionarRemotos:u}}function Or(e,t,a){const o=Ps(e,ht(t)),s={};for(const n of a){const i=o.get(`${Ae}${n}`);s[n]=Array.isArray(i)?i:[]}return s}function Br(e){const t=new Map;for(const s of Object.values(e))for(const n of s){const i=n==null?void 0:n._id;typeof i=="string"&&!t.has(i)&&t.set(i,Wa())}function a(s){if(typeof s=="string")return t.get(s)??s;if(Array.isArray(s))return s.map(a);if(s&&typeof s=="object"){const n={};for(const[i,r]of Object.entries(s))n[i]=a(r);return n}return s}const o={};for(const[s,n]of Object.entries(e))o[s]=n.map(a);return o}const Ie={nucleo:"Esenciales",dinero:"Mi dinero",planificacion:"Planificación",analisis:"Análisis del dashboard",datos:"Datos y sincronización"},Qe=[{id:"dashboard",nombre:"Dashboard",descripcion:"Saldo actual, extracto proyectado y evolución. No se puede desactivar.",grupo:Ie.nucleo,porDefecto:!0,nucleo:!0},{id:"expenses",nombre:"Gastos e ingresos",descripcion:"Estimaciones recurrentes y extraordinarias, transferencias entre cuentas y etiquetas.",grupo:Ie.dinero,porDefecto:!0},{id:"loans",nombre:"Préstamos",descripcion:"Tablas de amortización, TAE y amortizaciones anticipadas.",grupo:Ie.dinero,porDefecto:!0},{id:"nominas",nombre:"Nóminas",descripcion:"Salarios con IRPF por tramos, pagas extra y retribución flexible.",grupo:Ie.dinero,porDefecto:!0},{id:"accounts",nombre:"Cuentas y contabilidad",descripcion:"Cuentas, fondos de inversión, planes de pensiones, puntos de control de saldo, registro de movimientos reales, importación de extractos y análisis de precisión de las estimaciones.",grupo:Ie.dinero,porDefecto:!0},{id:"margenes",nombre:"Márgenes de seguridad",descripcion:"Umbrales mínimos de saldo por cuenta, con avisos al cruzarlos.",grupo:Ie.planificacion,porDefecto:!1},{id:"resumen-ejecutivo",nombre:"Resumen ejecutivo",descripcion:"Titulares del periodo: ingresos, gastos, ahorro y saldo final estimado.",grupo:Ie.analisis,porDefecto:!0},{id:"velas-saldo",nombre:"Velas del saldo",descripcion:"Apertura, cierre, máximo y mínimo del saldo por mes o por año.",grupo:Ie.analisis,porDefecto:!0},{id:"graficos-etiquetas",nombre:"Gráficos por etiqueta",descripcion:"Reparto y media mensual del gasto por etiqueta, con grupos de etiquetas.",grupo:Ie.analisis,porDefecto:!0},{id:"puntos-criticos",nombre:"Puntos críticos",descripcion:"Avisos de saldo negativo o por debajo del colchón en la proyección.",grupo:Ie.analisis,porDefecto:!0},{id:"precision-estimaciones",nombre:"Precisión de estimaciones",descripcion:"Acierto de cada estimación frente al gasto real, con ajuste sugerido.",grupo:Ie.analisis,porDefecto:!0,dependencias:["accounts","expenses"]},{id:"sync-nube",nombre:"Sincronización en la nube",descripcion:"Copia cifrada en Firebase o Dropbox, además del almacenamiento local.",grupo:Ie.datos,porDefecto:!0},{id:"autoguardado",nombre:"Autoguardado",descripcion:"Sube una copia a la nube cada cierto intervalo automáticamente.",grupo:Ie.datos,porDefecto:!1,dependencias:["sync-nube"]}],Hr=new Map(Qe.map(e=>[e.id,e]));function kt(e){return Hr.get(e)}function zs(e){return Qe.filter(t=>(t.dependencias||[]).includes(e))}function Ka(){const e={};for(const t of Qe)e[t.id]=t.porDefecto;return e}function js(){const e=[],t=new Map;for(const a of Qe)t.has(a.grupo)||(t.set(a.grupo,[]),e.push(a.grupo)),t.get(a.grupo).push(a);return e.map(a=>({grupo:a,features:t.get(a)}))}function Gr(e){function t(){return{...Ka(),...e.get("config").features||{}}}function a(d){e.patchConfig({features:d})}function o(d,p=t(),v=new Set){const g=kt(d);if(!g)return!1;if(g.nucleo)return!0;if(p[d]===!1)return!1;if(v.has(d))return!0;v.add(d);for(const b of g.dependencias||[])if(!o(b,p,v))return!1;return!0}function s(d,p=t()){const v=kt(d);return v?(v.dependencias||[]).filter(g=>!o(g,p)):[]}function n(d,p){var C;const v=kt(d);if(!v)return{cambiadas:[]};if(v.nucleo)return{cambiadas:[],motivo:"nucleo-inmutable"};const g=t(),b=new Map(Qe.map(S=>[S.id,o(S.id,g)])),y={...g,[d]:p};let f;if(p){const S=[...v.dependencias||[]];for(;S.length;){const x=S.pop();y[x]===!1&&(y[x]=!0,f="dependencias-activadas"),S.push(...((C=kt(x))==null?void 0:C.dependencias)||[])}}else{const S=zs(d).map(x=>x.id);for(;S.length;){const x=S.pop();y[x]!==!1&&(y[x]=!1,f="cascada-apagado"),S.push(...zs(x).map(M=>M.id))}}return a(y),{cambiadas:Qe.filter(S=>o(S.id,y)!==b.get(S.id)).map(S=>S.id),motivo:f}}function i(){const d=t();return Qe.map(p=>{const v=s(p.id,d);return{...p,activa:o(p.id,d),...v.length>0&&d[p.id]!==!1?{bloqueadaPor:v}:{}}})}function r(){const d=t();return js().map(({grupo:p,features:v})=>({grupo:p,features:v.map(g=>{const b=s(g.id,d);return{...g,activa:o(g.id,d),...b.length>0&&d[g.id]!==!1?{bloqueadaPor:b}:{}}})}))}function c(){a(Ka())}function l(d){return{_app:"financeapp",_tipo:"feature-profile",_v:1,...d?{nombre:d}:{},features:t()}}function u(d){const p=d,v=p&&typeof p=="object"&&p.features&&typeof p.features=="object"?p.features:null;if(!v)throw new Error('El perfil no tiene una sección "features" válida');const g=Ka(),b=[],y=[];for(const[f,h]of Object.entries(v)){if(!kt(f)){y.push(f);continue}if(typeof h!="boolean"){y.push(f);continue}g[f]=h,b.push(f)}return a(g),{aplicadas:b,ignoradas:y}}return{isEnabled:d=>o(d),setEnabled:n,estado:i,estadoPorGrupo:r,reset:c,exportProfile:l,importProfile:u,bloqueadaPor:d=>s(d)}}const Ot=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function yt(e,t,a="ok"){if(e.notify)return e.notify(t,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(t,a);console.info("[FinanceApp]",t)}function Vr(e){var s,n;const a=(((s=e.bloqueadaPor)==null?void 0:s.length)??0)>0?`<div style="font-size:11px;color:var(--yellow);margin-top:3px">Requiere: ${(n=e.bloqueadaPor)==null?void 0:n.map(Ot).join(", ")}</div>`:"",o=e.nucleo?'<span style="font-size:10px;color:var(--text3);border:1px solid var(--border2);border-radius:3px;padding:1px 5px;margin-left:6px">siempre activa</span>':"";return`
    <div style="display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-bottom:1px solid var(--border)">
      <label class="toggle" style="margin-top:2px">
        <input type="checkbox" data-feature-toggle="${Ot(e.id)}" ${e.activa?"checked":""} ${e.nucleo?"disabled":""}/>
        <span class="toggle-slider"></span>
      </label>
      <div style="flex:1;min-width:0">
        <div style="font-size:13px;color:var(--text);font-weight:500">${Ot(e.nombre)}${o}</div>
        <div style="font-size:12px;color:var(--text2);line-height:1.5;margin-top:2px">${Ot(e.descripcion)}</div>
        ${a}
      </div>
    </div>`}function Ur(e){return`
    <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:16px">
      Activa solo lo que uses. Se guarda con tus datos, así que se mantiene entre
      sesiones y viaja en las copias de seguridad. Al desactivar algo se apaga
      también lo que dependa de ello.
    </div>
    <div style="max-height:min(58vh,520px);overflow-y:auto;padding-right:4px">${e.estadoPorGrupo().map(({grupo:o,features:s})=>`
      <div style="margin-bottom:18px">
        <div class="card-title" style="margin-bottom:6px">${Ot(o)}</div>
        ${s.map(Vr).join("")}
      </div>`).join("")}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid var(--border2)">
      <button class="btn-secondary" data-feature-action="export">Guardar perfil</button>
      <button class="btn-secondary" data-feature-action="import">Cargar perfil</button>
      <button class="btn-secondary" data-feature-action="reset" style="margin-left:auto">Restablecer</button>
    </div>
    <input type="file" data-feature-file accept=".json" style="display:none"/>`}function Yr(e){var s;const t=e.getElementById("modal-overlay"),a=e.getElementById("modal-content");if(t&&a)return{overlay:t,content:a,cerrar:()=>t.classList.add("hidden")};let o=e.getElementById("fa-features-overlay");return o||(o=e.createElement("div"),o.id="fa-features-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-feature-close>×</button><div id="fa-features-content"></div></div>',e.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-feature-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:e.getElementById("fa-features-content"),cerrar:()=>o==null?void 0:o.classList.add("hidden")}}function Wr(e){const t=e.document??document,{flags:a}=e;function o(i){i.innerHTML=`<div class="modal-title">Funcionalidades</div>${Ur(a)}`,s(i)}function s(i){var c,l,u;i.querySelectorAll("[data-feature-toggle]").forEach(d=>{d.addEventListener("change",()=>{var g;const p=d.dataset.featureToggle,v=a.setEnabled(p,d.checked);v.motivo==="dependencias-activadas"&&yt(e,"Se han activado también las funcionalidades necesarias"),v.motivo==="cascada-apagado"&&yt(e,"Se han desactivado las funcionalidades que dependían de esta","warn"),(g=e.onChange)==null||g.call(e,v.cambiadas),o(i)})});const r=i.querySelector("[data-feature-file]");(c=i.querySelector('[data-feature-action="export"]'))==null||c.addEventListener("click",()=>{const d=a.exportProfile(),p=new Blob([JSON.stringify(d,null,2)],{type:"application/json"}),v=URL.createObjectURL(p),g=t.createElement("a");g.href=v,g.download=`financeapp-funcionalidades-${oe()}.json`,g.click(),URL.revokeObjectURL(v),yt(e,"Perfil de funcionalidades guardado")}),(l=i.querySelector('[data-feature-action="import"]'))==null||l.addEventListener("click",()=>r==null?void 0:r.click()),r==null||r.addEventListener("change",async()=>{var p,v;const d=(p=r.files)==null?void 0:p[0];if(d)try{const{aplicadas:g,ignoradas:b}=a.importProfile(JSON.parse(await d.text()));yt(e,b.length>0?`Perfil cargado (${g.length} aplicadas, ${b.length} ignoradas por ser de otra versión)`:`Perfil cargado (${g.length} funcionalidades)`),(v=e.onChange)==null||v.call(e,g),o(i)}catch(g){yt(e,"No se pudo cargar el perfil: "+g.message,"err")}finally{r.value=""}}),(u=i.querySelector('[data-feature-action="reset"]'))==null||u.addEventListener("click",()=>{var d;a.reset(),yt(e,"Funcionalidades restablecidas"),(d=e.onChange)==null||d.call(e,[]),o(i)})}function n(){const i=Yr(t);o(i.content),i.overlay.classList.remove("hidden")}return{open:n,renderInto:o}}const De=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Kr={loans:"Préstamos",expenses:"Gastos e ingresos",accounts:"Cuentas",nominas:"Nóminas",transacciones:"Contabilidad",puntosControl:"Puntos de control",inflacion:"Inflación",tramosIRPFHistorico:"Tramos IRPF históricos",tramosGananciasCapitalHistorico:"Tramos de ganancias históricos",personas:"Personas"};function Ns(e){return Kr[e]??e}function Re(e,t,a="ok"){if(e.notify)return e.notify(t,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(t,a);console.info("[FinanceApp]",t)}function Rs(e,t){if(e.confirmar)return e.confirmar(t);const a=globalThis.UI;return a!=null&&a.confirm?a.confirm(t):typeof confirm=="function"?confirm(t):!0}function Jr(e){if(e.recargarPagina)return e.recargarPagina();location.reload()}function Qr(){var t,a,o,s;const e=globalThis;(a=(t=e.State)==null?void 0:t.load)==null||a.call(t),(s=(o=e.Router)==null?void 0:o.rerender)==null||s.call(o)}function Xr(e){var s;const t=e.getElementById("modal-overlay"),a=e.getElementById("modal-content");if(t&&a)return{overlay:t,content:a};let o=e.getElementById("fa-proyectos-overlay");return o||(o=e.createElement("div"),o.id="fa-proyectos-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-proyectos-close>×</button><div id="fa-proyectos-content"></div></div>',e.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-proyectos-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:e.getElementById("fa-proyectos-content")}}function Zr(e,t){const a=e._id===t,o=e._id==="default";return`
    <div class="dm-section" data-proyecto-fila="${De(e._id)}" style="padding:12px 15px">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <div style="flex:1;min-width:0;font-weight:600;font-size:13px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          ${De(e.nombre)}
        </div>
        ${a?'<span class="dm-badge dm-badge--local">Activo</span>':""}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
        ${a?"":`<button class="btn-primary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="cambiar" data-proyecto-id="${De(e._id)}">Cambiar a este</button>`}
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="renombrar" data-proyecto-id="${De(e._id)}">Renombrar</button>
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="duplicar" data-proyecto-id="${De(e._id)}">Duplicar</button>
        ${o||a?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px;color:var(--red)" data-proyecto-accion="eliminar" data-proyecto-id="${De(e._id)}">Eliminar</button>`}
      </div>
    </div>`}function ec(e,t,a){const o=e.filter(i=>i._id!==t);if(o.length===0)return"";const s=o.map(i=>`<option value="${De(i._id)}">${De(i.nombre)}</option>`).join(""),n=a.map(i=>`
      <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text2);padding:4px 0">
        <input type="checkbox" data-proyecto-import-col="${De(i)}"/> ${De(Ns(i))}
      </label>`).join("");return`
    <div class="dm-section">
      <div class="dm-section-head"><span class="dm-badge dm-badge--local">Importar de otro proyecto</span></div>
      <div style="font-size:11px;color:var(--text3);line-height:1.5;margin-bottom:10px">
        Trae colecciones de otro proyecto al activo, con ids nuevos — se añaden a
        lo que ya hay, no lo sustituyen. Si importas gastos o préstamos que
        dependen de una cuenta, importa también esa cuenta para que la
        referencia no se quede suelta.
      </div>
      <label class="form-label" style="font-size:11px">Desde</label>
      <select id="proyecto-import-origen" class="auth-input" style="margin:4px 0 10px">${s}</select>
      <div style="max-height:180px;overflow-y:auto;border:1px solid var(--hairline-soft);border-radius:8px;padding:6px 10px;margin-bottom:10px">
        ${n}
      </div>
      <button class="btn-primary dm-btn" style="width:auto;padding:8px 14px" id="proyecto-import-btn">Importar</button>
    </div>`}function tc(){return`
    <div class="dm-section">
      <div class="dm-section-head"><span class="dm-badge dm-badge--local">Nuevo proyecto</span></div>
      <div style="display:flex;gap:8px">
        <input type="text" id="proyecto-nuevo-nombre" class="auth-input" placeholder="Nombre del proyecto" style="flex:1"/>
        <button class="btn-primary dm-btn" style="width:auto;padding:8px 14px" id="proyecto-nuevo-btn">Crear</button>
      </div>
    </div>`}function ac(e){const t=e.document??document,{proyectos:a}=e;function o(){const r=a.listar(),c=a.activo()._id;return`
      <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:14px">
        Cada proyecto es una instancia separada: sus propias cuentas, gastos,
        préstamos, todo. Cambiar de proyecto recarga la página.
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;max-height:min(46vh,420px);overflow-y:auto;padding-right:2px;margin-bottom:14px">
        ${r.map(l=>Zr(l,c)).join("")}
      </div>
      ${tc()}
      ${ec(r,c,a.colecciones)}`}function s(r){r.innerHTML=`<div class="modal-title">Proyectos</div>${o()}`,n(r)}function n(r){var c,l;r.querySelectorAll("[data-proyecto-accion]").forEach(u=>{u.addEventListener("click",()=>{const d=u.dataset.proyectoId,p=u.dataset.proyectoAccion,v=a.listar().find(g=>g._id===d);if(v){if(p==="cambiar"){if(!Rs(e,`¿Cambiar a "${v.nombre}"? Se recargará la página.`))return;a.cambiarA(d),Jr(e);return}if(p==="renombrar"){const g=typeof prompt=="function"?prompt("Nuevo nombre",v.nombre):null;if(!g||!g.trim())return;a.renombrar(d,g.trim()),Re(e,"Proyecto renombrado"),s(r);return}if(p==="duplicar"){const g=`${v.nombre} (copia)`,b=typeof prompt=="function"?prompt("Nombre de la copia",g):g;if(b===null)return;const y=a.duplicar(d,b.trim()||g);Re(e,`"${y.nombre}" creado como copia de "${v.nombre}" ✓`),s(r);return}if(p==="eliminar"){if(!Rs(e,`¿Eliminar "${v.nombre}"? Se borran todos sus datos y no se puede deshacer.`))return;try{a.eliminar(d),Re(e,`"${v.nombre}" eliminado`),s(r)}catch(g){Re(e,g.message,"err")}}}})}),(c=r.querySelector("#proyecto-nuevo-btn"))==null||c.addEventListener("click",()=>{const u=r.querySelector("#proyecto-nuevo-nombre"),d=u==null?void 0:u.value.trim();if(!d){Re(e,"Ponle un nombre al proyecto","warn");return}const p=a.crear(d);Re(e,`"${p.nombre}" creado ✓`),s(r)}),(l=r.querySelector("#proyecto-import-btn"))==null||l.addEventListener("click",()=>{var v;const u=(v=r.querySelector("#proyecto-import-origen"))==null?void 0:v.value;if(!u)return;const d=[...r.querySelectorAll("[data-proyecto-import-col]:checked")].map(g=>g.dataset.proyectoImportCol);if(d.length===0){Re(e,"Elige al menos una colección para importar","warn");return}const{importadas:p}=a.importarDesde(u,d);if(p.length===0){Re(e,"El proyecto de origen no tenía nada en esas colecciones","warn");return}Re(e,`Importado: ${p.map(Ns).join(", ")} ✓`),Qr(),s(r)})}function i(){const r=Xr(t);s(r.content),r.overlay.classList.remove("hidden")}return{open:i,renderInto:s}}const ia=["#2ee6a8","#6366f1","#f59e0b","#ef4444","#8b5cf6","#06b6d4","#f97316","#ec4899"],at=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function $t(e,t,a="ok"){if(e.notify)return e.notify(t,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(t,a);console.info("[FinanceApp]",t)}function oc(e,t){if(e.confirmar)return e.confirmar(t);const a=globalThis.UI;return a!=null&&a.confirm?a.confirm(t):typeof confirm=="function"?confirm(t):!0}function sc(e){var s;const t=e.getElementById("modal-overlay"),a=e.getElementById("modal-content");if(t&&a)return{overlay:t,content:a};let o=e.getElementById("fa-personas-overlay");return o||(o=e.createElement("div"),o.id="fa-personas-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-personas-close>×</button><div id="fa-personas-content"></div></div>',e.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-personas-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:e.getElementById("fa-personas-content")}}function nc(e){const t=e.color||ia[0];return`
    <div class="dm-section" data-persona-fila="${at(e._id)}" style="padding:12px 15px;${e.activo?"":"opacity:.55"}">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span style="width:12px;height:12px;border-radius:50%;background:${at(t)};flex:none"></span>
        <div style="flex:1;min-width:0;font-weight:600;font-size:13px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          ${at(e.nombre)}
        </div>
        ${e.esPorDefecto?'<span class="dm-badge dm-badge--local">Por defecto</span>':""}
        ${e.activo?"":'<span class="dm-badge">Inactiva</span>'}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="renombrar" data-persona-id="${at(e._id)}">Renombrar</button>
        ${e.esPorDefecto?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="defecto" data-persona-id="${at(e._id)}">Hacer por defecto</button>`}
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="activo" data-persona-id="${at(e._id)}">${e.activo?"Desactivar":"Activar"}</button>
        ${e.esPorDefecto?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px;color:var(--red)" data-persona-accion="eliminar" data-persona-id="${at(e._id)}">Eliminar</button>`}
      </div>
    </div>`}function ic(){return`
    <div class="dm-section">
      <div class="dm-section-head"><span class="dm-badge dm-badge--local">Nueva persona</span></div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <input type="text" id="persona-nuevo-nombre" class="auth-input" placeholder="Nombre" style="flex:1;min-width:120px"/>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${ia.map((e,t)=>`<div data-persona-color="${e}" style="width:22px;height:22px;border-radius:50%;background:${e};cursor:pointer;
                border:2px solid ${t===0?"white":"transparent"}"></div>`).join("")}
        </div>
        <input type="hidden" id="persona-nuevo-color" value="${ia[0]}"/>
        <button class="btn-primary dm-btn" style="width:auto;padding:8px 14px" id="persona-nuevo-btn">Crear</button>
      </div>
    </div>`}function rc(e){const t=e.document??document,{store:a}=e;function o(){return`
      <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:14px">
        Un gasto, una nómina o un préstamo sin reparto es siempre 100% de la
        persona por defecto. Añade más personas solo si quieres repartir algo
        entre varias.
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;max-height:min(46vh,420px);overflow-y:auto;padding-right:2px;margin-bottom:14px">
        ${a.get("personas").map(nc).join("")}
      </div>
      ${ic()}`}function s(c){c.innerHTML=`<div class="modal-title">Personas</div>${o()}`,i(c)}function n(){var c;(c=e.onDatosCambiados)==null||c.call(e)}function i(c){var u;c.querySelectorAll("[data-persona-accion]").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.personaId,v=d.dataset.personaAccion,g=a.get("personas"),b=g.find(y=>y._id===p);if(b){if(v==="renombrar"){const y=typeof prompt=="function"?prompt("Nuevo nombre",b.nombre):null;if(!y||!y.trim())return;a.updateItem("personas",p,{nombre:y.trim()}),$t(e,"Persona renombrada"),n(),s(c);return}if(v==="defecto"){a.set("personas",g.map(y=>({...y,esPorDefecto:y._id===p}))),$t(e,`"${b.nombre}" es ahora la persona por defecto`),n(),s(c);return}if(v==="activo"){a.updateItem("personas",p,{activo:!b.activo}),n(),s(c);return}if(v==="eliminar"){if(g.length<=1){$t(e,"No se puede eliminar la única persona del proyecto.","err");return}if(!oc(e,`¿Eliminar "${b.nombre}"? Lo que tuviera repartido con ella queda sin esa referencia.`))return;a.removeItem("personas",p),$t(e,`"${b.nombre}" eliminada`),n(),s(c)}}})});const l=c.querySelector("#persona-nuevo-color");c.querySelectorAll("[data-persona-color]").forEach(d=>{d.addEventListener("click",()=>{const p=d.getAttribute("data-persona-color");l&&(l.value=p),c.querySelectorAll("[data-persona-color]").forEach(v=>{v.style.border=v.getAttribute("data-persona-color")===p?"2px solid white":"2px solid transparent"})})}),(u=c.querySelector("#persona-nuevo-btn"))==null||u.addEventListener("click",()=>{const d=c.querySelector("#persona-nuevo-nombre"),p=d==null?void 0:d.value.trim();if(!p){$t(e,"Ponle un nombre a la persona","warn");return}const v=(l==null?void 0:l.value)||ia[0],g=a.addItem("personas",{nombre:p,color:v,esPorDefecto:!1,activo:!0});$t(e,`"${g.nombre}" creada ✓`),n(),s(c)})}function r(){const c=sc(t);s(c.content),c.overlay.classList.remove("hidden")}return{open:r,renderInto:s}}const Ls={expenses:"expenses",loans:"loans",nominas:"nominas",accounts:"accounts",margenes:"margenes"};function ks(e,t){e.querySelectorAll("[data-feature]").forEach(a=>{const o=a.dataset.feature;if(!o)return;const s=t(o);a.style.display=s?"":"none",s?(a.removeAttribute("aria-hidden"),"disabled"in a&&(a.disabled=!1)):(a.setAttribute("aria-hidden","true"),"disabled"in a&&(a.disabled=!0))})}function cc({flags:e,document:t=document,router:a,rutasExtra:o}){function s(){const r=t.querySelector(".nav-btn.active[data-view]");return(r==null?void 0:r.dataset.view)??null}function n(){let r=!1;const c=Object.entries((o==null?void 0:o())??{}).map(([l,u])=>[u,l]);for(const[l,u]of[...Object.entries(Ls),...c]){const d=e.isEnabled(l),p=t.querySelector(`.nav-btn[data-view="${u}"]`);p&&(p.style.display=d?"":"none"),!d&&s()===u&&(r=!0)}if(t.querySelectorAll(".nav-section").forEach(l=>{const u=[...l.querySelectorAll(".nav-btn[data-view]")];if(u.length===0)return;const d=u.some(p=>p.style.display!=="none");l.style.display=d?"":"none"}),ks(t,l=>e.isEnabled(l)),r){const l=a??globalThis.Router;l==null||l.navigate("dashboard")}}function i(r=t.body){if(typeof MutationObserver>"u")return()=>{};let c=!1;const l=new MutationObserver(()=>{if(!c){c=!0;try{ks(t,u=>e.isEnabled(u))}finally{c=!1}}});return l.observe(r,{childList:!0,subtree:!0}),()=>l.disconnect()}return{apply:n,observar:i,vistaPara:r=>Ls[r]}}const lc="toast toast-deshacer";function dc(e){const{store:t,rerender:a,duracionMs:o=12e3}=e,s=e.contenedor??(()=>document.getElementById("toast-container"));let n=null,i=null,r=null;function c(){i&&clearTimeout(i),i=null,n==null||n.remove(),n=null}function l(d){const p=s();if(!p)return;c();const v=document.createElement("div");v.className=lc,v.style.display="flex",v.style.alignItems="center",v.style.gap="12px";const g=document.createElement("span");g.textContent=`${Fr(d.col,d.item)} se ha eliminado.`,g.style.flex="1";const b=document.createElement("button");b.type="button",b.className="btn-secondary btn-sm",b.textContent="Deshacer",b.style.flexShrink="0",b.addEventListener("click",()=>{const y=t.deshacerBorrado();if(c(),!y)return;const f=s();if(f){const h=document.createElement("div");h.className="toast toast-ok",h.textContent="Deshecho.",f.appendChild(h),setTimeout(()=>h.remove(),2500)}a==null||a()}),v.appendChild(g),v.appendChild(b),p.appendChild(v),n=v,i=setTimeout(c,o)}const u=t.subscribe(()=>{const d=t.borradoPendiente();if(!d){r=null,c();return}d!==r&&(r=d,l(d))});return()=>{u(),c()}}function ra(e){return String(e??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}function Os(e,t){const a=ra(e),o=ra(t);if(!o)return-1;const s=a.indexOf(o);return s<0?-1:s===0?0:/[\s\-/_(«"']/.test(a[s-1])?1:2}const Bt=e=>{const t=Number(e);return Number.isFinite(t)?`${t.toLocaleString("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2})} €`:""};function uc(e){const t=[],a=o=>{var s,n;return((n=(s=e.accounts)==null?void 0:s.find(i=>i._id===o))==null?void 0:n.nombre)??""};for(const o of e.expenses??[]){const s=o.tipo==="ingreso";t.push({tipo:s?"ingreso":"gasto",etiqueta:s?"Ingreso":"Gasto",id:o._id,titulo:o.concepto,detalle:[Bt(o.cuantia),a(o.cuenta)].filter(Boolean).join(" · "),ruta:"expenses",extra:[...o.tags??[],a(o.cuenta)].join(" ")})}for(const o of e.accounts??[])t.push({tipo:"cuenta",etiqueta:"Cuenta",id:o._id,titulo:o.nombre,detalle:Bt(o.saldoInicial),ruta:"accounts"});for(const o of e.loans??[])t.push({tipo:"prestamo",etiqueta:"Préstamo",id:o._id,titulo:o.nombre,detalle:Bt(o.capital),ruta:"loans",extra:[...o.tags??[],a(o.cuenta)].join(" ")});for(const o of e.nominas??[])t.push({tipo:"nomina",etiqueta:"Nómina",id:o._id,titulo:o.nombre,detalle:`${Bt(o.bruto)} brutos`,ruta:"nominas"});for(const o of e.transacciones??[])t.push({tipo:"movimiento",etiqueta:"Movimiento",id:o._id,titulo:o.concepto,detalle:[o.fecha,Bt(o.importeCts/100),a(o.cuentaId)].filter(Boolean).join(" · "),ruta:"accounts",extra:(o.tags??[]).join(" ")});return t}function pc(e,t,a={}){const{maximo:o=12,rutasDisponibles:s=null}=a,n=ra(t);if(n.length<2)return[];const i=c=>s===null||s.includes(c),r=[];for(const c of uc(e)){if(!i(c.ruta))continue;const l=Os(c.titulo,n),u=l>=0?-1:Math.min(Os(c.extra??"",n),2);if(l<0&&u<0)continue;const d=l>=0?l:3;r.push({tipo:c.tipo,etiqueta:c.etiqueta,id:c.id,titulo:c.titulo,detalle:c.detalle,ruta:c.ruta,peso:d*1e3+Math.min(999,ra(c.titulo).length)})}return r.sort((c,l)=>c.peso-l.peso||c.titulo.localeCompare(l.titulo,"es")),r.slice(0,o)}const mc="buscador-overlay",Bs="btn-buscador";function fc(e){const t=e.doc??document,a=e.rutasDisponibles??(()=>null);let o=null,s=null,n=null,i=[],r=0;function c(){const S=t.createElement("div");S.id=mc,S.className="modal-overlay",S.style.alignItems="flex-start",S.style.paddingTop="10vh";const x=t.createElement("div");x.className="modal-box",x.style.maxWidth="560px",x.style.padding="14px";const M=t.createElement("input");M.type="search",M.className="form-input",M.placeholder="Buscar gastos, cuentas, préstamos, movimientos…",M.setAttribute("aria-label","Buscar en toda la aplicación"),M.autocomplete="off";const E=t.createElement("div");return E.style.marginTop="10px",E.style.maxHeight="52vh",E.style.overflowY="auto",x.appendChild(M),x.appendChild(E),S.appendChild(x),t.body.appendChild(S),S.addEventListener("click",w=>{w.target===S&&b()}),M.addEventListener("input",()=>{r=0,u()}),M.addEventListener("keydown",v),o=S,s=M,n=E,S}function l(){if(n){if(n.textContent="",i.length===0){const S=t.createElement("div");S.style.padding="14px 4px",S.style.fontSize="13px",S.style.color="var(--text3)";const x=(s==null?void 0:s.value.trim())??"";S.textContent=x.length<2?"Escribe al menos dos letras.":"Nada que se parezca a eso.",n.appendChild(S);return}i.forEach((S,x)=>{const M=t.createElement("button");M.type="button",M.className="buscador-fila",M.dataset.indice=String(x),x===r&&M.classList.add("activa");const E=t.createElement("div");E.style.minWidth="0";const w=t.createElement("div");w.textContent=S.titulo,w.style.fontSize="13px",w.style.overflow="hidden",w.style.textOverflow="ellipsis",w.style.whiteSpace="nowrap";const P=t.createElement("div");P.textContent=S.detalle,P.style.fontSize="11px",P.style.color="var(--text3)",P.style.overflow="hidden",P.style.textOverflow="ellipsis",P.style.whiteSpace="nowrap",E.appendChild(w),S.detalle&&E.appendChild(P);const _=t.createElement("span");_.className="tag",_.textContent=S.etiqueta,_.style.flexShrink="0",M.appendChild(E),M.appendChild(_),M.addEventListener("click",()=>p(x)),n.appendChild(M)})}}function u(){const S=(s==null?void 0:s.value)??"";i=pc(e.estado(),S,{rutasDisponibles:a()}),r>=i.length&&(r=Math.max(0,i.length-1)),l()}function d(S){var x,M;i.length!==0&&(r=(r+S+i.length)%i.length,l(),(M=(x=n==null?void 0:n.querySelector(".buscador-fila.activa"))==null?void 0:x.scrollIntoView)==null||M.call(x,{block:"nearest"}))}function p(S){const x=i[S];x&&(b(),e.navegar(x.ruta))}function v(S){S.key==="Escape"?(S.preventDefault(),b()):S.key==="ArrowDown"?(S.preventDefault(),d(1)):S.key==="ArrowUp"?(S.preventDefault(),d(-1)):S.key==="Enter"&&(S.preventDefault(),p(r))}function g(){const S=o??c();S.classList.remove("hidden"),S.style.display="",r=0,s&&(s.value="",s.focus()),u()}function b(){o&&(o.style.display="none",i=[])}function y(){return!!o&&o.style.display!=="none"}function f(S){(S.ctrlKey||S.metaKey)&&(S.key==="k"||S.key==="K")&&(S.preventDefault(),y()?b():g())}t.addEventListener("keydown",f);let h=null;function C(){const S=t.getElementById("period-bar");if(!S||t.getElementById(Bs))return;const x=t.createElement("button");x.id=Bs,x.type="button",x.className="btn-secondary",x.title="Buscar en toda la aplicación (Ctrl+K)",x.setAttribute("aria-label","Buscar"),x.textContent="🔍 Buscar",x.style.marginLeft="auto",x.addEventListener("click",g),S.appendChild(x),h=x}return C(),()=>{t.removeEventListener("keydown",f),h==null||h.remove(),o==null||o.remove(),o=null,s=null,n=null}}const gc="tour-capa",xt=6;function vc(e){const t=e.doc??document,a=t.defaultView??window;let o=[],s=0,n=null,i=null,r=null,c=!1;const l=()=>{var _;return!!((_=a.matchMedia)!=null&&_.call(a,"(max-width: 768px)").matches)};function u(_){if(!_.sel)return null;const A=t.querySelector(_.sel);return A?(_.contenedor?A.closest(_.contenedor):null)??A:null}function d(_){if(_.closest("[hidden], .hidden"))return!1;for(let A=_;A;A=A.parentElement)if(a.getComputedStyle(A).display==="none")return!1;return!0}function p(_){if(!_.sel)return!0;const A=u(_);return!!A&&d(A)}function v(){if(!l())return;const _=t.getElementById("sidebar");!_||_.classList.contains("open")||(_.addEventListener("transitionend",y,{once:!0}),_.classList.add("open"),c=!0)}function g(){var _;c&&((_=t.getElementById("sidebar"))==null||_.classList.remove("open"),c=!1)}function b(){n=t.createElement("div"),n.id=gc,n.className="tour-capa",n.innerHTML=`
      <div class="tour-foco" aria-hidden="true"></div>
      <div class="tour-tarjeta" role="dialog" aria-modal="true" aria-labelledby="tour-titulo" aria-describedby="tour-texto">
        <button type="button" class="tour-cerrar" data-tour-cerrar aria-label="Cerrar el tour">✕</button>
        <div class="tour-paso" data-tour-paso></div>
        <div class="tour-titulo" id="tour-titulo"></div>
        <div class="tour-texto" id="tour-texto"></div>
        <div class="tour-botones">
          <button type="button" class="btn-secondary btn-sm" data-tour-anterior>← Anterior</button>
          <button type="button" class="btn-primary btn-sm" data-tour-siguiente>Siguiente →</button>
        </div>
      </div>`,i=n.querySelector(".tour-foco"),r=n.querySelector(".tour-tarjeta"),n.addEventListener("click",_=>{const A=_.target;A.closest("[data-tour-cerrar]")?M():A.closest("[data-tour-anterior]")?h(-1):A.closest("[data-tour-siguiente]")&&h(1)}),t.body.appendChild(n)}function y(){if(!n||!i||!r)return;const _=o[s],A=u(_),I=a.innerWidth,$=a.innerHeight;if(!A){i.style.cssText=`top:${$/2}px;left:${I/2}px;width:0;height:0`,r.style.top=`${Math.max(12,($-r.offsetHeight)/2)}px`,r.style.left=`${Math.max(12,(I-r.offsetWidth)/2)}px`;return}const z=A.getBoundingClientRect();i.style.cssText=`top:${z.top-xt}px;left:${z.left-xt}px;width:${z.width+xt*2}px;height:${z.height+xt*2}px`;const D=r.offsetHeight,q=r.offsetWidth;let T=z.bottom+xt+10;T+D>$-12&&(T=z.top-xt-10-D),T<12&&(T=$-D-12);const R=Math.min(Math.max(12,z.left),Math.max(12,I-q-12));r.style.top=`${T}px`,r.style.left=`${R}px`}function f(){var $;n||b();const _=o[s];_.enMenu?v():g();const A=z=>n==null?void 0:n.querySelector(z);A("[data-tour-paso]").textContent=`${s+1} de ${o.length}${_.enMenu?" · en el menú":""}`,A("#tour-titulo").textContent=_.titulo,A("#tour-texto").textContent=_.texto,A("[data-tour-anterior]").disabled=s===0,A("[data-tour-siguiente]").textContent=s===o.length-1?"Terminar":"Siguiente →";const I=u(_);I&&(($=I.scrollIntoView)==null||$.call(I,{block:"center",inline:"nearest"})),y(),a.setTimeout(y,320),A("[data-tour-siguiente]").focus()}function h(_){const A=s+_;if(A>=o.length)return M();A<0||(s=A,f())}const C=_=>{n&&(_.key==="Escape"?M():_.key==="ArrowRight"?h(1):_.key==="ArrowLeft"&&h(-1))},S=()=>y();function x(_){o=(e.tours[_]??[]).filter(p),o.length!==0&&(s=0,M(),f(),t.addEventListener("keydown",C),a.addEventListener("resize",S),t.addEventListener("scroll",S,!0))}function M(){g(),n==null||n.remove(),n=i=r=null,t.removeEventListener("keydown",C),a.removeEventListener("resize",S),t.removeEventListener("scroll",S,!0)}function E(){for(const _ of Object.keys(e.tours)){const A=t.getElementById(`view-${_}`),I=A==null?void 0:A.querySelector(".page-title");if(!I||I.querySelector("[data-tour-abrir]"))continue;const $=t.createElement("button");$.type="button",$.className="tour-boton",$.dataset.tourAbrir=_,$.title="Tour guiado: qué es cada cosa de esta pantalla",$.setAttribute("aria-label","Abrir el tour guiado de esta pantalla"),$.textContent="?",$.addEventListener("click",z=>{z.stopPropagation(),x(_)}),I.appendChild($)}}E();const w=a.MutationObserver,P=w?new w(()=>E()):null;return P==null||P.observe(t.body,{childList:!0,subtree:!0}),{abrir:x,cerrar:M,detener:()=>{P==null||P.disconnect(),M()}}}const Te=e=>`.nav-btn[data-view="${e}"]`,bc={dashboard:[{sel:"#view-dashboard .page-title",titulo:"Cuadro de mando",texto:"El resumen de tu dinero: cuánto tienes, cuánto entra y sale este mes y cómo va a evolucionar tu saldo según lo que tienes previsto."},{sel:"#period-bar",titulo:"Periodo",texto:"Qué fechas se miran en todas las pantallas. «Hoy ±12M» va de un año atrás a un año adelante y avanza solo con los días; «Intervalo específico» fija unas fechas concretas."},{sel:"[data-mes-card]",titulo:"Este mes",texto:"Lo que ya ha entrado y salido este mes, lo que falta por llegar y con cuánto margen acabarás."},{sel:"[data-dash-tabs]",titulo:"Pestañas",texto:"Resumen es la vista general. Préstamos, Por persona y Análisis por etiquetas desglosan lo mismo desde otros ángulos."},{sel:"#chart-saldo",contenedor:".card",titulo:"Evolución del saldo",texto:"La línea es tu saldo previsto día a día. Con «∥ Líneas» o «Apilado» lo ves por cuenta, «㏒ Log» cambia la escala, y los puntos son los saldos reales que has registrado."},{sel:"[data-crear-informe]",titulo:"Crear informe",texto:"Un documento del periodo con lo que pasó de verdad y lo que se prevé, para guardar o imprimir."},{sel:Te("expenses"),enMenu:!0,titulo:"De dónde salen los números",texto:"La previsión se calcula con lo que das de alta en «Gastos e Ingresos», «Nóminas» y «Préstamos». Si algo no cuadra, empieza por ahí."},{sel:Te("accounts"),enMenu:!0,titulo:"Saldos reales",texto:"En «Cuentas y contabilidad» registras cuánto tienes de verdad en cada cuenta e importas los movimientos del banco. Eso ancla la previsión a la realidad."},{sel:"#btn-data-mgmt",enMenu:!0,titulo:"Guarda tus datos",texto:"Tus datos viven en este navegador. Desde «Administrar datos» puedes exportarlos o guardarlos en la nube."}],expenses:[{sel:"#view-expenses .page-title",titulo:"Gastos e Ingresos",texto:"Tus gastos e ingresos previstos: el alquiler, las facturas, la compra… Cada uno con su importe y cada cuánto se repite. Con ellos se calcula la previsión."},{sel:"#view-expenses [data-nuevo]",titulo:"Añadir",texto:"Crea un gasto, un ingreso o una transferencia entre tus cuentas. Indica cuánto, desde cuándo y cada cuánto se repite (mensual, anual, una sola vez…)."},{sel:"#view-expenses .filter-bar",titulo:"Buscar y filtrar",texto:"Busca por nombre o filtra por tipo, cuenta y fechas."},{sel:"#view-expenses .tag-filter-bar",titulo:"Etiquetas",texto:"Toca una etiqueta para ver solo lo que la lleva. Las etiquetas también agrupan los gastos en los gráficos del cuadro de mando."},{sel:"#view-expenses .exp-table-head",contenedor:".card",titulo:"La lista",texto:"Con el lápiz de cada fila la editas. Tocando las cabeceras ordenas la lista."},{sel:"#view-expenses [data-expirados]",contenedor:"label",titulo:"Expirados",texto:"Enseña también los que ya terminaron. Por defecto se ocultan para que la lista no crezca sin fin."},{sel:Te("nominas"),enMenu:!0,titulo:"Tu sueldo va en Nóminas",texto:"Las nóminas van aparte, porque ahí se calcula el IRPF y el neto que cobras cada mes."},{sel:Te("loans"),enMenu:!0,titulo:"Y las cuotas, en Préstamos",texto:"Hipoteca o préstamos: dalos de alta en «Préstamos» y sus cuotas se calculan solas. No hace falta repetirlas aquí."}],loans:[{sel:"#view-loans .page-title",titulo:"Mis préstamos",texto:"Hipotecas y préstamos. Con el capital, el interés y el plazo, la app calcula cada cuota y lo que te queda por pagar."},{sel:"#view-loans [data-nuevo-loan]",titulo:"Nuevo préstamo",texto:"Da de alta un préstamo. Si es de interés variable o ya has hecho amortizaciones, también se pueden indicar."},{sel:"#view-loans [data-persona-tab]",contenedor:"div",titulo:"Por persona",texto:"Si compartes préstamos con otras personas, aquí ves solo los de cada una."},{sel:"#view-loans [data-toggle-loan]",titulo:"Cada préstamo",texto:"Tócalo para desplegarlo: verás el cuadro de amortización y podrás simular amortizaciones anticipadas para ver cuánto ahorras."},{sel:"#view-loans [data-toggle-finalizados]",titulo:"Finalizados",texto:"Los préstamos ya pagados se ocultan; con este botón los vuelves a ver."},{sel:Te("dashboard"),enMenu:!0,titulo:"El resumen, en el Dashboard",texto:"En el cuadro de mando, la pestaña «Préstamos» resume lo que pagas al mes y cuándo termina cada uno."},{sel:"#btn-personas",enMenu:!0,titulo:"Personas",texto:"Para repartir un préstamo entre varias personas, créalas primero aquí."}],nominas:[{sel:"#view-nominas .page-title",titulo:"Rendimientos del trabajo",texto:"Tus nóminas. A partir del bruto anual y las pagas, la app calcula el IRPF, la Seguridad Social y el neto que cobras cada mes."},{sel:"#view-nominas [data-nueva-nomina]",titulo:"Nueva nómina",texto:"Añade una nómina: bruto anual, número de pagas, la cuenta donde la cobras y desde cuándo."},{sel:"#view-nominas [data-tramos]",titulo:"Tramos de IRPF",texto:"Los tramos del impuesto que se aplican. Vienen configurados; solo hace falta tocarlos si cambian."},{sel:"#view-nominas [data-persona-tab]",contenedor:"div",titulo:"Por persona",texto:"Si hay varias personas, aquí ves las nóminas de cada una."},{sel:"#view-nominas [data-nueva-pension]",titulo:"Planes de pensiones",texto:"Tus planes de pensiones y lo que aportas. Al rescatarlos tributan como rendimiento del trabajo, y se calcula aquí abajo."},{sel:Te("expenses"),enMenu:!0,titulo:"Otros ingresos",texto:"Lo que no sea una nómina (un alquiler que cobras, una ayuda…) se da de alta en «Gastos e Ingresos»."},{sel:Te("accounts"),enMenu:!0,titulo:"La cuenta donde cobras",texto:"Las cuentas se crean en «Cuentas y contabilidad». La nómina se ingresa en la que elijas."}],margenes:[{sel:"#view-margenes .page-title",titulo:"Márgenes de seguridad",texto:"El saldo mínimo que no quieres bajar en una cuenta. Si la previsión lo cruza, te avisa."},{sel:"#view-margenes [data-nuevo-margen]",titulo:"Añadir margen",texto:"Elige la cuenta (o varias) y el mínimo: una cantidad fija o unos meses de gastos básicos."},{sel:"#view-margenes [data-toggle-margen]",contenedor:".card",titulo:"Cada margen",texto:"Puedes activarlo o desactivarlo sin borrarlo, y hacer que el mínimo cambie a partir de una fecha."},{sel:Te("dashboard"),enMenu:!0,titulo:"Dónde se ven los avisos",texto:"En el cuadro de mando: los márgenes salen como líneas en la gráfica del saldo y los cruces, como puntos críticos."}],accounts:[{sel:"#view-accounts .page-title",titulo:"Cuentas y contabilidad",texto:"Tus cuentas, fondos y planes, y lo que de verdad ha pasado en ellas: saldos reales y movimientos del banco."},{sel:"#view-accounts [data-cuentas-tabs]",titulo:"Pestañas",texto:"Cuentas: tus cuentas y su saldo. Movimientos: lo que entró y salió. Importar CSV: trae el extracto del banco. Cierre y precisión: compara lo previsto con lo real."},{sel:"#view-accounts [data-nueva-acc]",titulo:"Nueva cuenta",texto:"Una cuenta corriente, de ahorro, un fondo de inversión o un plan de pensiones."},{sel:"#view-accounts [data-hist-acc]",titulo:"Histórico de saldos",texto:"Apunta aquí el saldo real que te dice el banco en una fecha. Es lo que ancla la previsión: cuanto más reciente, más fiable."},{sel:"#view-accounts [data-reset-base]",titulo:"Actualizar saldo base",texto:"Toma el saldo de hoy como nuevo punto de partida de todas las cuentas."},{sel:'#view-accounts [data-cuentas-tab="importar"]',titulo:"Importar del banco",texto:"Descarga el extracto de tu banco en CSV y súbelo aquí: los movimientos entran solos y el histórico se rellena."},{sel:Te("expenses"),enMenu:!0,titulo:"Lo previsto, en Gastos e Ingresos",texto:"Aquí está lo que pasó; lo que esperas que pase (gastos fijos, ingresos) se da de alta en «Gastos e Ingresos»."},{sel:Te("margenes"),enMenu:!0,titulo:"Avísame si baja de…",texto:"Para que te avise si una cuenta va a quedarse por debajo de un mínimo, crea un margen de seguridad."}]},hc=new Set(["date","month","datetime-local","time","week"]),yc=/^(\d|Arrow(Up|Down|Left|Right)|Backspace|Delete)$/,ca=Symbol.for("financeapp.camposFecha");function $c(e){if(e.ownerDocument.activeElement===e)return!0;try{return e.matches(":focus-within")}catch{return!1}}function Ja(e){return!!e&&e.tagName==="INPUT"&&hc.has(e.type)}function xc(e=window){if(e[ca])return e[ca];const t=new WeakSet,a=new WeakSet,o=new WeakSet;function s(l){if(t.delete(l),!!a.has(l)&&(a.delete(l),!!l.isConnected)){o.add(l);try{l.dispatchEvent(new Event("change",{bubbles:!0}))}finally{o.delete(l)}}}const n=l=>{Ja(l.target)&&(l.key==="Enter"?s(l.target):yc.test(l.key)&&t.add(l.target))},i=l=>{const u=l.target;!Ja(u)||o.has(u)||!t.has(u)||$c(u)&&(l.stopImmediatePropagation(),a.add(u))},r=l=>{Ja(l.target)&&s(l.target)};e.addEventListener("keydown",n,!0),e.addEventListener("change",i,!0),e.addEventListener("blur",r,!0);const c=()=>{e.removeEventListener("keydown",n,!0),e.removeEventListener("change",i,!0),e.removeEventListener("blur",r,!0),delete e[ca]};return e[ca]=c,c}const Qa="aviso-guardado";function Ic(e){const t=e.doc??document,a=e.contenedor??(()=>t.getElementById("toast-container")),o=e.msExito??1800,s=e.cambios.crearMarca("guardado");let n="oculto",i=!1,r=null,c=null;function l(){var g;r&&clearTimeout(r),r=null,(g=t.getElementById(Qa))==null||g.remove()}function u(){if(n==="oculto")return l();const g=a();if(!g)return;let b=t.getElementById(Qa);b||(b=t.createElement("div"),b.id=Qa,g.appendChild(b)),b.className=`toast toast-guardado toast-guardado--${n}`,b.style.display="flex",b.style.alignItems="center",b.style.gap="12px",b.textContent="";const y=t.createElement("span");if(y.style.flex="1",b.appendChild(y),n==="pendiente")y.textContent="Tienes cambios sin guardar.",b.appendChild(d("Guardar ahora","btn-primary btn-sm",()=>void p())),b.appendChild(d("Ocultar","btn-secondary btn-sm",()=>{i=!0,n="oculto",u()}));else if(n==="subiendo"){y.textContent="Subiendo…";const f=t.createElement("span");f.className="guardado-giro",f.setAttribute("aria-hidden","true"),b.appendChild(f)}else n==="guardado"?y.textContent="¡Guardado!":n==="error"&&(y.textContent="No se ha podido guardar.",b.appendChild(d("Reintentar","btn-primary btn-sm",()=>void p())))}function d(g,b,y){const f=t.createElement("button");return f.type="button",f.className=b,f.textContent=g,f.style.flexShrink="0",f.addEventListener("click",y),f}async function p(){if(c)return c;r&&clearTimeout(r);const g=e.cambios.revision();return n="subiendo",u(),c=(async()=>{try{await e.guardar(),s.alDia(g),n="guardado",u(),r=setTimeout(()=>{n=s.pendiente()?"pendiente":"oculto",n==="pendiente"&&(i=!1),u()},o)}catch(b){console.error("[guardado] no se ha podido subir la copia:",b),n=e.hayDestino()?"error":"oculto",u()}finally{c=null}})(),c}const v=e.cambios.suscribir(()=>{e.hayDestino()&&(i=!1,n!=="subiendo"&&(n="pendiente",u()))});return{estado:()=>i&&n==="oculto"?"oculto":n,guardarAhora:p,hayPendiente:()=>s.pendiente(),detener(){v(),l()}}}function wc({document:e=document,isEnabled:t}={}){const a=new Map;let o=null;function s(g){return`view-${g}`}function n(g){const b=e.getElementById(s(g.route));if(b)return b;const y=e.querySelector(".view-container");if(!y)return null;const f=e.createElement("div");return f.id=s(g.route),f.className="view hidden",y.appendChild(f),f}function i(g){if(e.querySelector(`.nav-btn[data-view="${g.route}"]`))return;const b=e.querySelectorAll(".nav-section"),y=b[g.seccion??Math.max(0,b.length-1)];if(!y)return;const f=e.createElement("button");f.className="nav-btn",f.dataset.view=g.route;const h=g.iconoEmoji?`<span class="nav-emoji" aria-hidden="true">${g.iconoEmoji}</span>`:g.iconoPath?`<svg viewBox="0 0 24 24"><path d="${g.iconoPath}"/></svg>`:"";f.innerHTML=`${h}<span>${g.nombre}</span>`,y.appendChild(f),f.addEventListener("click",()=>{const C=globalThis.Router;C==null||C.navigate(g.route)})}function r(g){a.set(g.route,g),n(g),i(g)}function c(){return[...a.keys()].filter(g=>{const b=a.get(g);return!t||t(b.flagId??b.id)})}function l(g){return c().includes(g)}function u(g){const b=a.get(g);if(!b||t&&!t(b.flagId??b.id))return!1;const y=n(b);if(!y)return!1;if(o&&o!==g){const f=a.get(o),h=e.getElementById(s(o));f!=null&&f.unmount&&h&&f.unmount(h)}return b.mount(y),o=g,!0}function d(){o&&u(o)}function p(){const g={};for(const[b,y]of a)g[b]=y.flagId??y.id;return g}function v(){for(const g of a.values())n(g),i(g)}return{register:r,routes:c,has:l,mount:u,rerender:d,flagPorRuta:p,attachToShell:v,get activa(){return o}}}const Sc="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4l5 2.18V11c0 3.5-2.33 6.79-5 7.93-2.67-1.14-5-4.43-5-7.93V7.18L12 5z";function Xa(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function Cc(e){const{store:t}=e,a=e.hoy??oe,o=()=>J(a()),s=()=>t.get("config").margenesSeguridad??[];function n(v){var g;t.patchConfig({margenesSeguridad:v}),(g=e.onDatosCambiados)==null||g.call(e)}function i(v,g){const b=s().map(f=>({...f,puntos:(f.puntos??[]).map(h=>({...h}))})),y=b.find(f=>f._id===v);y&&(g(y),n(b))}function r(v){const g=t.get("config"),b=_a(v,t.get("expenses"),g,t.get("loans"),a(),!1,o());return F(b)}function c(v,g,b){const y=g.tipo==="fijo",f=y?"":`<span class="text-sm" style="color:var(--text3)">${m(F((g.meses??0)*b))}</span>`;return`
      <tr data-punto="${m(g._id)}" data-margen="${m(v._id)}">
        <td style="padding:4px 6px">
          <input type="date" class="form-input" style="width:130px" value="${m(g.fecha)}" data-campo="fecha"/>
        </td>
        <td style="padding:4px 6px">
          <select class="form-input" style="width:100px" data-campo="tipo">
            <option value="fijo"${y?" selected":""}>Fijo €</option>
            <option value="meses"${y?"":" selected"}>Meses</option>
          </select>
        </td>
        <td style="padding:4px 6px">
          ${y?`<input type="number" class="form-input" style="width:90px" value="${g.importe??0}" data-campo="importe"/>`:'<span style="color:var(--text3)">—</span>'}
        </td>
        <td style="padding:4px 6px">
          ${y?'<span style="color:var(--text3)">—</span>':`<input type="number" class="form-input" style="width:70px" value="${g.meses??0}" step="0.5" data-campo="meses"/>`}
        </td>
        <td style="padding:4px 6px">${f}</td>
        <td style="padding:4px 6px">
          <button class="btn-icon" style="color:var(--red)" data-borrar-punto title="Eliminar punto">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          </button>
        </td>
      </tr>`}function l(v,g,b){const y=v.cuentas&&v.cuentas.length>0?v.cuentas.map(S=>{var x;return((x=g.find(M=>M._id===S))==null?void 0:x.nombre)??S}).join(", "):"Todas las cuentas activas",h=[...v.puntos??[]].sort((S,x)=>S.fecha.localeCompare(x.fecha)).map(S=>c(v,S,b)).join(""),C=v.activo?`
      <div class="mt-8 text-sm" style="color:var(--text2)"><span style="color:var(--text3)">Cuentas:</span> ${m(y)}</div>
      <div class="mt-8 text-sm flex gap-8 items-center">
        <span style="color:var(--text3)">Umbral hoy:</span>
        <strong style="color:var(--accent)">${m(r(v))}</strong>
      </div>
      <div class="mt-8" style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead>
            <tr style="color:var(--text3);text-align:left;border-bottom:1px solid var(--border)">
              <th style="padding:4px 6px;font-weight:500">Fecha</th>
              <th style="padding:4px 6px;font-weight:500">Tipo</th>
              <th style="padding:4px 6px;font-weight:500">Importe €</th>
              <th style="padding:4px 6px;font-weight:500">Meses</th>
              <th style="padding:4px 6px;font-weight:500">Equiv. €</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${h||'<tr><td colspan="6" style="padding:10px 6px;color:var(--text3);font-size:12px">Sin waypoints. Añade un punto para definir el umbral.</td></tr>'}
          </tbody>
        </table>
      </div>
      <div class="mt-8"><button class="btn-secondary btn-sm" data-add-punto="${m(v._id)}">+ Añadir punto</button></div>`:"";return`
      <div class="card mb-8" style="padding:14px;border:1px solid var(--border)">
        <div class="flex justify-between items-center">
          <div class="flex gap-8 items-center flex-wrap">
            <span style="font-weight:600;font-size:14px">${m(v.nombre)}</span>
            <span class="badge ${v.activo?"badge-active":"badge-inactive"}">${v.activo?"Activo":"Inactivo"}</span>
          </div>
          <div class="flex gap-8 items-center">
            <label class="toggle" title="${v.activo?"Desactivar":"Activar"}">
              <input type="checkbox" ${v.activo?"checked":""} data-toggle-margen="${m(v._id)}"/>
              <span class="toggle-slider"></span>
            </label>
            <button class="btn-icon" data-editar-margen="${m(v._id)}" title="Editar">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
            </button>
            <button class="btn-icon" style="color:var(--red)" data-borrar-margen="${m(v._id)}" title="Eliminar">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
            </button>
          </div>
        </div>
        ${C}
      </div>`}function u(v,g){const b=g?s().find(C=>C._id===g):null,y=t.get("accounts").filter(C=>C.activo),f=new Set((b==null?void 0:b.cuentas)??[]),h=y.map(C=>`
        <label class="tag" data-chip="${m(C._id)}" style="cursor:pointer;${f.has(C._id)?"border-color:var(--accent);color:var(--accent)":""}">
          <input type="checkbox" class="mg-acc-chip" value="${m(C._id)}" ${f.has(C._id)?"checked":""} style="display:none"/>
          ${m(C.nombre)}
        </label>`).join(" ");v.innerHTML=`
      <div class="modal-title">${g?"Editar margen":"Nuevo margen de seguridad"}</div>
      <div class="form-group">
        <label class="form-label">Nombre</label>
        <input class="form-input" type="text" id="mg-nombre" value="${m((b==null?void 0:b.nombre)??"")}" placeholder="Ej: reserva mínima cuenta corriente"/>
      </div>
      <div class="form-group mt-8">
        <label class="form-label">Cuentas (vacío = todas las activas)</label>
        <div style="display:flex;flex-wrap:wrap;gap:4px;padding:8px;background:var(--bg2);border-radius:var(--radius);border:1px solid var(--border)">
          ${h||'<span class="text-sm" style="color:var(--text3)">Sin cuentas activas</span>'}
        </div>
      </div>
      ${b?"":`<div class="mt-12" style="border-top:1px solid var(--border);padding-top:12px">
        <div class="text-sm" style="color:var(--text2);margin-bottom:8px;font-weight:500">Punto inicial</div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Fecha</label><input class="form-input" type="date" id="mg-p-fecha" value="${m(oe())}"/></div>
          <div class="form-group"><label class="form-label">Tipo</label>
            <select class="form-input" id="mg-p-tipo">
              <option value="fijo">Fijo €</option>
              <option value="meses">Meses de gastos básicos</option>
            </select>
          </div>
        </div>
        <div class="form-group" id="mg-p-importe-wrap"><label class="form-label">Importe (€)</label><input class="form-input" type="number" id="mg-p-importe" value="0" min="0"/></div>
        <div class="form-group" id="mg-p-meses-wrap" style="display:none"><label class="form-label">Nº meses</label><input class="form-input" type="number" id="mg-p-meses" value="1" min="0" step="0.5"/></div>
      </div>`}
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-cerrar-form>Cancelar</button>
        <button class="btn-primary" data-guardar-margen="${m(g??"")}">Guardar</button>
      </div>`}function d(v,g){const b=document.getElementById("modal-overlay"),y=ze();!b||!y||(u(y,v),b.classList.remove("hidden"),te(y,".mg-acc-chip",f=>{const h=f,C=y.querySelector(`[data-chip="${h.value}"]`);C&&(C.style.cssText=`cursor:pointer;${h.checked?"border-color:var(--accent);color:var(--accent)":""}`)}),te(y,"#mg-p-tipo",f=>{const h=f.value==="fijo",C=y.querySelector("#mg-p-importe-wrap"),S=y.querySelector("#mg-p-meses-wrap");C&&(C.style.display=h?"":"none"),S&&(S.style.display=h?"none":"")}),B(y,"[data-cerrar-form]",()=>b.classList.add("hidden")),B(y,"[data-guardar-margen]",f=>{var M,E,w,P,_;const h=f.getAttribute("data-guardar-margen")||"",C=((M=y.querySelector("#mg-nombre"))==null?void 0:M.value.trim())??"";if(!C)return U("El nombre es obligatorio","err");const S=[...y.querySelectorAll(".mg-acc-chip:checked")].map(A=>A.value),x=s().map(A=>({...A}));if(h){const A=x.findIndex(I=>I._id===h);if(A===-1)return U("Margen no encontrado","err");x[A]={...x[A],nombre:C,cuentas:S}}else{const A=((E=y.querySelector("#mg-p-tipo"))==null?void 0:E.value)??"fijo",I={_id:Xa(),fecha:((w=y.querySelector("#mg-p-fecha"))==null?void 0:w.value)||oe(),tipo:A,importe:parseFloat(((P=y.querySelector("#mg-p-importe"))==null?void 0:P.value)??"0")||0,meses:parseFloat(((_=y.querySelector("#mg-p-meses"))==null?void 0:_.value)??"1")||1};x.push({_id:Xa(),nombre:C,activo:!0,cuentas:S,puntos:[I]})}n(x),U(h?"Margen actualizado":"Margen creado"),b.classList.add("hidden"),g()}))}function p(v){const g=s(),b=t.get("accounts"),y=qt(t.get("expenses"),o());v.innerHTML=`
      <div class="page-header">
        <div>
          <h1 class="page-title">Márgenes de <span>seguridad</span></h1>
          <p class="text-sm" style="color:var(--text3);margin:4px 0 0">
            Umbrales de saldo mínimo por cuenta o grupo de cuentas. El dashboard avisa cuando la
            proyección los cruza.
          </p>
        </div>
        <button class="btn-primary" data-nuevo-margen>+ Añadir margen</button>
      </div>
      ${g.length===0?`<div class="card" style="padding:24px;text-align:center">
               <p class="text-sm" style="color:var(--text3);margin:0">
                 Sin márgenes definidos. Crea uno para recibir alertas cuando el saldo baje del umbral.
               </p>
             </div>`:g.map(h=>l(h,b,y)).join("")}`;const f=()=>p(v);B(v,"[data-nuevo-margen]",()=>d(null,f)),B(v,"[data-editar-margen]",h=>d(h.getAttribute("data-editar-margen"),f)),B(v,"[data-borrar-margen]",h=>{$e("¿Eliminar este margen de seguridad?")&&(n(s().filter(C=>C._id!==h.getAttribute("data-borrar-margen"))),U("Margen eliminado"),f())}),te(v,"[data-toggle-margen]",h=>{const C=h.getAttribute("data-toggle-margen");i(C,S=>{S.activo=h.checked}),f()}),B(v,"[data-add-punto]",h=>{const C=h.getAttribute("data-add-punto");i(C,S=>{S.puntos=[...S.puntos??[],{_id:Xa(),fecha:oe(),tipo:"fijo",importe:0,meses:1}]}),f()}),B(v,"[data-borrar-punto]",h=>{const C=h.closest("[data-punto]");if(!C)return;const S=C.dataset.margen,x=C.dataset.punto;i(S,M=>{M.puntos=(M.puntos??[]).filter(E=>E._id!==x)}),f()}),te(v,"[data-campo]",h=>{const C=h.closest("[data-punto]");if(!C)return;const S=h.getAttribute("data-campo"),x=h.value;i(C.dataset.margen,M=>{const E=(M.puntos??[]).find(w=>w._id===C.dataset.punto);E&&(S==="fecha"?E.fecha=x:S==="tipo"?E.tipo=x:S==="importe"?E.importe=parseFloat(x)||0:E.meses=parseFloat(x)||0)}),f()})}return{id:"margenes",route:"margenes",nombre:"Márgenes de seguridad",flagId:"margenes",seccion:2,iconoPath:Sc,mount:p}}const Mc=[...Array.from({length:31},(e,t)=>String(t+1)),"ultimo"],Ec=[["1","1º"],["2","2º"],["3","3º"],["4","4º"],["5","5º"],["-1","Último"]],Ac=[["1","lunes"],["2","martes"],["3","miércoles"],["4","jueves"],["5","viernes"],["6","sábado"],["0","domingo"]];function Pc(e){const t=e||"";if(t.startsWith("dia:"))return{modo:"dia",dia:t.slice(4)||"1",nth:"1",wd:"1"};if(t.startsWith("nthweekday:")){const[,a="1",o="1"]=t.split(":");return{modo:"nthweekday",dia:"1",nth:a,wd:o}}return{modo:"none",dia:"1",nth:"1",wd:"1"}}const Za=(e,t)=>e.map(([a,o])=>`<option value="${m(a)}"${a===t?" selected":""}>${m(o)}</option>`).join("");function Hs(e,t="dp"){const{modo:a,dia:o,nth:s,wd:n}=Pc(e),i=Za(Mc.map(r=>[r,r==="ultimo"?"Último día":r]),o);return`<div class="form-group" data-diapago="${m(t)}">
    <label class="form-label">Día efectivo</label>
    <div class="flex gap-8 items-center" style="flex-wrap:wrap;row-gap:6px">
      <select class="form-select" data-dp-modo style="width:auto;min-width:145px">
        <option value="none"${a==="none"?" selected":""}>Sin ajuste</option>
        <option value="dia"${a==="dia"?" selected":""}>Día del mes</option>
        <option value="nthweekday"${a==="nthweekday"?" selected":""}>Día de la semana</option>
      </select>
      <span data-dp-dia class="flex gap-8 items-center"${a!=="dia"?' style="display:none"':""}>
        el día <select class="form-select" data-dp-dnum style="width:auto;min-width:80px">${i}</select>
      </span>
      <span data-dp-nth class="flex gap-8 items-center"${a!=="nthweekday"?' style="display:none"':""}>
        el
        <select class="form-select" data-dp-n style="width:auto;min-width:72px">${Za(Ec,s)}</select>
        <select class="form-select" data-dp-wd style="width:auto;min-width:105px">${Za(Ac,n)}</select>
        del mes
      </span>
    </div>
  </div>`}function Gs(e){var o,s,n;const t=e.querySelector("[data-diapago]");if(!t)return;const a=((o=t.querySelector("[data-dp-modo]"))==null?void 0:o.value)??"none";(s=t.querySelector("[data-dp-dia]"))==null||s.style.setProperty("display",a==="dia"?"":"none"),(n=t.querySelector("[data-dp-nth]"))==null||n.style.setProperty("display",a==="nthweekday"?"":"none")}function Vs(e){const t=e.querySelector("[data-diapago]");if(!t)return"";const a=s=>{var n;return((n=t.querySelector(s))==null?void 0:n.value)??""},o=a("[data-dp-modo]");return o==="dia"?`dia:${a("[data-dp-dnum]")}`:o==="nthweekday"?`nthweekday:${a("[data-dp-n]")}:${a("[data-dp-wd]")}`:""}const _c={partesIguales:"partes iguales",porcentaje:"%",importe:"€ exactos"};function Fc(e,t){const a=new Set(((t==null?void 0:t.participantes)??[]).map(o=>o.personaId));return e.filter(o=>o.activo||a.has(o._id))}function It(e,t,a,o){if(a.filter(c=>c.activo).length<2)return"";const s=(t==null?void 0:t.modo)??"",n=new Map(((t==null?void 0:t.participantes)??[]).map(c=>[c.personaId,c.valor])),i=s==="porcentaje"||s==="importe",r=c=>{const l=n.has(c._id),u=n.get(c._id);return`<label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text2);padding:3px 0">
      <input type="checkbox" class="reparto-persona" data-reparto-persona="${m(o)}" value="${m(c._id)}"${l?" checked":""}/>
      <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m(c.nombre)}</span>
      <input type="number" class="auth-input" data-reparto-valor="${m(o)}" data-persona="${m(c._id)}"
             value="${u??""}" step="0.01" min="0" placeholder="${s==="porcentaje"?"%":"€"}"
             style="width:64px;padding:4px 6px;${i?"":"display:none"}"/>
    </label>`};return`<div class="form-group mt-8" data-reparto="${m(o)}">
    <label class="form-label">${m(e)}</label>
    <select class="form-select" data-reparto-modo="${m(o)}">
      <option value=""${s?"":" selected"}>Sin reparto (100% persona por defecto)</option>
      <option value="partesIguales"${s==="partesIguales"?" selected":""}>Partes iguales</option>
      <option value="porcentaje"${s==="porcentaje"?" selected":""}>Porcentaje</option>
      <option value="importe"${s==="importe"?" selected":""}>Importe exacto</option>
    </select>
    <div data-reparto-participantes="${m(o)}" style="margin-top:6px;${s?"":"display:none"}">
      ${Fc(a,t).map(r).join("")}
    </div>
  </div>`}function wt(e,t){var i;const a=e.querySelector(`[data-reparto="${t}"]`);if(!a)return;const o=((i=a.querySelector(`[data-reparto-modo="${t}"]`))==null?void 0:i.value)??"",s=a.querySelector(`[data-reparto-participantes="${t}"]`);s&&(s.style.display=o?"":"none");const n=o==="porcentaje"||o==="importe";a.querySelectorAll(`[data-reparto-valor="${t}"]`).forEach(r=>{r.style.display=n?"":"none"})}function St(e,t){var i;const a=e.querySelector(`[data-reparto="${t}"]`);if(!a)return;const o=((i=a.querySelector(`[data-reparto-modo="${t}"]`))==null?void 0:i.value)??"";if(!o)return;const s=[...a.querySelectorAll(".reparto-persona:checked")];if(s.length===0)return;const n=s.map(r=>{const c=r.value,l=a.querySelector(`[data-reparto-valor="${t}"][data-persona="${c}"]`),u=l?parseFloat(l.value):NaN;return Number.isFinite(u)?{personaId:c,valor:u}:{personaId:c}});return{modo:o,participantes:n}}function Us(e,t){return!e||e.participantes.length===0?"":`${e.participantes.map(o=>{var s;return((s=t.find(n=>n._id===o.personaId))==null?void 0:s.nombre)??"?"}).join(", ")} (${_c[e.modo]})`}function eo(e,t,a){const o=Us(e,a),s=Us(t,a);return!o&&!s?"":o===s?`Reparto: ${o}`:[s&&`Paga: ${s}`,o&&`Consume: ${o}`].filter(Boolean).join(" · ")}const Dc="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z",Tc=[["extraordinario","Único / Extraordinario"],["diaria","Diaria"],["mensual","Mensual"]];function qc(e){const t=e.hoy??oe,a={mostrarExpirados:!1,orden:"concepto",sentido:1,tipo:"",cuenta:"",desde:"",hasta:"",busqueda:"",tags:new Set},o=()=>{var f;return(f=e.onDatosCambiados)==null?void 0:f.call(e)},s=()=>e.store.get("accounts"),n=f=>{var h;return((h=s().find(C=>C._id===(f||"default")))==null?void 0:h.nombre)??(f||"default")};function i(){const f=t();let h=[...e.store.get("expenses")];if(a.mostrarExpirados||(h=h.filter(C=>!C.fechaFin||C.fechaFin>=f)),a.tipo&&(h=h.filter(C=>C.tipo===a.tipo)),a.cuenta&&(h=h.filter(C=>(C.cuenta||"default")===a.cuenta)),a.desde&&(h=h.filter(C=>(C.fechaInicio??"")>=a.desde)),a.hasta&&(h=h.filter(C=>(C.fechaInicio??"")<=a.hasta)),a.busqueda){const C=a.busqueda.toLowerCase();h=h.filter(S=>S.concepto.toLowerCase().includes(C))}return a.tags.size>0&&(h=h.filter(C=>(C.tags||[]).some(S=>a.tags.has(S)))),h.sort((C,S)=>{const x=C[a.orden]??"",M=S[a.orden]??"";return typeof x=="number"&&typeof M=="number"?(x-M)*a.sentido:String(x).localeCompare(String(M))*a.sentido})}function r(){return[...new Set(e.store.get("expenses").flatMap(f=>f.tags||[]))].filter(Boolean).sort()}function c(f,h){const C=a.orden===f?a.sentido===1?"↑":"↓":"";return`<span class="exp-col-head" data-orden="${f}">${m(h)} <span class="sort-arrow">${C}</span></span>`}function l(f,h=!1){return(h?'<option value="">Todas las cuentas</option>':"")+s().filter(S=>S.activo!==!1).map(S=>`<option value="${m(S._id)}"${S._id===f?" selected":""}>${m(S.nombre)}</option>`).join("")}function u(f){const h=f.tipo==="transferencia",C=eo(f.repartoConsumo,f.repartoPago,e.store.get("personas")),S=xa(f.diaPago??""),x=f.tipoFrecuencia==="extraordinario"?"Único":`Cada ${f.frecuencia??1} ${f.tipoFrecuencia==="diaria"?"día(s)":"mes(es)"}${S?` · ${S}`:""}`,M=!!f.fechaFin&&f.fechaFin<t(),E=h?'<span class="badge badge-purple">⇄ transf.</span>':f.tipo==="ingreso"?'<span class="badge badge-active">ingreso</span>':'<span class="badge badge-red">gasto</span>',w=h?`${m(n(f.cuenta))} → ${m(n(f.cuentaDestino))}`:m(n(f.cuenta)),P=(f.tags||[]).map(_=>`<span class="tag${a.tags.has(_)?" active":""}" data-tag="${m(_)}" title="Filtrar por ${m(_)}">${m(_)}</span>`).join("");return`<div class="exp-table-row">
      <div>
        <div style="font-weight:500">${m(f.concepto)}</div>
        <div class="tag-list mt-4">${P}</div>
      </div>
      <div>${E}</div>
      <div class="num ${f.tipo==="ingreso"?"pos":h?"":"neg"}">${h?"⇄ ":""}${m(F(f.cuantia))}</div>
      <div class="text-sm">${m(x)}</div>
      <div class="text-sm exp-col-hide">${w}</div>
      <div class="flex gap-8 items-center exp-col-hide">
        <label class="toggle"><input type="checkbox" data-activo="${m(f._id)}"${f.activo?" checked":""}/><span class="toggle-slider"></span></label>
        ${f.tipo==="gasto"&&f.clasificacion==="deseo"?'<span class="badge" style="background:rgba(255,209,102,0.15);color:#ffb020" title="Gasto clasificado como deseo">deseo</span>':""}
        ${f.tipo==="gasto"&&f.clasificacion===null?'<span class="badge badge-inactive" title="Excluido del análisis de distribución">sin clasificar</span>':""}
        ${f.basico?'<span class="badge badge-orange" title="Gasto básico">⚑ básico</span>':""}
        ${f.tipo==="gasto"&&f.imprevisto?'<span class="badge" style="background:rgba(213,81,129,0.14);color:#e87ba4" title="Cuenta como imprevisto en «Este mes»">imprevisto</span>':""}
        ${f.tipo==="gasto"&&!f.imprevisto&&Xt(f)?'<span class="badge" style="background:rgba(77,159,255,0.12);color:#4d9fff" title="Cuenta como factura en «Este mes»">factura</span>':""}
        ${f.ajustadaDesdeId?`<span class="badge" style="background:rgba(99,179,237,0.12);color:#63b3ed" title="Creada por un ajuste automático el ${m(f.ajustadaEn??"")}">ajustada</span>`:""}
        ${C?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(C)}">👥 reparto</span>`:""}
        ${M?'<span class="badge badge-inactive">Exp.</span>':""}
      </div>
      <div class="flex gap-8" style="flex-wrap:nowrap;align-items:center">
        <button class="btn-icon" data-duplicar="${m(f._id)}" title="Duplicar"><svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></button>
        <button class="btn-icon" data-editar="${m(f._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger" data-borrar="${m(f._id)}">✕</button>
      </div>
    </div>`}function d(f){const h=i(),C=r();f.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Gastos e <span>Ingresos</span></h1>
        <div class="page-actions">
          <label class="flex gap-8 items-center" style="font-size:12px;color:var(--text2)">
            <label class="toggle"><input type="checkbox" data-expirados${a.mostrarExpirados?" checked":""}/><span class="toggle-slider"></span></label>
            Expirados
          </label>
          <button class="btn-primary" data-nuevo>+ Nuevo</button>
        </div>
      </div>
      <div class="filter-bar">
        <input class="form-input" type="text" data-busqueda placeholder="Buscar…" value="${m(a.busqueda)}" style="min-width:160px"/>
        <select class="form-select" data-f-tipo>
          <option value="">Todos</option>
          <option value="gasto"${a.tipo==="gasto"?" selected":""}>Gastos</option>
          <option value="ingreso"${a.tipo==="ingreso"?" selected":""}>Ingresos</option>
          <option value="transferencia"${a.tipo==="transferencia"?" selected":""}>Transferencias</option>
        </select>
        <select class="form-select" data-f-cuenta>${l(a.cuenta,!0)}</select>
        <input class="form-input" type="date" data-f-desde value="${m(a.desde)}" title="Fecha inicio desde"/>
        <input class="form-input" type="date" data-f-hasta value="${m(a.hasta)}" title="Fecha inicio hasta"/>
        <button class="btn-secondary btn-sm" data-limpiar>Limpiar</button>
      </div>
      ${C.length>0?`<div class="tag-filter-bar">
              <span class="text-sm" style="color:var(--text3);white-space:nowrap">Etiquetas:</span>
              ${C.map(S=>`<span class="tag${a.tags.has(S)?" active":""}" data-tag="${m(S)}">${m(S)}</span>`).join("")}
              ${a.tags.size>0?'<button class="btn-secondary btn-sm" data-limpiar-tags style="white-space:nowrap">✕ Limpiar etiquetas</button>':""}
            </div>`:""}
      <div class="card" style="padding:0;overflow:hidden">
        <div class="exp-table-head">
          ${c("concepto","Concepto")} ${c("tipo","Tipo")} ${c("cuantia","Cuantía")} ${c("tipoFrecuencia","Frecuencia")}
          <span class="exp-col-head exp-col-hide">Cuenta</span> <span class="exp-col-head exp-col-hide">Básico/Estado</span> <span></span>
        </div>
        ${h.length===0?'<div class="text-sm" style="text-align:center;padding:30px">Sin resultados.</div>':h.map(u).join("")}
      </div>`}function p(f){const h=(f==null?void 0:f.tipo)==="transferencia",C=e.store.get("personas"),S=(x,M,E,w,P="")=>`<div class="form-group"><label class="form-label">${m(M)}</label>
       <input class="form-input" type="${E}" id="${x}" value="${m(w)}" placeholder="${m(P)}"/></div>`;return`
      <div class="grid-2">
        ${S("ef-concepto","Concepto","text",(f==null?void 0:f.concepto)??"","Ej: Alquiler")}
        <div class="form-group"><label class="form-label">Tipo</label>
          <select class="form-select" id="ef-tipo">
            <option value="gasto"${(f==null?void 0:f.tipo)==="gasto"||!(f!=null&&f.tipo)?" selected":""}>Gasto</option>
            <option value="ingreso"${(f==null?void 0:f.tipo)==="ingreso"?" selected":""}>Ingreso</option>
            <option value="transferencia"${h?" selected":""}>Transferencia entre cuentas</option>
          </select>
        </div>
      </div>
      <div class="grid-3 mt-8">
        ${S("ef-cuantia","Cuantía (€)","number",(f==null?void 0:f.cuantia)??"","500")}
        ${S("ef-frecuencia","Frecuencia","number",(f==null?void 0:f.frecuencia)??1,"1")}
        <div class="form-group"><label class="form-label">Tipo frecuencia</label>
          <select class="form-select" id="ef-tipo-frec">
            ${Tc.map(([x,M])=>`<option value="${x}"${((f==null?void 0:f.tipoFrecuencia)??"mensual")===x?" selected":""}>${m(M)}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="grid-2 mt-8">
        ${S("ef-fecha-ini","Fecha inicio","date",(f==null?void 0:f.fechaInicio)??t())}
        <div class="form-group"><label class="form-label">Cuenta</label>
          <select class="form-select" id="ef-cuenta">${l((f==null?void 0:f.cuenta)??"default")}</select></div>
      </div>
      <div id="ef-destino-wrap" class="mt-8"${h?"":' style="display:none"'}>
        <div class="form-group"><label class="form-label">Cuenta destino</label>
          <select class="form-select" id="ef-cuenta-dest">${l((f==null?void 0:f.cuentaDestino)??"default")}</select></div>
      </div>
      <div class="form-row mt-8" id="ef-imprevisto-wrap"${(f==null?void 0:f.tipo)==="gasto"||!(f!=null&&f.tipo)?"":' style="display:none"'}>
        <label class="form-label" for="ef-imprevisto">Imprevisto</label>
        <label class="toggle"><input type="checkbox" id="ef-imprevisto"${f!=null&&f.imprevisto?" checked":""}/><span class="toggle-slider"></span></label>
        <span class="text-sm" style="margin-left:6px">Una avería, el dentista… Se sigue aparte y entra en la estimación de imprevistos</span>
      </div>
      <div class="form-row mt-8">
        <label class="form-label">Activo</label>
        <label class="toggle"><input type="checkbox" id="ef-activo"${(f==null?void 0:f.activo)!==!1?" checked":""}/><span class="toggle-slider"></span></label>
      </div>

      <details class="form-advanced mt-12"${f!=null&&f._id?" open":""}>
        <summary class="form-advanced-summary">Opciones</summary>
        <div class="form-advanced-body">
          <div class="mt-8">${S("ef-fecha-fin","Fecha fin (opcional)","date",(f==null?void 0:f.fechaFin)??"")}</div>
          <div class="mt-8">${Hs(f==null?void 0:f.diaPago,"exp")}</div>
          <div id="ef-basico-wrap"${h?' style="display:none"':""}>
            <div class="mt-8" id="ef-clasificacion-wrap"${(f==null?void 0:f.tipo)==="ingreso"?' style="display:none"':""}>
              <div class="form-group"><label class="form-label">Clasificación del gasto</label>
                <select class="form-select" id="ef-clasificacion">
                  <option value="necesidad"${((f==null?void 0:f.clasificacion)??"necesidad")==="necesidad"?" selected":""}>Necesidad</option>
                  <option value="deseo"${(f==null?void 0:f.clasificacion)==="deseo"?" selected":""}>Deseo</option>
                  <option value=""${(f==null?void 0:f.clasificacion)===null?" selected":""}>Sin clasificar (excluido del análisis)</option>
                </select>
              </div>
            </div>
            <div class="mt-8" id="ef-factura-wrap"${(f==null?void 0:f.tipo)==="ingreso"?' style="display:none"':""}>
              <div class="form-group"><label class="form-label" for="ef-factura">¿Es una factura o recibo?</label>
                <select class="form-select" id="ef-factura">
                  <option value=""${(f==null?void 0:f.esFactura)===void 0?" selected":""}>Automático${f?` (ahora: ${Xt({...f,esFactura:void 0})?"sí":"no"})`:""}</option>
                  <option value="si"${(f==null?void 0:f.esFactura)===!0?" selected":""}>Sí: cargo fijo que llega solo</option>
                  <option value="no"${(f==null?void 0:f.esFactura)===!1?" selected":""}>No</option>
                </select>
                <div class="text-sm mt-4" style="color:var(--text3)">Decide en qué bloque de «Este mes» aparece en el cuadro de mando.</div>
              </div>
            </div>
            <div class="form-group mt-8"><label class="form-label">Etiquetas (separadas por coma)</label>
              <input class="form-input" type="text" id="ef-tags" value="${m(((f==null?void 0:f.tags)||[]).join(", "))}" placeholder="alquiler, vivienda"/></div>
            <div class="form-row mt-8">
              <label class="form-label">Gasto básico</label>
              <label class="toggle"><input type="checkbox" id="ef-basico"${f!=null&&f.basico?" checked":""}/><span class="toggle-slider"></span></label>
              <span class="text-sm" style="margin-left:6px">Incluir en el cálculo del colchón económico</span>
            </div>
            <div class="form-row mt-8" id="ef-irpf-wrap"${(f==null?void 0:f.tipo)==="ingreso"?"":' style="display:none"'}>
              <label class="form-label">Sujeto a retención IRPF</label>
              <label class="toggle"><input type="checkbox" id="ef-sujetoIRPF"${f!=null&&f.sujetoIRPF?" checked":""}/><span class="toggle-slider"></span></label>
              <span class="text-sm" style="margin-left:6px">Calcula y proyecta la retención mensual</span>
            </div>
          </div>
          ${h?"":`${It("Reparto de consumo",f==null?void 0:f.repartoConsumo,C,"consumo")}
                 ${It("Reparto de pago",f==null?void 0:f.repartoPago,C,"pago")}`}
        </div>
      </details>

      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-cancelar>Cancelar</button>
        <button class="btn-primary" data-guardar="${m((f==null?void 0:f._id)??"")}">Guardar</button>
      </div>`}function v(f){var S;const h=((S=f.querySelector("#ef-tipo"))==null?void 0:S.value)??"gasto",C=(x,M)=>{const E=f.querySelector(x);E&&(E.style.display=M?"":"none")};C("#ef-destino-wrap",h==="transferencia"),C("#ef-basico-wrap",h!=="transferencia"),C("#ef-irpf-wrap",h==="ingreso"),C("#ef-clasificacion-wrap",h==="gasto"),C("#ef-factura-wrap",h==="gasto"),C("#ef-imprevisto-wrap",h==="gasto")}function g(f,h,C){const S=document.getElementById("modal-overlay"),x=ze();!S||!x||(x.innerHTML=`<div class="modal-title">${m(h)}</div>${p(f)}`,S.classList.remove("hidden"),te(x,"#ef-tipo",()=>v(x)),te(x,"[data-dp-modo]",()=>Gs(x)),te(x,'[data-reparto-modo="consumo"]',()=>wt(x,"consumo")),te(x,'[data-reparto-modo="pago"]',()=>wt(x,"pago")),B(x,"[data-cancelar]",()=>S.classList.add("hidden")),B(x,"[data-guardar]",M=>{b(x,M.getAttribute("data-guardar")||"")&&(S.classList.add("hidden"),C())}))}function b(f,h){const C=q=>{var T;return((T=f.querySelector(q))==null?void 0:T.value)??""},S=q=>{var T;return!!((T=f.querySelector(q))!=null&&T.checked)},x=C("#ef-tipo")||"gasto",M=x==="transferencia",E=C("#ef-concepto").trim(),w=parseFloat(C("#ef-cuantia").replace(",",".")),P=C("#ef-fecha-ini"),_=C("#ef-fecha-fin")||null,A=E?!Number.isFinite(w)||w<=0?"La cuantía debe ser mayor que 0 (el signo lo pone el tipo: gasto o ingreso)":P?_&&_<P?"La fecha de fin no puede ser anterior a la de inicio":M&&C("#ef-cuenta")===(C("#ef-cuenta-dest")||"default")?"En una transferencia, la cuenta de destino tiene que ser distinta de la de origen":"":"Indica la fecha de inicio":"Escribe un concepto";if(A)return U(A,"err"),!1;const I=C("#ef-tags").split(",").map(q=>q.trim()).filter(q=>q&&q!=="transferencia"),$=M?[...new Set([...I,"transferencia"])]:[...new Set(I)],z=C("#ef-clasificacion"),D={concepto:E,tipo:x,cuantia:w,frecuencia:parseInt(C("#ef-frecuencia"),10)||1,tipoFrecuencia:C("#ef-tipo-frec")||"mensual",fechaInicio:P,fechaFin:_,diaPago:Vs(f),cuenta:C("#ef-cuenta"),cuentaDestino:M?C("#ef-cuenta-dest")||"default":void 0,activo:S("#ef-activo"),basico:!M&&S("#ef-basico"),sujetoIRPF:!M&&S("#ef-sujetoIRPF"),clasificacion:x==="gasto"?z||null:void 0,esFactura:x==="gasto"?C("#ef-factura")==="si"?!0:C("#ef-factura")==="no"?!1:void 0:void 0,imprevisto:x==="gasto"&&S("#ef-imprevisto")?!0:void 0,tags:$,repartoConsumo:M?void 0:St(f,"consumo"),repartoPago:M?void 0:St(f,"pago")};return h?(e.store.updateItem("expenses",h,D),U("Actualizado")):(e.store.addItem("expenses",D),U("Creado")),o(),!0}function y(f,h){const C=f.querySelector("[data-busqueda]");let S;C==null||C.addEventListener("input",()=>{clearTimeout(S),S=setTimeout(()=>{a.busqueda=C.value,h();const x=f.querySelector("[data-busqueda]");x==null||x.focus(),x==null||x.setSelectionRange(x.value.length,x.value.length)},250)}),te(f,"[data-expirados]",x=>{a.mostrarExpirados=x.checked,h()}),te(f,"[data-f-tipo]",x=>{a.tipo=x.value,h()}),te(f,"[data-f-cuenta]",x=>{a.cuenta=x.value,h()}),te(f,"[data-f-desde]",x=>{a.desde=x.value,h()}),te(f,"[data-f-hasta]",x=>{a.hasta=x.value,h()}),B(f,"[data-limpiar]",()=>{a.tipo="",a.cuenta="",a.desde="",a.hasta="",a.busqueda="",a.tags=new Set,h()}),B(f,"[data-limpiar-tags]",()=>{a.tags=new Set,h()}),B(f,"[data-tag]",x=>{const M=x.getAttribute("data-tag");a.tags.has(M)?a.tags.delete(M):a.tags.add(M),h()}),B(f,"[data-orden]",x=>{const M=x.getAttribute("data-orden");a.orden===M?a.sentido=a.sentido===1?-1:1:(a.orden=M,a.sentido=1),h()}),B(f,"[data-nuevo]",()=>g(null,"Nuevo gasto/ingreso",h)),B(f,"[data-editar]",x=>{const M=e.store.get("expenses").find(E=>E._id===x.getAttribute("data-editar"));M&&g(M,"Editar",h)}),B(f,"[data-duplicar]",x=>{const M=e.store.get("expenses").find(P=>P._id===x.getAttribute("data-duplicar"));if(!M)return;const{_id:E,...w}=M;g({...w,concepto:`${M.concepto} (copia)`},"Duplicar movimiento",h)}),B(f,"[data-borrar]",x=>{$e("¿Eliminar?")&&(e.store.removeItem("expenses",x.getAttribute("data-borrar")),U("Eliminado"),o(),h())}),te(f,"[data-activo]",x=>{const M=x;e.store.updateItem("expenses",M.getAttribute("data-activo"),{activo:M.checked}),o(),h()})}return{id:"expenses",route:"expenses",nombre:"Gastos e Ingresos",flagId:"expenses",seccion:1,iconoPath:Dc,iconoEmoji:"💸",mount(f){const h=()=>d(f);d(f),f.dataset.wired!=="1"&&(y(f,h),f.dataset.wired="1")}}}function la(e,t,a){return e.reduce((o,s)=>{if(s.esAmortizacion)return o;const n=Be(t,a,s.fecha);return o+(n>0?s.interes/n:s.interes)},0)}function Ys(e,t,a,o){return e.reduce((s,n)=>{const i=Be(t,a,n.fecha),r=n.esAmortizacion?n.amortizacion+n.comisionAmort:n.cuota;return s+(i>0?r/i:r)},0)+o}function zc(e,t,a){const o=e.amortizaciones||[];return o.map((s,n)=>{const i=ve({...e,amortizaciones:o.slice(0,n)}),r=ve({...e,amortizaciones:o.slice(0,n+1)});return{nominal:i.totalIntereses-r.totalIntereses,real:la(i.tabla,t,a)-la(r.tabla,t,a)}})}const to=(e,t,a="",o="")=>`<div class="stat-card">
     <div class="stat-label">${m(e)}</div>
     <div class="stat-value ${o}">${t}</div>
     ${a}
   </div>`;function jc(e,t){const a=Ao(e),o=(e.amortizaciones||[]).length>0,s=t.periodos.length>0,n=t.usarInflacion&&s,i=s?Po(t.periodos,e.fechaInicio||t.hoy,a.fechaFin||t.hoy,0):0,r=s?_o(e.tin||0,i):null,c=o&&s?zc(e,t.periodos,t.hoy):[],l=c.length?la(a.sinAmort.tabla,t.periodos,t.hoy)-la(a.tabla,t.periodos,t.hoy):null,u=l===null?null:l-a.costeTotalAmort,d=n?Ys(a.tabla,t.periodos,t.hoy,a.comAp):null,p=n&&o?Ys(a.sinAmort.tabla,t.periodos,t.hoy,a.comAp):null;return`<div class="loan-card" style="${t.completado?"opacity:0.65":""}">
    <div class="loan-card-header" data-toggle-loan="${m(e._id)}">
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        <span class="loan-card-title">${m(e.nombre)}</span>
        ${t.completado?'<span class="badge badge-active" style="background:rgba(46,230,168,0.15);color:var(--accent)">✓ Finalizado</span>':""}
        ${e.simulacion?'<span class="badge badge-sim">SIM</span>':""}
        ${e.activo?"":'<span class="badge badge-inactive">Inactivo</span>'}
        ${e.tipoTasa==="variable"?'<span class="badge badge-orange">Variable</span>':""}
        ${e.basico!==!1?'<span class="badge badge-orange" title="Cuota incluida en el colchón económico">⚑ básico</span>':""}
        ${(()=>{const v=eo(e.repartoConsumo,e.repartoPago,t.personas);return v?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(v)}">👥 reparto</span>`:""})()}
        ${(e.tags||[]).map(v=>`<span class="tag">${m(v)}</span>`).join("")}
      </div>
      <div class="loan-card-meta">
        <span class="loan-tin">${m(e.tin)}%</span>
        <span class="text-sm">${m(F(a.cuota))}/mes</span>
        <span class="text-sm">${m(a.fechaFin||"—")}</span>
        <button class="btn-icon" data-amort-loan="${m(e._id)}" title="Añadir amortización"><svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg></button>
        <button class="btn-icon" data-editar-loan="${m(e._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger" data-borrar-loan="${m(e._id)}">✕</button>
      </div>
    </div>
    <div class="loan-card-body" data-body-loan="${m(e._id)}">

      <div class="grid-4 mb-12">
        ${to("Cuota mensual",m(F(a.cuota)),t.cuotaMes>0?`<div class="stat-sub" style="color:var(--accent)">Este mes: ${m(F(t.cuotaMes))}</div>`:"")}
        ${to("Total intereses",m(F(a.totalIntereses)),o?`<div class="stat-sub" style="text-decoration:line-through;color:var(--text3)" title="Sin amortizaciones">${m(F(a.sinAmort.totalIntereses))}</div>`:"","neg")}
        <div class="stat-card">
          <div class="stat-label">Fecha fin</div>
          <div class="stat-value" style="font-size:14px">${m(a.fechaFin||"—")}</div>
          ${o&&a.fechaFin!==a.sinAmort.fechaFin?`<div class="stat-sub" style="text-decoration:line-through;color:var(--text3)" title="Sin amortizaciones">${m(a.sinAmort.fechaFin||"—")}${a.ahorroTiempo>0?` (−${a.ahorroTiempo}m)`:""}</div>`:""}
        </div>
        ${to("Total pagado",m(F(a.totalPagado)),e.capital?`<div class="stat-sub">Capital: ${m(F(e.capital))}</div>`:"","neg")}
      </div>

      <div class="grid-2 mb-12" style="gap:10px">
        <div class="stat-card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
          <div><div class="stat-label">TAE</div><div class="stat-value">${m(So(a.tae))}</div></div>
          <div><div class="stat-label">TIN</div><div class="stat-value">${m(e.tin)}%</div></div>
          ${r!==null?`<div title="Tipo de interés real (Fisher): TIN ajustado por la inflación media del ${i.toFixed(2)}% anual durante el préstamo">
                   <div class="stat-label">TIN real</div>
                   <div class="stat-value" style="color:${r<=0?"var(--accent)":r<e.tin?"var(--yellow)":"var(--text)"}">${r.toFixed(2)}%
                     <span style="font-size:10px;color:var(--text3);font-weight:400">(inf. ${i.toFixed(1)}%)</span>
                   </div>
                 </div>`:""}
          <div><div class="stat-label">Plazo original</div><div class="stat-value" style="font-size:14px">${m(e.meses)} meses</div></div>
        </div>
        <div class="stat-card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
          <div><div class="stat-label">Capital</div><div class="stat-value">${m(F(e.capital))}</div></div>
          <div><div class="stat-label">Apertura</div><div class="stat-value neg">${m(F(a.comAp))}</div></div>
          <div><div class="stat-label">Inicio</div><div class="stat-value" style="font-size:14px">${m(e.fechaInicio)}</div></div>
          ${e.diaPago?`<div><div class="stat-label">Día de cobro</div><div class="stat-value" style="font-size:14px">${m(xa(e.diaPago))}</div></div>`:""}
        </div>
      </div>

      ${o?"":`<div class="loan-optim-cta">
               <div class="loan-optim-cta-text">
                 <strong>¿Quieres pagar menos intereses?</strong>
                 Simula amortizaciones anticipadas y descubre cuánto puedes ahorrar.
               </div>
               <button class="btn-primary btn-sm" data-amort-loan="${m(e._id)}">+ Amortizar</button>
             </div>`}

      ${o?`<div class="card" style="background:var(--bg3);padding:12px;margin-bottom:12px">
               <div class="card-title" style="margin-bottom:8px;color:var(--accent)">💰 Ahorro por amortizaciones</div>
               ${l!==null?`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:10px">
                        <div><div class="stat-label">Ahorro intereses <span style="font-size:10px;color:var(--text3)">(nominal)</span></div><div class="num pos">${m(F(a.ahorroIntereses))}</div></div>
                        <div title="Intereses ahorrados en euros de hoy, descontando la inflación proyectada">
                          <div class="stat-label">Ahorro intereses <span style="font-size:10px;color:var(--yellow)">real (€ hoy)</span></div>
                          <div class="num pos" style="color:var(--yellow)">${m(F(l))}</div>
                        </div>
                        <div><div class="stat-label">Coste amortizaciones</div><div class="num neg">${m(F(a.costeTotalAmort))}</div></div>
                        <div><div class="stat-label">Ahorro neto <span style="font-size:10px;color:var(--text3)">(nominal)</span></div><div class="num ${a.ahorroNeto>=0?"pos":"neg"}">${m(F(a.ahorroNeto))}</div></div>
                        <div title="Ahorro neto en euros de hoy">
                          <div class="stat-label">Ahorro neto <span style="font-size:10px;color:var(--yellow)">real (€ hoy)</span></div>
                          <div class="num ${(u??0)>=0?"pos":"neg"}" style="color:var(--yellow)">${m(F(u??0))}</div>
                        </div>
                        <div><div class="stat-label">Plazo acortado</div><div class="num pos">${a.ahorroTiempo>0?`${a.ahorroTiempo} meses`:"—"}</div></div>
                      </div>
                      <div style="font-size:10px;color:var(--text3);margin-top:4px">Real = euros de hoy descontando una inflación media del ${i.toFixed(1)}% anual</div>`:`<div class="grid-4" style="gap:8px">
                        <div><div class="stat-label">Ahorro intereses</div><div class="num pos">${m(F(a.ahorroIntereses))}</div></div>
                        <div><div class="stat-label">Coste amortizaciones</div><div class="num neg">${m(F(a.costeTotalAmort))}</div></div>
                        <div><div class="stat-label">Ahorro neto</div><div class="num ${a.ahorroNeto>=0?"pos":"neg"}">${m(F(a.ahorroNeto))}</div></div>
                        <div><div class="stat-label">Plazo acortado</div><div class="num pos">${a.ahorroTiempo>0?`${a.ahorroTiempo} meses`:"—"}</div></div>
                      </div>`}
             </div>`:""}

      ${d!==null?Nc(e,a.totalPagado,d,p):""}

      <div class="card-title">Cuadro de amortización</div>
      <div class="table-wrap"><table>
        <thead><tr>
          <th>Mes</th><th>Fecha</th><th>Cuota</th><th>Intereses</th><th>Amort.</th><th>Cap. pendiente</th>
          ${n?'<th title="Valor de la cuota en euros de hoy descontando la inflación acumulada">Precio real (€ hoy)</th>':""}
          <th></th>
        </tr></thead>
        <tbody>${a.tabla.map(v=>Rc(v,n,t)).join("")}</tbody>
      </table></div>

      ${o?`<div class="card-title mt-12">Amortizaciones programadas</div>
             ${(e.amortizaciones||[]).map((v,g)=>Lc(e._id,v,c[g]??null)).join("")}`:""}
    </div>
  </div>`}function Nc(e,t,a,o){const s=e.tipoTasa==="variable"?'<div class="text-sm mt-8" style="color:var(--text3)">⚠ Tipo variable: el beneficio real dependerá de cómo evolucione el índice de referencia.</div>':"";if(o!==null){const r=o-a,c=r>=0;return`<div class="card mb-12" style="background:var(--bg3);padding:12px">
      <div class="card-title" style="margin-bottom:8px;color:var(--yellow)">📉 Coste ajustado a inflación</div>
      <div class="grid-3" style="gap:8px">
        <div><div class="stat-label">Real sin amortizar (€ hoy)</div><div class="num neg">${m(F(o))}</div></div>
        <div><div class="stat-label">Real con amortizar (€ hoy)</div><div class="num neg">${m(F(a))}</div></div>
        <div><div class="stat-label">${c?"Ahorro real neto":"Sobrecoste real neto"}</div>
             <div class="num ${c?"pos":"neg"}">${c?"−":"+"}${m(F(Math.abs(r)))}</div></div>
      </div>
      <div class="text-sm mt-4" style="color:var(--text3)">Comparación en euros de hoy: cuánto ahorran las amortizaciones en términos reales.</div>
      ${s}
    </div>`}const n=t-a,i=n>=0;return`<div class="card mb-12" style="background:var(--bg3);padding:12px">
    <div class="card-title" style="margin-bottom:8px;color:var(--yellow)">📉 Coste ajustado a inflación</div>
    <div class="grid-3" style="gap:8px">
      <div><div class="stat-label">Coste total nominal</div><div class="num neg">${m(F(t))}</div></div>
      <div><div class="stat-label">Coste total en € de hoy</div><div class="num ${i?"pos":"neg"}">${m(F(a))}</div></div>
      <div><div class="stat-label">${i?"Ahorro por inflación":"Sobrecoste real"}</div>
           <div class="num ${i?"pos":"neg"}">${i?"−":"+"}${m(F(Math.abs(n)))}</div></div>
    </div>
    ${s}
  </div>`}function Rc(e,t,a){let o="";if(t&&!e.esAmortizacion){const s=Be(a.periodos,a.hoy,e.fecha);o=m(F(s>0?e.cuota/s:e.cuota))}return`<tr ${e.esAmortizacion?'style="background:var(--yellow-dim)"':""}>
    <td class="num">${e.esAmortizacion?"—":m(e.mes)}</td>
    <td class="num">${m(e.fecha)}</td>
    <td class="num">${e.esAmortizacion?"—":m(F(e.cuota))}</td>
    <td class="num ${e.interes>0?"neg":""}">${m(F(e.interes))}</td>
    <td class="num">${m(F(e.amortizacion))}</td>
    <td class="num">${m(F(e.capitalPendiente))}</td>
    ${t?`<td class="num pos" style="font-size:11px">${o}</td>`:""}
    <td>${e.esAmortizacion?`<span class="badge badge-sim">AMORT${e.simulacion?" SIM":""}</span>`:""}</td>
  </tr>`}function Lc(e,t,a){return`<div class="amort-item" style="flex-wrap:wrap">
    <span class="num">${m(t.fecha)}</span>
    <span class="num">${m(F(t.cantidad))}</span>
    <span class="badge ${t.simulacion?"badge-sim":"badge-active"}">${t.simulacion?"SIM":"REAL"}</span>
    <span class="badge badge-blue">${t.tipo==="plazo"?"↓ plazo":"↓ cuota"}</span>
    ${a?`<span style="font-size:11px;color:var(--text3);margin-left:4px" title="Ahorro de intereses atribuible a esta amortización">
             Ahorro: <span class="pos">${m(F(a.nominal))}</span> nominal
             · <span style="color:var(--yellow)">${m(F(a.real))} real</span>
           </span>`:""}
    <button class="btn-icon" data-duplicar-amort="${m(e)}|${m(t._id)}" title="Duplicar" aria-label="Duplicar amortización"><svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></button>
    <button class="btn-icon" data-editar-amort="${m(e)}|${m(t._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
    <button class="btn-danger btn-sm" data-borrar-amort="${m(e)}|${m(t._id)}">✕</button>
  </div>`}const xe=(e,t,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <input class="form-input" type="${a}" id="${e}" value="${m(o)}" placeholder="${m(s)}"/></div>`,Ht=(e,t,a,o)=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <select class="form-select" id="${e}">
     ${a.map(([s,n])=>`<option value="${m(s)}"${s===o?" selected":""}>${m(n)}</option>`).join("")}
   </select></div>`,Gt=(e,t,a,o="")=>`<label class="form-label">${m(t)}</label>
   <label class="toggle"><input type="checkbox" id="${e}"${a?" checked":""}/><span class="toggle-slider"></span></label>
   ${o?`<span class="text-sm" style="margin-left:6px">${m(o)}</span>`:""}`,kc=(e,t)=>e.filter(a=>a.activo!==!1).map(a=>`<option value="${m(a._id)}"${a._id===t?" selected":""}>${m(a.nombre)}</option>`).join("");function Oc(e,t,a,o=oe()){return`
    <div class="grid-2">
      ${xe("f-nombre","Nombre del préstamo","text",(e==null?void 0:e.nombre)??"","Ej: Hipoteca ING")}
      ${xe("f-capital","Importe pendiente (€)","number",(e==null?void 0:e.capital)??"","150000")}
    </div>
    <div class="grid-3 mt-8">
      ${xe("f-tin","Tipo de interés TIN (%)","number",(e==null?void 0:e.tin)??"","2.5")}
      ${xe("f-meses","Plazo (meses)","number",(e==null?void 0:e.meses)??"","360")}
      ${xe("f-fecha","Fecha de inicio","date",(e==null?void 0:e.fechaInicio)??o)}
    </div>

    <details class="form-advanced mt-12"${e!=null&&e._id?" open":""}>
      <summary class="form-advanced-summary">Opciones</summary>
      <div class="form-advanced-body">
        <div class="grid-2 mt-8">
          <div class="form-group"><label class="form-label">Cuenta bancaria</label>
            <select class="form-select" id="f-cuenta">${kc(t,(e==null?void 0:e.cuenta)??"default")}</select></div>
          ${Hs(e==null?void 0:e.diaPago,"loan")}
        </div>
        <div class="mt-8">
          ${Ht("f-tipo-tasa","Tipo de interés",[["fijo","Tipo fijo — la cuota no varía"],["variable","Tipo variable — la cuota puede cambiar con el mercado"]],(e==null?void 0:e.tipoTasa)??"fijo")}
        </div>
        <div class="grid-2 mt-8">
          ${xe("f-com-ap","Com. apertura (%)","number",(e==null?void 0:e.comisionApertura)??0,"1")}
          ${xe("f-com-am","Com. amort. anticipada (%)","number",(e==null?void 0:e.comisionAmort)??0,"0.5")}
        </div>
        <div class="form-group mt-8">
          <label class="form-label">Etiquetas (separadas por coma)</label>
          <input class="form-input" type="text" id="f-tags" value="${m(((e==null?void 0:e.tags)??[]).join(", "))}" placeholder="hipoteca, vivienda"/>
        </div>
        <div class="form-row mt-8">
          ${Gt("f-basico","Gasto básico",(e==null?void 0:e.basico)!==!1,"Incluir la cuota en el cálculo del colchón económico")}
        </div>
        ${It("Reparto de consumo",e==null?void 0:e.repartoConsumo,a,"consumo")}
        ${It("Reparto de pago",e==null?void 0:e.repartoPago,a,"pago")}
        <div class="form-row mt-8" style="flex-wrap:wrap;row-gap:6px">
          ${Gt("f-activo","Activo",(e==null?void 0:e.activo)!==!1)}
          <span style="margin-left:12px"></span>
          ${Gt("f-sim","Simulación",!!(e!=null&&e.simulacion))}
          <span style="margin-left:12px"></span>
          ${Gt("f-mostrar-fin","Mostrar fin en dashboard",(e==null?void 0:e.mostrarFechaFinEnDashboard)!==!1)}
        </div>
      </div>
    </details>

    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-loan="${m((e==null?void 0:e._id)??"")}">Guardar</button>
    </div>`}function Bc(e,t,a=oe()){return`
    <div class="grid-2">
      ${xe("am-fecha","Fecha","date",(t==null?void 0:t.fecha)??a)}
      ${xe("am-cant","Cantidad (€)","number",(t==null?void 0:t.cantidad)??"","10000")}
    </div>
    <div class="mt-8">
      ${Ht("am-tipo","Efecto",[["cuota","Reducir cuota (mantener plazo)"],["plazo","Reducir plazo (mantener cuota)"]],(t==null?void 0:t.tipo)??"cuota")}
    </div>
    <div class="form-row mt-8">
      ${Gt("am-sim","Simulación",!!(t!=null&&t.simulacion))}
    </div>
    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-amort="${m(e)}|${m((t==null?void 0:t._id)??"")}">${t!=null&&t._id?"Guardar cambios":"Añadir"}</button>
    </div>`}const Hc="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z";function Gc(e){const t=e.hoy??oe;let a=!1;const o=new Set;let s=null;const n=()=>{var M;return(M=e.onDatosCambiados)==null?void 0:M.call(e)};function i(M){const E=M.filter(P=>P.activo);if(E.length<2)return"";const w=(P,_)=>`<button class="btn-secondary btn-sm" data-persona-tab="${P===null?"":m(P)}"
               style="${s===P?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">${m(_)}</button>`;return`<div class="flex gap-6 mb-8 flex-wrap">
      ${w(null,"Todas")}
      ${E.map(P=>w(P._id,P.nombre)).join("")}
    </div>`}function r(M){if(!M.activo||M.simulacion)return!1;const E=ve(M).tabla.filter(w=>!w.esAmortizacion);return E.length===0?!0:E[E.length-1].fecha<t()}function c(M,E){const w=t(),P=w.slice(0,7),_=new Map;let A=0;for(const I of M){if(!I.activo||I.simulacion||E.has(I._id)||(I.fechaInicio||"")>w)continue;const $=ve(I).tabla.filter(D=>!D.esAmortizacion&&D.fecha.startsWith(P)),z=$.length>0?$[0].cuota:0;_.set(I._id,z),A+=z}return{porLoan:_,total:A,activos:[..._.values()].filter(I=>I>0).length}}function l(M){const E=t().slice(0,7),w=[];for(const P of M){if(!P.activo||P.simulacion)continue;const _=ve(P).tabla.filter(I=>!I.esAmortizacion),A=_[_.length-1];A&&A.fecha.slice(0,7)===E&&w.push({loan:P,cuota:A.cuota})}return w}function u(M){return M.length<=1?M[0]??"":`${M.slice(0,-1).join(", ")} y ${M[M.length-1]}`}function d(M){const E=e.store.get("config"),w=E.dashboardStart,P=E.dashboardEnd,_=Math.max(1,(J(P).getTime()-J(w).getTime())/(30.44*864e5));let A=0;for(const I of M)!I.activo||I.simulacion||(A+=ve(I).tabla.filter($=>!$.esAmortizacion&&$.fecha>=w&&$.fecha<=P).reduce(($,z)=>$+z.cuota,0));return{media:A/_,desde:w,hasta:P}}function p(M){const E=e.store.get("personas"),w=Jt(E),P=[...e.store.get("loans")].sort((L,j)=>j.tin-L.tin),_=s?P.filter(L=>Sa(L.repartoConsumo,L.repartoPago,w).has(s)):P,A=new Set(_.filter(r).map(L=>L._id)),I=a?_:_.filter(L=>!A.has(L._id)),$=c(P,new Set(P.filter(r).map(L=>L._id))),z=d(P),D=l(P),q=e.store.get("config"),T=e.store.get("inflacion"),R=new Date(J(t())).toLocaleDateString("es-ES",{month:"long",year:"numeric"});M.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Mis <span>Préstamos</span></h1>
        <div class="page-actions">
          ${A.size>0?`<button class="btn-secondary btn-sm" data-toggle-finalizados>${a?"Ocultar":"Mostrar"} finalizados (${A.size})</button>`:""}
          <button class="btn-primary" data-nuevo-loan>+ Nuevo préstamo</button>
        </div>
      </div>
      ${i(E)}
      ${D.length>0?`<div class="card mb-14" style="padding:12px 16px;background:rgba(46,230,168,0.07);border:1px solid rgba(46,230,168,0.25)">
               <div style="display:flex;gap:10px;align-items:flex-start">
                 <span style="font-size:16px">🎉</span>
                 <div style="font-size:13px;color:var(--text)">
                   Este mes se ${D.length===1?"acaba":"acaban"} ${m(u(D.map(L=>L.loan.nombre)))}
                   — te liberará <strong style="color:var(--accent)">${m(F(D.reduce((L,j)=>L+j.cuota,0)))}</strong> de cuotas para el mes que viene.
                 </div>
               </div>
             </div>`:""}
      ${$.total>0||z.media>.01?`<div class="card mb-14" style="padding:14px 18px">
               <div class="flex gap-24 items-center flex-wrap">
                 ${$.total>0?`<div>
                          <div class="stat-label">Cuotas este mes (${m(R)})</div>
                          <div style="font-family:var(--font-mono);font-size:24px;font-weight:700;color:var(--text);margin-top:2px">${m(F($.total))}</div>
                          <div class="text-sm" style="color:var(--text3);margin-top:2px">${$.activos} préstamo${$.activos!==1?"s":""} activo${$.activos!==1?"s":""} este mes</div>
                        </div>`:""}
                 ${z.media>.01?`<div>
                          <div class="stat-label">Cuota media del período</div>
                          <div style="font-family:var(--font-mono);font-size:24px;font-weight:700;color:var(--text2);margin-top:2px">${m(F(z.media))}<span style="font-size:13px;font-weight:400;color:var(--text3);margin-left:4px">/mes</span></div>
                          <div class="text-sm" style="color:var(--text3);margin-top:2px">${m(z.desde)} → ${m(z.hasta)}</div>
                        </div>`:""}
               </div>
             </div>`:""}
      <div id="loans-list">
        ${I.length===0?'<div class="text-sm" style="text-align:center;padding:40px 0">Sin préstamos.</div>':I.map(L=>jc(L,{periodos:T,usarInflacion:!!q.usarInflacion,hoy:t(),cuotaMes:$.porLoan.get(L._id)??0,completado:A.has(L._id),personas:E})).join("")}
      </div>`;for(const L of M.querySelectorAll("[data-body-loan]"))o.has(L.dataset.bodyLoan??"")&&L.classList.add("open")}const v=()=>document.getElementById("modal-overlay"),g=()=>ze(),b=()=>{var M;return(M=v())==null?void 0:M.classList.add("hidden")};function y(M,E){const w=v(),P=g();return!w||!P?null:(P.innerHTML=`<div class="modal-title">${m(M)}</div>${E}`,w.classList.remove("hidden"),B(P,"[data-cancelar]",b),P)}function f(M,E){const w=M?e.store.get("loans").find(_=>_._id===M)??null:null,P=y(M?"Editar préstamo":"Nuevo préstamo",Oc(w,e.store.get("accounts"),e.store.get("personas"),t()));P&&(P.addEventListener("change",_=>{const A=_.target;A!=null&&A.matches("[data-dp-modo]")&&Gs(P),A!=null&&A.matches('[data-reparto-modo="consumo"]')&&wt(P,"consumo"),A!=null&&A.matches('[data-reparto-modo="pago"]')&&wt(P,"pago")}),B(P,"[data-guardar-loan]",_=>{h(P,_.getAttribute("data-guardar-loan")||"")&&(b(),E())}))}function h(M,E){const w=D=>{var q;return((q=M.querySelector(D))==null?void 0:q.value)??""},P=D=>{var q;return!!((q=M.querySelector(D))!=null&&q.checked)},_=w("#f-nombre").trim(),A=parseFloat(w("#f-capital")),I=parseFloat(w("#f-tin")),$=parseInt(w("#f-meses"),10);if(!_||!Number.isFinite(A)||!Number.isFinite(I)||!Number.isFinite($))return U("Completa los campos obligatorios","err"),!1;const z={nombre:_,capital:A,tin:I,meses:$,fechaInicio:w("#f-fecha"),comisionApertura:parseFloat(w("#f-com-ap"))||0,comisionAmort:parseFloat(w("#f-com-am"))||0,diaPago:Vs(M),cuenta:w("#f-cuenta"),simulacion:P("#f-sim"),activo:P("#f-activo"),mostrarFechaFinEnDashboard:P("#f-mostrar-fin"),tipoTasa:w("#f-tipo-tasa"),basico:P("#f-basico"),tags:w("#f-tags").split(",").map(D=>D.trim()).filter(Boolean),repartoConsumo:St(M,"consumo"),repartoPago:St(M,"pago")};return E?(e.store.updateItem("loans",E,z),U("Préstamo actualizado")):(e.store.addItem("loans",{...z,amortizaciones:[]}),U("Préstamo creado")),n(),!0}function C(M,E,w,{duplicar:P=!1}={}){const _=e.store.get("loans").find(D=>D._id===M);if(!_)return;const A=E?(_.amortizaciones||[]).find(D=>D._id===E)??null:null;if(P&&!A)return;const I=P&&A?{...A,_id:""}:A,z=y(P?"Duplicar amortización":E?"Editar amortización":"Añadir amortización",Bc(M,I,t()));z&&B(z,"[data-guardar-amort]",D=>{const[q,T]=(D.getAttribute("data-guardar-amort")||"").split("|");S(z,q,T)&&(b(),w([q]))})}function S(M,E,w){var q;const P=T=>{var R;return((R=M.querySelector(T))==null?void 0:R.value)??""},_=P("#am-fecha"),A=parseFloat(P("#am-cant"));if(!_||!Number.isFinite(A)||A<=0)return U("Fecha y cantidad requeridas","err"),!1;const I=e.store.get("loans").find(T=>T._id===E);if(!I)return!1;const $={fecha:_,cantidad:A,tipo:P("#am-tipo"),simulacion:!!((q=M.querySelector("#am-sim"))!=null&&q.checked)},z=I.amortizaciones||[],D=w?z.map(T=>T._id===w?{...T,...$}:T):[...z,{_id:Date.now().toString(36),...$}];return e.store.updateItem("loans",E,{amortizaciones:D}),U(w?"Amortización actualizada":"Amortización añadida"),n(),!0}function x(M,E){B(M,"[data-toggle-finalizados]",()=>{a=!a,E()}),B(M,"[data-persona-tab]",w=>{s=w.getAttribute("data-persona-tab")||null,E()}),B(M,"[data-nuevo-loan]",()=>f(null,E)),B(M,"[data-toggle-loan]",(w,P)=>{var $;if(($=P.target)!=null&&$.closest("button"))return;const _=w.getAttribute("data-toggle-loan"),A=[...M.querySelectorAll("[data-body-loan]")].find(z=>z.dataset.bodyLoan===_);(A==null?void 0:A.classList.toggle("open"))?o.add(_):o.delete(_)}),B(M,"[data-editar-loan]",w=>f(w.getAttribute("data-editar-loan"),E)),B(M,"[data-borrar-loan]",w=>{if(!$e("¿Eliminar préstamo?"))return;const P=w.getAttribute("data-borrar-loan");e.store.removeItem("loans",P),o.delete(P),U("Eliminado"),n(),E()}),B(M,"[data-amort-loan]",w=>{const P=w.getAttribute("data-amort-loan");o.add(P),C(P,null,E)}),B(M,"[data-duplicar-amort]",w=>{const[P,_]=(w.getAttribute("data-duplicar-amort")||"").split("|");o.add(P),C(P,_,E,{duplicar:!0})}),B(M,"[data-editar-amort]",w=>{const[P,_]=(w.getAttribute("data-editar-amort")||"").split("|");o.add(P),C(P,_,E)}),B(M,"[data-borrar-amort]",w=>{const[P,_]=(w.getAttribute("data-borrar-amort")||"").split("|"),A=e.store.get("loans").find(I=>I._id===P);A&&(e.store.updateItem("loans",P,{amortizaciones:(A.amortizaciones||[]).filter(I=>I._id!==_)}),U("Amortización eliminada"),n(),E([P]))})}return{id:"loans",route:"loans",nombre:"Préstamos",flagId:"loans",seccion:1,iconoPath:Hc,iconoEmoji:"🏦",mount(M){const E=(w=[])=>{for(const P of w)o.add(P);p(M)};p(M),M.dataset.wired!=="1"&&(x(M,E),M.dataset.wired="1")}}}const ao=6.35;function Ct(e){return(e.retribucionFlexible||[]).reduce((t,a)=>t+(a.importe||0)*12,0)}function Ws(e){return Math.max(0,(e.bruto||0)-Ct(e))}function Vc(e){return[...e].sort((t,a)=>(a.bruto||0)-(t.bruto||0)||String(t._id).localeCompare(String(a._id)))}function Uc(e){const t=e.reduce((i,r)=>i+(r.bruto||0),0),a=e.reduce((i,r)=>i+Ct(r),0),o=Math.max(0,t-a),s=Ve(t,a),n=new Map;for(const i of e)n.set(i._id,o>0?s*(Ws(i)/o):0);return n}function Ks(e,t,a){if(e.irpfModo==="manual")return Ws(e)*((e.irpfPct||0)/100);if(!t||t.length===0)return Pe(Ve(e.bruto||0,Ct(e)),a);const o=Vc(t.filter(i=>i.irpfModo!=="manual")),s=Uc(t);let n=0;for(const i of o){const r=s.get(i._id)??0;if(i._id===e._id)return Pe(n+r,a)-Pe(n,a);n+=r}return Pe(Ve(e.bruto||0,Ct(e)),a)}function Yc(e,t){return e.reduce((a,o)=>a+Ks(o,e,t),0)}function Wc(e,t){var s;const a=[...t||[]].sort((n,i)=>n[0]-i[0]);let o=((s=a[0])==null?void 0:s[1])??19;for(const[n,i]of a)if(e>=n)o=i;else break;return o}function Kc(e,t){if(!e||e.length===0)return 0;const a=e.reduce((s,n)=>s+(n.bruto||0),0),o=e.reduce((s,n)=>s+Ct(n),0);return Wc(Ve(a,o),t)}function Jc(e,t,a){const o=e.bruto||0,s=Ct(e),n=Math.max(0,o-s),i=e.nPagas||12,r=e.ssPct??ao,c=n*(r/100),l=Ks(e,t,a);return{brutoAnual:o,flexAnual:s,baseDineraria:n,nPagas:i,ssPct:r,ssAnual:c,irpfAnual:l,irpfPct:n>0?l/n*100:0,netoPorPaga:(n-c-l)/i}}function Qc(e){const t=new Map,a=[];for(const o of e){const s=o.grupoNomina||"";if(!s){a.push(o);continue}const n=t.get(s)??[];n.push(o),t.set(s,n)}return{grupos:t,sueltas:a}}const Xc={transporte:125,restaurante:220,otros:null},Zc={transporte:"Transporte",restaurante:"Restaurante",otros:"Otros"},el=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],Mt=(e,t,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <input class="form-input" type="${a}" id="${e}" value="${m(o)}" placeholder="${m(s)}"/></div>`,tl=(e,t)=>e.filter(a=>a.activo!==!1).map(a=>`<option value="${m(a._id)}"${a._id===t?" selected":""}>${m(a.nombre)}</option>`).join("");function al(e,t){const a=e.map((n,i)=>{const r=t.find(u=>u._id===n.cuenta),c=Xc[n.tipo],l=c!=null&&n.importe>c;return`<div class="flex gap-8 items-center" style="padding:5px 0;border-bottom:1px solid var(--border)">
        <span class="badge badge-blue" style="min-width:88px;text-align:center">${m(Zc[n.tipo]??n.tipo)}</span>
        <span style="flex:1;font-size:12px">${m(F(n.importe))}/mes${l?` <span style="color:var(--red)" title="Supera el límite orientativo de ${m(F(c))}/mes">⚠</span>`:""}</span>
        <span style="font-size:11px;color:var(--text3);min-width:120px">${r?m(r.nombre):'<span style="color:var(--yellow)">Sin cuenta</span>'}</span>
        <button class="btn-danger btn-sm" data-flex-borrar="${i}">✕</button>
      </div>`}).join(""),o=t.filter(n=>(n.modeloFondo||"cuenta")!=="pension"&&n.activo!==!1),s=o.filter(n=>(n.modeloFondo||"cuenta")==="beneficio");return`<div style="margin-bottom:8px">${a||'<div style="font-size:12px;color:var(--text3);padding:4px 0">Sin componentes. Añade transporte o restaurante.</div>'}</div>
    <div class="grid-3 mt-6" style="gap:6px">
      <select class="form-select" id="fc-tipo" style="font-size:12px">
        <option value="transporte">Transporte</option>
        <option value="restaurante">Restaurante</option>
        <option value="otros">Otros</option>
      </select>
      <input class="form-input" type="number" id="fc-importe" placeholder="€/mes" min="0" style="font-size:12px"/>
      <select class="form-select" id="fc-cuenta" style="font-size:12px">
        <option value="">Sin cuenta vinculada</option>
        ${o.map(n=>`<option value="${m(n._id)}">${m(n.nombre)}${(n.modeloFondo||"cuenta")==="beneficio"?" ★":""}</option>`).join("")}
      </select>
    </div>
    ${s.length===0?'<div class="text-sm mt-4" style="color:var(--text3)">Tip: crea una cuenta de tipo "Tarjeta beneficio" en <em>Cuentas y Ahorro</em> para vincularla aquí (★).</div>':""}
    <button class="btn-secondary btn-sm mt-6" data-flex-anadir>+ Añadir componente</button>`}function ol(e,t){const a=t.hoy??oe(),o=(e==null?void 0:e.nPagas)??12,s=[12,14,16].includes(o);return`
    <div class="grid-2">
      ${Mt("nf-nombre","Nombre / Empresa","text",(e==null?void 0:e.nombre)??"","Ej: Empresa S.A.")}
      ${Mt("nf-bruto","Bruto anual (€)","number",(e==null?void 0:e.bruto)??"","30000")}
    </div>
    <div class="grid-2 mt-8">
      <div class="form-group"><label class="form-label">Número de pagas</label>
        <select class="form-select" id="nf-npagas">
          ${[12,14,16].map(n=>`<option value="${n}"${s&&o===n?" selected":""}>${n} pagas</option>`).join("")}
          <option value="custom"${s?"":" selected"}>Personalizado</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Cuenta</label>
        <select class="form-select" id="nf-cuenta">${tl(t.accounts,(e==null?void 0:e.cuenta)??t.cuentaPrincipal)}</select></div>
    </div>
    <div id="nf-preview" class="card mt-12" style="background:var(--surface2);padding:12px;font-size:13px"></div>

    <details class="form-advanced mt-12"${e!=null&&e._id?" open":""}>
      <summary class="form-advanced-summary">Opciones</summary>
      <div class="form-advanced-body">
        <div class="grid-2 mt-8">
          ${Mt("nf-fecha-ini","Fecha inicio","date",(e==null?void 0:e.fechaInicio)??a)}
          ${Mt("nf-fecha-fin","Fecha fin (opcional)","date",(e==null?void 0:e.fechaFin)??"")}
        </div>
        <div class="grid-2 mt-8">
          ${Mt("nf-grupo","Grupo (opcional)","text",(e==null?void 0:e.grupoNomina)??"","Ej: Empresa principal")}
          <div class="form-group"><label class="form-label">Mes actualización IPC (opcional)</label>
            <select class="form-select" id="nf-mes-ipc">
              <option value="">Sin ajuste IPC</option>
              ${el.map((n,i)=>`<option value="${i+1}"${(e==null?void 0:e.mesActualizacionIPC)===i+1?" selected":""}>${m(n)} (${i+1})</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="grid-2 mt-8">
          <div class="form-group" id="nf-custom-pagas-wrap"${s?' style="display:none"':""}>
            <label class="form-label">Nº pagas (personalizado)</label>
            <input class="form-input" type="number" id="nf-npagas-custom" min="1" max="24" value="${o}"/>
          </div>
          <div class="form-group"><label class="form-label">Modo IRPF</label>
            <select class="form-select" id="nf-irpfmodo">
              <option value="auto"${((e==null?void 0:e.irpfModo)??"auto")==="auto"?" selected":""}>Auto (tramos)</option>
              <option value="manual"${(e==null?void 0:e.irpfModo)==="manual"?" selected":""}>Manual (%)</option>
            </select>
          </div>
        </div>
        <div id="nf-irpfpct-wrap" class="mt-8"${(e==null?void 0:e.irpfModo)==="manual"?"":' style="display:none"'}>
          ${Mt("nf-irpfpct","Retención IRPF (%)","number",(e==null?void 0:e.irpfPct)??0,"20")}
        </div>
        <div class="grid-3 mt-8">
          <div class="form-group"><label class="form-label">Representación en predicciones</label>
            <select class="form-select" id="nf-representacion">
              <option value="detallado"${((e==null?void 0:e.representacion)??"detallado")==="detallado"?" selected":""}>Detallado (bruto + gastos SS/IRPF)</option>
              <option value="simplificado"${(e==null?void 0:e.representacion)==="simplificado"?" selected":""}>Simplificado (neto directo)</option>
            </select>
          </div>
          <div class="form-group"><label class="form-label">Cotización SS empleado (%)</label>
            <input class="form-input" type="number" id="nf-sspct" value="${((e==null?void 0:e.ssPct)??ao).toFixed(2)}" min="0" max="50" step="0.01" placeholder="6.35"/>
            <div class="text-sm mt-4" style="color:var(--text3)">CC 4,70 + Desempleo 1,55 + FP 0,10 + MEI 0,13</div>
          </div>
        </div>
        <div class="mt-12" style="border-top:1px solid var(--border);padding-top:12px">
          <div style="font-weight:600;font-size:13px;margin-bottom:6px">Retribución flexible
            <span style="font-weight:400;color:var(--text3);font-size:11px">(art. 42 LIRPF — exento IRPF y SS)</span></div>
          <div class="auth-hint mb-8" style="border-color:var(--accent)">
            Los importes mensuales reducen la base IRPF. Límites orientativos:
            <strong>transporte €125/mes</strong> (€1.500/año) · <strong>restaurante €220/mes</strong> (~€11/día × 20 días).
          </div>
          <div id="flex-comp-container"></div>
        </div>
        ${It("Reparto de consumo",e==null?void 0:e.repartoConsumo,t.personas,"consumo")}
        ${It("Reparto de pago",e==null?void 0:e.repartoPago,t.personas,"pago")}
      </div>
    </details>

    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-nomina="${m((e==null?void 0:e._id)??"")}">Guardar</button>
    </div>`}function Js(e,t){const a=i=>{var r;return((r=e.querySelector(i))==null?void 0:r.value)??""},o=(i,r=0)=>{const c=parseFloat(a(i));return Number.isFinite(c)?c:r},s=a("#nf-npagas"),n=s==="custom"?parseInt(a("#nf-npagas-custom"),10)||12:parseInt(s,10)||12;return{nombre:a("#nf-nombre").trim(),bruto:o("#nf-bruto"),nPagas:n,irpfModo:a("#nf-irpfmodo")||"auto",irpfPct:o("#nf-irpfpct"),ssPct:o("#nf-sspct",ao),representacion:a("#nf-representacion")||"detallado",fechaInicio:a("#nf-fecha-ini"),fechaFin:a("#nf-fecha-fin")||null,cuenta:a("#nf-cuenta"),grupoNomina:a("#nf-grupo").trim(),mesActualizacionIPC:parseInt(a("#nf-mes-ipc"),10)||null,retribucionFlexible:t,repartoConsumo:St(e,"consumo"),repartoPago:St(e,"pago")}}function sl(e,t,a,o){const s=Js(e,t),n=t.reduce((f,h)=>f+(h.importe||0)*12,0),i=Math.max(0,s.bruto-n),r=i*(s.ssPct/100),c=s.irpfModo==="manual"?i*(s.irpfPct/100):Pe(Ve(s.bruto,n),a.tramos),l=i-r-c,u=i/s.nPagas,d=r/s.nPagas,p=c/s.nPagas,v=u-d-p,g=s.grupoNomina?a.nominas.filter(f=>f.grupoNomina===s.grupoNomina&&f._id!==o):[],b=g.length>0?`<div style="margin-top:6px;color:var(--yellow);font-size:11px">⚡ En el grupo "${m(s.grupoNomina)}" con ${m(g.map(f=>f.nombre).join(", "))} — el IRPF final se calculará al tipo marginal del grupo.</div>`:"",y=n>0?`<span style="color:var(--text2)">Retrib. flexible:</span><span style="color:var(--accent)">-${m(F(n))}/año (exento IRPF y SS)</span>
         <span style="color:var(--text2)">Base dineraria:</span><span>${m(F(i))}</span>`:"";return`<strong>Vista previa</strong>
    <div style="margin-top:8px;display:grid;grid-template-columns:1fr 1fr;gap:4px">
      <span style="color:var(--text2)">Bruto total:</span><span>${m(F(s.bruto))}</span>
      ${y}
      <span style="color:var(--text2)">SS empleado:</span><span class="neg">-${m(F(r))} (${s.ssPct.toFixed(2)}%)</span>
      <span style="color:var(--text2)">IRPF anual:</span><span class="neg">-${m(F(c))} (${i>0?(c/i*100).toFixed(1):"0"}%)</span>
      <span style="color:var(--text2)">Neto dinerario:</span><span class="pos">${m(F(l))}</span>
      ${n>0?`<span style="color:var(--text2)">+ Beneficios especie:</span><span style="color:var(--accent)">${m(F(n))}</span>`:""}
      <span style="color:var(--text2)">Neto/paga:</span><span style="font-weight:600">${m(F(v))}</span>
      <span style="color:var(--text2)">En predicciones:</span><span style="font-size:11px">${s.representacion==="simplificado"?`ingreso ${m(F(v))}/paga`:`ingreso ${m(F(u))} − SS ${m(F(d))} − IRPF ${m(F(p))}`}${n>0?" + recargas flex":""}</span>
    </div>${b}`}function nl(e,t,a,o){const s=()=>{const r=e.querySelector("#flex-comp-container");r&&(r.innerHTML=al(t,a.accounts))},n=()=>{const r=e.querySelector("#nf-preview");r&&(r.innerHTML=sl(e,t,a,o))},i=()=>{var c,l;const r=(u,d)=>{const p=e.querySelector(u);p&&(p.style.display=d?"":"none")};r("#nf-custom-pagas-wrap",((c=e.querySelector("#nf-npagas"))==null?void 0:c.value)==="custom"),r("#nf-irpfpct-wrap",((l=e.querySelector("#nf-irpfmodo"))==null?void 0:l.value)==="manual"),n()};e.addEventListener("input",r=>{var c;(c=r.target)!=null&&c.closest("#nf-bruto, #nf-irpfpct, #nf-npagas-custom, #nf-grupo, #nf-sspct")&&n()}),te(e,"#nf-npagas, #nf-irpfmodo, #nf-representacion",i),te(e,'[data-reparto-modo="consumo"]',()=>wt(e,"consumo")),te(e,'[data-reparto-modo="pago"]',()=>wt(e,"pago")),B(e,"[data-flex-anadir]",()=>{var l,u,d;const r=((l=e.querySelector("#fc-tipo"))==null?void 0:l.value)||"transporte",c=parseFloat(((u=e.querySelector("#fc-importe"))==null?void 0:u.value)??"")||0;if(!c)return U("Importe requerido","err");t.push({_id:Date.now().toString(36),tipo:r,importe:c,cuenta:((d=e.querySelector("#fc-cuenta"))==null?void 0:d.value)||""}),s(),n()}),B(e,"[data-flex-borrar]",r=>{t.splice(Number(r.getAttribute("data-flex-borrar")),1),s(),n()}),s(),n()}const Qs=e=>e.slice(0,3).map(([,t])=>`${t}%`).join(" · ")+(e.length>3?" …":"");function il(e){let t=null,a=[];const o=()=>document.getElementById("modal-overlay"),s=()=>ze(),n=()=>{var p;return(p=o())==null?void 0:p.classList.add("hidden")},i=()=>e.store.get("config").tramos_irpf??Ge;function r(p,v){const g=o(),b=s();return!g||!b?null:(b.innerHTML=`<div class="modal-title">${m(p)}</div>${v}`,g.classList.remove("hidden"),B(b,"[data-cerrar]",n),b)}function c(){t=null;const p=[...e.store.get("tramosIRPFHistorico")].sort((b,y)=>b.año-y.año),v="display:grid;grid-template-columns:90px 1fr auto;gap:0;padding:10px 12px;border-top:1px solid var(--border);align-items:center",g=r("Tramos IRPF por ejercicio",`
      <div class="text-sm mb-12" style="color:var(--text2)">
        Tabla de tramos marginales del IRPF (rendimientos del trabajo) por ejercicio fiscal.
        Si un año no tiene tabla específica se usa la más reciente anterior, o la tabla por defecto.
      </div>
      <div style="border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:14px">
        <div style="display:grid;grid-template-columns:90px 1fr auto;background:var(--bg3);padding:8px 12px;font-size:11px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px">
          <span>Ejercicio</span><span>Tramos (resumen)</span><span></span>
        </div>
        <div style="${v}">
          <span style="font-weight:600;font-size:13px">Por defecto</span>
          <span class="text-sm" style="color:var(--text2)">${m(Qs(i()))}</span>
          <button class="btn-secondary btn-sm" data-editar-tabla="default">Editar</button>
        </div>
        ${p.map(b=>`<div style="${v}">
              <span style="font-weight:600;font-size:13px">${b.año}</span>
              <span class="text-sm" style="color:var(--text2)">${m(Qs(b.tramos))}</span>
              <div class="flex gap-6">
                <button class="btn-secondary btn-sm" data-editar-tabla="${b.año}">Editar</button>
                <button class="btn-danger btn-sm" data-borrar-tabla="${b.año}">✕</button>
              </div>
            </div>`).join("")}
      </div>
      <div class="flex gap-8 items-center mt-4">
        <input class="form-input" type="number" id="irpf-new-year" placeholder="Año (ej: ${e.año()})" style="width:130px;flex:none" min="2000" max="2100"/>
        <button class="btn-secondary" data-anadir-anyo>+ Añadir tabla para año</button>
      </div>
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-cerrar>Cerrar</button>
      </div>`);g&&(B(g,"[data-editar-tabla]",b=>{const y=b.getAttribute("data-editar-tabla");d(y==="default"?"default":Number(y))}),B(g,"[data-borrar-tabla]",b=>{const y=Number(b.getAttribute("data-borrar-tabla"));$e(`¿Eliminar la tabla del ejercicio ${y}?`)&&(e.store.set("tramosIRPFHistorico",e.store.get("tramosIRPFHistorico").filter(f=>f.año!==y)),U(`Tabla ${y} eliminada`),e.onDatosCambiados(),c())}),B(g,"[data-anadir-anyo]",()=>{var f;const b=parseInt(((f=g.querySelector("#irpf-new-year"))==null?void 0:f.value)??"",10);if(!b||b<2e3||b>2100)return U("Año inválido","err");const y=e.store.get("tramosIRPFHistorico");if(y.some(h=>h.año===b))return U("Ya existe una tabla para ese año","err");e.store.set("tramosIRPFHistorico",[...y,{_id:Date.now().toString(36),año:b,tramos:i().map(h=>[...h])}]),e.onDatosCambiados(),d(b)}))}function l(){return a.map(([p,v],g)=>`<div class="grid-2 mt-8">
          <input class="form-input" type="number" data-tr-min="${g}" value="${p}" placeholder="Desde €" min="0"/>
          <div class="flex gap-8">
            <input class="form-input" type="number" data-tr-pct="${g}" value="${v}" placeholder="%" min="0" max="100" style="flex:1"/>
            <button class="btn-danger" data-tr-borrar="${g}">✕</button>
          </div>
        </div>`).join("")}function u(p){a=[...p.querySelectorAll("[data-tr-min]")].map((g,b)=>{const y=p.querySelector(`[data-tr-pct="${b}"]`);return[parseFloat(g.value)||0,parseFloat((y==null?void 0:y.value)??"")||0]})}function d(p){var h;t=p;const v=e.store.get("tramosIRPFHistorico");a=(p==="default"?i():((h=v.find(C=>C.año===p))==null?void 0:h.tramos)??i()).map(C=>[...C]);const b=p==="default"?"tabla por defecto":`ejercicio ${p}`,y=r(`Tramos IRPF — ${p==="default"?"Por defecto":p}`,`
      <button class="btn-secondary btn-sm mb-12" data-volver>← Volver a la lista</button>
      <div class="text-sm mb-8" style="color:var(--text2)">Tramos marginales IRPF — ${m(b)}. Orden ascendente por base imponible.</div>
      <div id="irpf-tramos-rows">${l()}</div>
      <button class="btn-secondary btn-sm mt-8" data-tr-anadir>+ Añadir tramo</button>
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-volver>Cancelar</button>
        <button class="btn-primary" data-tr-guardar>Guardar</button>
      </div>`);if(!y)return;const f=()=>{const C=y.querySelector("#irpf-tramos-rows");C&&(C.innerHTML=l())};B(y,"[data-volver]",c),B(y,"[data-tr-anadir]",()=>{u(y),a.push([0,0]),f()}),B(y,"[data-tr-borrar]",C=>{u(y),a.splice(Number(C.getAttribute("data-tr-borrar")),1),f()}),B(y,"[data-tr-guardar]",()=>{u(y);const C=[...a].sort((S,x)=>S[0]-x[0]);if(C.length===0)return U("Añade al menos un tramo","err");t==="default"?(e.store.patchConfig({tramos_irpf:C}),U("Tabla por defecto guardada")):(e.store.set("tramosIRPFHistorico",e.store.get("tramosIRPFHistorico").map(S=>S.año===t?{...S,tramos:C}:S)),U(`Tabla ${t} guardada`)),e.onDatosCambiados(),c()})}return{abrir:c}}const Xs=1500,ot=(e,t,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <input class="form-input" type="${a}" id="${e}" value="${m(o)}" placeholder="${m(s)}"/></div>`,rl=(e,t,a,o)=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <select class="form-select" id="${e}">
     ${a.map(([s,n])=>`<option value="${m(s)}"${s===o?" selected":""}>${m(n)}</option>`).join("")}
   </select></div>`,cl=e=>(e.modeloFondo||"cuenta")==="pension";function ll(e,t,a,o){return e.length===0?`<div class="card text-sm" style="padding:24px;text-align:center;color:var(--text2)">
      Sin planes de pensiones. Crea uno con el botón "+ Nuevo plan de pensiones".
    </div>`:`<div class="grid-3">${e.map(s=>dl(s,t,a,o)).join("")}</div>`}function dl(e,t,a,o){const s=Ma(e);if(!s)return"";const n=Ea(e,t,a),i=o.slice(0,4),r=(e.aportaciones||[]).filter(l=>l.fecha>=`${i}-01-01`).reduce((l,u)=>l+u.cantidad,0),c=Math.min(r,Xs)*(n/100);return`<div class="card">
    <div class="flex justify-between items-center mb-10">
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        <span class="card-title" style="margin:0">${m(e.nombre)}</span>
        <span class="badge" style="background:rgba(255,209,102,0.15);color:var(--yellow)">🔒 Pensión</span>
        ${e.grupoNomina?`<span class="badge badge-blue">Grupo: ${m(e.grupoNomina)}</span>`:""}
      </div>
      <div class="flex gap-8">
        <button class="btn-icon" data-editar-pension="${m(e._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger btn-sm" data-borrar-pension="${m(e._id)}">✕</button>
      </div>
    </div>
    <div class="grid-2" style="gap:6px;margin-bottom:8px">
      <div class="stat-card"><div class="stat-label">Valor actual</div><div class="stat-value">${m(F(s.saldo))}</div></div>
      <div class="stat-card"><div class="stat-label">Coste base</div><div class="stat-value">${m(F(s.costBase))}</div></div>
    </div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Revalorización</span><span class="num ${s.beneficio>=0?"pos":"neg"}">${m(F(s.beneficio))}</span></div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">🔓 Disponible</span><span class="num pos">${m(F(s.disponible))}</span></div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">🔒 Bloqueado</span><span class="num" style="color:var(--yellow)">${m(F(s.bloqueado))}</span></div>
    <div style="margin-top:10px;padding:8px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border)">
      <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Año ${m(i)}</div>
      <div class="flex justify-between mb-4"><span class="text-sm" style="color:var(--text2)">Aportado</span><span class="num ${r>Xs?"neg":""}">${m(F(r))}</span></div>
      <div class="flex justify-between mb-4"><span class="text-sm" style="color:var(--text2)">Ahorro IRPF est.</span><span class="num pos">${m(F(c))}</span></div>
    </div>
    <div style="margin-top:6px;font-size:11px;color:var(--text3)">${e.grupoNomina?`Tipo marginal grupo "${m(e.grupoNomina)}": ${n}%`:`Tipo fijo configurado: ${e.impuestoRetirada||0}%`}</div>
    ${s.proxDesbloqueo?`<div style="font-size:11px;color:var(--text3)">Próx. desbloqueo: ${m(s.proxDesbloqueo)}</div>`:""}
  </div>`}function ul(e){return`<div>${e.map((a,o)=>`<div class="flex gap-8 items-center" style="padding:4px 0;border-bottom:1px solid var(--border)">
        <span style="min-width:70px;font-size:12px">${m(a.fechaInicio||"—")}</span>
        <span style="flex:1;font-size:12px">${m(F(a.importe))} / ${m(a.periodicidad)}</span>
        <span style="min-width:70px;font-size:12px;color:var(--text3)">${m(a.fechaFin||"indefinido")}</span>
        <button class="btn-danger btn-sm" data-aport-borrar="${o}">✕</button>
      </div>`).join("")||'<div style="font-size:12px;color:var(--text3);padding:4px 0">Sin aportaciones programadas</div>'}</div>
    <div class="grid-2 mt-6" style="gap:6px">
      <input class="form-input" type="number" id="paport-importe" placeholder="Importe €" style="font-size:12px"/>
      <select class="form-select" id="paport-periodo" style="font-size:12px">
        ${[["mensual","Mensual"],["trimestral","Trimestral"],["semestral","Semestral"],["anual","Anual"]].map(([a,o])=>`<option value="${a}">${o}</option>`).join("")}
      </select>
    </div>
    <div class="grid-2 mt-4" style="gap:6px">
      <input class="form-input" type="date" id="paport-inicio" style="font-size:12px"/>
      <input class="form-input" type="date" id="paport-fin" style="font-size:12px"/>
    </div>
    <button class="btn-secondary btn-sm mt-6" data-aport-anadir>+ Añadir aportación</button>`}function pl(e,t){const a=[...(e==null?void 0:e.historicoSaldos)??[]].sort((i,r)=>r.fecha.localeCompare(i.fecha)),o=a[0]?a[0].saldo:(e==null?void 0:e.saldo)??0,s=[...new Set(t.nominas.filter(i=>i.grupoNomina).map(i=>i.grupoNomina))],n=!!(e!=null&&e.grupoNomina);return`
    <div class="grid-2">
      ${ot("pen-nombre","Nombre del plan","text",(e==null?void 0:e.nombre)??"","Ej: Plan de Pensiones ING")}
      ${ot("pen-saldo","Saldo actual (€)","number",o,"5000")}
    </div>
    <div class="auth-hint mt-8">Cambiar el saldo añade un punto al histórico con la fecha de hoy.</div>
    <div class="grid-2 mt-8">
      ${ot("pen-saldo-ini","Saldo inicial (€)","number",(e==null?void 0:e.saldoInicial)??0,"0")}
      ${ot("pen-fecha-ini","Fecha saldo inicial","date",(e==null?void 0:e.fechaInicialSaldo)??t.hoy)}
    </div>
    <div class="grid-2 mt-8">
      ${ot("pen-interes","Rentabilidad anual (%)","number",(e==null?void 0:e.interes)??0,"4")}
      ${rl("pen-periodo","Capitalización",[["diario","Diario"],["mensual","Mensual"],["anual","Anual"]],(e==null?void 0:e.periodoCobro)??"mensual")}
    </div>
    <div class="grid-2 mt-8">
      ${ot("pen-bloqueo","Bloqueo (meses)","number",(e==null?void 0:e.bloqueoMeses)??120,"120")}
      <div id="pen-impuesto-wrap"${n?' style="display:none"':""}>
        ${ot("pen-impuesto","% impuesto retirada (fijo)","number",(e==null?void 0:e.impuestoRetirada)??0,"24")}
      </div>
    </div>
    <div class="form-group mt-8">
      <label class="form-label">Grupo (para IRPF marginal real)</label>
      <select class="form-select" id="pen-grupo">
        <option value="">Sin grupo — usar tipo fijo</option>
        ${s.map(i=>`<option value="${m(i)}"${(e==null?void 0:e.grupoNomina)===i?" selected":""}>${m(i)}</option>`).join("")}
      </select>
      ${s.length===0?'<div class="text-sm mt-4" style="color:var(--text3)">Crea grupos en las nóminas para poder seleccionarlos aquí.</div>':""}
    </div>
    <div class="form-group mt-8">
      <label class="form-label">Aportaciones programadas</label>
      <div id="pen-aport-container"></div>
    </div>
    <div class="form-group mt-8"><label class="form-label">Descripción</label>
      <input class="form-input" type="text" id="pen-desc" value="${m((e==null?void 0:e.descripcion)??"")}" placeholder="Plan de pensiones..."/></div>
    <div class="form-row mt-8" style="flex-wrap:wrap;row-gap:6px">
      <label class="form-label">Activo</label>
      <label class="toggle"><input type="checkbox" id="pen-activo"${(e==null?void 0:e.activo)!==!1?" checked":""}/><span class="toggle-slider"></span></label>
      <label class="form-label" style="margin-left:12px">Simulación</label>
      <label class="toggle"><input type="checkbox" id="pen-sim"${e!=null&&e.simulacion?" checked":""}/><span class="toggle-slider"></span></label>
    </div>
    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-pension="${m((e==null?void 0:e._id)??"")}">Guardar</button>
    </div>`}function ml(e,t,a){const o=()=>{const s=e.querySelector("#pen-aport-container");s&&(s.innerHTML=ul(t))};te(e,"#pen-grupo",s=>{const n=e.querySelector("#pen-impuesto-wrap");n&&(n.style.display=s.value?"none":"")}),B(e,"[data-aport-anadir]",()=>{var n,i,r,c;const s=parseFloat(((n=e.querySelector("#paport-importe"))==null?void 0:n.value)??"")||0;if(!s)return U("Importe requerido","err");t.push({_id:Date.now().toString(36),importe:s,periodicidad:((i=e.querySelector("#paport-periodo"))==null?void 0:i.value)||"mensual",fechaInicio:((r=e.querySelector("#paport-inicio"))==null?void 0:r.value)||a,fechaFin:((c=e.querySelector("#paport-fin"))==null?void 0:c.value)||""}),o()}),B(e,"[data-aport-borrar]",s=>{t.splice(Number(s.getAttribute("data-aport-borrar")),1),o()}),o()}function fl(e,t,a,o){var y;const s=f=>{var h;return((h=e.querySelector(f))==null?void 0:h.value)??""},n=(f,h=0)=>{const C=parseFloat(s(f));return Number.isFinite(C)?C:h},i=f=>{var h;return!!((h=e.querySelector(f))!=null&&h.checked)},r=s("#pen-nombre").trim();if(!r)return{datos:{},error:"Nombre obligatorio"};const c=n("#pen-saldo"),l=s("#pen-grupo"),u={nombre:r,grupoNomina:l,saldo:c,saldoInicial:n("#pen-saldo-ini"),fechaInicialSaldo:s("#pen-fecha-ini")||o,interes:n("#pen-interes"),periodoCobro:s("#pen-periodo")||"mensual",modeloFondo:"pension",bloqueoMeses:parseInt(s("#pen-bloqueo"),10)||120,impuestoRetirada:l?0:n("#pen-impuesto"),planAportaciones:t,descripcion:s("#pen-desc").trim(),activo:i("#pen-activo"),simulacion:i("#pen-sim")},d=[...(a==null?void 0:a.historicoSaldos)??[]],p=[...(a==null?void 0:a.aportaciones)??[]],g=((y=[...d].sort((f,h)=>h.fecha.localeCompare(f.fecha))[0])==null?void 0:y.saldo)??(a==null?void 0:a.saldo)??null,b=Date.now().toString(36);return a?(g===null||Math.abs(c-g)>.005)&&(d.push({_id:b,fecha:o,saldo:c,nota:"Actualización manual"}),c>(g??0)&&p.push({_id:`${b}a`,fecha:o,cantidad:c-(g??0)})):c>0&&(d.push({_id:b,fecha:o,saldo:c,nota:"Saldo inicial"}),p.push({_id:`${b}a`,fecha:u.fechaInicialSaldo??o,cantidad:c})),{datos:{...u,historicoSaldos:d,aportaciones:p}}}const gl="M20 6h-3V4c0-1.11-.89-2-2-2H9c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5 0H9V4h6v2z";function vl(e){const t=e.hoy??oe,a=()=>{var h;return(h=e.onDatosCambiados)==null?void 0:h.call(e)};let o=null;function s(h){const C=h.filter(x=>x.activo);if(C.length<2)return"";const S=(x,M)=>`<button class="btn-secondary btn-sm" data-persona-tab="${x===null?"":m(x)}"
               style="${o===x?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">${m(M)}</button>`;return`<div class="flex gap-6 mt-8 flex-wrap">
      ${S(null,"Todas")}
      ${C.map(x=>S(x._id,x.nombre)).join("")}
    </div>`}function n(){const h=e.store.get("config");return mt(e.store.get("tramosIRPFHistorico"),h.tramos_irpf??Ge)(Number(t().slice(0,4)))}function i(h,C,S){const x=Jc(h,C,S),M=!!C&&h.irpfModo!=="manual",E=eo(h.repartoConsumo,h.repartoPago,e.store.get("personas")),w=[h.mesActualizacionIPC?`<span class="badge badge-blue" title="Actualización IPC en el mes ${h.mesActualizacionIPC}">IPC m${h.mesActualizacionIPC}</span>`:"",x.flexAnual>0?`<span class="badge" style="background:rgba(99,214,160,0.12);color:#63d6a0" title="Retribución flexible exenta de IRPF y SS">RF ${m(F(x.flexAnual))}/año</span>`:"",Math.abs(x.ssPct-6.35)>.01?`<span class="badge" style="background:rgba(255,200,80,0.12);color:var(--yellow)" title="Cotización SS del empleado personalizada">SS ${x.ssPct.toFixed(2)}%</span>`:"",E?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(E)}">👥 reparto</span>`:""].join("");return`<div class="exp-table-row">
      <div>
        <div style="font-weight:500">${m(h.nombre||"—")}</div>
        <div class="flex gap-4 mt-4 flex-wrap">${w}</div>
      </div>
      <div class="num">${m(F(x.brutoAnual))}
        ${x.flexAnual>0?`<div class="text-sm" style="color:var(--accent)">Diner. ${m(F(x.baseDineraria))}</div>`:""}
        <div class="text-sm" style="color:var(--text2)">${m(F(x.netoPorPaga))}</div>
        <div class="text-sm" style="color:var(--text3)">neto/paga</div></div>
      <div class="text-sm">${x.nPagas} pagas</div>
      <div class="text-sm ${M?"neg":""}">${h.irpfModo==="manual"?`${m(h.irpfPct??0)}% (manual)`:`${x.irpfPct.toFixed(1)}% (auto)`}${M?' <span title="Tipo marginal del grupo" style="font-size:10px;color:var(--text3)">marginal</span>':""}</div>
      <div>${h.representacion==="simplificado"?'<span class="badge badge-orange">Simplificado</span>':'<span class="badge badge-purple">Detallado</span>'}</div>
      <div class="text-sm exp-col-hide">${m(r(h.cuenta))}</div>
      <div class="flex gap-8 items-center">
        <label class="toggle"><input type="checkbox" data-activo-nom="${m(h._id)}"${h.activo!==!1?" checked":""}/><span class="toggle-slider"></span></label>
        <button class="btn-icon" data-editar-nom="${m(h._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger" data-borrar-nom="${m(h._id)}">✕</button>
      </div>
    </div>`}const r=h=>{var C;return((C=e.store.get("accounts").find(S=>S._id===(h||"default")))==null?void 0:C.nombre)??(h||"default")};function c(h,C,S){const x=C.reduce((w,P)=>w+(P.bruto||0),0),M=Yc(C,S),E=x>0?M/x*100:0;return`<div style="margin-bottom:16px">
      <div class="exp-table-head" style="background:var(--surface2);padding:8px 12px;border-radius:var(--radius) var(--radius) 0 0;flex-wrap:wrap;gap:6px">
        <span style="font-weight:600;font-size:13px">Grupo: ${m(h)}</span>
        <span class="text-sm" style="color:var(--text2)">Bruto total: <strong>${m(F(x))}</strong></span>
        <span class="text-sm" style="color:var(--red)">IRPF efectivo: <strong>${E.toFixed(1)}%</strong> (${m(F(M))}/año)</span>
      </div>
      <div class="card" style="padding:0;overflow:hidden;border-radius:0 0 var(--radius) var(--radius)">
        ${C.map(w=>i(w,C,S)).join("")}
      </div>
    </div>`}function l(h){const C=n(),S=e.store.get("personas"),x=Jt(S),M=[...e.store.get("nominas")].sort((I,$)=>($.bruto||0)-(I.bruto||0)),E=o?M.filter(I=>Sa(I.repartoConsumo,I.repartoPago,x).has(o)):M,{grupos:w,sueltas:P}=Qc(E),_=e.store.get("accounts").filter(cl),A=M.filter(I=>I.activo!==!1);h.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Rendimientos <span>del Trabajo</span></h1>
        <div class="flex gap-8">
          <button class="btn-secondary" data-tramos>⚙ Tramos IRPF</button>
          <button class="btn-secondary" data-nueva-pension>+ Nuevo plan de pensiones</button>
          <button class="btn-primary" data-nueva-nomina>+ Nueva nómina</button>
        </div>
      </div>
      ${s(S)}
      ${e.store.get("inflacion").length>0?'<div class="auth-hint mt-8" style="font-size:12px">📈 Módulo de inflación activo — las nóminas con <em>Mes actualización IPC</em> se actualizarán anualmente según los datos de inflación configurados.</div>':""}
      ${E.length===0?'<div class="card text-sm" style="padding:24px;text-align:center;color:var(--text2)">Sin nóminas configuradas.</div>':""}
      ${[...w.entries()].map(([I,$])=>c(I,$,C)).join("")}
      ${P.length>0?`<div class="card" style="padding:0;overflow:hidden;margin-bottom:16px">
               <div class="exp-table-head">
                 <span class="exp-col-head">Concepto</span><span class="exp-col-head">Bruto anual</span>
                 <span class="exp-col-head">Pagas</span><span class="exp-col-head">IRPF efectivo</span>
                 <span class="exp-col-head">Modo</span><span class="exp-col-head exp-col-hide">Cuenta</span><span></span>
               </div>
               ${P.map(I=>i(I,null,C)).join("")}
             </div>`:""}

      <div class="page-header" style="margin-top:24px">
        <h2 class="page-title" style="font-size:1.1rem">Planes de <span>Pensiones</span></h2>
      </div>
      <div class="auth-hint mb-12" style="border-color:var(--yellow)">
        💼 El rescate tributa como <strong>rendimiento del trabajo</strong> (tramos IRPF generales).
        Asocia un plan a un grupo para que use el tipo marginal real del grupo.
      </div>
      <div>${ll(_,A,C,t())}</div>`}const u=()=>document.getElementById("modal-overlay"),d=()=>ze(),p=()=>{var h;return(h=u())==null?void 0:h.classList.add("hidden")};function v(h,C){const S=u(),x=d();return!S||!x?null:(x.innerHTML=`<div class="modal-title">${m(h)}</div>${C}`,S.classList.remove("hidden"),B(x,"[data-cancelar]",p),x)}function g(h,C){const S=h?e.store.get("nominas").find(w=>w._id===h)??null:null,x=[...(S==null?void 0:S.retribucionFlexible)??[]].map(w=>({...w})),M={accounts:e.store.get("accounts"),nominas:e.store.get("nominas"),personas:e.store.get("personas"),cuentaPrincipal:e.store.getPrincipalAccountId(),tramos:n(),hoy:t()},E=v(h?"Editar nómina":"Nueva nómina",ol(S,M));E&&(nl(E,x,M,h??""),B(E,"[data-guardar-nomina]",w=>{const P=Js(E,x);if(!P.nombre||P.bruto<=0)return U("Nombre y bruto anual son obligatorios","err");const _=w.getAttribute("data-guardar-nomina")||"",A={...P,activo:!0,tags:["nomina"]};_?(e.store.updateItem("nominas",_,A),U("Nómina actualizada")):(e.store.addItem("nominas",A),U("Nómina creada")),a(),p(),C()}))}function b(h,C){const S=h?e.store.get("accounts").find(E=>E._id===h)??null:null,x=[...(S==null?void 0:S.planAportaciones)??[]].map(E=>({...E})),M=v(h?"Editar plan de pensiones":"Nuevo plan de pensiones",pl(S,{nominas:e.store.get("nominas"),hoy:t()}));M&&(ml(M,x,t()),B(M,"[data-guardar-pension]",E=>{const{datos:w,error:P}=fl(M,x,S,t());if(P)return U(P,"err");const _=E.getAttribute("data-guardar-pension")||"";_?(e.store.updateItem("accounts",_,w),U("Plan actualizado")):(e.store.addItem("accounts",w),U("Plan creado")),a(),p(),C()}))}function y(h,C,S){B(h,"[data-persona-tab]",x=>{o=x.getAttribute("data-persona-tab")||null,C()}),B(h,"[data-nueva-nomina]",()=>g(null,C)),B(h,"[data-editar-nom]",x=>g(x.getAttribute("data-editar-nom"),C)),B(h,"[data-borrar-nom]",x=>{$e("¿Eliminar esta nómina?")&&(e.store.removeItem("nominas",x.getAttribute("data-borrar-nom")),U("Eliminada"),a(),C())}),te(h,"[data-activo-nom]",x=>{const M=x;e.store.updateItem("nominas",M.getAttribute("data-activo-nom"),{activo:M.checked}),a(),C()}),B(h,"[data-tramos]",()=>S.abrir()),B(h,"[data-nueva-pension]",()=>b(null,C)),B(h,"[data-editar-pension]",x=>b(x.getAttribute("data-editar-pension"),C)),B(h,"[data-borrar-pension]",x=>{$e("¿Eliminar este plan de pensiones?")&&(e.store.removeItem("accounts",x.getAttribute("data-borrar-pension")),U("Plan eliminado"),a(),C())})}let f=null;return{id:"nominas",route:"nominas",nombre:"Nóminas",flagId:"nominas",seccion:1,iconoPath:gl,iconoEmoji:"🤑",mount(h){const C=()=>l(h);f??(f=il({store:e.store,onDatosCambiados:()=>{a(),C()},año:()=>Number(t().slice(0,4))})),l(h),h.dataset.wired!=="1"&&(y(h,C,f),h.dataset.wired="1")}}}const bl="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",hl="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",Zs={transporte:{label:"Transporte",limiteAnual:1500},restaurante:{label:"Restaurante",limiteAnual:2640},otros:{label:"Otros",limiteAnual:null}},yl={entradas:[],salidas:[],totalAportaciones:0,totalReembolsos:0,retencion:0};function $l(e,t){const a=e.filter(c=>c.activo&&Me(c)==="inversion");if(a.length===0)return"";let o=0,s=0,n=0,i=0;for(const c of a){const l=Qt(c,t);l&&(o+=l.saldo,s+=l.costBase,n+=l.plusvalia,i+=l.impuesto)}const r=s>0?(n/s*100).toFixed(1):"0";return`
    <div class="card mb-14" style="border-color:rgba(16,185,129,0.3)">
      <div class="card-title" style="color:#10b981">Cartera — Fondos de Inversión</div>
      <div class="grid-4" style="gap:8px;margin-top:10px">
        <div class="stat-card"><div class="stat-label">Valor de mercado</div><div class="stat-value">${m(F(o))}</div></div>
        <div class="stat-card"><div class="stat-label">Coste base total</div><div class="stat-value">${m(F(s))}</div></div>
        <div class="stat-card"><div class="stat-label">Plusvalía latente (${m(r)}%)</div><div class="stat-value ${n>=0?"pos":"neg"}">${m(F(n))}</div></div>
        <div class="stat-card"><div class="stat-label">Impuesto estimado</div><div class="stat-value neg">${m(F(i))}</div><div class="stat-sub">Neto: ${m(F(o-i))}</div></div>
      </div>
      <div class="auth-hint mt-8" style="border-color:rgba(16,185,129,0.3)">
        📈 Los traspasos entre fondos son <strong>neutros fiscalmente</strong> (art. 94 LIRPF). El impuesto solo se devenga al reembolsar (retirar a cuenta bancaria).
      </div>
    </div>`}function xl(e,t){if(!e.activo||!e.interes||e.interes<=0)return"";const{dashboardStart:a,dashboardEnd:o}=t.config,s=Math.max(1,(J(o).getTime()-J(a).getTime())/(30.44*864e5)),n=Ft(e,a),i=n*(Math.pow(1+e.interes/100,s/12)-1);let r="";if(t.config.usarInflacion&&t.inflacion.length>0){const c=n*(Be(t.inflacion,a,o)-1),l=i-c;r=`
      <div class="flex justify-between mt-6">
        <span class="text-sm" style="color:var(--text2)">Pérdida poder adq.</span>
        <span class="num neg">${m(F(c))}</span>
      </div>
      <div class="flex justify-between mt-6">
        <span class="text-sm" style="font-weight:600">Beneficio real</span>
        <span class="num" style="color:${l>=0?"var(--accent)":"var(--red)"};font-weight:600">${m(F(l))}</span>
      </div>`}return`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border2)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Remuneración estimada (${m(a.slice(0,7))} → ${m(o.slice(0,7))})</div>
    <div class="flex justify-between">
      <span class="text-sm" style="color:var(--text2)">Intereses brutos</span>
      <span class="num pos">${m(F(i))}</span>
    </div>${r}
  </div>`}function Il(e,t){const a=Zs[e.tipoBeneficio??""]??{label:"Beneficio",limiteAnual:null},{limiteAnual:o}=a,s=t.nominas.flatMap(v=>(v.retribucionFlexible??[]).filter(g=>g.cuenta===e._id).map(g=>({nomina:v,importe:g.importe}))),n=s.reduce((v,g)=>v+g.importe,0),i=n*12,r=o!==null&&i>o,c=o!==null?Math.min(i,o):i,l=e.grupoNomina?t.nominas.filter(v=>(v.grupoNomina||"")===e.grupoNomina&&v.activo!==!1):s.slice(0,1).map(v=>v.nomina),u=Kc(l,t.tramosIRPF),d=c*u/100,p=e.grupoNomina?`grupo "${e.grupoNomina}", tipo marginal ${u}%`:`tipo marginal ${u}%`;return`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid rgba(99,214,160,0.35)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Tarjeta beneficio — ${m(a.label)}</div>
    <div class="flex justify-between mb-5">
      <span class="text-sm" style="color:var(--text2)">Recarga mensual</span>
      <span class="num pos">${m(F(n))}/mes</span>
    </div>
    <div class="flex justify-between mb-5">
      <span class="text-sm" style="color:var(--text2)">Recarga anual</span>
      <span class="num ${r?"neg":"pos"}">${m(F(i))}/año${r?` ⚠ excede límite ${m(F(o))}`:""}</span>
    </div>
    ${o!==null?`<div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Límite exención</span><span class="num">${m(F(o))}/año</span></div>`:""}
    ${d>0?`<div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Ahorro IRPF estimado</span>
             <span class="num pos" title="Importe exento × ${m(p)}">≈ ${m(F(d))}/año <span style="font-size:10px;color:var(--text3)">(${m(u)}%)</span></span></div>`:""}
    ${s.length>0?s.map(v=>`<div style="font-size:11px;color:var(--text3)">↩ ${m(v.nomina.nombre)}: ${m(F(v.importe))}/mes</div>`).join(""):'<div style="font-size:11px;color:var(--yellow)">Sin nómina vinculada — configúrala en Nóminas.</div>'}
  </div>`}function wl(e){const t=Ma(e);return t?`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--yellow-dark, #7a6010)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Análisis fiscal — Pensión</div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">🔓 Disponible</span><span class="num pos">${m(F(t.disponible))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">🔒 Bloqueado</span><span class="num" style="color:var(--yellow)">${m(F(t.bloqueado))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">📈 Revalorización</span><span class="num ${t.beneficio>=0?"pos":"neg"}">${m(F(t.beneficio))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">💰 Coste base</span><span class="num">${m(F(t.costBase))}</span></div>
    <div style="font-size:10px;color:var(--text3);margin-top:4px">
      ${t.proxDesbloqueo?`Próx. desbloqueo: ${m(t.proxDesbloqueo)}`:"Todas las aportaciones disponibles"}
      · ${m(e.impuestoRetirada??0)}% sobre beneficio al retirar · ${t.numAportaciones} aportaciones
    </div>
  </div>`:""}function Sl(e,t){const a=Qt(e,t.tramosGanancias);if(!a)return"";const o=t.config,s=t.flujos(e._id),n=J(o.dashboardStart),i=J(o.dashboardEnd),r=Math.max(0,(i.getTime()-n.getTime())/(30.44*864e5)),c=a.saldo+s.totalAportaciones-s.totalReembolsos,l=e.interes>0?Math.pow(1+e.interes/100,1/12)-1:0,u=c>0&&r>0?Math.max(0,c*Math.pow(1+l,r)):Math.max(0,c),d=a.costBase+s.totalAportaciones,p=Math.max(0,u-d),v=Ca(p,t.tramosGanancias),g=p>0?(v/p*100).toFixed(1):"0",b=e.interes>0?`${e.interes}% anual`:"sin rentabilidad",y=a.saldo>0?(a.plusvalia/a.saldo*100).toFixed(1):"0",f=(E,w,P)=>E.map(_=>`<div class="flex justify-between mt-4">
          <span class="text-sm" style="color:var(--text2)">${w} ${m(_.contraparte)}: ${m(_.concepto)}</span>
          <span class="num ${P}">${m(F(_.total))} · ${_.ocurrencias} mov.</span>
        </div>`).join(""),C=s.entradas.length>0||s.salidas.length>0?`<div style="margin-top:8px;padding:8px 10px;background:var(--bg2);border-radius:var(--radius);border:1px solid var(--border)">
         <div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">Flujos en período (${m(o.dashboardStart.slice(0,7))} → ${m(o.dashboardEnd.slice(0,7))})</div>
         ${f(s.entradas,"↓","pos")}
         ${f(s.salidas,"↑","neg")}
         <div style="border-top:1px solid var(--border);margin-top:6px;padding-top:6px">
           ${s.totalAportaciones>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Total aportaciones</span><span class="num pos">${m(F(s.totalAportaciones))}</span></div>`:""}
           ${s.totalReembolsos>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Total reembolsos</span><span class="num neg">${m(F(s.totalReembolsos))}</span></div>`:""}
           ${s.retencion>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Retención estimada (art. 101)</span><span class="num neg">${m(F(s.retencion))}</span></div>`:s.salidas.length>0?'<div style="font-size:10px;color:var(--text3);margin-top:4px">Sin plusvalía latente: los reembolsos no generan retención</div>':""}
         </div>
       </div>`:'<div style="font-size:10px;color:var(--text3);margin-top:6px">Gestiona aportaciones/reembolsos en <em>Gastos e Ingresos</em> → tipo Transferencia</div>',S=t.invModo(e._id),x=E=>`padding:3px 10px;border-radius:20px;border:1px solid ${E?"var(--accent)":"var(--border)"};background:${E?"var(--accent-dim)":"transparent"};color:${E?"var(--accent)":"var(--text3)"};cursor:pointer;font-size:11px`,M=S==="real"?`<div class="grid-3 mb-8" style="gap:8px">
           <div class="stat-card"><div class="stat-label">Coste base</div><div class="stat-value">${m(F(a.costBase))}</div></div>
           <div class="stat-card"><div class="stat-label">Valor actual</div><div class="stat-value pos">${m(F(a.saldo))}</div></div>
           <div class="stat-card"><div class="stat-label">Neto actual</div><div class="stat-value pos">${m(F(a.neto))}</div><div class="stat-sub">${m(y)}% plusvalía</div></div>
         </div>`:`<div class="grid-3 mb-8" style="gap:8px">
           <div class="stat-card"><div class="stat-label">Aportaciones totales</div><div class="stat-value">${m(F(d))}</div><div class="stat-sub">Coste base proyectado</div></div>
           <div class="stat-card"><div class="stat-label">Valor proyectado</div><div class="stat-value pos">${m(F(u))}</div><div class="stat-sub">${m(b)} · ${m(o.dashboardEnd)}</div></div>
           <div class="stat-card"><div class="stat-label">Valor neto proyectado</div><div class="stat-value pos">${m(F(u-v))}</div><div class="stat-sub">${m(g)}% imp. efectivo</div></div>
         </div>`;return`
    <div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid rgba(16,185,129,0.3)">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px">Fondo de inversión</div>
        <div style="display:flex;gap:4px">
          <button data-inv-modo="${m(e._id)}|real" style="${x(S==="real")}">Real</button>
          <button data-inv-modo="${m(e._id)}|proyeccion" style="${x(S==="proyeccion")}">Proyección</button>
        </div>
      </div>
      ${M}
      ${C}
    </div>`}function Cl(e,t){const a=[...e.historicoSaldos||[]].sort((c,l)=>l.fecha.localeCompare(c.fecha)),o=a[0],s=He(e),n=Me(e),i=e.esCuentaPrincipal,r=[i?'<span class="badge badge-blue" title="Cuenta seleccionada por defecto en nuevos gastos">Principal</span>':"",n==="pension"?'<span class="badge" style="background:rgba(255,209,102,0.15);color:var(--yellow)">🔒 Pensión</span>':"",n==="inversion"?'<span class="badge" style="background:rgba(16,185,129,0.12);color:#10b981">📈 Inversión</span>':"",n==="beneficio"?`<span class="badge" style="background:rgba(99,214,160,0.12);color:#63d6a0">🎫 ${m((Zs[e.tipoBeneficio??""]??{label:"Beneficio"}).label)}</span>`:"",e.simulacion?'<span class="badge badge-sim">SIM</span>':""].join("");return`<div class="card" style="${i?"border-color:var(--accent2)":""}">
    <div class="flex justify-between items-center mb-12">
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        <span class="card-title" style="margin:0">${m(e.nombre)}</span>
        ${r}
      </div>
      <div class="flex gap-8">
        ${i?"":`<button class="btn-icon" data-principal-acc="${m(e._id)}" title="Marcar como cuenta principal" style="font-size:14px">★</button>`}
        <button class="btn-icon" data-hist-acc="${m(e._id)}" title="Histórico de saldos"><svg viewBox="0 0 24 24"><path d="${hl}"/></svg></button>
        <button class="btn-icon" data-editar-acc="${m(e._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="${bl}"/></svg></button>
        <button class="btn-danger" data-borrar-acc="${m(e._id)}">✕</button>
      </div>
    </div>
    <div class="grid-2 mb-8" style="gap:8px">
      <div class="stat-card"><div class="stat-label">Saldo inicial</div><div class="stat-value">${m(F(e.saldoInicial||0))}</div><div class="stat-sub">${m(e.fechaInicialSaldo||"—")}</div></div>
      <div class="stat-card"><div class="stat-label">Saldo actual</div><div class="stat-value">${m(F(s))}</div>${o?`<div class="stat-sub">Registro: ${m(o.fecha)}</div>`:'<div class="stat-sub" style="color:var(--text3)">Sin histórico</div>'}</div>
    </div>
    ${e.interes>0?`<div class="flex gap-8 flex-wrap mb-8"><span class="badge badge-active">${m(e.interes)}% rentabilidad</span><span class="badge badge-blue">Cap. ${m(e.periodoCobro??"mensual")}</span></div>`:'<div class="mb-8"><span class="badge badge-inactive">Sin remuneración</span></div>'}
    ${xl(e,t)}
    ${n==="beneficio"?Il(e,t):""}
    ${n==="pension"?wl(e):""}
    ${n==="inversion"?Sl(e,t):""}
    ${a.length>0?`<div class="text-sm mt-8">${a.length} punto${a.length>1?"s":""} en histórico · último ${m(o.fecha)}</div>`:'<div class="text-sm" style="color:var(--text3)">Sin histórico</div>'}
    ${e.descripcion?`<div class="mt-8 text-sm">${m(e.descripcion)}</div>`:""}
  </div>`}const Ml=[["cuenta","Cuenta bancaria"],["inversion","Fondo de inversión"],["beneficio","Tarjeta beneficio"]];function El(e){return`<div>${e.map((a,o)=>`<div class="flex gap-8 items-center" style="padding:4px 0;border-bottom:1px solid var(--border)">
        <span style="min-width:70px;font-size:12px">${m(a.fechaInicio||"—")}</span>
        <span style="flex:1;font-size:12px">${m(F(a.importe))} / ${m(a.periodicidad)}</span>
        <span style="min-width:70px;font-size:12px;color:var(--text3)">${m(a.fechaFin||"indefinido")}</span>
        <button class="btn-danger btn-sm" data-aport-borrar="${o}">✕</button>
      </div>`).join("")||'<div style="font-size:12px;color:var(--text3);padding:4px 0">Sin aportaciones programadas</div>'}</div>
    <div class="grid-2 mt-6" style="gap:6px">
      <input class="form-input" type="number" id="aport-importe" placeholder="Importe €" style="font-size:12px"/>
      <select class="form-select" id="aport-periodo" style="font-size:12px">
        ${[["mensual","Mensual"],["trimestral","Trimestral"],["semestral","Semestral"],["anual","Anual"]].map(([a,o])=>`<option value="${a}">${o}</option>`).join("")}
      </select>
    </div>
    <div class="grid-2 mt-4" style="gap:6px">
      <input class="form-input" type="date" id="aport-inicio" style="font-size:12px"/>
      <input class="form-input" type="date" id="aport-fin" style="font-size:12px"/>
    </div>
    <button class="btn-secondary btn-sm mt-6" data-aport-anadir>+ Añadir aportación</button>`}function Al(e,t){const a=e?Me(e):"cuenta",o=[...new Set(t.nominas.filter(n=>n.grupoNomina).map(n=>n.grupoNomina))],s=n=>n?"":' style="display:none"';return`
    <div class="grid-2">
      ${xe("ac-nombre","Nombre","text",(e==null?void 0:e.nombre)??"","Ej: Cuenta ING, Fondo Vanguard")}
      ${Ht("ac-modelo","Tipo",Ml,a)}
    </div>
    <div class="grid-2 mt-8">
      ${xe("ac-saldo","Saldo actual (€)","number",t.saldoActual,"5000")}
      ${xe("ac-saldo-ini","Saldo inicial (€)","number",(e==null?void 0:e.saldoInicial)??0,"5000")}
    </div>
    <div class="auth-hint mt-8">El <strong>saldo inicial</strong> es el punto de arranque del extracto en el Dashboard.
      Cambiar el <strong>saldo actual</strong> registra un punto de control con la fecha de hoy.</div>
    <div class="grid-2 mt-8">
      ${xe("ac-interes","Rentabilidad anual (%)","number",(e==null?void 0:e.interes)??0,"7")}
      ${xe("ac-fecha-ini","Fecha saldo inicial","date",(e==null?void 0:e.fechaInicialSaldo)??t.hoy)}
    </div>
    <div class="form-row mt-8">
      <label class="form-label">Activa</label>
      <label class="toggle"><input type="checkbox" id="ac-activo"${(e==null?void 0:e.activo)!==!1?" checked":""}/><span class="toggle-slider"></span></label>
    </div>

    <details class="form-advanced mt-12"${e?" open":""}>
      <summary class="form-advanced-summary">Opciones</summary>
      <div class="form-advanced-body">
        <div class="mt-8">
          ${Ht("ac-periodo","Capitalización",[["diario","Diario"],["semanal","Semanal"],["mensual","Mensual"]],(e==null?void 0:e.periodoCobro)??"mensual")}
        </div>
        <div id="ac-inversion-hint"${s(a==="inversion")}>
          <div class="auth-hint mt-8" style="border-color:#10b981">
            📈 <strong>Fondo de inversión:</strong> la tarjeta muestra la plusvalía latente y el impuesto estimado
            sobre ganancias de capital con los tramos configurados en esta misma vista.
          </div>
        </div>
        <div id="ac-beneficio-fields"${s(a==="beneficio")}>
          <div class="auth-hint mt-8" style="border-color:var(--accent)">
            🎫 <strong>Tarjeta beneficio:</strong> se recarga mensualmente desde la nómina. Los gastos
            (metro, restaurante) se registran como movimientos sobre esta cuenta.
          </div>
          <div class="form-group mt-8">
            ${Ht("ac-tipo-beneficio","Tipo de beneficio",[["transporte","Transporte (límite 1.500 €/año)"],["restaurante","Restaurante (límite 2.640 €/año)"],["otros","Otros beneficios"]],(e==null?void 0:e.tipoBeneficio)??"transporte")}
          </div>
          <div class="form-group mt-8">
            <label class="form-label">Grupo de nóminas (para el tipo marginal de IRPF)</label>
            <select class="form-select" id="ac-beneficio-grupo">
              <option value="">Sin grupo — usar la primera nómina vinculada</option>
              ${o.map(n=>`<option value="${m(n)}"${(e==null?void 0:e.grupoNomina)===n?" selected":""}>${m(n)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="form-group mt-8">
          <label class="form-label">Aportaciones programadas</label>
          <div id="ac-aport-container"></div>
        </div>
        <div class="form-group mt-8"><label class="form-label">Descripción</label>
          <input class="form-input" type="text" id="ac-desc" value="${m((e==null?void 0:e.descripcion)??"")}" placeholder="Fondo indexado global..."/></div>
        <div class="form-row mt-8">
          <label class="form-label">Simulación</label>
          <label class="toggle"><input type="checkbox" id="ac-sim"${e!=null&&e.simulacion?" checked":""}/><span class="toggle-slider"></span></label>
        </div>
      </div>
    </details>

    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-acc="${m((e==null?void 0:e._id)??"")}">Guardar</button>
    </div>`}function Pl(e,t,a){const o=()=>{const s=e.querySelector("#ac-aport-container");s&&(s.innerHTML=El(t))};te(e,"#ac-modelo",s=>{const n=s.value,i=(r,c)=>{const l=e.querySelector(r);l&&(l.style.display=c?"":"none")};i("#ac-inversion-hint",n==="inversion"),i("#ac-beneficio-fields",n==="beneficio")}),B(e,"[data-aport-anadir]",()=>{var n,i,r,c;const s=parseFloat(((n=e.querySelector("#aport-importe"))==null?void 0:n.value)??"")||0;if(!s)return U("Importe requerido","err");t.push({_id:Date.now().toString(36),importe:s,periodicidad:((i=e.querySelector("#aport-periodo"))==null?void 0:i.value)||"mensual",fechaInicio:((r=e.querySelector("#aport-inicio"))==null?void 0:r.value)||a,fechaFin:((c=e.querySelector("#aport-fin"))==null?void 0:c.value)||""}),o()}),B(e,"[data-aport-borrar]",s=>{t.splice(Number(s.getAttribute("data-aport-borrar")),1),o()}),o()}function _l(e,t,a,o,s){const n=g=>{var b;return((b=e.querySelector(g))==null?void 0:b.value)??""},i=(g,b=0)=>{const y=parseFloat(n(g));return Number.isFinite(y)?y:b},r=g=>{var b;return!!((b=e.querySelector(g))!=null&&b.checked)},c=n("#ac-nombre").trim();if(!c)return{datos:{},error:"Nombre obligatorio"};const l=n("#ac-modelo")||"cuenta",u=l==="beneficio",d=i("#ac-saldo"),p={nombre:c,saldo:d,saldoInicial:i("#ac-saldo-ini"),fechaInicialSaldo:n("#ac-fecha-ini")||s,interes:i("#ac-interes"),periodoCobro:n("#ac-periodo")||"mensual",descripcion:n("#ac-desc").trim(),activo:r("#ac-activo"),simulacion:r("#ac-sim"),modeloFondo:l,planAportaciones:t,tipoBeneficio:u?n("#ac-tipo-beneficio")||"transporte":void 0,grupoNomina:u?n("#ac-beneficio-grupo"):(a==null?void 0:a.grupoNomina)??"",...a?{}:{historicoSaldos:[],aportaciones:[],esCuentaPrincipal:!1}};if(!a&&d<=0)return{datos:p};if(!(o===null||Math.abs(d-o)>.005))return{datos:p};if(l==="inversion"&&d>(o??0)){const g=Date.now().toString(36);p.aportaciones=[...(a==null?void 0:a.aportaciones)??[],{_id:`${g}a`,fecha:a?s:p.fechaInicialSaldo??s,cantidad:d-(o??0)}]}return{datos:p,punto:{fecha:s,saldo:d,nota:a?"Actualización manual":"Saldo inicial"}}}function oo(e){return[...e].sort((t,a)=>a.fecha.localeCompare(t.fecha)).map(t=>({_id:t._id,fecha:t.fecha,saldo:ne(t.saldoCts),nota:t.nota,derivado:t.origen==="derivado"}))}function Fl(e,t,a,o,s,{semanalActivo:n=!0}={}){const i=a.map(u=>`<div class="flex gap-8 items-center" style="padding:8px 0;border-bottom:1px solid var(--border)${u.derivado?";opacity:0.75":""}">
        <span class="num" style="min-width:110px">${m(u.fecha)}</span>
        <span class="num" style="flex:1;color:${u.saldo>=o?"var(--accent)":"var(--red)"}">${m(F(u.saldo))}</span>
        <span class="text-sm" style="flex:2;color:var(--text2)">${u.derivado?'<span class="badge">semanal · calculado</span>':m(u.nota??"")}</span>
        <button class="btn-secondary btn-sm" title="Usar como punto de arranque del extracto" data-hist-inicial="${m(t)}|${m(u._id)}">⟲ Inicio</button>
        <button class="btn-danger btn-sm" data-hist-borrar="${m(t)}|${m(u._id)}">✕</button>
      </div>`).join(""),r=a.filter(u=>u.derivado).length,c=a.length-r,l=n?r>0?`${r} de los puntos son <strong>semanales calculados</strong>: el saldo al cierre de cada semana según los movimientos de la cuenta, partiendo de tus saldos reales. El resto los has registrado tú y mandan sobre el saldo.`+(c===0?' <span style="color:var(--yellow)">No hay ningún saldo real registrado, así que se calculan partiendo de 0 € y pueden salir en negativo: añade abajo el saldo real de alguna fecha para corregirlos.</span>':""):"Los puntos que registras aquí anclan el saldo. «Recalcular semanal» añade además un punto por semana con lo que dicen los movimientos.":"El cálculo semanal está desactivado: el histórico tiene solo los saldos que registras tú.";return`
    <div class="flex justify-between items-center" style="gap:10px;flex-wrap:wrap">
      <div class="card-title" style="margin:0">Histórico — ${m(e)}</div>
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        ${n?`<button class="btn-secondary btn-sm" data-hist-semanal="${m(t)}"
          title="Recalcula un punto por semana con el saldo al cierre de cada una, a partir de los movimientos. Si el arranque de la cuenta es posterior al primer movimiento, lo retrasa hasta él para que no tape la curva.">↻ Recalcular semanal</button>`:""}
        ${r>0?`<button class="btn-secondary btn-sm" data-hist-quitar-calculados="${m(t)}"
          title="Quita los ${r} puntos semanales calculados y deja solo los saldos que has registrado tú. Volverán a calcularse cuando registres un saldo o importes un extracto, salvo que desactives el cálculo.">🗑 Quitar calculados</button>`:""}
        <label class="flex gap-8 items-center text-sm" style="color:var(--text2);cursor:pointer"
          title="Si lo desactivas, esta cuenta deja de calcular puntos semanales (y se quitan los que haya); el histórico queda solo con tus saldos reales.">
          <span class="toggle"><input type="checkbox" data-hist-semanal-activo="${m(t)}" ${n?"checked":""} aria-label="Calcular puntos semanales"/><span class="toggle-slider"></span></span>
          Calcular semanales
        </label>
      </div>
    </div>
    <div class="text-sm mt-4 mb-8" style="color:var(--text3)">${l}</div>
    <div style="max-height:240px;overflow-y:auto;margin-bottom:16px">
      ${a.length===0?'<div class="text-sm" style="padding:20px;text-align:center;color:var(--text3)">Sin registros.</div>':i}
    </div>
    <div class="divider"></div>
    <div class="card-title">Añadir punto de control</div>
    <div class="grid-3">
      <div class="form-group"><label class="form-label">Fecha</label>
        <input class="form-input" type="date" id="hi-fecha" value="${m(s)}"/></div>
      <div class="form-group"><label class="form-label">Saldo real (€)</label>
        <input class="form-input" type="number" id="hi-saldo" placeholder="5000"/></div>
      <div class="form-group"><label class="form-label">Nota (opcional)</label>
        <input class="form-input" type="text" id="hi-nota" placeholder="Extracto enero..."/></div>
    </div>
    <div class="flex gap-8 mt-12" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cerrar</button>
      <button class="btn-primary" data-hist-anadir="${m(t)}">Añadir</button>
    </div>`}const en=e=>e.slice(0,3).map(([,t])=>`${t}%`).join(" · ")+(e.length>3?" …":"");function Dl(e){let t=null,a=[];const o=()=>document.getElementById("modal-overlay"),s=()=>ze(),n=()=>{var p;return(p=o())==null?void 0:p.classList.add("hidden")},i=()=>e.store.get("config").tramosGananciasCapital??Dt;function r(p,v){const g=o(),b=s();return!g||!b?null:(b.innerHTML=`<div class="modal-title">${m(p)}</div>${v}`,g.classList.remove("hidden"),B(b,"[data-cerrar]",n),b)}function c(){t=null;const p=[...e.store.get("tramosGananciasCapitalHistorico")].sort((b,y)=>b.año-y.año),v="display:grid;grid-template-columns:90px 1fr auto;gap:0;padding:10px 12px;border-top:1px solid var(--border);align-items:center",g=r("Tramos — Ganancias de capital",`
      <div class="text-sm mb-12" style="color:var(--text2)">
        Tramos marginales de la base del ahorro (art. 49 LIRPF): plusvalías de fondos, intereses y dividendos.
        Un ejercicio sin tabla propia usa la más reciente anterior, o la tabla por defecto.
      </div>
      <div style="border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:14px">
        <div style="display:grid;grid-template-columns:90px 1fr auto;background:var(--bg3);padding:8px 12px;font-size:11px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px">
          <span>Ejercicio</span><span>Tramos (resumen)</span><span></span>
        </div>
        <div style="${v}">
          <span style="font-weight:600;font-size:13px">Por defecto</span>
          <span class="text-sm" style="color:var(--text2)">${m(en(i()))}</span>
          <button class="btn-secondary btn-sm" data-editar-tg="default">Editar</button>
        </div>
        ${p.map(b=>`<div style="${v}">
              <span style="font-weight:600;font-size:13px">${b.año}</span>
              <span class="text-sm" style="color:var(--text2)">${m(en(b.tramos))}</span>
              <div class="flex gap-6">
                <button class="btn-secondary btn-sm" data-editar-tg="${b.año}">Editar</button>
                <button class="btn-danger btn-sm" data-borrar-tg="${b.año}">✕</button>
              </div>
            </div>`).join("")}
      </div>
      <div class="flex gap-8 items-center mt-4">
        <input class="form-input" type="number" id="tg-new-year" placeholder="Año (ej: ${e.año()})" style="width:130px;flex:none" min="2000" max="2100"/>
        <button class="btn-secondary" data-anadir-anyo-tg>+ Añadir tabla para año</button>
      </div>
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-cerrar>Cerrar</button>
      </div>`);g&&(B(g,"[data-editar-tg]",b=>{const y=b.getAttribute("data-editar-tg");d(y==="default"?"default":Number(y))}),B(g,"[data-borrar-tg]",b=>{const y=Number(b.getAttribute("data-borrar-tg"));$e(`¿Eliminar la tabla del ejercicio ${y}?`)&&(e.store.set("tramosGananciasCapitalHistorico",e.store.get("tramosGananciasCapitalHistorico").filter(f=>f.año!==y)),U(`Tabla ${y} eliminada`),e.onDatosCambiados(),c())}),B(g,"[data-anadir-anyo-tg]",()=>{var f;const b=parseInt(((f=g.querySelector("#tg-new-year"))==null?void 0:f.value)??"",10);if(!b||b<2e3||b>2100)return U("Año inválido","err");const y=e.store.get("tramosGananciasCapitalHistorico");if(y.some(h=>h.año===b))return U("Ya existe una tabla para ese año","err");e.store.set("tramosGananciasCapitalHistorico",[...y,{_id:Date.now().toString(36),año:b,tramos:i().map(h=>[...h])}]),e.onDatosCambiados(),d(b)}))}function l(){return a.map(([p,v],g)=>`<div class="grid-2 mt-8">
          <input class="form-input" type="number" data-tg-min="${g}" value="${p}" placeholder="Desde €" min="0"/>
          <div class="flex gap-8">
            <input class="form-input" type="number" data-tg-pct="${g}" value="${v}" placeholder="%" min="0" max="100" style="flex:1"/>
            <button class="btn-danger" data-tg-borrar="${g}">✕</button>
          </div>
        </div>`).join("")}function u(p){a=[...p.querySelectorAll("[data-tg-min]")].map((v,g)=>{const b=p.querySelector(`[data-tg-pct="${g}"]`);return[parseFloat(v.value)||0,parseFloat((b==null?void 0:b.value)??"")||0]})}function d(p){var f;t=p;const v=e.store.get("tramosGananciasCapitalHistorico");a=(p==="default"?i():((f=v.find(h=>h.año===p))==null?void 0:f.tramos)??i()).map(h=>[...h]);const b=r(`Ganancias de capital — ${p==="default"?"Por defecto":p}`,`
      <button class="btn-secondary btn-sm mb-12" data-volver-tg>← Volver a la lista</button>
      <div class="text-sm mb-8" style="color:var(--text2)">Orden ascendente por base del ahorro.</div>
      <div id="tg-rows">${l()}</div>
      <button class="btn-secondary btn-sm mt-8" data-tg-anadir>+ Añadir tramo</button>
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-volver-tg>Cancelar</button>
        <button class="btn-primary" data-tg-guardar>Guardar</button>
      </div>`);if(!b)return;const y=()=>{const h=b.querySelector("#tg-rows");h&&(h.innerHTML=l())};B(b,"[data-volver-tg]",c),B(b,"[data-tg-anadir]",()=>{u(b),a.push([0,0]),y()}),B(b,"[data-tg-borrar]",h=>{u(b),a.splice(Number(h.getAttribute("data-tg-borrar")),1),y()}),B(b,"[data-tg-guardar]",()=>{u(b);const h=[...a].sort((C,S)=>C[0]-S[0]);if(h.length===0)return U("Añade al menos un tramo","err");t==="default"?(e.store.patchConfig({tramosGananciasCapital:h}),U("Tabla por defecto guardada")):(e.store.set("tramosGananciasCapitalHistorico",e.store.get("tramosGananciasCapitalHistorico").map(C=>C.año===t?{...C,tramos:h}:C)),U(`Tabla ${t} guardada`)),e.onDatosCambiados(),c()})}return{abrir:c}}const Tl=[{id:"cuentas",etiqueta:"Cuentas"},{id:"movimientos",etiqueta:"Movimientos"},{id:"importar",etiqueta:"Importar CSV"},{id:"cierre",etiqueta:"Cierre y precisión"}];function ql(e){return`<div class="flex gap-6 mb-14 flex-wrap" data-cuentas-tabs>
    ${Tl.map(t=>`<button class="btn-secondary btn-sm" data-cuentas-tab="${t.id}" style="${t.id===e?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">${t.etiqueta}</button>`).join("")}
  </div>`}function zl(e,t){if(e===0)return t===0?100:0;const a=Math.abs(t-e)/Math.abs(e);return Math.max(0,Math.min(100,(1-a)*100))}function tn(e,t){const a=J(e),o=[];for(let s=1;s<=t;s++){const n=new Date(a.getFullYear(),a.getMonth()-s,1);o.push(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`)}return o.reverse()}function jl(e,t,a){const o=tn(a,1)[0],s=t.slice(0,7)<o?t.slice(0,7):o,n=[];let[i,r]=e.slice(0,7).split("-").map(Number);for(;`${i}-${String(r).padStart(2,"0")}`<=s;)n.push(`${i}-${String(r).padStart(2,"0")}`),++r>12&&(r=1,i++);return n}function so(e){const[t,a]=e.split("-").map(Number),o=new Date(t,a,0);return{inicio:`${e}-01`,fin:`${e}-${String(o.getDate()).padStart(2,"0")}`}}function Nl(e,t){const{inicio:a,fin:o}=so(t);return no(e,a,o)}function no(e,t,a){return Tt([e],{start:t,end:a}).reduce((s,n)=>s+Math.abs(n.cuantia),0)}function Rl(e,t){const{inicio:a,fin:o}=so(t);return Kt(e.fechaInicio,e.fechaFin,a,o)}function Ll(e){function t(s,n={}){var A;const{mesesHistorial:i=12,mesesMedia:r=3,hoy:c=oe(),desde:l,hasta:u}=n,d=e.transacciones({estimacionId:s._id}),v=d.length===0&&(((A=s.tags)==null?void 0:A.length)??0)>0?e.transacciones({tags:s.tags}):d,g=l&&u?jl(l,u,c):tn(c,i),b=new Map(g.map(I=>{const{inicio:$,fin:z}=so(I);return[I,{inicio:l&&l>$?l:$,fin:u&&u<z?u:z}]})),y=new Map;for(const I of v){const $=b.get(I.fecha.slice(0,7));if(!$||I.fecha<$.inicio||I.fecha>$.fin)continue;const z=I.fecha.slice(0,7);y.set(z,(y.get(z)??0)+Math.abs(I.importeCts)/100)}const f=[];for(const I of g){const $=y.get(I);if($===void 0||!Rl(s,I))continue;const z=b.get(I),D=Z(no(s,z.inicio,z.fin));f.push({mes:I,estimado:D,real:Z($),desviacion:Z($-D),precision:zl(D,$)})}const h=Z(f.reduce((I,$)=>I+$.estimado,0)),C=Z(f.reduce((I,$)=>I+$.real,0)),S=f.reduce((I,$)=>I+Math.abs($.estimado),0),x=f.length===0?null:S>0?f.reduce((I,$)=>I+$.precision*Math.abs($.estimado),0)/S:f.reduce((I,$)=>I+$.precision,0)/f.length,M=f.slice(-r),E=M.length>0?Z(M.reduce((I,$)=>I+$.real,0)/M.length):null,w=M.reduce((I,$)=>I+$.estimado,0),P=M.reduce((I,$)=>I+$.real,0),_=w>0?P/w:null;return{estimacionId:s._id,concepto:s.concepto,tags:s.tags??[],meses:f,estimadoTotal:h,realTotal:C,desviacionTotal:Z(C-h),precision:x,mediaRealReciente:E,factorReciente:_,infraestimada:C>h}}function a(s,n={}){return s.filter(i=>i.tipo!=="transferencia").map(i=>t(i,n)).sort((i,r)=>i.precision===null&&r.precision===null?i.concepto.localeCompare(r.concepto):i.precision===null?1:r.precision===null?-1:i.precision-r.precision)}function o(s){const n=new Map;for(const i of s)if(i.precision!==null)for(const r of i.tags.length>0?i.tags:["sin_tag"]){const c=n.get(r)??{estimado:0,real:0,pesoPrecision:0,peso:0,n:0};c.estimado+=i.estimadoTotal,c.real+=i.realTotal,c.pesoPrecision+=i.precision*Math.abs(i.estimadoTotal),c.peso+=Math.abs(i.estimadoTotal),c.n+=1,n.set(r,c)}return[...n.entries()].map(([i,r])=>({tag:i,estimadoTotal:Z(r.estimado),realTotal:Z(r.real),desviacionTotal:Z(r.real-r.estimado),precision:r.peso>0?r.pesoPrecision/r.peso:null,estimaciones:r.n})).sort((i,r)=>(i.precision??101)-(r.precision??101))}return{analizarEstimacion:t,analizarTodas:a,analizarPorTag:o}}function kl(e){const[t,a]=e.split("-").map(Number);return`${e}-${String(new Date(t,a,0).getDate()).padStart(2,"0")}`}function Ol(e,t){const a=[];let[o,s]=e.slice(0,7).split("-").map(Number);const[n,i]=t.slice(0,7).split("-").map(Number);for(;o<n||o===n&&s<=i;)a.push(`${o}-${String(s).padStart(2,"0")}`),s+=1,s>12&&(s=1,o+=1);return a}function Bl(e,t,a,o){const s=r=>t.filter(c=>c.tipo===r&&c.activo!==!1),n=s("gasto"),i=s("ingreso");return Ol(a,o).map(r=>{const c={desde:`${r}-01`,hasta:kl(r)},l=b=>Z(e.transacciones({...c,tipo:b}).reduce((y,f)=>y+Math.abs(f.importeCts)/100,0)),u=b=>Z(b.reduce((y,f)=>y+Nl(f,r),0)),d=u(n),p=l("gasto"),v=u(i),g=l("ingreso");return{mes:r,estimado:d,real:p,ingresosEstimados:v,ingresosReales:g,netoEstimado:Z(v-d),netoReal:Z(g-p)}})}const da=640,Et=200,ge={top:14,right:16,bottom:26,left:54};function Hl(e){return be(e).slice(0,3)}const Gl={gasto:e=>({estimado:e.estimado,real:e.real}),ingreso:e=>({estimado:e.ingresosEstimados,real:e.ingresosReales}),neto:e=>({estimado:e.netoEstimado,real:e.netoReal})};function Vl(e,t="gasto"){if(e.length===0)return'<div class="text-sm" style="color:var(--text3)">Sin meses que mostrar en este intervalo.</div>';const a=Gl[t],o=e.flatMap(y=>[a(y).estimado,a(y).real]),s=da-ge.left-ge.right,n=Et-ge.top-ge.bottom,i=Math.max(1,...o),r=Math.min(0,...o),c=i-r||1,l=y=>ge.left+(e.length===1?s/2:y/(e.length-1)*s),u=y=>ge.top+n-(y-r)/c*n,d=e.map((y,f)=>`${l(f)},${u(a(y).estimado)}`).join(" "),p=e.map((y,f)=>`${l(f)},${u(a(y).real)}`).join(" "),v=r<0?`<line x1="${ge.left}" y1="${u(0).toFixed(1)}" x2="${da-ge.right}" y2="${u(0).toFixed(1)}" stroke="var(--border)" stroke-width="1" stroke-dasharray="2,3"/>`:"",g=e.map((y,f)=>`<circle cx="${l(f).toFixed(1)}" cy="${u(a(y).real).toFixed(1)}" r="3" fill="var(--accent)"><title>${m(be(y.mes))}: ${m(F(a(y).real))}</title></circle>`).join(""),b=e.map((y,f)=>`<text x="${l(f).toFixed(1)}" y="${Et-8}" font-size="9" text-anchor="middle" fill="var(--text3)" font-family="var(--font-mono)">${m(Hl(y.mes))}</text>`).join("");return`
    <svg viewBox="0 0 ${da} ${Et}" style="width:100%;height:auto;max-height:220px" role="img" aria-label="Real frente a estimado por mes">
      <line x1="${ge.left}" y1="${ge.top}" x2="${ge.left}" y2="${Et-ge.bottom}" stroke="var(--border)" stroke-width="1"/>
      <line x1="${ge.left}" y1="${Et-ge.bottom}" x2="${da-ge.right}" y2="${Et-ge.bottom}" stroke="var(--border)" stroke-width="1"/>
      <text x="4" y="${ge.top+8}" font-size="9" fill="var(--text3)" font-family="var(--font-mono)">${m(F(i))}</text>
      ${v}
      <polyline points="${d}" fill="none" stroke="var(--text3)" stroke-width="1.5" stroke-dasharray="4,3"/>
      <polyline points="${p}" fill="none" stroke="var(--accent)" stroke-width="2"/>
      ${g}
      ${b}
    </svg>
    <div class="flex gap-14" style="font-size:11px;color:var(--text2);margin-top:4px">
      <span><span style="display:inline-block;width:10px;height:2px;background:var(--accent);vertical-align:middle;margin-right:4px"></span>Real</span>
      <span><span style="display:inline-block;width:10px;border-top:1.5px dashed var(--text3);vertical-align:middle;margin-right:4px"></span>Estimado</span>
    </div>`}const an={gasto:"Gasto",ingreso:"Ingreso",ajuste:"Ajuste",transferencia:"Transferencia propia"},Ul=[25,50,100,250,0];function Yl(e){return{cuentaId:"",mes:e,filtroTexto:"",vista:"mensual",periodoDesde:sn(e,5),periodoHasta:e,detalleAbierto:new Set,intervaloDesde:Vt(sn(e,5)).desde,intervaloHasta:Vt(e).hasta,comparativa:"neto",pagina:1,porPagina:50}}function on(e,t,a){const o=e.length;if(a<=0)return{pagina:e,actual:1,paginas:1,total:o,desde:o>0?1:0,hasta:o};const s=Math.max(1,Math.ceil(o/a)),n=Math.min(Math.max(1,t),s),i=(n-1)*a;return{pagina:e.slice(i,i+a),actual:n,paginas:s,total:o,desde:o>0?i+1:0,hasta:Math.min(i+a,o)}}function ua(e,t,a){if(e.total===0)return"";const o=(n,i,r,c)=>`<button class="btn-secondary btn-sm" data-acc-pagina="${n}" ${r?"":"disabled"} title="${m(c)}"
             style="padding:2px 9px;font-size:11px${r?"":";opacity:0.4;cursor:default"}">${i}</button>`,s=Ul.map(n=>`<option value="${n}"${n===t?" selected":""}>${n===0?"todos":`${n} por página`}</option>`).join("");return`
    <div class="flex justify-between items-center flex-wrap" style="gap:8px;margin:8px 0">
      <div class="text-sm" style="color:var(--text3)">
        ${e.desde}–${e.hasta} de ${e.total} ${m(a)}${e.paginas>1?` · página ${e.actual} de ${e.paginas}`:""}
      </div>
      <div class="flex gap-6 items-center">
        ${o(1,"«",e.actual>1,"Primera")}
        ${o(e.actual-1,"‹ Anterior",e.actual>1,"Página anterior")}
        ${o(e.actual+1,"Siguiente ›",e.actual<e.paginas,"Página siguiente")}
        ${o(e.paginas,"»",e.actual<e.paginas,"Última")}
        <select class="form-select" data-acc-por-pagina style="font-size:11px;padding:2px 6px;width:auto">${s}</select>
      </div>
    </div>`}function io(e,t,a,o){const s=e===t?"background:var(--accent);color:#04120c;border-color:var(--accent)":"";return`<button class="btn-secondary btn-sm" data-acc-comparativa="${e}" title="${m(o)}" style="${s}">${m(a)}</button>`}function Vt(e){const[t,a]=e.split("-").map(Number),o=new Date(t,a,0).getDate();return{desde:`${e}-01`,hasta:`${e}-${String(o).padStart(2,"0")}`}}function sn(e,t){const[a,o]=e.split("-").map(Number),s=new Date(a,o-1-t,1);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}`}function ro(e,t){const[a,o]=e<=t?[e,t]:[t,e];return{desde:Vt(a).desde,hasta:Vt(o).hasta}}function Wl(e,t){return e<=t?{desde:e,hasta:t}:{desde:t,hasta:e}}function co(e){const t=new Map;for(const a of e){const o=a.concepto.trim(),s=t.get(o);s?s.push(a):t.set(o,[a])}return[...t.entries()].filter(([,a])=>a.length>1).map(([a,o])=>{const s=new Set(o.map(n=>n.estimacionId??null));return{concepto:a,movimientos:o.slice().sort((n,i)=>n.fecha.localeCompare(i.fecha)),total:o.reduce((n,i)=>n+i.importeCts,0),estimacionComun:s.size===1?s.values().next().value??null:null,tagsComunes:[...new Set(o.flatMap(n=>n.tags))].sort()}}).sort((a,o)=>o.movimientos.length-a.movimientos.length||a.concepto.localeCompare(o.concepto))}function Kl(e,t){if(e.tagsComunes.length===0)return null;const a=new Set(e.movimientos.map(n=>n._id)),o=t.filter(n=>!a.has(n._id)&&n.tipo==="gasto"&&n.tags.some(i=>e.tagsComunes.includes(i))).reduce((n,i)=>n+Math.abs(i.importeCts),0),s=Math.abs(e.total);return{tags:e.tagsComunes,transferidoCts:s,gastadoCts:o,diferenciaCts:o-s}}function Jl(e){if(!e)return'<div class="text-sm" style="color:var(--text3)">Añade etiquetas para comparar lo traspasado con el gasto real que cubre.</div>';const t=e.diferenciaCts===0?"var(--text2)":e.diferenciaCts>0?"var(--red)":"var(--accent)",a=e.diferenciaCts>0?"+":"";return`
    <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:12px">
      <span>Traspasado: <strong style="font-family:var(--font-mono)">${m(F(ne(e.transferidoCts)))}</strong></span>
      <span>Gastado en esas etiquetas: <strong style="font-family:var(--font-mono)">${m(F(ne(e.gastadoCts)))}</strong></span>
      <span style="color:${t}">Diferencia: <strong style="font-family:var(--font-mono)">${a}${m(F(ne(e.diferenciaCts)))}</strong></span>
    </div>`}function Ql(e,t){const{ledger:a}=e,o=(e.hoy??oe)(),s=e.accounts().filter($=>$.activo),n=t.vista==="agrupado",i=t.vista==="intervalo",{desde:r,hasta:c}=n?ro(t.periodoDesde,t.periodoHasta):i?Wl(t.intervaloDesde,t.intervaloHasta):Vt(t.mes),l={cuentaId:t.cuentaId||void 0,desde:r,hasta:c,texto:t.filtroTexto||void 0},u=a.transacciones(l),d=e.estimaciones().filter($=>$.tipo!=="transferencia"),p=[...d.map($=>({_id:$._id,etiqueta:`${m($.concepto)} (${m(F($.cuantia))})`})),...e.loans().filter($=>$.activo).map($=>({_id:$._id,etiqueta:`Préstamo: ${m($.nombre)}`})),...e.nominas().filter($=>$.activo).map($=>({_id:$._id,etiqueta:`Nómina: ${m($.nombre)}`}))],v=u.filter($=>$.tipo!=="transferencia"&&$.importeCts<0).reduce(($,z)=>$+z.importeCts,0),g=u.filter($=>$.tipo!=="transferencia"&&$.importeCts>0).reduce(($,z)=>$+z.importeCts,0),b=t.cuentaId?a.saldoCuenta(t.cuentaId,c):a.saldoTotal(c),y=t.cuentaId?a.puntosControl(t.cuentaId):a.puntosControl(),f=s.map($=>`<option value="${m($._id)}"${$._id===t.cuentaId?" selected":""}>${m($.nombre)}</option>`).join(""),h=$=>'<option value="">— sin asignar —</option>'+p.map(z=>`<option value="${m(z._id)}"${z._id===$?" selected":""}>${z.etiqueta}</option>`).join(""),C=$=>Object.keys(an).map(z=>`<option value="${z}"${z===$?" selected":""}>${an[z]}</option>`).join(""),S=on(u,t.pagina,t.porPagina),x=new Map(e.accounts().map($=>[$._id,$.nombre])),M=S.pagina.map($=>`
      <tr data-tx="${m($._id)}" style="border-bottom:1px solid var(--border)${$.tipo==="transferencia"?";opacity:0.7":""}">
        <td style="padding:7px 8px;font-family:var(--font-mono);font-size:12px;color:var(--text2);white-space:nowrap">${m($.fecha)}</td>
        <td style="padding:7px 8px;font-size:13px">${m($.concepto)}</td>
        <td style="padding:7px 8px">${ds($.tags)}</td>
        <td style="padding:7px 8px;font-size:12px;color:var(--text2)">${m(x.get($.cuentaId)??$.cuentaId)}</td>
        <td style="padding:7px 8px">
          <select class="form-input" data-tx-tipo="${m($._id)}" style="font-size:11px;padding:3px 6px" title="Una transferencia entre tus cuentas no cuenta como gasto ni ingreso">${C($.tipo)}</select>
        </td>
        <td style="padding:7px 8px">
          <select class="form-input" data-tx-estimacion="${m($._id)}" style="font-size:11px;padding:3px 6px;max-width:190px">${h($.estimacionId)}</select>
        </td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:13px;white-space:nowrap">${We(ne($.importeCts))}</td>
        <td style="padding:7px 8px;text-align:right;white-space:nowrap">
          ${$.importeCts<0&&$.tipo!=="transferencia"?`<button type="button" class="btn-secondary tx-imprevisto${$.imprevisto?" activo":""}" data-tx-imprevisto="${m($._id)}" aria-pressed="${$.imprevisto?"true":"false"}"
                  title="${$.imprevisto?$.estimacionId?"Marcado como imprevisto, pero cuenta a través de su estimación":"Marcado como imprevisto. Pulsa para quitar la marca":"Marcar como imprevisto"}">⚡${$.imprevisto?" Imprevisto":""}</button>`:""}
          <button class="btn-secondary" data-tx-editar="${m($._id)}" style="padding:3px 7px;font-size:11px">Editar</button>
          <button class="btn-secondary" data-tx-borrar="${m($._id)}" style="padding:3px 7px;font-size:11px;color:var(--red)">×</button>
        </td>
      </tr>`).join(""),E=i?Bl(a,d,r,c):[],w=n?a.transacciones({desde:r,hasta:c}):[],P=n?co(u):[],_=on(P,t.pagina,t.porPagina),A=_.pagina.map($=>{const z=t.detalleAbierto.has($.concepto),D=z?`<tr style="background:var(--bg2);border-bottom:1px solid var(--border)">
             <td colspan="5" style="padding:9px 8px 9px 26px">
               <div class="text-sm mb-6" style="color:var(--text2)">
                 Etiquetas del grupo — para conciliar un traspaso con el gasto real que cubre (p. ej. «gasolina, super, personal»)
               </div>
               <div class="flex gap-8 items-center flex-wrap mb-8">
                 ${ds($.tagsComunes)}
                 <input class="form-input" type="text" data-grp-tags="${m($.concepto)}" list="acc-tags-list" placeholder="añadir etiquetas…" style="flex:1;min-width:160px;font-size:12px;padding:3px 6px"/>
                 <button class="btn-secondary btn-sm" data-grp-tags-asignar="${m($.concepto)}">Asignar</button>
               </div>
               ${Jl(Kl($,w))}
             </td>
           </tr>`:"",q=z?$.movimientos.map(T=>{var R;return`
            <tr style="border-bottom:1px solid var(--border);background:var(--bg2)">
              <td style="padding:5px 8px 5px 26px;font-size:12px;color:var(--text2)">
                <span style="font-family:var(--font-mono)">${m(T.fecha)}</span> · ${m(((R=e.accounts().find(L=>L._id===T.cuentaId))==null?void 0:R.nombre)??T.cuentaId)}
              </td>
              <td></td>
              <td style="padding:5px 8px">
                <select class="form-input" data-tx-estimacion="${m(T._id)}" style="font-size:11px;padding:2px 5px;max-width:190px">${h(T.estimacionId)}</select>
              </td>
              <td style="padding:5px 8px;text-align:right;font-family:var(--font-mono);font-size:12px;white-space:nowrap">${We(ne(T.importeCts))}</td>
              <td></td>
            </tr>`}).join(""):"";return`
      <tr data-grp="${m($.concepto)}" style="border-bottom:1px solid var(--border)">
        <td style="padding:7px 8px">
          <button class="btn-secondary" data-grp-detalle="${m($.concepto)}" style="padding:2px 7px;font-size:11px;margin-right:6px">${z?"▾":"▸"}</button>
          <span style="font-size:13px">${m($.concepto)}</span>
        </td>
        <td style="padding:7px 8px;font-size:12px;color:var(--text2);white-space:nowrap">${$.movimientos.length} movimientos</td>
        <td style="padding:7px 8px">
          <select class="form-input" data-grp-estimacion="${m($.concepto)}" style="font-size:11px;padding:3px 6px;max-width:190px" title="Asigna la estimación a los ${$.movimientos.length} movimientos del grupo de golpe">${h($.estimacionComun)}</select>
        </td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:13px;white-space:nowrap">${We(ne($.total))}</td>
        <td></td>
      </tr>${D}${q}`}).join(""),I=y.slice().reverse().slice(0,8).map($=>{var z;return`
      <div style="display:flex;align-items:center;gap:10px;padding:5px 0;border-bottom:1px solid var(--border);font-size:12px">
        <span style="font-family:var(--font-mono);color:var(--text2)">${m($.fecha)}</span>
        <span style="color:var(--text3)">${m(((z=e.accounts().find(D=>D._id===$.cuentaId))==null?void 0:z.nombre)??$.cuentaId)}</span>
        <span style="margin-left:auto;font-family:var(--font-mono)">${m(F(ne($.saldoCts)))}</span>
        ${$.nota?`<span style="color:var(--text3)">${m($.nota)}</span>`:""}
        <button class="btn-secondary" data-pc-borrar="${m($._id)}" style="padding:2px 6px;font-size:11px;color:var(--red)">×</button>
      </div>`}).join("");return`
    <div class="grid-2 mb-14" style="align-items:start">
      <div class="card">
        <div class="flex justify-between items-center flex-wrap" style="gap:8px;margin-bottom:10px">
          <div class="card-title" style="margin:0">Movimientos reales</div>
          <div class="flex gap-6">
            <button class="btn-secondary btn-sm" data-acc-vista="mensual" style="${t.vista==="mensual"?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">Mes</button>
            <button class="btn-secondary btn-sm" data-acc-vista="intervalo" style="${i?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}" title="Elige un rango de fechas concreto, aunque cruce varios meses">Intervalo</button>
            <button class="btn-secondary btn-sm" data-acc-vista="agrupado" style="${n?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}" title="Agrupa los gastos que se repiten con el mismo concepto en un periodo, para asignarles la estimación de golpe">Agrupar por concepto</button>
          </div>
        </div>
        <div class="flex gap-8 flex-wrap mb-10" style="align-items:flex-end">
          <div class="form-group" style="margin:0">
            <label class="form-label">Cuenta</label>
            <select class="form-input" id="acc-cuenta" style="min-width:150px"><option value="">Todas</option>${f}</select>
          </div>
          ${n?`<div class="form-group" style="margin:0">
                   <label class="form-label">Desde</label>
                   <input class="form-input" type="month" id="acc-periodo-desde" value="${m(t.periodoDesde)}" style="width:140px"/>
                 </div>
                 <div class="form-group" style="margin:0">
                   <label class="form-label">Hasta</label>
                   <input class="form-input" type="month" id="acc-periodo-hasta" value="${m(t.periodoHasta)}" style="width:140px"/>
                 </div>`:i?`<div class="form-group" style="margin:0">
                     <label class="form-label">Desde</label>
                     <input class="form-input" type="date" id="acc-intervalo-desde" value="${m(t.intervaloDesde)}" style="width:150px"/>
                   </div>
                   <div class="form-group" style="margin:0">
                     <label class="form-label">Hasta</label>
                     <input class="form-input" type="date" id="acc-intervalo-hasta" value="${m(t.intervaloHasta)}" style="width:150px"/>
                   </div>`:`<div class="form-group" style="margin:0">
                     <label class="form-label">Mes</label>
                     <input class="form-input" type="month" id="acc-mes" value="${m(t.mes)}" style="width:140px"/>
                   </div>`}
          <div class="form-group" style="margin:0;flex:1;min-width:120px">
            <label class="form-label">Buscar</label>
            <input class="form-input" type="text" id="acc-buscar" value="${m(t.filtroTexto)}" placeholder="concepto…"/>
          </div>
        </div>

        <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:12px;font-size:12px">
          <span>Gastos: ${We(ne(v))}</span>
          <span>Ingresos: ${We(ne(g))}</span>
          <span>Neto: ${We(ne(g+v))}</span>
          <span style="margin-left:auto">Saldo a ${m(c)}: <strong>${m(F(b))}</strong></span>
        </div>

        ${n?`<div class="text-sm mb-8" style="color:var(--text3)">Conceptos idénticos repetidos entre ${m(t.periodoDesde)} y ${m(t.periodoHasta)}. Cambia la estimación de la fila para asignarla a todos los movimientos del grupo a la vez.</div>
               ${ua(_,t.porPagina,"conceptos")}
               <div style="overflow-x:auto" data-acc-tabla>
                 <table style="width:100%;border-collapse:collapse">
                   <thead>
                     <tr style="background:var(--bg3)">
                       <th style="padding:7px 8px;text-align:left;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Concepto</th>
                       <th style="padding:7px 8px;text-align:left;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Repeticiones</th>
                       <th style="padding:7px 8px;text-align:left;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Estimación relacionada</th>
                       <th style="padding:7px 8px;text-align:right;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Total</th>
                       <th></th>
                     </tr>
                   </thead>
                   <tbody>
                     ${A||'<tr><td colspan="5" style="padding:18px;text-align:center;color:var(--text2);font-size:13px">Ningún concepto se repite en este periodo.</td></tr>'}
                   </tbody>
                 </table>
               </div>
               ${ua(_,t.porPagina,"conceptos")}`:`${ua(S,t.porPagina,"movimientos")}
               <div style="overflow-x:auto" data-acc-tabla>
                 <table style="width:100%;border-collapse:collapse">
                   <thead>
                     <tr style="background:var(--bg3)">
                       <th style="padding:7px 8px;text-align:left;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Fecha</th>
                       <th style="padding:7px 8px;text-align:left;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Concepto</th>
                       <th style="padding:7px 8px;text-align:left;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Etiquetas</th>
                       <th style="padding:7px 8px;text-align:left;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Cuenta</th>
                       <th style="padding:7px 8px;text-align:left;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Tipo</th>
                       <th style="padding:7px 8px;text-align:left;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Estimación relacionada</th>
                       <th style="padding:7px 8px;text-align:right;font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">Importe</th>
                       <th></th>
                     </tr>
                   </thead>
                   <tbody>
                     ${M||'<tr><td colspan="8" style="padding:18px;text-align:center;color:var(--text2);font-size:13px">Sin movimientos en este periodo.</td></tr>'}
                   </tbody>
                 </table>
               </div>
               ${ua(S,t.porPagina,"movimientos")}
               ${i?`<div class="divider"></div>
                      <div class="flex justify-between items-center flex-wrap mb-8" style="gap:8px">
                        <div class="card-title" style="margin:0">Real frente a estimado — ${m(r)} → ${m(c)}</div>
                        <div class="flex gap-6">
                          ${io("neto",t.comparativa,"Neto","Ingresos menos gastos: no se descuadra por un traspaso entre tus cuentas")}
                          ${io("gasto",t.comparativa,"Gasto","Solo el gasto")}
                          ${io("ingreso",t.comparativa,"Ingresos","Solo lo que entra")}
                        </div>
                      </div>
                      ${Vl(E,t.comparativa)}`:""}`}
      </div>

      <div>
        <div class="card mb-14">
          <div class="card-title">Registrar movimiento</div>
          <div class="grid-2">
            <div class="form-group"><label class="form-label">Fecha</label><input class="form-input" type="date" id="nt-fecha" value="${m(o)}"/></div>
            <div class="form-group"><label class="form-label">Tipo</label>
              <select class="form-input" id="nt-tipo">
                <option value="gasto">Gasto</option>
                <option value="ingreso">Ingreso</option>
                <option value="ajuste">Ajuste</option>
                <option value="transferencia">Transferencia entre mis cuentas</option>
              </select>
            </div>
          </div>
          <div class="form-group"><label class="form-label">Concepto</label><input class="form-input" type="text" id="nt-concepto" placeholder="Compra supermercado"/></div>
          <div class="grid-2">
            <div class="form-group"><label class="form-label">Importe (€)</label><input class="form-input" type="number" id="nt-importe" step="0.01" min="0" placeholder="0,00"/></div>
            <div class="form-group"><label class="form-label">Cuenta</label><select class="form-input" id="nt-cuenta">${f}</select></div>
          </div>
          <div class="form-group">
            <label class="form-label">Etiquetas (separadas por comas)</label>
            <input class="form-input" type="text" id="nt-tags" list="acc-tags-list" placeholder="casa, luz"/>
            <datalist id="acc-tags-list">${e.tagsConocidas().map($=>`<option value="${m($)}"></option>`).join("")}</datalist>
          </div>
          <label class="flex gap-8 items-center mb-8" style="font-size:12px;color:var(--text2)">
            <label class="toggle"><input type="checkbox" id="nt-imprevisto"/><span class="toggle-slider"></span></label>
            Imprevisto (una avería, el dentista…)
          </label>
          <div class="form-group">
            <label class="form-label">Estimación relacionada</label>
            <select class="form-input" id="nt-estimacion">${h(null)}</select>
            <div class="text-sm mt-4" style="color:var(--text3)">Si la dejas sin asignar, se relaciona por etiqueta.</div>
          </div>
          <button class="btn-primary full-width" id="nt-guardar">Registrar</button>
        </div>

        <div class="card">
          <div class="card-title">Saldo real conocido</div>
          <div class="text-sm mb-8" style="color:var(--text2)">
            Ancla el histórico: el saldo de cualquier fecha se calcula desde el último punto
            de control más los movimientos posteriores. Si el banco dice otra cosa, manda el punto.
          </div>
          <div class="grid-2">
            <div class="form-group"><label class="form-label">Fecha</label><input class="form-input" type="date" id="pc-fecha" value="${m(o)}"/></div>
            <div class="form-group"><label class="form-label">Saldo (€)</label><input class="form-input" type="number" id="pc-saldo" step="0.01" placeholder="0,00"/></div>
          </div>
          <div class="form-group"><label class="form-label">Cuenta</label><select class="form-input" id="pc-cuenta">${f}</select></div>
          <div class="form-group"><label class="form-label">Nota (opcional)</label><input class="form-input" type="text" id="pc-nota" placeholder="extracto del banco"/></div>
          <button class="btn-secondary full-width" id="pc-guardar">Registrar saldo</button>
          ${I?`<div class="mt-12">${I}</div>`:""}
        </div>
      </div>
    </div>`}function Xl(e,t,a,o){const{ledger:s}=t,n=()=>{a.pagina=1,o()};te(e,"#acc-cuenta",r=>{a.cuentaId=r.value,n()}),te(e,"#acc-mes",r=>{a.mes=r.value||a.mes,n()}),B(e,"[data-acc-vista]",r=>{a.vista=r.getAttribute("data-acc-vista")||"mensual",n()}),te(e,"#acc-periodo-desde",r=>{a.periodoDesde=r.value||a.periodoDesde,n()}),te(e,"#acc-periodo-hasta",r=>{a.periodoHasta=r.value||a.periodoHasta,n()}),B(e,"[data-acc-pagina]",r=>{var c;r.disabled||(a.pagina=Number(r.getAttribute("data-acc-pagina"))||1,o(),(c=e.querySelector("[data-acc-tabla]"))==null||c.scrollIntoView({block:"start"}))}),te(e,"[data-acc-por-pagina]",r=>{const c=Number(r.value);a.porPagina=Number.isFinite(c)&&c>=0?c:50,a.pagina=1,o()}),B(e,"[data-acc-comparativa]",r=>{a.comparativa=r.getAttribute("data-acc-comparativa")||"neto",o()}),te(e,"#acc-intervalo-desde",r=>{a.intervaloDesde=r.value||a.intervaloDesde,n()}),te(e,"#acc-intervalo-hasta",r=>{a.intervaloHasta=r.value||a.intervaloHasta,n()}),B(e,"[data-grp-detalle]",r=>{const c=r.getAttribute("data-grp-detalle");a.detalleAbierto.has(c)?a.detalleAbierto.delete(c):a.detalleAbierto.add(c),o()}),te(e,"[data-grp-estimacion]",r=>{const c=r.getAttribute("data-grp-estimacion"),l=r.value||null,{desde:u,hasta:d}=ro(a.periodoDesde,a.periodoHasta),p=s.transacciones({cuentaId:a.cuentaId||void 0,desde:u,hasta:d,texto:a.filtroTexto||void 0}),v=co(p).find(g=>g.concepto===c);if(v){for(const g of v.movimientos)s.asignarEstimacion(g._id,l);U(`Estimación asignada a ${v.movimientos.length} movimientos`),t.onDatosCambiados(),o()}}),B(e,"[data-grp-tags-asignar]",r=>{var b;const c=r.getAttribute("data-grp-tags-asignar"),l=((b=r.closest("tr"))==null?void 0:b.querySelector("[data-grp-tags]"))??null,u=((l==null?void 0:l.value)??"").split(",").map(y=>y.trim().toLowerCase()).filter(Boolean);if(u.length===0)return U("Escribe al menos una etiqueta","err");const{desde:d,hasta:p}=ro(a.periodoDesde,a.periodoHasta),v=s.transacciones({cuentaId:a.cuentaId||void 0,desde:d,hasta:p,texto:a.filtroTexto||void 0}),g=co(v).find(y=>y.concepto===c);if(g){for(const y of g.movimientos)s.actualizar(y._id,{tags:[...new Set([...y.tags,...u])]});U(`Etiquetas añadidas a ${g.movimientos.length} movimientos`),t.onDatosCambiados(),o()}});const i=e.querySelector("#acc-buscar");i==null||i.addEventListener("input",()=>{a.filtroTexto=i.value,clearTimeout(i._t),i._t=window.setTimeout(()=>{n();const r=document.getElementById("acc-buscar");r&&(r.focus(),r.setSelectionRange(r.value.length,r.value.length))},200)}),B(e,"#nt-guardar",()=>{var u;const r=Ee(e,"#nt-concepto").trim(),c=us(e,"#nt-importe");if(!r)return U("Indica un concepto","err");if(!(c>0))return U("Indica un importe mayor que cero","err");const l=Ee(e,"#nt-tags").split(",").map(d=>d.trim().toLowerCase()).filter(Boolean);s.registrar({fecha:Ee(e,"#nt-fecha")||(t.hoy??oe)(),cuentaId:Ee(e,"#nt-cuenta"),importe:c,concepto:r,tags:l,tipo:Ee(e,"#nt-tipo"),estimacionId:Ee(e,"#nt-estimacion")||null,imprevisto:((u=e.querySelector("#nt-imprevisto"))==null?void 0:u.checked)||void 0}),U("Movimiento registrado"),t.onDatosCambiados(),o()}),B(e,"[data-tx-borrar]",r=>{const c=r.dataset.txBorrar;$e("¿Eliminar este movimiento?")&&(s.eliminar(c),U("Movimiento eliminado"),t.onDatosCambiados(),o())}),B(e,"[data-tx-editar]",r=>{const c=r.dataset.txEditar,l=s.transacciones().find(p=>p._id===c);if(!l)return;const u=window.prompt(`Importe de "${l.concepto}" (€)`,String(Math.abs(ne(l.importeCts))));if(u===null)return;const d=parseFloat(u.replace(",","."));if(!Number.isFinite(d)||d<=0)return U("Importe no válido","err");s.actualizar(c,{importe:d}),U("Movimiento actualizado"),t.onDatosCambiados(),o()}),B(e,"[data-tx-imprevisto]",r=>{const c=r.getAttribute("data-tx-imprevisto"),l=s.transacciones().find(d=>d._id===c);if(!l)return;const u=!l.imprevisto;s.actualizar(c,{imprevisto:u||void 0}),U(u?l.estimacionId?"Marcado como imprevisto. Ojo: está asignado a una estimación y cuenta a través de ella":"Marcado como imprevisto":"Ya no es un imprevisto"),t.onDatosCambiados(),o()}),te(e,"[data-tx-estimacion]",r=>{const c=r.getAttribute("data-tx-estimacion");s.asignarEstimacion(c,r.value||null),U("Asignación actualizada"),t.onDatosCambiados()}),te(e,"[data-tx-tipo]",r=>{const c=r.getAttribute("data-tx-tipo");s.actualizar(c,{tipo:r.value}),U("Tipo actualizado"),t.onDatosCambiados(),o()}),B(e,"#pc-guardar",()=>{if(Ee(e,"#pc-saldo").trim()==="")return U("Indica el saldo","err");const c=us(e,"#pc-saldo");s.registrarPuntoControl(Ee(e,"#pc-cuenta"),Ee(e,"#pc-fecha")||(t.hoy??oe)(),c,Ee(e,"#pc-nota").trim()||void 0),U("Saldo real registrado"),t.onDatosCambiados(),o()}),B(e,"[data-pc-borrar]",r=>{$e("¿Eliminar este punto de control?")&&(s.eliminarPuntoControl(r.dataset.pcBorrar),U("Punto de control eliminado"),t.onDatosCambiados(),o())})}function lo(e,t,a={}){const{umbralPrecision:o=90,variacionMinimaPct:s=5}=a;if(e.precision===null||e.factorReciente===null||e.meses.length===0||e.precision>=o)return null;const n=Z(t*e.factorReciente),i=Z(n-t),r=t!==0?i/Math.abs(t)*100:n!==0?100:0;if(Math.abs(r)<s)return null;const c=e.meses.slice(-3).length;return{estimacionId:e.estimacionId,concepto:e.concepto,cuantiaActual:Z(t),cuantiaSugerida:n,diferencia:i,variacionPct:r,precision:e.precision,mesesConsiderados:c,motivo:i>0?`El gasto real de los últimos ${c} meses supera lo previsto en un ${Math.round((e.factorReciente-1)*100)} %`:`El gasto real de los últimos ${c} meses se queda un ${Math.round((1-e.factorReciente)*100)} % por debajo de lo previsto`}}function Zl(e){function t(){return`exp_${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`}function a(n,i,r={}){const c=r.hoy??oe(),l=e.get("expenses"),u=l.find(g=>g._id===n);if(!u)throw new Error(`La estimación ${n} no existe`);const d={...u,fechaFin:c},p={...u,_id:t(),cuantia:Z(i),fechaInicio:c,fechaFin:u.fechaFin??null,ajustadaDesdeId:u._id,ajustadaEn:c},v=l.map(g=>g._id===n?d:g);return v.push(p),e.set("expenses",v),{estimacionCerrada:d,estimacionNueva:p}}function o(n,i={}){const r=[],c=[];for(const l of n)try{r.push(a(l.estimacionId,l.cuantiaSugerida,i))}catch(u){c.push({estimacionId:l.estimacionId,error:u.message})}return{aplicadas:r,errores:c}}function s(n){const i=e.get("expenses"),r=new Map(i.map(b=>[b._id,b])),c=r.get(n);if(!c)return[];const l=[];let u=c;const d=new Set;for(;u!=null&&u.ajustadaDesdeId&&!d.has(u._id);){d.add(u._id);const b=r.get(u.ajustadaDesdeId);if(!b)break;l.unshift(b),u=b}const p=[];let v=c;const g=new Set([c._id]);for(;;){const b=i.find(y=>y.ajustadaDesdeId===v._id&&!g.has(y._id));if(!b)break;g.add(b._id),p.push(b),v=b}return[...l,c,...p]}return{aplicar:a,aplicarTodas:o,cadena:s}}function nn(e){var s;const t=e.estimaciones(),a=((s=e.rango)==null?void 0:s.call(e))??null,o=new Map(t.map(n=>[n._id,n]));return e.precision.analizarTodas(t,a?{desde:a.desde,hasta:a.hasta}:{}).map(n=>{const i=o.get(n.estimacionId);return{analisis:n,estimacion:i,sugerencia:lo(n,i.cuantia)}}).filter(n=>!!n.estimacion)}function ed(e){var a;const t=((a=e.rango)==null?void 0:a.call(e))??null;return t?m(`Limitado al periodo de la cabecera (${t.desde} → ${t.hasta}): se comparan los meses ya cerrados que caen dentro, recortados al intervalo. El mes en curso nunca entra.`):"Se comparan solo los meses ya cerrados que tengan movimientos reales."}function td(e){var r;const t=nn(e),a=t.filter(c=>c.analisis.precision!==null),o=t.filter(c=>c.sugerencia!==null),s=e.precision.analizarPorTag(t.map(c=>c.analisis));if(a.length===0)return`
      <div class="card mb-14">
        <div class="card-title">Precisión de las estimaciones</div>
        <div class="text-sm" style="color:var(--text2);line-height:1.6">
          Todavía no hay datos reales que comparar${(r=e.rango)!=null&&r.call(e)?" en el periodo de la cabecera":""}. Registra movimientos
          y asígnalos a una estimación (o etiquétalos igual) y aquí verás qué acierto tiene cada
          previsión, con la opción de ajustarla.
        </div>
      </div>`;const n=s.map(c=>`
      <tr style="border-bottom:1px solid var(--border)">
        <td style="padding:7px 8px"><span class="tag">${m(c.tag)}</span></td>
        <td style="padding:7px 8px;text-align:right;font-size:12px;color:var(--text2)">${c.estimaciones}</td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${m(F(c.estimadoTotal))}</td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${m(F(c.realTotal))}</td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${We(c.desviacionTotal)}</td>
        <td style="padding:7px 8px;text-align:right">${Ti(c.precision)}</td>
      </tr>`).join(""),i=(c,l="left")=>`<th style="padding:7px 8px;text-align:${l};font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">${c}</th>`;return`
    <div class="card mb-14">
      <div class="flex justify-between items-center mb-12" style="flex-wrap:wrap;gap:8px">
        <span class="card-title" style="margin:0">Ajuste de las estimaciones</span>
        ${o.length>0?`<button class="btn-primary" id="ajustar-todas" style="padding:6px 12px;font-size:12px">Ajustar automáticamente todas (${o.length})</button>`:""}
      </div>
      <div class="text-sm" style="color:var(--text2);line-height:1.6">
        ${ed(e)}
        ${o.length>0?`Hay ${o.length} estimación(es) que se desvían de forma sistemática. Al ajustar, la
               estimación actual se cierra hoy y se crea su continuación con el importe corregido: el pasado se
               mantiene tal como lo estimaste.`:"Ninguna estimación se desvía lo bastante como para proponer un cambio de importe."}
      </div>
    </div>

    <div class="card mb-14">
      <div class="card-title">Precisión conjunta por etiqueta</div>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse">
          <thead><tr style="background:var(--bg3)">
            ${i("Etiqueta")}${i("Estimaciones","right")}${i("Estimado","right")}${i("Real","right")}${i("Desviación","right")}${i("Precisión","right")}
          </tr></thead>
          <tbody>${n||'<tr><td colspan="6" style="padding:14px;text-align:center;color:var(--text2);font-size:13px">Sin etiquetas comparables.</td></tr>'}</tbody>
        </table>
      </div>
    </div>`}function ad(e,t,a){B(e,"#ajustar-todas",()=>{const o=nn(t).map(r=>r.sugerencia).filter(r=>r!==null);if(o.length===0)return;const s=o.map(r=>`• ${r.concepto}: ${F(r.cuantiaActual)} → ${F(r.cuantiaSugerida)}`).join(`
`);if(!$e(`Se van a ajustar ${o.length} estimaciones:

${s}

¿Continuar?`))return;const{aplicadas:n,errores:i}=t.adjuster.aplicarTodas(o,{hoy:t.hoy()});U(i.length>0?`${n.length} ajustadas, ${i.length} con error`:`${n.length} estimaciones ajustadas`,i.length>0?"warn":"ok"),t.onDatosCambiados(),a()})}const od=[";",",","	","|"],sd={fecha:["fecha","f. valor","fecha valor","fecha operacion","date","f.operacion","f. operacion"],concepto:["concepto","descripcion","detalle","movimiento","referencia","description","observaciones"],importe:["importe","cantidad","amount","euros","import"],debe:["debe","cargo","salida","pago","debito"],haber:["haber","abono","entrada","ingreso","credito"]};function pa(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim()}function ma(e,t){const a=[];let o="",s=!1;for(let n=0;n<e.length;n++){const i=e[n];s?i==='"'?e[n+1]==='"'?(o+='"',n++):s=!1:o+=i:i==='"'?s=!0:i===t?(a.push(o.trim()),o=""):o+=i}return a.push(o.trim()),a}function nd(e){let t=";",a=-1;for(const o of od){const s=e.slice(0,20).map(c=>ma(c,o).length),n=Math.max(...s);if(n<2)continue;const r=s.filter(c=>c===n).length*10+n;r>a&&(a=r,t=o)}return t}function Ut(e){let t=(e??"").trim();if(!t)return null;let a=!1;if(/^\(.*\)$/.test(t)&&(a=!0,t=t.slice(1,-1).trim()),t.endsWith("-")&&(a=!0,t=t.slice(0,-1).trim()),t.startsWith("-")&&(a=!0,t=t.slice(1).trim()),t.startsWith("+")&&(t=t.slice(1).trim()),t=t.replace(/[€$£\s  ]/g,""),!t)return null;const o=t.lastIndexOf(","),s=t.lastIndexOf(".");let n="";o>=0&&s>=0?n=o>s?",":".":o>=0?n=/,\d{3}$/.test(t)&&t.replace(/,/g,"").length>3?"":",":s>=0&&(n=/\.\d{3}$/.test(t)&&t.replace(/\./g,"").length>3?"":".");let i,r="0";if(n){const u=n===","?o:s;i=t.slice(0,u).replace(/[.,]/g,""),r=t.slice(u+1).replace(/[.,]/g,"")}else i=t.replace(/[.,]/g,"");if(!/^\d*$/.test(i)||!/^\d*$/.test(r)||i===""&&r==="")return null;const c=(r+"00").slice(0,2),l=Number(i||"0")*100+Number(c);return Number.isFinite(l)?a?-l:l:null}function uo(e){const t=(e??"").trim();if(!t)return null;let a=t.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);if(a)return rn(Number(a[1]),Number(a[2]),Number(a[3]));if(a=t.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/),a){let o=Number(a[3]);return o<100&&(o+=o<70?2e3:1900),rn(o,Number(a[2]),Number(a[1]))}return null}function rn(e,t,a){if(t<1||t>12||a<1||a>31)return null;const o=new Date(e,t-1,a);return o.getFullYear()!==e||o.getMonth()!==t-1||o.getDate()!==a?null:`${e}-${String(t).padStart(2,"0")}-${String(a).padStart(2,"0")}`}function cn(e){const t=e.filter(a=>a.trim());return t.length===0?0:t.filter(a=>uo(a)!==null).length/t.length}function ln(e){const t=e.filter(a=>a.trim());return t.length===0?0:t.filter(a=>Ut(a)!==null).length/t.length}function id(e,t){const a={fecha:-1,concepto:-1,importe:-1,debe:-1,haber:-1},o=new Set,s=n=>t.map(i=>i[n]??"");for(const n of["fecha","importe","debe","haber","concepto"])for(let i=0;i<e.length;i++){if(o.has(i))continue;const r=pa(e[i]);if(r&&sd[n].some(c=>r===c||r.startsWith(c)||r.includes(c))){if(n==="importe"&&pa(e[i]).includes("saldo"))continue;a[n]=i,o.add(i);break}}if(a.fecha<0){let n=-1,i=.6;for(let r=0;r<e.length;r++){if(o.has(r))continue;const c=cn(s(r));c>i&&(i=c,n=r)}n>=0&&(a.fecha=n,o.add(n))}if(a.importe<0&&a.debe<0&&a.haber<0){let n=-1,i=.6;for(let r=0;r<e.length;r++){if(o.has(r)||pa(e[r]).includes("saldo"))continue;const c=ln(s(r));c>i&&(i=c,n=r)}n>=0&&(a.importe=n,o.add(n))}if(a.concepto<0){let n=-1,i=0;for(let r=0;r<e.length;r++){if(o.has(r))continue;const c=s(r);if(ln(c)>.5||cn(c)>.5)continue;const l=c.reduce((u,d)=>u+d.length,0)/Math.max(1,c.length);l>i&&(i=l,n=r)}n>=0&&(a.concepto=n)}return a}function rd(e){const t=e.replace(/^﻿/,"").split(/\r\n|\n|\r/).filter(u=>u.trim()!=="");if(t.length===0)return{separador:";",cabeceras:[],filas:[],lineaCabecera:0,mapeo:{fecha:-1,concepto:-1,importe:-1,debe:-1,haber:-1}};const a=nd(t),o=t.map(u=>ma(u,a).length),s=Math.max(...o);let n=o.findIndex(u=>u===s);n<0&&(n=0);const i=ma(t[n],a);let r=t.slice(n+1).map(u=>ma(u,a));const c=uo(i[0]??"")!==null||i.some(u=>Ut(u)!==null&&/\d/.test(u));c&&(r=[i,...r]);const l=id(c?i.map(()=>""):i,r.slice(0,40));return{separador:a,cabeceras:c?i.map((u,d)=>`Columna ${d+1}`):i,filas:r,lineaCabecera:n+1,mapeo:l}}function dn(e,t,a){return`${e}|${t}|${pa(a).replace(/\s+/g," ")}`}function cd(e,t,a=[]){const o=new Map;for(const n of a){const i=dn(n.fecha,n.importeCts,n.concepto);o.set(i,(o.get(i)??0)+1)}const s=new Map;return e.filas.map((n,i)=>{const r=[],c=t.fecha>=0?uo(n[t.fecha]??""):null;t.fecha<0?r.push("sin columna de fecha"):c||r.push(`fecha ilegible: «${n[t.fecha]??""}»`);let l=null;if(t.importe>=0)l=Ut(n[t.importe]??""),l===null&&r.push(`importe ilegible: «${n[t.importe]??""}»`);else if(t.debe>=0||t.haber>=0){const p=t.debe>=0?Ut(n[t.debe]??""):null,v=t.haber>=0?Ut(n[t.haber]??""):null;p===null&&v===null?r.push("sin importe en Debe ni en Haber"):p!==null&&p!==0?l=-Math.abs(p):v!==null&&v!==0?l=Math.abs(v):l=0}else r.push("sin columna de importe");l===0&&r.push("importe cero");const u=(t.concepto>=0?n[t.concepto]??"":"").trim()||"Movimiento importado";let d=!1;if(c&&l!==null){const p=dn(c,l,u),v=(s.get(p)??0)+1;s.set(p,v),d=v<=(o.get(p)??0)}return{linea:e.lineaCabecera+1+i,fecha:c,concepto:u,importeCts:l,errores:r,duplicada:d}})}function ld(e,t){const a=e.filter(s=>s.errores.length===0&&(t||!s.duplicada)),o=a.map(s=>s.fecha).filter(s=>!!s).sort();return{total:e.length,importables:a.length,conError:e.filter(s=>s.errores.length>0).length,duplicadas:e.filter(s=>s.duplicada).length,sumaCts:a.reduce((s,n)=>s+(n.importeCts??0),0),desde:o[0]??null,hasta:o[o.length-1]??null}}function fa(){return{abierto:!1,nombreFichero:"",analisis:null,mapeo:null,filas:[],cuentaId:"",incluirDuplicadas:!1,error:""}}const dd=[{clave:"fecha",etiqueta:"Fecha"},{clave:"concepto",etiqueta:"Concepto"},{clave:"importe",etiqueta:"Importe (con signo)"},{clave:"debe",etiqueta:"Debe (salidas)"},{clave:"haber",etiqueta:"Haber (entradas)"}];function po(e,t){if(!t.analisis||!t.mapeo){t.filas=[];return}const a=e.ledger.transacciones(t.cuentaId?{cuentaId:t.cuentaId}:{}).map(o=>({fecha:o.fecha,importeCts:o.importeCts,concepto:o.concepto}));t.filas=cd(t.analisis,t.mapeo,a)}function ud(e,t){const a=e.accounts().filter(s=>s.activo);if(!t.abierto)return`
      <div class="card">
        <div class="flex justify-between items-center" style="gap:10px;flex-wrap:wrap">
          <div>
            <div class="card-title" style="margin:0">Importar extracto</div>
            <div class="text-sm mt-4" style="color:var(--text3)">
              Sube el CSV que descargas del banco en vez de teclear los movimientos.
            </div>
          </div>
          <div class="flex gap-8">
            <button class="btn-secondary btn-sm" data-imp-sincronizar title="Vuelve a borrar los históricos manuales dentro del rango ya importado de cada cuenta, sin subir nada nuevo">↻ Sincronizar históricos</button>
            <button class="btn-secondary btn-sm" data-imp-abrir>Importar CSV</button>
          </div>
        </div>
      </div>`;const o=a.map(s=>`<option value="${m(s._id)}"${s._id===t.cuentaId?" selected":""}>${m(s.nombre)}</option>`).join("");return`
    <div class="card">
      <div class="flex justify-between items-center mb-12" style="gap:10px;flex-wrap:wrap">
        <div class="card-title" style="margin:0">Importar extracto</div>
        <button class="btn-secondary btn-sm" data-imp-cerrar>Cancelar</button>
      </div>

      ${t.error?`<div class="alert-card alert-danger mb-12"><div class="alert-body">${m(t.error)}</div></div>`:""}

      <div class="form-row mb-12">
        <div class="form-group" style="flex:1;min-width:190px">
          <label class="form-label" for="imp-cuenta">Cuenta de destino</label>
          <select class="form-select" id="imp-cuenta">
            <option value="">— elige una cuenta —</option>
            ${o}
          </select>
        </div>
        <div class="form-group" style="flex:1;min-width:190px">
          <label class="form-label" for="imp-fichero">Fichero CSV</label>
          <input class="form-input" type="file" id="imp-fichero" accept=".csv,.txt,text/csv" />
        </div>
      </div>

      ${t.analisis&&t.mapeo?md(t,t.analisis,t.mapeo):pd()}
    </div>`}function pd(){return`
    <div class="text-sm" style="color:var(--text3);line-height:1.7">
      Se reconocen los formatos habituales de los bancos españoles: separador <code>;</code>,
      importes como <code>1.234,56</code>, fechas <code>dd/mm/aaaa</code> y columnas
      <em>Debe</em>/<em>Haber</em> separadas. Si algo se detecta mal, se puede corregir a mano
      antes de importar.
    </div>`}function md(e,t,a){const o=ld(e.filas,e.incluirDuplicadas),s=r=>`<option value="-1"${r<0?" selected":""}>— ninguna —</option>`+t.cabeceras.map((c,l)=>`<option value="${l}"${l===r?" selected":""}>${m(c||`Columna ${l+1}`)}</option>`).join(""),n=e.filas.filter(r=>r.errores.length>0),i=e.filas.slice(0,12);return`
    <div class="divider"></div>

    <div class="text-sm mb-12" style="color:var(--text2)">
      <strong>${m(e.nombreFichero)}</strong> · ${t.filas.length} línea${t.filas.length!==1?"s":""}
      · separador <code>${m(t.separador==="	"?"tabulador":t.separador)}</code>
    </div>

    <div class="card-title mb-8">Qué es cada columna</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:14px">
      ${dd.map(r=>`<div class="form-group">
          <label class="form-label" for="imp-col-${r.clave}">${m(r.etiqueta)}</label>
          <select class="form-select" id="imp-col-${r.clave}" data-imp-col="${r.clave}">${s(a[r.clave])}</select>
        </div>`).join("")}
    </div>
    <div class="text-sm mb-12" style="color:var(--text3)">
      Usa <em>Importe</em> si tu banco da una sola columna con signo, o <em>Debe</em> y <em>Haber</em> si las separa.
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:12px">
      <div class="stat-card" style="padding:11px">
        <div class="stat-label">Se importarán</div>
        <div class="stat-value" style="font-size:1.15rem">${o.importables}</div>
      </div>
      <div class="stat-card" style="padding:11px">
        <div class="stat-label">Neto</div>
        <div class="stat-value" style="font-size:1.15rem">${We(ne(o.sumaCts))}</div>
      </div>
      <div class="stat-card" style="padding:11px">
        <div class="stat-label">Periodo</div>
        <div class="stat-value" style="font-size:0.95rem">${o.desde?`${m(o.desde)} → ${m(o.hasta??"")}`:"—"}</div>
      </div>
      <div class="stat-card" style="padding:11px">
        <div class="stat-label">Repetidos</div>
        <div class="stat-value" style="font-size:1.15rem;color:${o.duplicadas>0?"var(--yellow)":"var(--text)"}">${o.duplicadas}</div>
      </div>
    </div>

    ${o.duplicadas>0?`<label class="flex items-center gap-8 mb-12" style="font-size:13px;cursor:pointer">
             <input type="checkbox" id="imp-duplicadas"${e.incluirDuplicadas?" checked":""} />
             Importar también los ${o.duplicadas} repetido${o.duplicadas!==1?"s":""}
             <span style="color:var(--text3);font-size:12px">(ya hay un movimiento igual en fecha, importe y concepto)</span>
           </label>`:""}

    ${n.length>0?`<div class="alert-card alert-warning mb-12">
             <div class="alert-icon">⚠️</div>
             <div class="alert-body">
               <div class="alert-title">${n.length} línea${n.length!==1?"s":""} no se puede${n.length!==1?"n":""} importar</div>
               <div class="alert-sub">${n.slice(0,4).map(r=>`línea ${r.linea}: ${m(r.errores[0])}`).join(" · ")}${n.length>4?" …":""}</div>
             </div>
           </div>`:""}

    <div class="card-title mb-8">Previsualización</div>
    <div class="table-wrap mb-12">
      <table style="min-width:420px">
        <thead><tr>
          <th style="cursor:default">Fecha</th>
          <th style="cursor:default">Concepto</th>
          <th style="cursor:default;text-align:right">Importe</th>
          <th style="cursor:default">Estado</th>
        </tr></thead>
        <tbody>
          ${i.map(r=>{const c=r.errores.length>0,l=c?r.errores[0]:r.duplicada?"repetido":"se importa",u=c?"var(--red)":r.duplicada?"var(--yellow)":"var(--accent)";return`<tr style="${c?"opacity:0.55":""}">
                <td style="font-family:var(--font-mono);font-size:12px">${m(r.fecha??"—")}</td>
                <td style="font-size:12px">${m(r.concepto)}</td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${r.importeCts===null?"—":m(F(ne(r.importeCts)))}</td>
                <td style="font-size:11px;color:${u}">${m(l)}</td>
              </tr>`}).join("")}
        </tbody>
      </table>
    </div>
    ${e.filas.length>i.length?`<div class="text-sm mb-12" style="color:var(--text3)">…y ${e.filas.length-i.length} más.</div>`:""}

    <div class="flex gap-8" style="justify-content:flex-end;flex-wrap:wrap">
      <button class="btn-secondary" data-imp-cerrar>Cancelar</button>
      <button class="btn-primary" data-imp-confirmar${o.importables===0||!e.cuentaId?" disabled":""}>
        Importar ${o.importables} movimiento${o.importables!==1?"s":""}
      </button>
    </div>
    ${e.cuentaId?"":'<div class="text-sm mt-8" style="color:var(--yellow);text-align:right">Elige antes la cuenta de destino.</div>'}`}function fd(e,t,a,o){B(e,"[data-imp-sincronizar]",()=>{const n=t.ledger.sincronizarHistoricoImportado();if(n.length===0)return U("Nada que sincronizar: no hay movimientos importados todavía");const i=u=>{var d;return((d=t.accounts().find(p=>p._id===u))==null?void 0:d.nombre)??u},r=n.reduce((u,d)=>u+d.eliminados,0),c=n.reduce((u,d)=>u+d.semanales,0),l=n.map(u=>`${i(u.cuentaId)} (${u.semanales})`).join(", ");U(`Histórico al día: ${c} punto${c!==1?"s":""} semanal${c!==1?"es":""} · ${l}`+(r>0?` · ${r} manual${r!==1?"es":""} sustituido${r!==1?"s":""}`:"")),t.onDatosCambiados(),o()}),B(e,"[data-imp-abrir]",()=>{const n=t.accounts().filter(i=>i.activo);Object.assign(a,fa(),{abierto:!0,cuentaId:n.length===1?n[0]._id:""}),o()}),B(e,"[data-imp-cerrar]",()=>{Object.assign(a,fa()),o()}),te(e,"#imp-cuenta",n=>{a.cuentaId=n.value,po(t,a),o()}),te(e,"#imp-duplicadas",n=>{a.incluirDuplicadas=n.checked,o()}),te(e,"[data-imp-col]",n=>{const i=n,r=i.dataset.impCol;a.mapeo&&(a.mapeo[r]=Number(i.value),po(t,a),o())});const s=e.querySelector("#imp-fichero");s==null||s.addEventListener("change",()=>{var i;const n=(i=s.files)==null?void 0:i[0];n&&gd(n).then(r=>{const c=rd(r);a.nombreFichero=n.name,a.error=c.filas.length===0?"El fichero no tiene ninguna línea de datos reconocible.":"",a.analisis=c,a.mapeo={...c.mapeo},po(t,a),o()}).catch(r=>{a.error=`No se ha podido leer el fichero: ${r.message}`,o()})}),B(e,"[data-imp-confirmar]",()=>{if(!a.cuentaId)return;const n=a.filas.filter(l=>l.errores.length===0&&(a.incluirDuplicadas||!l.duplicada));if(n.length===0)return;for(const l of n)t.ledger.registrar({fecha:l.fecha,cuentaId:a.cuentaId,importe:Math.abs(ne(l.importeCts)),tipo:l.importeCts<0?"gasto":"ingreso",concepto:l.concepto,origen:"importado"});const i=n.map(l=>l.fecha).sort(),r=t.ledger.eliminarPuntosControlEnRango(a.cuentaId,i[0],i[i.length-1]),c=t.ledger.generarPuntosSemanales(a.cuentaId);U(`${n.length} movimiento${n.length!==1?"s":""} importado${n.length!==1?"s":""} · histórico con ${c} punto${c!==1?"s":""} semanal${c!==1?"es":""}`+(r>0?` · ${r} punto${r!==1?"s":""} de control manual sustituido${r!==1?"s":""}`:"")),Object.assign(a,fa()),t.onDatosCambiados(),o()})}function gd(e){return e.arrayBuffer().then(t=>{const a=new TextDecoder("utf-8").decode(t);if(!a.includes("�"))return a;try{return new TextDecoder("iso-8859-1").decode(t)}catch{return a}})}function vd(e,t){if(t<e)return 0;let a=0,[o,s]=e.slice(0,7).split("-").map(Number);for(;`${o}-${String(s).padStart(2,"0")}`<=t.slice(0,7);){const n=new Date(o,s,0).getDate(),i=`${o}-${String(s).padStart(2,"0")}-01`,r=`${o}-${String(s).padStart(2,"0")}-${String(n).padStart(2,"0")}`,c=e>i?e:i,l=t<r?t:r,u=(J(l).getTime()-J(c).getTime())/864e5+1;a+=u/n,++s>12&&(s=1,o++)}return a}function bd(e){const[t,a]=e.split("-").map(Number),o=new Date(t,a,0).getDate();return{desde:`${e}-01`,hasta:`${e}-${String(o).padStart(2,"0")}`}}function hd(e){const[t,a]=e.slice(0,7).split("-").map(Number),o=new Date(t,a-2,1);return`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}`}function mo(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\d+/g,"").replace(/\s+/g," ").trim()}function un(e,t,a){const o=new Map(t.map(n=>[n._id,[]])),s=t.filter(n=>{var i;return!a(n._id)&&(((i=n.tags)==null?void 0:i.length)??0)>0});for(const n of e){if(n.estimacionId&&o.has(n.estimacionId)){o.get(n.estimacionId).push(n);continue}if(n.estimacionId)continue;let i=null,r=0;for(const c of s){const l=(c.tags??[]).filter(u=>n.tags.includes(u)).length;l!==0&&(l>r||l===r&&i&&c._id<i._id)&&(i=c,r=l)}i&&o.get(i._id).push(n)}return o}function pn(e,t,a,o={}){const n=e.filter(c=>c.tipo!=="transferencia"&&c.activo!==!1&&Kt(c.fechaInicio,c.fechaFin,t,a)).map(c=>({_id:c._id,concepto:c.concepto,tipo:c.tipo==="ingreso"?"ingreso":"gasto",tags:c.tags??[],estimado:Z(no(c,t,a)),origen:"estimacion",periodicidad:wo(c.tipoFrecuencia,c.frecuencia),cuantia:c.cuantia})),i=(o.nominas??[]).filter(c=>c.activo!==!1&&Kt(c.fechaInicio,c.fechaFin,t,a));if(i.length>0){const c=Pa(i,{start:t,end:a},null,[],o.resolverTramosIRPF);for(const l of i){const d=c.filter(p=>p.sourceId===l._id||p.sourceId.startsWith(`${l._id}_`)).reduce((p,v)=>p+(v.tipo==="ingreso"?Math.abs(v.cuantia):-Math.abs(v.cuantia)),0);n.push({_id:l._id,concepto:l.nombre,tipo:"ingreso",tags:l.tags??[],estimado:Z(d),origen:"nomina",periodicidad:`${l.nPagas} pagas al año`})}}const r=(o.loans??[]).filter(c=>c.activo!==!1);if(r.length>0){const c=Aa(r,{start:t,end:a});for(const l of r){const u=c.filter(d=>d.sourceId===l._id);u.length!==0&&n.push({_id:l._id,concepto:`Cuota ${l.nombre}`,tipo:"gasto",tags:l.tags??[],estimado:Z(u.reduce((d,p)=>d+Math.abs(p.cuantia),0)),origen:"prestamo",periodicidad:"cuota mensual"})}}return n}function yd(e,t,a,o={}){const{desde:s,hasta:n}=bd(a);return{...mn(e,t,s,n,o),mes:a}}function mn(e,t,a,o,s={}){const n=e.transacciones({desde:a,hasta:o}),i=new Set(s.omitidos??[]),r=D=>D.tipo!=="transferencia"&&!i.has(mo(D.concepto)),c=n.filter(D=>r(D)&&D.importeCts<0),l=n.filter(D=>r(D)&&D.importeCts>0),u=n.filter(D=>D.tipo!=="transferencia"&&i.has(mo(D.concepto))),d=new Map((s.analisis??[]).map(D=>[D.estimacionId,D])),p=pn(t,a,o,s),v=D=>new Set(D.filter(q=>e.transacciones({estimacionId:q._id}).length>0).map(q=>q._id)),g=p.filter(D=>D.tipo==="gasto"),b=p.filter(D=>D.tipo==="ingreso"),y=un(c,g,D=>v(g).has(D)),f=un(l,b,D=>v(b).has(D)),h=new Set,C=new Set,S=(D,q,T)=>{for(const j of q)T.add(j._id);const R=Z(q.reduce((j,k)=>j+Math.abs(k.importeCts)/100,0)),L=D.origen==="estimacion"?d.get(D._id):void 0;return{estimacionId:D._id,concepto:D.concepto,tipo:D.tipo,origen:D.origen,periodicidad:D.periodicidad,tags:D.tags,estimado:D.estimado,real:R,desviacion:Z(R-D.estimado),sinMovimiento:q.length===0,sugerencia:L?lo(L,D.cuantia??0,{hoy:s.hoy}):null}},x=g.map(D=>S(D,y.get(D._id)??[],h)),M=b.map(D=>S(D,f.get(D._id)??[],C)),E=(D,q)=>{const T=new Map;for(const R of D){if(q.has(R._id))continue;const L=mo(R.concepto),j=T.get(L)??{concepto:R.concepto,clave:L,total:0,movimientos:0,ids:[]};j.total=Z(j.total+Math.abs(R.importeCts)/100),j.movimientos+=1,j.ids.push(R._id),T.set(L,j)}return[...T.values()].sort((R,L)=>L.total-R.total)},w=E(c,h),P=E(l,C),_=E(u,new Set),A=Z(x.reduce((D,q)=>D+q.estimado,0)),I=Z(c.reduce((D,q)=>D+Math.abs(q.importeCts)/100,0)),$=Z(M.reduce((D,q)=>D+q.estimado,0)),z=Z(l.reduce((D,q)=>D+q.importeCts/100,0));return{mes:a.slice(0,7),desde:a,hasta:o,estimado:A,real:I,desviacion:Z(I-A),ingresosEstimados:$,ingresosReales:z,desviacionIngresos:Z(z-$),netoEstimado:Z($-A),netoReal:Z(z-I),desviacionNeta:Z(z-I-($-A)),filas:[...x,...M].sort((D,q)=>Math.abs(q.desviacion)-Math.abs(D.desviacion)),sinEstimacion:w,totalSinEstimacion:Z(w.reduce((D,q)=>D+q.total,0)),ingresosSinPrever:P,totalIngresosSinPrever:Z(P.reduce((D,q)=>D+q.total,0)),porTag:$d(g,c),meses:vd(a,o),omitidos:_,totalOmitido:Z(_.reduce((D,q)=>D+q.total,0)),vacio:n.length===0}}function $d(e,t){const a=new Map,o=(s,n,i)=>{for(const r of s.length>0?s:["sin etiqueta"]){const c=a.get(r)??{estimado:0,real:0};c[n]+=i,a.set(r,c)}};for(const s of e)o(s.tags,"estimado",s.estimado);for(const s of t)o(s.tags,"real",Math.abs(s.importeCts)/100);return[...a.entries()].map(([s,n])=>({tag:s,estimado:Z(n.estimado),real:Z(n.real),desviacion:Z(n.real-n.estimado)})).filter(s=>s.estimado>0||s.real>0).sort((s,n)=>n.real-s.real||n.estimado-s.estimado)}function fn(e){const t=new Set;for(const a of e.transacciones())t.add(a.fecha.slice(0,7));return[...t].sort().reverse()}const ga=26,fo=7,go=(ga+fo)*2,gn=2*Math.PI*ga,vn=12;function xd(e){if(e.estimado<=0)return e.real>0?{color:"var(--yellow)",fraccion:1,etiqueta:["sin","prever"]}:{color:"var(--text3)",fraccion:0,etiqueta:["—"]};const t=e.real/e.estimado*100;return{color:t>110?"var(--red)":t>100?"var(--yellow)":"var(--accent)",fraccion:Math.min(1,e.real/e.estimado),etiqueta:[`${Math.round(t)}%`]}}function Id(e){const{color:t,fraccion:a,etiqueta:o}=xd(e),s=go/2,n=`${e.tag}: real ${F(e.real)} de ${F(e.estimado)} previsto (${e.desviacion>=0?"+":""}${F(e.desviacion)})`;return`
    <div style="text-align:center;min-width:96px">
      <svg viewBox="0 0 ${go} ${go}" style="width:78px;height:78px" role="img" aria-label="${m(n)}">
        <title>${m(n)}</title>
        <circle cx="${s}" cy="${s}" r="${ga}" fill="none" stroke="var(--bg3)" stroke-width="${fo}"/>
        <circle cx="${s}" cy="${s}" r="${ga}" fill="none" stroke="${t}" stroke-width="${fo}"
                stroke-linecap="round" stroke-dasharray="${(gn*a).toFixed(2)} ${gn.toFixed(2)}"
                transform="rotate(-90 ${s} ${s})"/>
        ${o.map((i,r)=>{const c=o.length>1?9:12,l=s+(o.length>1?r*10-1:4);return`<text x="${s}" y="${l}" text-anchor="middle" font-size="${c}" font-family="var(--font-mono)" fill="var(--text2)">${m(i)}</text>`}).join("")}
      </svg>
      <div style="font-size:11px;color:var(--text);margin-top:2px;word-break:break-word">${m(e.tag)}</div>
      <div style="font-size:10px;color:var(--text2);font-family:var(--font-mono)">${m(F(e.real))}</div>
      <div style="font-size:10px;color:var(--text3);font-family:var(--font-mono)">de ${m(F(e.estimado))}</div>
    </div>`}function wd(e){if(e.length===0)return'<div class="text-sm" style="color:var(--text3)">Sin gasto etiquetado en este periodo.</div>';const t=e.slice(0,vn),a=e.slice(vn),o=a.reduce((s,n)=>s+n.real,0);return`
    <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start">
      ${t.map(Id).join("")}
    </div>
    <div class="flex flex-wrap" style="gap:6px 18px;font-size:11px;color:var(--text2);margin-top:10px">
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--accent);margin-right:4px"></span>dentro de lo previsto</span>
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--yellow);margin-right:4px"></span>pasado o sin prever</span>
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--red);margin-right:4px"></span>más de un 10 % por encima</span>
      ${a.length>0?`<span style="color:var(--text3)">y ${a.length} etiqueta(s) más, ${m(F(o))}</span>`:""}
    </div>`}function Sd(){return{mes:"",modo:"mes"}}function bn(e,t){if(t.mes)return t.mes;const a=fn(e.ledger),o=hd((e.hoy??oe)());return a.includes(o)?o:a[0]??o}function Yt(e,t){var i;const a=(e.hoy??oe)(),o=e.estimaciones(),s={hoy:a,nominas:e.nominas(),loans:e.loans(),resolverTramosIRPF:(i=e.resolverTramosIRPF)==null?void 0:i.call(e),omitidos:e.omitidos()};if(t.modo==="periodo"){const{desde:r,hasta:c}=e.periodo(),l=e.precision.analizarTodas(o,{hoy:a,desde:r,hasta:c});return mn(e.ledger,o,r,c,{...s,analisis:l})}const n=e.precision.analizarTodas(o,{hoy:a});return yd(e.ledger,o,bn(e,t),{...s,analisis:n})}function hn(e){var s;const t=(e.hoy??oe)(),a=pn(e.estimaciones(),t,t,{nominas:e.nominas(),loans:e.loans(),resolverTramosIRPF:(s=e.resolverTramosIRPF)==null?void 0:s.call(e)}),o=n=>a.filter(i=>i.tipo===n).map(i=>`<option value="${m(i._id)}">${m(i.concepto)}</option>`).join("");return{gasto:o("gasto"),ingreso:o("ingreso")}}function Le(e,t){return t<=0?"—":`${m(F(e/t))}/mes`}function yn(e,t,a,o){const s=t?"background:var(--accent);color:#04120c;border-color:var(--accent)":"";return`<button class="btn-secondary btn-sm" data-cie-modo="${e}" title="${m(o)}" style="${s}">${m(a)}</button>`}function Cd(e,t){const a=t.modo==="periodo",o=bn(e,t),s=fn(e.ledger);s.includes(o)||s.unshift(o);const n=Yt(e,t),i=a?"Cierre del periodo":"Cierre de mes",r=a?`del ${m(n.desde)} al ${m(n.hasta)}`:m(be(o)),c=`
    <div class="flex gap-6 items-center flex-wrap">
      ${yn("mes",!a,"Mes","Cierra un mes natural completo")}
      ${yn("periodo",a,"Periodo del header","Cierra el intervalo configurado arriba, aunque cruce varios meses o corte uno por la mitad")}
      ${a?`<span class="text-sm" style="color:var(--text2);font-family:var(--font-mono);margin-left:4px">${m(n.desde)} → ${m(n.hasta)}</span>`:`<select class="form-select" id="cie-mes" style="width:auto;min-width:150px">
               ${s.map(d=>`<option value="${m(d)}"${d===o?" selected":""}>${m(be(d))}</option>`).join("")}
             </select>`}
    </div>`;if(n.vacio)return`
      <div class="card">
        <div class="flex justify-between items-center mb-12" style="gap:10px;flex-wrap:wrap">
          <div class="card-title" style="margin:0">${i}</div>
          ${c}
        </div>
        <div class="text-sm" style="color:var(--text2);line-height:1.7">
          No hay movimientos registrados ${a?"":"en "}${r}. Importa el extracto del banco o
          registra los movimientos a mano y aquí verás en qué te desviaste respecto a lo que habías previsto.
        </div>
      </div>`;const l=d=>d>0?"+":"",u=n.desviacionNeta<0?"var(--red)":n.desviacionNeta>0?"var(--accent)":"var(--text2)";return`
    <div class="card">
      <div class="flex justify-between items-center mb-12" style="gap:10px;flex-wrap:wrap">
        <div class="card-title" style="margin:0">${i}</div>
        ${c}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:6px">
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Gasto</div>
          <div class="stat-value" style="font-size:1.15rem">${m(F(n.real))}</div>
          <div class="stat-sub">${Le(n.real,n.meses)} · previsto ${m(F(n.estimado))} (${Le(n.estimado,n.meses)})</div>
          <div class="stat-sub">${l(n.desviacion)}${m(F(n.desviacion))} · ${l(n.desviacion)}${Le(n.desviacion,n.meses)}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Ingresos</div>
          <div class="stat-value" style="font-size:1.15rem">${m(F(n.ingresosReales))}</div>
          <div class="stat-sub">${Le(n.ingresosReales,n.meses)} · previsto ${m(F(n.ingresosEstimados))} (${Le(n.ingresosEstimados,n.meses)})</div>
          <div class="stat-sub">${l(n.desviacionIngresos)}${m(F(n.desviacionIngresos))} · ${l(n.desviacionIngresos)}${Le(n.desviacionIngresos,n.meses)}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Desviación neta</div>
          <div class="stat-value" style="font-size:1.15rem;color:${u}">${l(n.desviacionNeta)}${m(F(n.desviacionNeta))}</div>
          <div class="stat-sub">${l(n.desviacionNeta)}${Le(n.desviacionNeta,n.meses)}</div>
          <div class="stat-sub">neto real ${m(F(n.netoReal))} · previsto ${m(F(n.netoEstimado))}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Sin prever</div>
          <div class="stat-value" style="font-size:1.15rem;color:${n.totalSinEstimacion>0?"var(--yellow)":"var(--text)"}">${m(F(n.totalSinEstimacion))}</div>
          <div class="stat-sub">${Le(n.totalSinEstimacion,n.meses)} · ${n.sinEstimacion.length} concepto${n.sinEstimacion.length!==1?"s":""} de gasto</div>
          <div class="stat-sub">${n.totalIngresosSinPrever>0?`${m(F(n.totalIngresosSinPrever))} de ingreso`:"sin ingresos sueltos"}</div>
        </div>
      </div>
      <div class="text-sm mb-12" style="color:var(--text3)">
        El periodo son ${m(n.meses.toFixed(1).replace(".",","))} meses; «/mes» es el total repartido entre ellos.
      </div>

      ${Md(n)}
      ${Ed(n,hn(e))}
      ${Pd(n,hn(e))}
      ${Ad(n)}
    </div>

    <div class="card mb-14">
      <div class="card-title mb-8">Real frente a previsto por etiqueta</div>
      <div class="text-sm mb-12" style="color:var(--text3)">
        Cada anillo es una etiqueta: cuánto llevas gastado de lo que tenías previsto en el periodo.
        Un movimiento con varias etiquetas cuenta en todas, así que los anillos no reparten el total.
      </div>
      ${wd(n.porTag)}
    </div>`}function Md(e){const t=e.filas.filter(o=>o.estimado>0||o.real>0);if(t.length===0)return'<div class="text-sm" style="color:var(--text3)">No tienes estimaciones de gasto activas en este periodo.</div>';const a=t.filter(o=>o.sugerencia);return`
    <div class="card-title mb-8">Dónde te desviaste (gastos e ingresos)</div>
    <div class="table-wrap mb-12">
      <table style="min-width:460px">
        <thead><tr>
          <th style="cursor:default">Concepto</th>
          <th style="cursor:default;text-align:right">Previsto</th>
          <th style="cursor:default;text-align:right">Real</th>
          <th style="cursor:default;text-align:right">Desviación</th>
          <th style="cursor:default"></th>
        </tr></thead>
        <tbody>
          ${t.map(o=>{const s=o.tipo==="gasto"?o.desviacion>0:o.desviacion<0,n=o.desviacion===0?"var(--text2)":s?"var(--red)":"var(--accent)",i=o.sugerencia;return`<tr>
                <td style="font-size:12px">
                  ${m(o.concepto)}
                  ${o.tipo==="ingreso"?'<span class="badge" style="margin-left:6px">ingreso</span>':""}
                  ${o.sinMovimiento?'<span class="badge badge-yellow" style="margin-left:6px">sin movimiento</span>':""}
                  <div style="font-size:10px;color:var(--text3)">${m(o.periodicidad)}</div>
                </td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${m(F(o.estimado))}</td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${m(F(o.real))}</td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px;color:${n}">
                  ${o.desviacion>0?"+":""}${m(F(o.desviacion))}
                </td>
                <td style="text-align:right">
                  ${i?`<button class="btn-secondary btn-sm" data-cie-ajustar="${m(o.estimacionId)}"
                           title="Pasar el importe de cada pago (${m(o.periodicidad)}) de ${m(F(i.cuantiaActual))} a ${m(F(i.cuantiaSugerida))} · ${m(i.motivo)}"
                           style="font-size:11px;padding:2px 9px">→ ${m(F(i.cuantiaSugerida))}/pago</button>`:""}
                </td>
              </tr>`}).join("")}
        </tbody>
      </table>
    </div>
    ${a.length>0?`<div class="flex justify-between items-center mb-12" style="gap:10px;flex-wrap:wrap">
             <div class="text-sm" style="color:var(--text2)">
               ${a.length===1?"1 estimación se desvía":`${a.length} estimaciones se desvían`}
               de forma sistemática. El importe propuesto es el de CADA pago, con la periodicidad de la estimación:
               ajustarla cierra la de hoy y abre una nueva con ese importe corregido.
             </div>
             <button class="btn-primary btn-sm" data-cie-ajustar-todas>Ajustar todas</button>
           </div>`:""}`}function $n(e,t,a,o){return`<tr>
    <td style="font-size:12px">${m(e.concepto)}</td>
    <td style="text-align:right;font-size:12px;color:var(--text3)">${e.movimientos}</td>
    <td style="text-align:right;font-family:var(--font-mono);font-size:12px;color:${o}">${m(F(e.total))}</td>
    <td style="text-align:right;font-family:var(--font-mono);font-size:11px;color:var(--text3)">${Le(e.total,t)}</td>
    <td style="text-align:right;white-space:nowrap">
      <select class="form-select" data-cie-asignar="${m(e.clave)}" style="font-size:11px;padding:2px 6px;max-width:150px">
        <option value="">Asignar a…</option>
        ${a}
      </select>
      <button class="btn-secondary btn-sm" data-cie-imprevisto="${m(e.clave)}" title="Marcar estos movimientos como imprevisto: se siguen aparte en «Este mes» y entran en la estimación de imprevistos"
              style="font-size:11px;padding:2px 8px;margin-left:4px">⚡ Imprevisto</button>
      <button class="btn-secondary btn-sm" data-cie-omitir="${m(e.clave)}" title="No contar este concepto en el cierre"
              style="font-size:11px;padding:2px 8px;margin-left:4px">Omitir</button>
    </td>
  </tr>`}const xn=`<thead><tr>
  <th style="cursor:default">Concepto</th>
  <th style="cursor:default;text-align:right">Movimientos</th>
  <th style="cursor:default;text-align:right">Total</th>
  <th style="cursor:default;text-align:right">Al mes</th>
  <th style="cursor:default"></th>
</tr></thead>`;function Ed(e,t){return e.sinEstimacion.length===0?`<div class="alert-card alert-info">
      <div class="alert-icon">✓</div>
      <div class="alert-body">
        <div class="alert-title">Todo el gasto estaba previsto</div>
        <div class="alert-sub">Ningún movimiento se queda fuera de tus estimaciones.</div>
      </div>
    </div>`:`
    <div class="card-title mb-8">Gasto que no tenías previsto</div>
    <div class="text-sm mb-8" style="color:var(--text3)">
      Movimientos que no cuadran con ninguna previsión. Asigna el grupo entero a una estimación
      (o a un préstamo) si es eso, u omítelo si no es gasto tuyo — un traspaso interno, por ejemplo.
    </div>
    <div class="table-wrap">
      <table style="min-width:520px">
        ${xn}
        <tbody>
          ${e.sinEstimacion.slice(0,10).map(a=>$n(a,e.meses,t.gasto,"var(--yellow)")).join("")}
        </tbody>
      </table>
    </div>
    ${e.sinEstimacion.length>10?`<div class="text-sm mt-8" style="color:var(--text3)">…y ${e.sinEstimacion.length-10} concepto(s) más.</div>`:""}`}function Ad(e){return e.omitidos.length===0?"":`
    <div class="card-title mb-8 mt-14">No se cuentan</div>
    <div class="text-sm mb-8" style="color:var(--text3)">
      ${e.omitidos.length} concepto(s) omitido(s), ${m(F(e.totalOmitido))} en el periodo. No suman ni en gasto ni en ingresos.
    </div>
    <div class="flex gap-6 flex-wrap">
      ${e.omitidos.map(t=>`<button class="btn-secondary btn-sm" data-cie-restaurar="${m(t.clave)}" title="Volver a contarlo"
                    style="font-size:11px;padding:2px 9px">${m(t.concepto)} · ${m(F(t.total))} ✕</button>`).join("")}
    </div>`}function Pd(e,t){return e.ingresosSinPrever.length===0?"":`
    <div class="card-title mb-8 mt-14">Ingresos que no tenías previstos</div>
    <div class="text-sm mb-8" style="color:var(--text3)">
      Si alguno es el otro lado de un traspaso entre tus cuentas, márcalo como transferencia en Movimientos
      y dejará de contar en los dos sitios.
    </div>
    <div class="table-wrap">
      <table style="min-width:520px">
        ${xn}
        <tbody>
          ${e.ingresosSinPrever.slice(0,10).map(a=>$n(a,e.meses,t.ingreso,"var(--accent)")).join("")}
        </tbody>
      </table>
    </div>
    ${e.ingresosSinPrever.length>10?`<div class="text-sm mt-8" style="color:var(--text3)">…y ${e.ingresosSinPrever.length-10} concepto(s) más.</div>`:""}`}function _d(e,t,a,o){te(e,"#cie-mes",s=>{a.mes=s.value,o()}),B(e,"[data-cie-modo]",s=>{a.modo=s.getAttribute("data-cie-modo")||"mes",o()}),B(e,"[data-cie-omitir]",s=>{const n=s.getAttribute("data-cie-omitir"),i=t.omitidos();i.includes(n)||(t.setOmitidos([...i,n]),U("Concepto omitido: deja de contar en el cierre"),o())}),B(e,"[data-cie-imprevisto]",s=>{var c;const n=s.getAttribute("data-cie-imprevisto"),r=Yt(t,a).sinEstimacion.find(l=>l.clave===n);if(r){for(const l of r.ids)t.ledger.actualizar(l,{imprevisto:!0});U(`${r.ids.length} movimiento${r.ids.length===1?"":"s"} marcado${r.ids.length===1?"":"s"} como imprevisto`),(c=t.onDatosCambiados)==null||c.call(t),o()}}),B(e,"[data-cie-restaurar]",s=>{const n=s.getAttribute("data-cie-restaurar");t.setOmitidos(t.omitidos().filter(i=>i!==n)),o()}),te(e,"[data-cie-asignar]",s=>{const n=s,i=n.getAttribute("data-cie-asignar"),r=n.value;if(!r)return;const c=Yt(t,a),l=[...c.sinEstimacion,...c.ingresosSinPrever].find(u=>u.clave===i);if(l){if(!$e(`Se van a asignar ${l.movimientos} movimiento(s) de «${l.concepto}». ¿Continuar?`)){n.value="";return}for(const u of l.ids)t.ledger.asignarEstimacion(u,r);U(`${l.movimientos} movimiento(s) asignados`),t.onDatosCambiados(),o()}}),B(e,"[data-cie-ajustar]",s=>{const n=s.dataset.cieAjustar,r=Yt(t,a).filas.find(c=>c.estimacionId===n);r!=null&&r.sugerencia&&(t.adjuster.aplicar(r.sugerencia.estimacionId,r.sugerencia.cuantiaSugerida,{hoy:(t.hoy??oe)()}),U(`«${r.concepto}» ajustada a ${F(r.sugerencia.cuantiaSugerida)}`),t.onDatosCambiados(),o())}),B(e,"[data-cie-ajustar-todas]",()=>{const n=Yt(t,a).filas.map(c=>c.sugerencia).filter(c=>c!==null);if(n.length===0)return;const{aplicadas:i,errores:r}=t.adjuster.aplicarTodas(n,{hoy:(t.hoy??oe)()});U((i.length===1?"1 estimación ajustada":`${i.length} estimaciones ajustadas`)+(r.length>0?` · ${r.length} con error`:"")),t.onDatosCambiados(),o()})}const Fd="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z";function Dd(e){const t=e.hoy??oe,a=()=>{var q;return(q=e.onDatosCambiados)==null?void 0:q.call(e)},o=new Map;let s="cuentas";const n=Yl(t().slice(0,7)),i=fa(),r=Sd(),c=()=>e.store.get("expenses"),l=()=>e.store.get("accounts"),u={ledger:e.ledger,accounts:l,estimaciones:c,loans:()=>e.store.get("loans"),nominas:()=>e.store.get("nominas"),tagsConocidas:()=>e.tags.todas(),onDatosCambiados:a,hoy:t},d={ledger:e.ledger,accounts:l,onDatosCambiados:a},p=()=>e.store.get("config"),v=()=>({desde:p().dashboardStart,hasta:p().dashboardEnd}),g={ledger:e.ledger,precision:e.precision,adjuster:e.adjuster,estimaciones:c,nominas:()=>e.store.get("nominas"),loans:()=>e.store.get("loans"),resolverTramosIRPF:()=>mt(e.store.get("tramosIRPFHistorico"),p().tramos_irpf??Ge),omitidos:()=>p().cierreOmitidos??[],setOmitidos:q=>e.store.patchConfig({cierreOmitidos:q}),onDatosCambiados:a,periodo:v,hoy:t},b={precision:e.precision,adjuster:e.adjuster,estimaciones:c,onDatosCambiados:a,rango:()=>r.modo==="periodo"?v():null,hoy:t},y=q=>{var T;return((T=e.store.get("accounts").find(R=>R._id===q))==null?void 0:T.nombre)??q},f=()=>mt(e.store.get("tramosIRPFHistorico"),p().tramos_irpf??Ge)(Number(t().slice(0,4))),h=()=>mt(e.store.get("tramosGananciasCapitalHistorico"),p().tramosGananciasCapital??Dt),C=()=>h()(Number(t().slice(0,4)));function S(){const q=p(),T=e.store.get("accounts"),R=Ho({loans:[],expenses:e.store.get("expenses").filter(N=>N.tipo==="transferencia"),accounts:T,config:{dashboardStart:q.dashboardStart,dashboardEnd:q.dashboardEnd,fechaReferencia:q.dashboardStart},nominas:[],resolverTramosGanancias:h()}),L=new Map,j=N=>{let G=L.get(N);return G||(G={entradas:[],salidas:[],totalAportaciones:0,totalReembolsos:0,retencion:0},L.set(N,G)),G},k=(N,G)=>{const V=`${G.sourceId}`,K=N.find(W=>W.concepto===V),Q=K??{concepto:V,contraparte:"",total:0,ocurrencias:0};Q.total+=Math.abs(G.cuantia),Q.ocurrencias+=1,K||N.push(Q)};for(const N of R){if(!N.cuenta)continue;const G=j(N.cuenta);N.sourceType==="transfer-in"||N.sourceType==="traspaso-in"?(G.totalAportaciones+=Math.abs(N.cuantia),k(G.entradas,N)):N.sourceType==="transfer-out"||N.sourceType==="traspaso-out"?(G.totalReembolsos+=Math.abs(N.cuantia),k(G.salidas,N)):N.sourceType==="investment-tax"&&(G.retencion+=Math.abs(N.cuantia))}const O=e.store.get("expenses");for(const N of L.values())for(const[G,V]of[[N.entradas,"cuenta"],[N.salidas,"cuentaDestino"]])for(const K of G){const Q=O.find(W=>W._id===K.concepto);K.contraparte=y((Q==null?void 0:Q[V])??"default"),K.concepto=(Q==null?void 0:Q.concepto)||(V==="cuenta"?"Aportación":"Reembolso")}return L}function x(q){const T=s==="cuentas"?`<div class="page-actions">
          <button class="btn-secondary" data-tramos-ganancias title="Configurar los tramos del impuesto sobre ganancias de capital">⚙ Tramos ganancias capital</button>
          <button class="btn-secondary" data-reset-base>↻ Actualizar saldo base</button>
          <button class="btn-primary" data-nueva-acc>+ Nueva cuenta / fondo</button>
        </div>`:"";let R;if(s==="cuentas"){const k=e.store.get("accounts").filter(G=>Me(G)!=="pension"),O=S(),N={config:p(),inflacion:e.store.get("inflacion"),nominas:e.store.get("nominas"),tramosIRPF:f(),tramosGanancias:C(),flujos:G=>O.get(G)??yl,invModo:G=>o.get(G)??"proyeccion"};R=`${$l(k,N.tramosGanancias)}<div class="grid-3">${k.map(G=>Cl(G,N)).join("")}</div>`}else s==="movimientos"?R='<div id="acc-tx"></div>':s==="importar"?R='<div id="acc-import"></div>':R='<div id="acc-cierre"></div><div id="acc-precision" data-feature="precision-estimaciones"></div>';q.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Cuentas y <span>Contabilidad</span></h1>
        ${T}
      </div>
      ${ql(s)}
      ${R}`;const L=()=>x(q);if(s==="movimientos"){const j=q.querySelector("#acc-tx");j.innerHTML=Ql(u,n),Xl(j,u,n,L)}else if(s==="importar"){const j=q.querySelector("#acc-import");j.innerHTML=ud(d,i),fd(j,d,i,L)}else if(s==="cierre"){const j=q.querySelector("#acc-cierre"),k=q.querySelector("#acc-precision");j.innerHTML=Cd(g,r),k.innerHTML=td(b),_d(j,g,r,L),ad(k,b,L)}}const M=()=>document.getElementById("modal-overlay"),E=()=>ze(),w=()=>{var q;return(q=M())==null?void 0:q.classList.add("hidden")};function P(q,T){const R=M(),L=E();return!R||!L?null:(L.innerHTML=q?`<div class="modal-title">${m(q)}</div>${T}`:T,R.classList.remove("hidden"),B(L,"[data-cancelar]",w),L)}function _(q,T){const R=q?e.store.get("accounts").find(O=>O._id===q)??null:null,L=[...(R==null?void 0:R.planAportaciones)??[]].map(O=>({...O})),j=R?A(R):null,k=P(q?"Editar cuenta / fondo":"Nueva cuenta / fondo",Al(R,{nominas:e.store.get("nominas"),hoy:t(),saldoActual:j??0}));k&&(Pl(k,L,t()),B(k,"[data-guardar-acc]",O=>{const N=O.getAttribute("data-guardar-acc")||"",{datos:G,punto:V,error:K}=_l(k,L,R,j,t());if(K)return U(K,"err");let Q=N;N?e.store.updateItem("accounts",N,G):Q=e.store.addItem("accounts",G)._id,V&&e.ledger.registrarPuntoControl(Q,V.fecha,V.saldo,V.nota),U(N?"Actualizada":"Cuenta / fondo creado"),a(),w(),T()}))}function A(q){const T=e.ledger.puntosControl(q._id);return T.length>0?oo(T)[0].saldo:q.saldo??null}function I(q,T){var k;const R=e.store.get("accounts").find(O=>O._id===q);if(!R)return;const L=P("Histórico de saldos",Fl(R.nombre,q,oo(e.ledger.puntosControl(q)),R.saldoInicial||0,t(),{semanalActivo:e.ledger.historicoSemanalActivo(q)}));if(!L)return;const j=()=>{T(),I(q,T)};B(L,"[data-hist-anadir]",()=>{var V,K,Q;const O=((V=L.querySelector("#hi-fecha"))==null?void 0:V.value)??"",N=parseFloat(((K=L.querySelector("#hi-saldo"))==null?void 0:K.value)??""),G=((Q=L.querySelector("#hi-nota"))==null?void 0:Q.value.trim())??"";if(!O||!Number.isFinite(N))return U("Fecha y saldo requeridos","err");e.ledger.registrarPuntoControl(q,O,N,G||void 0),U("Punto añadido"),a(),j()}),B(L,"[data-hist-borrar]",O=>{const[,N]=(O.getAttribute("data-hist-borrar")||"").split("|");e.ledger.eliminarPuntoControl(N),U("Eliminado"),a(),j()}),B(L,"[data-hist-semanal]",O=>{const N=O.getAttribute("data-hist-semanal"),G=e.ledger.generarPuntosSemanales(N);U(G>0?`Histórico con ${G} punto${G!==1?"s":""} semanal${G!==1?"es":""}`:"Sin movimientos con los que calcular el histórico"),a(),j()}),B(L,"[data-hist-quitar-calculados]",O=>{const N=O.getAttribute("data-hist-quitar-calculados"),G=e.ledger.eliminarPuntosDerivados(N);U(`${G} punto${G!==1?"s":""} calculado${G!==1?"s":""} quitado${G!==1?"s":""}`),a(),j()}),(k=L.querySelector("[data-hist-semanal-activo]"))==null||k.addEventListener("change",O=>{const N=O.currentTarget,G=N.getAttribute("data-hist-semanal-activo"),V=e.ledger.setHistoricoSemanal(G,N.checked);U(N.checked?`Cálculo semanal activado (${V} punto${V!==1?"s":""})`:"Cálculo semanal desactivado"),a(),j()}),B(L,"[data-hist-inicial]",O=>{const[N,G]=(O.getAttribute("data-hist-inicial")||"").split("|"),V=e.ledger.puntosControl(N).find(Q=>Q._id===G);if(!V)return;const K=oo([V])[0].saldo;e.store.updateItem("accounts",N,{saldoInicial:K,fechaInicialSaldo:V.fecha}),U(`Punto inicial → ${V.fecha} (${F(K)})`),a(),j()})}function $(q){const T=e.store.get("accounts").filter(j=>j.activo);if(T.length===0)return U("No hay cuentas activas","err");const R=t(),L=T.map(j=>`• ${j.nombre}: ${F(A(j)??j.saldoInicial??0)}`).join(`
`);if($e(`¿Actualizar el saldo inicial de estas cuentas a su saldo actual (${R})?

${L}

Esto recalibra el punto de arranque del dashboard.`)){for(const j of T)e.store.updateItem("accounts",j._id,{saldoInicial:A(j)??j.saldoInicial??0,fechaInicialSaldo:R});U("Saldo base actualizado"),a(),q()}}function z(q,T,R){B(q,"[data-cuentas-tab]",L=>{s=L.getAttribute("data-cuentas-tab")||"cuentas",T()}),B(q,"[data-nueva-acc]",()=>_(null,T)),B(q,"[data-editar-acc]",L=>_(L.getAttribute("data-editar-acc"),T)),B(q,"[data-tramos-ganancias]",()=>R.abrir()),B(q,"[data-reset-base]",()=>$(T)),B(q,"[data-hist-acc]",L=>I(L.getAttribute("data-hist-acc"),T)),B(q,"[data-principal-acc]",L=>{const j=L.getAttribute("data-principal-acc");e.store.set("accounts",e.store.get("accounts").map(k=>({...k,esCuentaPrincipal:k._id===j}))),U("Cuenta marcada como principal"),a(),T()}),B(q,"[data-borrar-acc]",L=>{var K,Q;const j=L.getAttribute("data-borrar-acc"),k=e.store.get("accounts");if(k.length<=1)return U("Debe existir al menos una cuenta","err");const O=k.find(W=>W._id===j);if(!O)return;const G=[[((K=e.ledger)==null?void 0:K.transacciones({cuentaId:j}).length)??0,"movimiento","movimientos"],[((Q=e.ledger)==null?void 0:Q.puntosControl(j).filter(W=>W.origen!=="derivado").length)??0,"saldo anotado","saldos anotados"],[e.store.get("expenses").filter(W=>(W.cuenta||"default")===j||W.cuentaDestino===j).length,"gasto o ingreso","gastos o ingresos"],[e.store.get("nominas").filter(W=>W.cuenta===j).length,"nómina","nóminas"],[e.store.get("loans").filter(W=>(W.cuenta||"default")===j).length,"préstamo","préstamos"]].filter(([W])=>W>0).map(([W,X,de])=>`${W} ${W===1?X:de}`);if(G.length>0){if(O.activo===!1)return U("Esta cuenta ya está desactivada y tiene datos: no se puede eliminar","warn");if(!$e(`«${O.nombre}» tiene ${G.join(", ")}.

No se puede eliminar sin dejar esos datos sueltos. ¿Desactivarla? Dejará de contar en la proyección y conservará su historial; puedes reactivarla al editarla.`))return;let W=e.store.get("accounts").map(X=>X._id===j?{...X,activo:!1,esCuentaPrincipal:!1}:X);if(!W.some(X=>X.esCuentaPrincipal)){const X=W.find(de=>de.activo!==!1)??W[0];W=W.map(de=>de._id===X._id?{...de,esCuentaPrincipal:!0}:de)}e.store.set("accounts",W),U("Cuenta desactivada"),a(),T();return}if(!$e(`¿Eliminar la cuenta «${O.nombre}»? No tiene movimientos ni nada asociado.`))return;e.store.removeItem("accounts",j);const V=e.store.get("accounts");V.length>0&&!V.some(W=>W.esCuentaPrincipal)&&e.store.set("accounts",V.map((W,X)=>X===0?{...W,esCuentaPrincipal:!0}:W)),U("Cuenta eliminada"),a(),T()}),B(q,"[data-inv-modo]",L=>{const[j,k]=(L.getAttribute("data-inv-modo")||"").split("|");o.set(j,k==="real"?"real":"proyeccion"),T()})}let D=null;return{id:"accounts",route:"accounts",nombre:"Cuentas y contabilidad",flagId:"accounts",seccion:1,iconoPath:Fd,mount(q){const T=()=>x(q);D??(D=Dl({store:e.store,onDatosCambiados:()=>{a(),T()},año:()=>Number(t().slice(0,4))})),x(q),q.dataset.wired!=="1"&&(z(q,T,D),q.dataset.wired="1")}}}function In(e,t,a=!1){const o=Math.abs(Ce(t));return e==="ingreso"?o:e==="gasto"||a?-o:o}function Td(e){function t(I){return`${I}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`}function a(I={}){var z;const $=(z=I.texto)==null?void 0:z.trim().toLowerCase();return e.get("transacciones").filter(D=>!(I.cuentaId&&D.cuentaId!==I.cuentaId||I.desde&&D.fecha<I.desde||I.hasta&&D.fecha>I.hasta||I.tipo&&D.tipo!==I.tipo||I.estimacionId&&D.estimacionId!==I.estimacionId||I.tags&&I.tags.length>0&&!I.tags.some(q=>D.tags.includes(q))||$&&!D.concepto.toLowerCase().includes($))).sort((D,q)=>D.fecha.localeCompare(q.fecha)||D._id.localeCompare(q._id))}function o(I){const $={_id:t("tx"),fecha:I.fecha,cuentaId:I.cuentaId,importeCts:In(I.tipo,I.importe,I.negativo),concepto:I.concepto,tags:I.tags??[],estimacionId:I.estimacionId??null,tipo:I.tipo,origen:I.origen??"manual",...I.nota?{nota:I.nota}:{},...I.imprevisto?{imprevisto:!0}:{}};return e.set("transacciones",[...e.get("transacciones"),$]),$}function s(I,$){e.set("transacciones",e.get("transacciones").map(z=>{if(z._id!==I)return z;const{importe:D,...q}=$,T={...z,...q};return D!==void 0&&(T.importeCts=In(T.tipo,D,T.importeCts<0)),T}))}function n(I){e.set("transacciones",e.get("transacciones").filter($=>$._id!==I))}function i(I,$){s(I,{estimacionId:$})}function r(I){return e.get("puntosControl").filter($=>!I||$.cuentaId===I).sort(($,z)=>$.fecha.localeCompare(z.fecha))}function c(I){return r(I).filter($=>$.origen!=="derivado")}function l(I,$,z,D){const q={_id:t("pc"),fecha:$,cuentaId:I,saldoCts:Ce(z),...D?{nota:D}:{}},T=e.get("puntosControl").filter(R=>!(R.cuentaId===I&&R.fecha===$));return e.set("puntosControl",[...T,q].sort((R,L)=>R.fecha.localeCompare(L.fecha))),p(I),q}function u(I){const $=e.get("puntosControl").find(z=>z._id===I);e.set("puntosControl",e.get("puntosControl").filter(z=>z._id!==I)),$&&($.origen==="derivado"?C($.cuentaId):p($.cuentaId))}function d(I,$,z){const D=T=>T.cuentaId===I&&T.origen!=="derivado"&&T.fecha>=$&&T.fecha<=z,q=e.get("puntosControl").filter(D).length;return q===0?0:(e.set("puntosControl",e.get("puntosControl").filter(T=>!D(T))),C(I),q)}function p(I){var N,G;if(!g(I))return b(I),0;const $=c(I),z=e.get("transacciones").filter(V=>V.cuentaId===I).sort((V,K)=>V.fecha.localeCompare(K.fecha)),D=(N=z[0])==null?void 0:N.fecha,q=(G=z[z.length-1])==null?void 0:G.fecha,T=e.get("puntosControl").filter(V=>!(V.cuentaId===I&&V.origen==="derivado"));if(!D)return e.set("puntosControl",T),C(I),0;const R=[];for(let V=_t(D);V<=q;V=_t(Oe(V,1)))R.push(V);R[R.length-1]!==q&&R.push(q);const L=new Set($.map(V=>_t(V.fecha))),j=$[0],k=V=>{const K=$.filter(Q=>Q.fecha<=V).pop();return!K&&j?z.filter(Q=>Q.fecha>V&&Q.fecha<=j.fecha).reduce((Q,W)=>Q-W.importeCts,j.saldoCts):z.filter(Q=>Q.fecha<=V&&(!K||Q.fecha>K.fecha)).reduce((Q,W)=>Q+W.importeCts,(K==null?void 0:K.saldoCts)??0)},O=R.filter(V=>!L.has(_t(V))).map(V=>({_id:t("pcd"),fecha:V,cuentaId:I,saldoCts:k(V),origen:"derivado"}));return e.set("puntosControl",[...T,...O].sort((V,K)=>V.fecha.localeCompare(K.fecha))),v(I,D,k(D)),C(I),O.length}function v(I,$,z){const D=e.get("accounts"),q=D.find(T=>T._id===I);!q||q.fechaInicialSaldo&&q.fechaInicialSaldo<=$||e.set("accounts",D.map(T=>T._id===I?{...T,saldoInicial:ne(z),fechaInicialSaldo:$}:T))}function g(I){var $;return(($=e.get("accounts").find(z=>z._id===I))==null?void 0:$.historicoSemanal)!==!1}function b(I){const $=e.get("puntosControl"),z=$.filter(q=>!(q.cuentaId===I&&q.origen==="derivado")),D=$.length-z.length;return D>0&&e.set("puntosControl",z),C(I),D}function y(I,$){const z=e.get("accounts");return z.some(D=>D._id===I)?(e.set("accounts",z.map(D=>D._id===I?{...D,historicoSemanal:$}:D)),p(I)):0}function f(I){return(I??[...new Set(e.get("transacciones").map(z=>z.cuentaId))]).reduce((z,D)=>z+p(D),0)}function h(I){const $=e.get("transacciones").filter(q=>q.origen==="importado"&&(!I||q.cuentaId===I)),z=new Map;for(const q of $){const T=z.get(q.cuentaId);T?T.push(q.fecha):z.set(q.cuentaId,[q.fecha])}const D=[];for(const[q,T]of z){T.sort();const R=d(q,T[0],T[T.length-1]);D.push({cuentaId:q,eliminados:R,semanales:p(q)})}return D}function C(I){const $=r(I),z=e.get("accounts");z.some(D=>D._id===I)&&e.set("accounts",z.map(D=>D._id===I?{...D,historicoSaldos:$.map(q=>({_id:q._id,fecha:q.fecha,saldo:ne(q.saldoCts),...q.nota?{nota:q.nota}:{}}))}:D))}function S(I,$=oe()){const z=c(I).filter(R=>R.fecha<=$).pop(),D=z==null?void 0:z.fecha,q=(z==null?void 0:z.saldoCts)??0;return e.get("transacciones").filter(R=>R.cuentaId===I&&R.fecha<=$&&(D===void 0||R.fecha>D)).reduce((R,L)=>R+L.importeCts,q)}function x(I,$){return ne(S(I,$))}function M(I=oe(),$){const z=$??e.get("accounts").filter(D=>D.activo).map(D=>D._id);return ne(z.reduce((D,q)=>D+S(q,I),0))}function E(){return e.get("transacciones").length>0||e.get("puntosControl").length>0}function w(){const I=[...e.get("transacciones").map($=>$.fecha),...e.get("puntosControl").map($=>$.fecha)];return I.length>0?I.sort().pop()??null:null}function P(I={}){return ne(a(I).reduce(($,z)=>$+z.importeCts,0))}function _(I={}){const $=new Map;for(const z of a(I)){const D=z.fecha.slice(0,7);$.set(D,($.get(D)??0)+z.importeCts)}return new Map([...$.entries()].sort(([z],[D])=>z.localeCompare(D)).map(([z,D])=>[z,ne(D)]))}function A(I={}){const $=new Map;for(const z of a(I))for(const D of z.tags.length>0?z.tags:["sin_tag"])$.set(D,($.get(D)??0)+z.importeCts);return new Map([...$.entries()].map(([z,D])=>[z,ne(D)]))}return{transacciones:a,registrar:o,actualizar:s,eliminar:n,asignarEstimacion:i,puntosControl:r,registrarPuntoControl:l,eliminarPuntoControl:u,eliminarPuntosControlEnRango:d,sincronizarHistoricoImportado:h,generarPuntosSemanales:p,generarPuntosSemanalesTodas:f,historicoSemanalActivo:g,eliminarPuntosDerivados:b,setHistoricoSemanal:y,saldoCuenta:x,saldoCuentaCts:S,saldoTotal:M,tieneDatos:E,ultimaFecha:w,total:P,totalPorMes:_,totalPorTag:A}}function qe(e){return e.trim().toLowerCase()}function qd(e){function t(){const l=new Map,u=(d,p)=>{const v=qe(d);if(!v)return;const g=l.get(v)??{tag:v,estimaciones:0,reales:0,total:0};g[p]+=1,g.total+=1,l.set(v,g)};for(const d of e.get("expenses"))for(const p of d.tags??[])u(p,"estimaciones");for(const d of e.get("transacciones"))for(const p of d.tags??[])u(p,"reales");return[...l.values()].sort((d,p)=>p.total-d.total||d.tag.localeCompare(p.tag))}function a(){return t().map(l=>l.tag)}function o(l){return t().filter(u=>l==="estimaciones"?u.reales===0:u.estimaciones===0).map(u=>u.tag)}function s(l,u,d){const p=qe(u),v=(l??[]).map(qe);if(!v.includes(p))return l??[];const g=v.filter(b=>b!==p);return d===null?[...new Set(g)]:[...new Set([...g,qe(d)])]}function n(l,u){const d=qe(u);if(!d)throw new Error("El nuevo nombre de la etiqueta no puede estar vacío");return c(l,d)}function i(l,u){let d=0;for(const p of l)qe(p)!==qe(u)&&(d+=c(p,qe(u)).cambiados);return{cambiados:d}}function r(l){return c(l,null)}function c(l,u){let d=0;const p=e.get("expenses").map(E=>{const w=s(E.tags,l,u);return w!==E.tags&&(d+=1),w===E.tags?E:{...E,tags:w}});e.set("expenses",p);const v=e.get("transacciones").map(E=>{const w=s(E.tags,l,u);return w!==E.tags&&(d+=1),w===E.tags?E:{...E,tags:w}});e.set("transacciones",v);const g=e.get("loans").map(E=>{const w=s(E.tags,l,u);return w!==E.tags&&(d+=1),w===E.tags?E:{...E,tags:w}});e.set("loans",g);const b=e.get("nominas").map(E=>{const w=s(E.tags,l,u);return w!==E.tags&&(d+=1),w===E.tags?E:{...E,tags:w}});e.set("nominas",b);const y=e.get("config"),f=qe(l),h=E=>{const w=(E??[]).map(qe);if(!w.includes(f))return E??[];const P=w.filter(_=>_!==f);return u===null?[...new Set(P)]:[...new Set([...P,u])]},C={},S=h(y.activeTagsFilter),x=h(y.tagCategorias),M=h(y.tagGrupos);return S!==y.activeTagsFilter&&(C.activeTagsFilter=S),x!==y.tagCategorias&&(C.tagCategorias=x),M!==y.tagGrupos&&(C.tagGrupos=M),Object.keys(C).length>0&&e.patchConfig(C),{cambiados:d}}return{uso:t,todas:a,soloEn:o,renombrar:n,fusionar:i,eliminar:r}}const zd=3;function wn(e){return e<.005?0:e}function jd(e){if(e.length<2)return null;const t=e.reduce((o,s)=>o+s,0)/e.length,a=e.reduce((o,s)=>o+(s-t)**2,0)/(e.length-1);return Math.sqrt(a)}function Nd(e){const t=[],a=[],o=[];for(const i of e){if(i.meses.length<zd)continue;const r=jd(i.meses.map(c=>c.desviacion));r!==null&&(t.push(r),a.push(r/Math.sqrt(i.meses.length)),o.push(i.meses.length))}if(t.length===0)return{sigmaMensual:0,sigmaDeriva:0,estimaciones:0,mesesMinimos:0,mesesMaximos:0,fiable:!1};const s=Math.sqrt(t.reduce((i,r)=>i+r*r,0)),n=Math.sqrt(a.reduce((i,r)=>i+r*r,0));return{sigmaMensual:wn(s),sigmaDeriva:wn(n),estimaciones:t.length,mesesMinimos:Math.min(...o),mesesMaximos:Math.max(...o),fiable:!0}}function Sn(e,t,a=1,o=0){if(t<=0)return 0;const s=Math.max(0,e)*Math.sqrt(t),n=Math.max(0,o)*t;return s===0&&n===0?0:Z(a*Math.hypot(s,n))}function Rd(e,t,a={}){if(!t.fiable||e.length===0)return[];const{z:o=1}=a,s=a.desde??e[0].fecha,[n,i]=s.slice(0,7).split("-").map(Number);return e.map(r=>{const[c,l]=r.fecha.slice(0,7).split("-").map(Number),u=Math.max(0,(c-n)*12+(l-i)),d=Sn(t.sigmaMensual,u,o,t.sigmaDeriva);return{fecha:r.fecha,saldo:r.saldoAcum,arriba:Z(r.saldoAcum+d),abajo:Z(r.saldoAcum-d)}})}function Ld(e,t=1){if(!e.fiable)return"Necesita al menos 3 meses de contabilidad real para medir cuánto se desvían tus estimaciones.";if(e.sigmaMensual===0)return"Sin margen de error: tus estimaciones se desvían siempre lo mismo, así que no hay incertidumbre que dibujar. Si se desvían de forma sistemática, ajústalas desde el cierre de mes.";const a=t>=2?"95 %":"68 %",o=e.mesesMinimos===e.mesesMaximos?`${e.mesesMinimos}`:`${e.mesesMinimos}–${e.mesesMaximos}`;return`Banda de ±${t} desviación${t!==1?"es":""} típica${t!==1?"s":""} (${a} de los casos), medida sobre ${e.estimaciones} estimación${e.estimaciones!==1?"es":""} con ${o} mes${e.mesesMaximos!==1?"es":""} de datos reales. Se ensancha con el tiempo, y tanto más deprisa cuanto menos historial haya: tu gasto medio también es una estimación.`}const vo="financeapp_session",kd=["local","dropbox","firebase"];function Od(e){if(!e)return null;try{const t=JSON.parse(e);if(!t||!kd.includes(t.modo))return null;const a=Number(t.creadaEn),o=Number(t.ultimoUso);return!Number.isFinite(a)||!Number.isFinite(o)?null:{modo:t.modo,...typeof t.email=="string"?{email:t.email}:{},...typeof t.passphrase=="string"?{passphrase:t.passphrase}:{},creadaEn:a,ultimoUso:o}}catch{return null}}function Bd({storage:e,autoLogoutMinutos:t=()=>0,ahora:a=()=>Date.now(),graciaActiva:o=()=>!1}={}){const s=()=>e??(typeof localStorage<"u"?localStorage:null);function n(v){const g=s();if(g)try{v?g.setItem(vo,JSON.stringify(v)):g.removeItem(vo)}catch{}}function i(){const v=s();if(!v)return null;try{return Od(v.getItem(vo))}catch{return null}}function r(){const v=i();return v?(a()-v.ultimoUso)/6e4:null}function c(){const v=t();if(!Number.isFinite(v)||v<=0||o())return!1;const g=r();return g!==null&&g>=v}function l(){const v=i();return v?c()?(n(null),null):v:null}function u(v){const g=a(),b={modo:v.modo,...v.email?{email:v.email}:{},...v.passphrase?{passphrase:v.passphrase}:{},creadaEn:g,ultimoUso:g};return n(b),b}function d(){const v=i();v&&n({...v,ultimoUso:a()})}function p(){n(null)}return{abrir:u,leer:l,tocar:d,cerrar:p,caducada:c,inactividadMinutos:r,get activa(){return l()!==null}}}const Cn=["pointerdown","keydown","visibilitychange"];function Hd({sesion:e,onCaducada:t,intervaloMs:a=3e4,setIntervalImpl:o=setInterval,clearIntervalImpl:s=clearInterval,target:n=typeof document<"u"?document:void 0}){let i=!0;const r=()=>{i&&e.tocar()};for(const u of Cn)n==null||n.addEventListener(u,r);const c=o(()=>{i&&e.caducada()&&(l(),e.cerrar(),t())},a);function l(){if(i){i=!1,s(c);for(const u of Cn)n==null||n.removeEventListener(u,r)}}return l}const Gd=[{minutos:0,etiqueta:"Nunca (solo manualmente)"},{minutos:15,etiqueta:"Tras 15 minutos de inactividad"},{minutos:60,etiqueta:"Tras 1 hora de inactividad"},{minutos:480,etiqueta:"Tras 8 horas de inactividad"},{minutos:10080,etiqueta:"Tras 7 días de inactividad"}],Vd="FinanceApp",Ud=new TextEncoder().encode("financeapp-bio-passphrase-v1");function Mn(e){return new Uint8Array(new ArrayBuffer(e))}const bo="financeapp_bio_credencial",ho="financeapp_bio_secreto",yo="financeapp_bio_ultimo_desbloqueo",En="financeapp_bio_gracia_min",Yd=5;function Wd(){return{create:e=>navigator.credentials.create(e),get:e=>navigator.credentials.get(e),async disponiblePlataforma(){if(typeof window>"u"||!window.PublicKeyCredential)return!1;try{return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch{return!1}}}}function va(e){const t=e instanceof Uint8Array?e:new Uint8Array(e);let a="";for(const o of t)a+=String.fromCharCode(o);return btoa(a)}function ba(e){const t=atob(e),a=Mn(t.length);for(let o=0;o<t.length;o++)a[o]=t.charCodeAt(o);return a}function Kd(e){return va(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Jd(e){const t=e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4);return ba(t)}function An(e){return e.getClientExtensionResults()}function Qd(e={}){const t=e.webauthn??Wd(),a=e.subtle??(typeof crypto<"u"?crypto.subtle:void 0),o=e.storage??(typeof localStorage<"u"?localStorage:void 0),s=e.ahora??(()=>Date.now()),n=e.randomBytes??(x=>crypto.getRandomValues(Mn(x)));function i(){if(!o)throw new Error("No hay almacenamiento local disponible.");return o}function r(){return t.disponiblePlataforma()}function c(){const x=o==null?void 0:o.getItem(bo);if(!x)return null;try{const M=JSON.parse(x);return typeof M.credencialId!="string"||typeof M.salt!="string"?null:M}catch{return null}}function l(){return c()!==null}async function u(x){const M=await a.importKey("raw",x,"HKDF",!1,["deriveKey"]);return a.deriveKey({name:"HKDF",hash:"SHA-256",salt:new Uint8Array(0),info:Ud},M,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function d(x,M){const E=n(12),w=await a.encrypt({name:"AES-GCM",iv:E},x,new TextEncoder().encode(M));return`${va(E)}:${va(w)}`}async function p(x,M){const[E,w]=M.split(":"),P=ba(E),_=ba(w),A=await a.decrypt({name:"AES-GCM",iv:P},x,_);return new TextDecoder().decode(A)}async function v(x,M){var T,R;if(!x)throw new Error("No hay clave de cifrado que envolver.");const E=n(32),w=n(32),P=n(16),_=await t.create({publicKey:{challenge:w,rp:{name:Vd},user:{id:P,name:"financeapp-local",displayName:"FinanceApp en este dispositivo"},pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"required"},extensions:{prf:{eval:{first:E}}},timeout:6e4}});if(!_)throw new Error("No se ha podido crear la credencial biométrica.");const A=An(_);if(!((T=A.prf)!=null&&T.enabled))throw new Error("Este dispositivo o navegador no admite desbloqueo con huella (falta soporte de la extensión PRF).");let I=((R=A.prf.results)==null?void 0:R.first)??null;if(I||(I=await g(_.rawId,E)),!I)throw new Error("El sensor no ha devuelto material de cifrado.");const $=await u(I),z=await d($,x),D={credencialId:Kd(_.rawId),salt:va(E),modo:M,creadaEn:s()},q=i();q.setItem(bo,JSON.stringify(D)),q.setItem(ho,z)}async function g(x,M){var w,P;const E=await t.get({publicKey:{challenge:n(32),allowCredentials:[{id:x,type:"public-key"}],userVerification:"required",extensions:{prf:{eval:{first:M}}},timeout:6e4}});return E?((P=(w=An(E).prf)==null?void 0:w.results)==null?void 0:P.first)??null:null}async function b(){const x=c();if(!x)throw new Error("No hay huella configurada en este dispositivo.");const M=o==null?void 0:o.getItem(ho);if(!M)throw new Error("No hay clave guardada. Vuelve a activar el desbloqueo con huella.");const E=await g(Jd(x.credencialId).buffer,ba(x.salt));if(!E)throw new Error("No se ha podido leer la huella. Inténtalo de nuevo o usa la clave.");const w=await u(E),P=await p(w,M);return f(),P}function y(){o==null||o.removeItem(bo),o==null||o.removeItem(ho),o==null||o.removeItem(yo)}function f(){o==null||o.setItem(yo,String(s()))}function h(){const x=o==null?void 0:o.getItem(En);if(x==null)return Yd;const M=Number(x);return Number.isFinite(M)&&M>0?M:0}function C(x){o==null||o.setItem(En,String(Math.max(0,Math.floor(x)||0)))}function S(){if(!l())return!1;const x=h();if(x<=0)return!1;const M=o==null?void 0:o.getItem(yo),E=M?Number(M):NaN;return Number.isFinite(E)?s()-E<x*6e4:!1}return{disponible:r,registrada:l,leerCredencial:c,registrar:v,desbloquear:b,olvidar:y,marcarDesbloqueo:f,dentroDeGracia:S,graciaMinutos:h,configurarGracia:C}}function Pn(){if(typeof localStorage<"u"){const E=Ar();E.length>0&&console.info(`[FinanceApp] Recuperadas claves escritas fuera del espacio de nombres: ${E.join(", ")}`)}const e=kr(),t=e.activo(),a=ht(t),o=Ps(localStorage,a),s=Tr({adapter:o}),n=qr(),{applied:i}=s.load();i.length>0&&console.info(`[FinanceApp] Migraciones aplicadas: ${i.join(", ")} (esquema v${Ze})`),s.subscribe(E=>n.marcar(E));function r(){var w,P,_,A,I;const E=globalThis;(P=(w=E.FirebaseService)==null?void 0:w.isConnected)!=null&&P.call(w)&&((I=(A=(_=E.FirebaseService).uploadRegistroProyectos)==null?void 0:A.call(_))==null||I.catch($=>console.warn("[FinanceApp] No se ha podido subir la lista de proyectos:",$ instanceof Error?$.message:$)))}const c={listar:()=>e.listar(),activo:()=>e.listar().find(E=>E._id===t)??e.listar()[0],colecciones:et.filter(E=>E!=="config"),crear:E=>{const w=e.crear(E);return r(),w},renombrar:(E,w)=>{e.renombrar(E,w),r()},duplicar:(E,w)=>{const P=e.duplicar(E,w);return r(),P},eliminar:E=>{e.eliminar(E),r()},cambiarA:E=>e.establecerActivo(E),fusionarRemotos:E=>e.fusionarRemotos(E),importarDesde:(E,w)=>{const P=Or(localStorage,E,w),_=Br(P),A=[];for(const I of w){const $=_[I];if(!Array.isArray($)||$.length===0)continue;const z=s.get(I);s.set(I,[...z,...$]),A.push(I)}return A.length>0&&n.marcar("importado-de-otro-proyecto"),{importadas:A}}},l=Gr(s);typeof window<"u"&&xc(window);const u=Qd(),d=Bd({autoLogoutMinutos:()=>{var w,P;const E=(P=(w=globalThis.State)==null?void 0:w.get)==null?void 0:P.call(w,"config");return Number((E==null?void 0:E.autoLogoutMinutos)??s.get("config").autoLogoutMinutos??0)},graciaActiva:()=>u.dentroDeGracia()}),p=Td(s),v=qd(s),g=Ll(p),b=Zl(s),y=wc({isEnabled:E=>l.isEnabled(E)}),f=cc({flags:l,rutasExtra:()=>y.flagPorRuta()}),h=Wr({flags:l,onChange:()=>{var E,w;y.attachToShell(),f.apply(),(w=(E=globalThis.Router)==null?void 0:E.rerender)==null||w.call(E)}}),C=ac({proyectos:c}),S=()=>{var w,P,_,A,I,$;const E=globalThis;if((P=(w=E.State)==null?void 0:w.load)==null||P.call(w),((A=(_=E.Router)==null?void 0:_.current)==null?void 0:A.call(_))==="dashboard")try{($=(I=E.DashboardModule)==null?void 0:I.render)==null||$.call(I)}catch(z){console.error("[FinanceApp] No se ha podido repintar el cuadro de mando tras el cambio:",z)}};function x(){const w=globalThis.FinanceMath;if(!w){console.error("[informe] FinanceMath no está cargado");return}const P=oe(),_=s.get("config"),A=s.get("accounts").filter(N=>N.activo),I=s.get("expenses"),$=s.get("loans"),z=s.get("nominas"),D=_.contarImprevistos!==!1;let q=null;const T=(N,G=!1)=>(V,K,Q=P)=>w.generarExtracto($,I,s.get("accounts"),{..._,dashboardStart:V,dashboardEnd:K,fechaReferencia:Q,corregirConSaldoReal:G,...N?{reservaImprevistos:N}:{}},null,z,s.get("inflacion")),R=T(null),L={generarExtracto:R,gastos:I,prestamos:$,movimientos:s.get("transacciones"),hoy:P};let j=null;try{const N=P.slice(0,7),G=R(`${N}-01`,Ye(N));j=Ta(L,G).estimacion,D&&(q=rs(L,G))}catch(N){console.error("[informe] Sin estimación de imprevistos:",N)}const k=T(q),O=c.activo().nombre;Vi({hoy:P,proyecto:O,construir:(N,G)=>ar(Wi({desde:N,hasta:G,hoy:P,proyecto:O,cuentas:A,gastos:I,prestamos:$,generarExtracto:k,saldoEnFecha:(V,K)=>w.saldoEnFecha(V,K),ultimoSaldoConocido:(V,K)=>w.fechaUltimoSaldoConocido([V],K)??"",imprevistos:j,contarImprevistos:D,cuadroDeMando:(()=>{var V;try{const K=T(q,_.corregirConSaldoReal===!0)(N,G,P);if(K.length===0)return null;const Q=Number(((V=K[K.length-1])==null?void 0:V.saldoAcum)??NaN);return Number.isFinite(Q)?{saldoFinal:Q}:null}catch{return null}})()}))})}const M=rc({store:s,onDatosCambiados:S});return y.register(qc({store:s,onDatosCambiados:S})),y.register(Gc({store:s,onDatosCambiados:S})),y.register(vl({store:s,onDatosCambiados:S})),y.register(Dd({store:s,ledger:p,tags:v,precision:g,adjuster:b,onDatosCambiados:S})),y.register(Cc({store:s,onDatosCambiados:S})),{version:Ze,core:Ln,engine:{generarExtracto:Ho,recomputarSaldoAcum:Bn,saldoHoy:Hn,sumarPorTags:Go,providers:{proyectarGastos:Tt,proyectarPrestamos:Aa,proyectarTransferencias:zo,proyectarNominas:Pa,proyectarInteresesCuentas:No,proyectarAportaciones:jo,proyectarRetencionesFiscales:Ro,proyectarInflacionGastos:Lo,proyectarPerdidaAhorro:ko},analysis:Yn,margins:ei,avisos:si,dashboard:hi,mes:Si,precisionSaldo:Di},store:s,flags:l,featureRegistry:{all:Qe,porGrupo:js},ui:{tarjetaMes:Ri,abrirHistoricoMeses:Hi,abrirCrearInforme:()=>x(),openFeatures:h.open,openProyectos:C.open,openPersonas:M.open,applyGating:f.apply,watchGating:()=>f.observar(),instalarDeshacer:()=>dc({store:s,rerender:()=>{var w,P,_,A;const E=globalThis;(P=(w=E.State)==null?void 0:w.load)==null||P.call(w),(A=(_=E.Router)==null?void 0:_.rerender)==null||A.call(_)}}),avisoGuardado:null,instalarTours:()=>vc({tours:bc}).detener,instalarBuscador:()=>fc({estado:()=>({accounts:s.get("accounts"),expenses:s.get("expenses"),loans:s.get("loans"),nominas:s.get("nominas"),transacciones:s.get("transacciones")}),rutasDisponibles:()=>y.routes(),navegar:E=>{var w,P;return(P=(w=globalThis.Router)==null?void 0:w.navigate)==null?void 0:P.call(w,E)}})},app:y,session:Object.assign(d,{vigilar:E=>Hd({sesion:d,onCaducada:E}),opciones:Gd}),biometria:u,cambios:n,datos:{colecciones:et,snapshot:()=>({..._s(o),[Fs]:Ze}),aplicar:(E,{sellar:w=!0}={})=>{const P=w?(A,I)=>o.set(A,I):(A,I)=>{const $=globalThis.StorageAdapter;$!=null&&$.setRestaurando?$.setRestaurando(A,I):o.set(A,I)},_=zr(P,E);for(const A of Ms)E[A]!==void 0&&E[A]!==null&&P(`${Ae}${A}`,E[A]);return _.length>0&&P(Lt,Rr(E,Ze)),s.load(),n.marcar("copia-restaurada"),_},faltantes:E=>jr(E),esVacioOPorDefecto:()=>Nr(_s(o)),recargar:()=>{s.load(),n.marcar("recarga-externa")}},proyectos:c,accounting:{ledger:p,tags:v,precision:g,adjuster:b,sugerirAjuste:lo,medirVariabilidad:Nd,bandaDeConfianza:Rd,bandaAcumulada:Sn,describirBanda:Ld}}}function Xd(){try{const e=Pn();return window.FinanceApp=e,e}catch(e){const t=e;return window.FinanceAppError={mensaje:(t==null?void 0:t.message)??String(e),stack:t==null?void 0:t.stack},console.error("[FinanceApp] El paquete nuevo no pudo arrancar:",e),null}}const fe=typeof window<"u"?Xd():null;if(fe){let e=!1;const t=()=>{var s,n,i;if(fe.app.attachToShell(),fe.ui.applyGating(),!e){e=!0,fe.ui.watchGating(),fe.ui.instalarDeshacer(),fe.ui.instalarBuscador(),fe.ui.instalarTours();const r=globalThis,c=()=>{var p,v,g,b;return(v=(p=r.FirebaseService)==null?void 0:p.isConnected)!=null&&v.call(p)?r.FirebaseService:(b=(g=r.DropboxService)==null?void 0:g.isConnected)!=null&&b.call(g)?r.DropboxService:null};fe.ui.avisoGuardado=Ic({cambios:fe.cambios,hayDestino:()=>c()!==null,guardar:async()=>{const p=c();if(!(p!=null&&p.uploadBackup))throw new Error("No hay ningún destino de copia conectado.");const v=globalThis.AuthModule;v!=null&&v.guardarEnNube?await v.guardarEnNube():await p.uploadBackup()}});const l=document.getElementById("sidebar-proyecto-activo"),u=document.getElementById("sidebar-proyecto-activo-nombre");l&&u&&(u.textContent=fe.proyectos.activo().nombre,l.classList.remove("hidden"),l.addEventListener("click",()=>fe.ui.openProyectos())),(s=document.getElementById("btn-proyectos"))==null||s.addEventListener("click",()=>fe.ui.openProyectos());const d=fe.store.get("config").archivoMigracion011;if(d&&!d.avisado&&d.desactivados+d.amortizaciones.length>0){const p=d.desactivados+d.amortizaciones.length,v=globalThis.UI;setTimeout(()=>{var g;return(g=v==null?void 0:v.toast)==null?void 0:g.call(v,`Se han desactivado ${p} elemento${p===1?"":"s"} que venía${p===1?"":"n"} de un supuesto. Búscalos con la etiqueta «supuesto-archivado».`,"warn")},1500),fe.store.patchConfig({archivoMigracion011:{...d,avisado:!0}})}(n=document.getElementById("btn-personas"))==null||n.addEventListener("click",()=>fe.ui.openPersonas()),(i=document.getElementById("btn-informe"))==null||i.addEventListener("click",()=>fe.ui.abrirCrearInforme())}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t(),document.addEventListener("click",s=>{const n=s.target;n!=null&&n.closest(".nav-btn[data-view]")&&setTimeout(t,0)}),window.addEventListener(As,()=>{if(document.getElementById("aviso-sin-espacio"))return;const s=document.querySelector(".view-container");if(!(s!=null&&s.parentElement))return;const n=document.createElement("div");n.id="aviso-sin-espacio",n.setAttribute("role","alert"),n.className="card",n.style.cssText="border:1px solid var(--red);background:rgba(255,77,109,0.09);padding:10px 16px;margin:10px 20px 0;font-size:13px;display:flex;gap:12px;align-items:center;flex-wrap:wrap";const i=document.createElement("span");i.style.flex="1",i.textContent="No se ha podido guardar: el almacenamiento de este navegador está lleno o bloqueado. Los últimos cambios pueden perderse al recargar. Exporta una copia ahora.";const r=document.createElement("button");r.className="btn-primary btn-sm",r.textContent="Exportar copia",r.addEventListener("click",()=>{var c,l;return(l=(c=globalThis.DataIO)==null?void 0:c.exportJSON)==null?void 0:l.call(c)}),n.append(i,r),s.parentElement.insertBefore(n,s)});let a=null;const o=`${ht(fe.proyectos.activo()._id)}${Ae}`;window.addEventListener("storage",s=>{!s.key||!s.key.startsWith(o)||s.key.endsWith("_modificadoEn")||s.key.endsWith("_schemaVersion")||(a&&clearTimeout(a),a=setTimeout(()=>{var i,r,c;a=null,fe.store.load(),((i=document.getElementById("modal-overlay"))==null?void 0:i.classList.contains("hidden"))===!1||(c=(r=globalThis.Router)==null?void 0:r.rerender)==null||c.call(r)},150))})}return ya.bootstrap=Pn,Object.defineProperty(ya,Symbol.toStringTag,{value:"Module"}),ya}({});
//# sourceMappingURL=financeapp-core.js.map
