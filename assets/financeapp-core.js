var FinanceAppBundle=function(Aa){"use strict";function ie(e){const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${o}`}function K(e){const[t,a,o]=e.split("-").map(Number);return new Date(t,a-1,o)}function ne(){return ie(new Date)}function Pa(e,t){return new Date(e,t+1,0).getDate()}function To(e,t,a){return ie(new Date(e,t,Math.min(a,Pa(e,t))))}function ta(e,t,a){if(!a)return null;if(a.startsWith("dia:")){const o=a.slice(4);if(o==="ultimo")return ie(new Date(e,t+1,0));const s=parseInt(o);if(!isNaN(s))return To(e,t,s)}if(a.startsWith("nthweekday:")){const o=a.split(":"),s=parseInt(o[1]),n=parseInt(o[2]);if(s===-1){const r=new Date(e,t+1,0);for(;r.getDay()!==n;)r.setDate(r.getDate()-1);return ie(r)}const i=new Date(e,t,1);for(;i.getDay()!==n;)i.setDate(i.getDate()+1);return i.setDate(i.getDate()+(s-1)*7),i.getMonth()!==t&&i.setDate(i.getDate()-7),ie(i)}return null}function _o(e,t){if(!t)return e;const a=K(e);return ta(a.getFullYear(),a.getMonth(),t)??e}const Yn=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],Wn={"-1":"último",1:"1º",2:"2º",3:"3º",4:"4º",5:"5º"};function qa(e){if(!e)return"";if(e.startsWith("dia:")){const t=e.slice(4);return t==="ultimo"?"Último día del mes":`Día ${t} del mes`}if(e.startsWith("nthweekday:")){const t=e.split(":"),a=t[1],o=parseInt(t[2]);return`${Wn[a]||a+"º"} ${Yn[o]} del mes`}return e}function _t(e,t){const a=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()),o=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate());return Math.round((o-a)/864e5)}function zt(e){const t=K(e),a=t.getDay()===0?0:7-t.getDay();return t.setDate(t.getDate()+a),ie(t)}function Ue(e,t){const a=K(e);return a.setDate(a.getDate()+t),ie(a)}function ut(e,t,a){const o=Math.max(1,a),s=e.getFullYear(),n=e.getMonth(),i=(t.getFullYear()-s)*12+(t.getMonth()-n);if(i<=0)return{year:s,month:n};const r=n+Math.floor(i/o)*o;return{year:s+Math.floor(r/12),month:r%12}}function aa(e,t,a,o){return!(e&&e>o||t&&t<a)}function zo(e,t){const a=Math.max(1,Math.round(t??1));return e==="extraordinario"?"una vez":e==="diaria"?a===1?"cada día":a===7?"cada semana":a===14?"cada 2 semanas":`cada ${a} días`:a===1?"cada mes":a===3?"cada trimestre":a===6?"cada semestre":a===12?"cada año":`cada ${a} meses`}function Pe(e){return Math.sign(e)*Math.round(Math.abs(e)*100)}function ce(e){return e/100}function ee(e){return ce(Pe(e))}function D(e){return new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(e||0)}function jo(e){return(e||0).toFixed(2)+"%"}function ot(e,t,a){const o=t/100/12;return o===0?e/a:e*o*Math.pow(1+o,a)/(Math.pow(1+o,a)-1)}function Ro(e,t,a,o=0){const s=ot(e,t,a),n=e*(1-o/100);let i=t/100/12;for(let r=0;r<200;r++){const l=s*(1-Math.pow(1+i,-a))/i-n,u=s*(a*Math.pow(1+i,-(a+1))/i-(1-Math.pow(1+i,-a))/(i*i)),d=i-l/u;if(Math.abs(d-i)<1e-10){i=d;break}i=d}return(Math.pow(1+i,12)-1)*100}function No(e,t,a,o,s=0,n=[],i={}){const r=[];let c=e;const l=K(o),u=t/100/12;let d=a,p=ot(c,t,d);const v=[...n].sort((b,y)=>b.fecha.localeCompare(y.fecha));let g=0;for(let b=1;b<=a*2&&c>.01;b++){const y=new Date(l);l.setMonth(l.getMonth()+1);const f=_o(ie(y),i.diaPago||"");for(;g<v.length&&v[g].fecha<=f;){const S=v[g],I=S.cantidad*(s/100);if(c-=S.cantidad,c=Math.max(0,c),S.tipo==="plazo"?d=Math.ceil(-Math.log(1-c*u/p)/Math.log(1+u)):(d=a-b+1,p=ot(c,t,d)),r.push({mes:"AMORT",fecha:S.fecha,cuota:0,interes:0,amortizacion:S.cantidad,comisionAmort:I,capitalPendiente:c,esAmortizacion:!0,simulacion:S.simulacion||!1}),g++,c<.01)break}if(c<.01)break;const h=c*u,w=Math.min(p-h,c);if(c-=w,c<.01&&(c=0),r.push({mes:b,fecha:f,cuota:p,interes:h,amortizacion:w,comisionAmort:0,capitalPendiente:c,esAmortizacion:!1,simulacion:!1}),d--,d<=0||c<.01)break}return r}const Lo=new Map;function $e(e){var y;const t=e.amortizaciones||[],a=`${e.capital}|${e.tin}|${e.meses}|${e.fechaInicio}|${e.comisionAmort||0}|${e.comisionApertura||0}|${e.diaPago||""}|${t.slice().sort((f,h)=>`${f.fecha}|${f.cantidad}|${f.tipo||""}`.localeCompare(`${h.fecha}|${h.cantidad}|${h.tipo||""}`)).map(f=>`${f.fecha}:${f.cantidad}:${f.tipo||""}`).join(";")}`,o=Lo.get(a);if(o)return o;const{capital:s,tin:n,meses:i,fechaInicio:r,comisionAmort:c,comisionApertura:l}=e,u=No(s,n,i,r,c||0,t,e),d=u.reduce((f,h)=>f+h.interes,0),p=u.reduce((f,h)=>f+h.comisionAmort,0),v=s*((l||0)/100),g=u.filter(f=>!f.esAmortizacion),b={cuota:ot(s,n,i),totalIntereses:d,tae:Ro(s,n,i,l||0),costoTotal:d+p+v,comAp:v,totalComAm:p,fechaFin:((y=g.slice(-1)[0])==null?void 0:y.fecha)||"",mesesReales:g.length,tabla:u};return Lo.set(a,b),b}function ko(e){const t=$e(e),a=$e({...e,amortizaciones:[]}),o=a.totalIntereses-t.totalIntereses,s=a.mesesReales-t.mesesReales,n=t.totalComAm;return{...t,sinAmort:a,ahorroIntereses:o,ahorroTiempo:s,costeTotalAmort:n,ahorroNeto:o-n,totalPagado:e.capital+t.totalIntereses+t.comAp+t.totalComAm}}function Ye(e,t,a){if(!e||e.length===0)return 1;const o=K(t),s=K(a);if(s<=o)return 1;const n=[...e].sort((c,l)=>c.year-l.year);let i=1,r=new Date(o);for(;r<s;){const c=r.getFullYear(),l=n.filter(b=>b.year<=c),u=l.length>0?l[l.length-1]:n[0],d=(u?u.tasa:0)/100,p=new Date(c+1,0,1),v=p<s?p:s,g=_t(r,v);i*=Math.pow(1+d,g/365.25),r=v}return i}function Oo(e,t,a,o=0){const s=K(t),n=K(a);if(n<=s)return o;const i=_t(s,n),r=e?[...e].sort((u,d)=>u.year-d.year):[];let c=0,l=new Date(s);for(;l<n;){const u=l.getFullYear(),d=new Date(u+1,0,1),p=d<n?d:n,v=_t(l,p),g=r.filter(f=>f.year<=u),b=g.length>0?g[g.length-1]:null,y=b!==null?b.tasa:o;c+=y*v,l=p}return i>0?c/i:o}function Bo(e,t){return((1+e/100)/(1+t/100)-1)*100}function Jn(e,t,a,o){const s=Ye(t,a,o);return s>0?e/s:e}function Kn(e,t){const a=t.saludUmbralAhorroVerde??20,o=t.saludUmbralAhorroAmarillo??10,s=t.saludUmbralDTIVerde??30,n=t.saludUmbralDTIAmarillo??40,i=t.saludRegla||[50,30,20],r=t.saludExcluirHipoteca||!1,{ingresos:c=0,cuotas:l=0,cuotasHipoteca:u=0,gastosBasicos:d=0,gastosOtros:p=0,amortizaciones:v=0}=e,g=c-l-v-d-p,b=g,y=c>0?b/c*100:null,f=r?l-u:l,h=c>0?f/c*100:null,w=c>0?l/c*100:null,S=c>0?(d+l+v)/c*100:null,I=c>0?p/c*100:null,C=(A,T,R)=>A===null?"neutral":A>=T?"verde":A>=R?"amarillo":"rojo",F=(A,T,R)=>A===null?"neutral":A<=T?"verde":A<=R?"amarillo":"rojo";return{ingresos:c,cuotas:l,cuotasHipoteca:u,gastosBasicos:d,gastosOtros:p,amortizaciones:v,ahorroBruto:g,ahorroReal:b,tasaAhorro:y,dti:h,dtiTotal:w,excluyeHipoteca:r,pctNecesidades:S,pctDeseos:I,semAhorro:C(y,a,o),semDTI:F(h,s,n),semNecesidades:F(S,i[0],i[0]+15),semDeseos:F(I,i[1],i[1]+10),semAhorroRegla:C(y,i[2],i[2]*.5),umbralAhorroVerde:a,umbralAhorroAmarillo:o,umbralDTIVerde:s,umbralDTIAmarillo:n,regla:i}}function qe(e){return(e==null?void 0:e.modeloFondo)||(e!=null&&e.esFondoPension?"pension":"cuenta")}function We(e){const t=[...e.historicoSaldos||[]].sort((a,o)=>o.fecha.localeCompare(a.fecha));return t.length>0?t[0].saldo:e.saldoInicial||0}function jt(e,t){const a=Fa(e,t);return a?a.saldo:t>=(e.fechaInicialSaldo||"")&&e.saldoInicial||0}function Fa(e,t){const a=e.fechaInicialSaldo||"";if(!a||t>=a){const o=[];return a&&o.push({fecha:a,saldo:e.saldoInicial||0,prioridad:-1}),(e.historicoSaldos||[]).forEach((s,n)=>{s.fecha>=a&&o.push({...s,prioridad:n})}),o.sort((s,n)=>n.fecha.localeCompare(s.fecha)||n.prioridad-s.prioridad),o.find(s=>s.fecha<=t)??null}else return[...e.historicoSaldos||[]].sort((s,n)=>n.fecha.localeCompare(s.fecha)).find(s=>s.fecha<=t)??null}function Ho(e,t){let a="";for(const o of e){const s=Fa(o,t);s&&s.fecha>a&&(a=s.fecha)}return a}function Qn(e){const t=a=>!a.simulacion;return{loans:e.loans.filter(t).map(a=>({...a,amortizaciones:(a.amortizaciones||[]).filter(t)})),expenses:e.expenses.filter(t),nominas:e.nominas.filter(t),accounts:e.accounts.filter(t)}}function Xn(e){const t=a=>!!a.simulacion;return e.loans.some(a=>t(a)||(a.amortizaciones||[]).some(t))||e.expenses.some(t)||e.nominas.some(t)||e.accounts.some(t)}function oa(e){var t,a;return((t=e.find(o=>o.esPorDefecto))==null?void 0:t._id)??((a=e[0])==null?void 0:a._id)??"default"}function Zn(e,t){if(t<=0)return[];const a=e<0?-1:1,o=Math.abs(e),s=Math.floor(o/t),n=o-s*t;return Array.from({length:t},(i,r)=>a*(s+(r<n?1:0)))}function ei(e,t,a,o){if(a===0)return{ids:e,cts:t};const s=e.indexOf(o);if(s>=0){const n=[...t];return n[s]+=a,{ids:e,cts:n}}return{ids:[...e,o],cts:[...t,a]}}function pt(e,t,a){const o=Pe(e);if(!t||t.participantes.length===0)return[{personaId:a,importe:ce(o)}];const s=t.participantes.map(d=>d.personaId);if(t.modo==="partesIguales"){const d=Zn(o,s.length);return s.map((p,v)=>({personaId:p,importe:ce(d[v])}))}const n=t.participantes.map(d=>{const p=Math.max(0,d.valor??0);return t.modo==="porcentaje"?Math.round(o*p/100):Pe(p)}),i=n.reduce((d,p)=>d+p,0);if(Math.abs(i)>Math.abs(o)&&i!==0){const d=o/i,p=n.map(g=>Math.round(g*d)),v=p.reduce((g,b)=>g+b,0);return p.length>0&&(p[0]+=o-v),s.map((g,b)=>({personaId:g,importe:ce(p[b])}))}const c=o-i,{ids:l,cts:u}=ei(s,n,c,a);return l.map((d,p)=>({personaId:d,importe:ce(u[p])}))}function Da(e,t){return e.find(a=>a._id===t||t.startsWith(`${a._id}_`))}function ti(e,t,a){const o=oa(a),s=new Map,n=i=>{let r=s.get(i);return r||(r={personaId:i,pago:0,consumo:0,ingresos:0},s.set(i,r)),r};for(const i of a)n(i._id);for(const i of e){const r=Math.abs(i.cuantia);if(r!==0){if(i.sourceType==="expense"&&i.tipo==="gasto"){const c=Da(t.expenses,i.sourceId);for(const l of pt(r,c==null?void 0:c.repartoPago,o))n(l.personaId).pago+=l.importe;for(const l of pt(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).consumo+=l.importe}else if(i.sourceType==="loan"){const c=Da(t.loans,i.sourceId);for(const l of pt(r,c==null?void 0:c.repartoPago,o))n(l.personaId).pago+=l.importe;for(const l of pt(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).consumo+=l.importe}else if(i.sourceType==="nomina"&&i.tipo==="ingreso"){const c=Da(t.nominas,i.sourceId);for(const l of pt(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).ingresos+=l.importe}}}return[...s.values()]}function Ta(e,t,a){const o=s=>!s||s.participantes.length===0?[a]:s.participantes.map(n=>n.personaId);return new Set([...o(e),...o(t)])}const Je=[[0,19],[12450,24],[20200,30],[35200,37],[6e4,45],[3e5,47]];function Te(e,t){const a=[...t].sort((n,i)=>n[0]-i[0]);let o=0,s=e;for(let n=a.length-1;n>=0;n--){const[i,r]=a[n];s<=i||(o+=(s-i)*(r/100),s=i)}return o}function Go(e,t){const a=Math.max(0,e-(t||0)),o=e*.0635,s=Math.min(2e3,a),n=Math.max(0,a-o-s),i=n<=15876?7302:n<=21622?Math.max(0,7302-1.75*(n-15876)):0;return{baseIRPF:a,cotizSS:o,gastosArt19:s,RNT:n,reducArt20:i,baseImponible:Math.max(0,n-i)}}function Ke(e,t){return Go(e,t).baseImponible}function Vo(e,t){return Te(e,t)/12}const Rt=[[0,19],[6e3,21],[5e4,23],[2e5,27],[3e5,28]];function _a(e,t){if(!e||e<=0)return 0;const a=t||Rt;let o=0,s=e;for(let n=0;n<a.length;n++){const[i,r]=a[n],c=n<a.length-1?a[n+1][0]:1/0,l=Math.min(s,c-i);if(!(l<=0)&&(o+=l*(r/100),s-=l,s<=0))break}return o}function sa(e,t){if(qe(e)!=="inversion")return null;const a=We(e),o=(e.aportaciones||[]).reduce((i,r)=>i+r.cantidad,0)||e.saldoInicial||0,s=Math.max(0,a-o),n=_a(s,t);return{saldo:a,costBase:o,plusvalia:s,impuesto:n,neto:a-n}}function za(e,t=new Date){var p;if(qe(e)!=="pension")return null;const a=e.bloqueoMeses||120,o=We(e),s=ie(new Date(t.getFullYear(),t.getMonth()-a,t.getDate())),n=[...e.aportaciones||[]].sort((v,g)=>v.fecha.localeCompare(g.fecha));let i=0;const r=n.reduce((v,g)=>v+g.cantidad,0);for(const v of n)v.fecha<=s&&(i+=v.cantidad);const c=Math.max(0,o-r),l=r>0?i/r:0,u=Math.min(o,i+c*l),d=Math.max(0,o-u);return{saldo:o,disponible:u,bloqueado:d,costBase:r,beneficio:c,numAportaciones:n.length,proxDesbloqueo:((p=n.find(v=>v.fecha>s))==null?void 0:p.fecha)||null}}function Uo(e,t,a){const o=a!==void 0?a:e.impuestoRetirada;if(qe(e)!=="pension"||!o)return 0;const s=We(e);if(s<=0)return 0;const n=(e.aportaciones||[]).reduce((l,u)=>l+u.cantidad,0),i=Math.max(0,s-n);if(i<=0)return 0;const r=i/s;return+(t*r*o/100).toFixed(2)}function ja(e,t,a){var c;const o=e.grupoNomina;if(!o)return e.impuestoRetirada||0;const n=(t||[]).filter(l=>(l.grupoNomina||"")===o&&l.activo!==!1).reduce((l,u)=>l+(u.bruto||0)*(u.nPagas||12),0),i=[...a||[]].sort((l,u)=>l[0]-u[0]);let r=((c=i[0])==null?void 0:c[1])||19;for(const[l,u]of i)if(n>=l)r=u;else break;return r}const ai=Object.freeze(Object.defineProperty({__proto__:null,TRAMOS_AHORRO_DEFAULT:Rt,TRAMOS_IRPF_DEFAULT:Je,agregarPorPersona:ti,ajustarFechaPago:_o,ajustarPrecioReal:Jn,arranqueMensual:ut,calcBaseImponibleTrabajo:Ke,calcFactorInflacion:Ye,calcFondoInversion:sa,calcFondosPension:za,calcGananciasCapital:_a,calcIRPF:Te,calcImpuestoPension:Uo,calcInflacionMediaAnual:Oo,calcSaludFinanciera:Kn,calcTAE:Ro,calcTipoMarginalPension:ja,calcTipoRealFisher:Bo,calcularReparto:pt,clampedDate:To,cuotaMensual:ot,desgloseBaseTrabajo:Go,diasEntre:_t,entradaSaldo:Fa,etiquetaPeriodicidad:zo,fechaUltimoSaldoConocido:Ho,finDeSemana:zt,formatEUR:D,formatLocalDate:ie,formatPct:jo,fromCents:ce,haySimulaciones:Xn,idPersonaPorDefecto:oa,labelDiaPago:qa,lastDayOfMonth:Pa,modeloFondoDe:qe,parseLocalDate:K,personasImplicadas:Ta,resolverDiaEfectivo:ta,resumenPrestamo:$e,resumenPrestamoConAhorro:ko,retencionMensual:Vo,roundMoney:ee,saldoEnFecha:jt,saldoRealCuenta:We,sinSimulaciones:Qn,sumarDias:Ue,tablaAmortizacion:No,toCents:Pe,todayISO:ne,vigenteEnRango:aa},Symbol.toStringTag,{value:"Module"}));function Nt(e,t,a=null){const o=[],s=K(t.start),n=K(t.end);for(const i of e){if(!i.activo||a&&a.length>0&&!a.includes(i.cuenta||"default"))continue;const r=K(i.fechaInicio||t.start),c=i.fechaFin?K(i.fechaFin):n,l=i.cuantia,u=d=>o.push({fecha:d,concepto:i.concepto,cuantia:l,tipo:i.tipo,tags:i.tags||[],cuenta:i.cuenta||"default",sourceId:i._id,sourceType:"expense"});if(i.tipoFrecuencia==="extraordinario")r>=s&&r<=n&&r<=c&&u(i.fechaInicio);else if(i.tipoFrecuencia==="mensual"){const d=Math.max(1,i.frecuencia||1);let{year:p,month:v}=ut(r,s,d);const g=Math.ceil(240/d)+2;for(let b=0;b<g;b++){const y=ta(p,v,i.diaPago||"")||(()=>{const h=r.getDate(),w=new Date(p,v+1,0).getDate();return ie(new Date(p,v,Math.min(h,w)))})(),f=K(y);if(f>n||f>c)break;f>=s&&f>=r&&u(y),v+=d,v>=12&&(p+=Math.floor(v/12),v=v%12)}}else if(i.tipoFrecuencia==="diaria"){const d=Math.max(1,i.frecuencia||1)*864e5;let p=new Date(Math.max(r.getTime(),s.getTime()));if(r<s){const v=Math.ceil((s.getTime()-r.getTime())/d);p=new Date(r.getTime()+v*d)}for(;p<=n&&p<=c;)u(ie(p)),p=new Date(p.getTime()+d)}}return o}function Ra(e,t,a=null){const o=[];for(const s of e){if(!s.activo||a&&a.length>0&&!a.includes(s.cuenta||"default"))continue;const{tabla:n}=$e(s);for(const i of n)i.fecha>=t.start&&i.fecha<=t.end&&(i.esAmortizacion?o.push({fecha:i.fecha,concepto:`Amort. ${s.nombre}`,cuantia:-(i.amortizacion+i.comisionAmort),tipo:"gasto",tags:["amortizacion",...s.tags||[]],cuenta:s.cuenta||"default",sourceId:s._id,sourceType:"loan-amort",simulacion:i.simulacion||!1}):o.push({fecha:i.fecha,concepto:`Cuota ${s.nombre}`,cuantia:-i.cuota,tipo:"gasto",tags:["prestamo",...s.tags||[]],cuenta:s.cuenta||"default",sourceId:s._id,sourceType:"loan",simulacion:s.simulacion||!1}))}return o}function Yo(e,t,a=null,o={accounts:[]}){const s=[],n=K(t.start),i=K(t.end),r=o.accounts||[],c=o.nominas||[],l=o.resolverTramosIRPF||(()=>Je),u=o.resolverTramosGanancias||(()=>Rt),d=p=>{var v;return((v=r.find(g=>g._id===p))==null?void 0:v.nombre)??p};for(const p of e){if(!p.activo||p.tipo!=="transferencia"||a&&a.length>0&&!(a.includes(p.cuenta||"default")||a.includes(p.cuentaDestino||"default")))continue;const v=K(p.fechaInicio||t.start),g=p.fechaFin?K(p.fechaFin):i,b=y=>{const f=r.find(_=>_._id===(p.cuenta||"default")),h=r.find(_=>_._id===(p.cuentaDestino||"default")),w=qe(f),S=qe(h),I=w==="inversion"&&S==="inversion"||w==="pension"&&S==="pension",C=["transferencia",...I?["traspaso"]:[],...p.tags||[]],F=I?"traspaso-out":"transfer-out",A=I?"traspaso-in":"transfer-in",T=!a||a.length===0||a.includes(p.cuenta||"default"),R=!a||a.length===0||a.includes(p.cuentaDestino||"default");if(T&&s.push({fecha:y,concepto:`Transf. → ${d(p.cuentaDestino||"default")}: ${p.concepto}`,cuantia:p.cuantia,tipo:"gasto",tags:C,cuenta:p.cuenta||"default",sourceId:p._id,sourceType:F}),R&&s.push({fecha:y,concepto:`Transf. ← ${d(p.cuenta||"default")}: ${p.concepto}`,cuantia:p.cuantia,tipo:"ingreso",tags:C,cuenta:p.cuentaDestino||"default",sourceId:p._id,sourceType:A}),T&&!I&&f){if(w==="inversion"){const _=parseInt(y.slice(0,4)),x=sa(f,u(_));if(x&&x.saldo>0&&x.plusvalia>0){const $=Math.min(1,p.cuantia/x.saldo),M=x.plusvalia*$*.19;M>.01&&s.push({fecha:y,concepto:`Retención IRPF reembolso ${f.nombre} (19% s/plusvalía)`,cuantia:M,tipo:"gasto",tags:["impuesto","capital-mobiliario","retencion"],cuenta:p.cuenta||"default",sourceId:p._id,sourceType:"investment-tax"})}}else if(w==="pension"){const _=l(parseInt(y.slice(0,4))),x=ja(f,c,_),$=Uo(f,p.cuantia,x||void 0);if($>0){const E=f.grupoNomina?`IRPF rescate ${f.nombre} (tipo marginal grupo "${f.grupoNomina}": ${x}%)`:`Retención rescate ${f.nombre} (${f.impuestoRetirada}% s/beneficio)`;s.push({fecha:y,concepto:E,cuantia:$,tipo:"gasto",tags:["impuesto","rendimientos-trabajo","pension"],cuenta:p.cuenta||"default",sourceId:p._id,sourceType:"pension-tax"})}}}};if(p.tipoFrecuencia==="extraordinario")v>=n&&v<=i&&v<=g&&b(p.fechaInicio);else if(p.tipoFrecuencia==="mensual"){const y=Math.max(1,p.frecuencia||1);let{year:f,month:h}=ut(v,n,y);const w=Math.ceil(240/y)+2;for(let S=0;S<w;S++){const I=ta(f,h,p.diaPago||"")||(()=>{const F=v.getDate(),A=new Date(f,h+1,0).getDate();return ie(new Date(f,h,Math.min(F,A)))})(),C=K(I);if(C>i||C>g)break;C>=n&&C>=v&&b(I),h+=y,h>=12&&(f+=Math.floor(h/12),h=h%12)}}else if(p.tipoFrecuencia==="diaria"){const y=Math.max(1,p.frecuencia||1)*864e5;let f=new Date(Math.max(v.getTime(),n.getTime()));if(v<n){const h=Math.ceil((n.getTime()-v.getTime())/y);f=new Date(v.getTime()+h*y)}for(;f<=i&&f<=g;)b(ie(f)),f=new Date(f.getTime()+y)}}return s}function Wo(e,t,a=null){const o=[],s=K(t.start),n=K(t.end);for(const i of e){const r=qe(i);if(r==="cuenta"||!i.activo)continue;const c=i.planAportaciones||[];for(const l of c){if(!l.importe||l.importe<=0)continue;const u=K(l.fechaInicio||t.start),d=l.fechaFin?K(l.fechaFin):n,p=l.cuentaOrigen||"default",v=!a||!a.length||a.includes(p),g=!a||!a.length||a.includes(i._id),b=r==="pension"?"pension":"capital-mobiliario",y=I=>{v&&o.push({fecha:I,concepto:`Aportación → ${i.nombre}`,cuantia:l.importe,tipo:"gasto",tags:["aportacion","transferencia",b],cuenta:p,sourceId:l._id,sourceType:"aportacion-out"}),g&&o.push({fecha:I,concepto:`Aportación ${i.nombre} (${l.periodicidad||"mensual"})`,cuantia:l.importe,tipo:"ingreso",tags:["aportacion","transferencia",b],cuenta:i._id,sourceId:l._id,sourceType:"aportacion-in"})},f={mensual:1,trimestral:3,semestral:6,anual:12}[l.periodicidad||"mensual"]||1;let{year:h,month:w}=ut(u,s,f);const S=Math.ceil(240/f)+2;for(let I=0;I<S;I++){const C=new Date(h,w+1,0).getDate(),F=ie(new Date(h,w,Math.min(u.getDate(),C))),A=K(F);if(A>n||A>d)break;A>=s&&A>=u&&y(F),w+=f,w>=12&&(h+=Math.floor(w/12),w=w%12)}}}return o}function Jo(e,t,a=null,o=[]){const s=[];for(const n of e){if(!n.activo||!n.interes||n.interes<=0||a&&a.length>0&&!a.includes(n._id))continue;const i=K(t.start),r=K(t.end),c=n.periodoCobro||"mensual",l=c==="mensual",u=l?null:{diario:864e5,semanal:7*864e5}[c]||864e5,d=l?1/12:u/(365.25*864e5);let p=jt(n,t.start);const v=o.filter(y=>y.cuenta===n._id).map(y=>({fecha:y.fecha,delta:y.tipo==="ingreso"?Math.abs(y.cuantia):-Math.abs(y.cuantia)})).sort((y,f)=>y.fecha.localeCompare(f.fecha));let g=0,b=new Date(i);for(;b<=r;){const y=l?new Date(b.getFullYear(),b.getMonth()+1,b.getDate()):new Date(b.getTime()+u),f=new Date(Math.min(y.getTime(),r.getTime()+1)),h=ie(f);let w=0;for(;g<v.length&&v[g].fecha<h;)w+=v[g].delta,g++;const S=p,I=p+w,C=Math.max(0,(S+I)/2);p=I;const F=l?d:(f.getTime()-b.getTime())/(365.25*864e5),A=C*(Math.pow(1+n.interes/100,F)-1);A>.001&&s.push({fecha:ie(b),concepto:`Interés ${n.nombre}`,cuantia:A,tipo:"ingreso",tags:["interes","cuenta"],cuenta:n._id,sourceId:n._id,sourceType:"account-interest"}),b=y}}return s}function Ko(e,t,a,o=null){const s=[],n=t||Je;for(const i of e){if(!i.activo||i.tipo!=="ingreso"||!i.sujetoIRPF)continue;const r=i.cuantia*(i.tipoFrecuencia==="mensual"?12:1),c=Vo(r,n),l={...i,_id:i._id+"_irpf",concepto:`IRPF salario ${i.concepto}`,tipo:"gasto",cuantia:c,tags:["irpf","fiscal"]};s.push(...Nt([l],a,o))}return s}const oi=[5,11,2,8],si={transporte:"Transporte",restaurante:"Restaurante",otros:"Beneficio"};function Na(e,t,a=null,o=[],s=()=>Je){const n=[],i=K(t.start),r=K(t.end),c=o.length>0,l={};for(const p of e){const v=p.grupoNomina||"";l[v]||(l[v]=[]),l[v].push(p)}for(const p of Object.keys(l))l[p].sort((v,g)=>(g.bruto||0)-(v.bruto||0));function u(p,v){if(!c||!p.mesActualizacionIPC)return p.bruto||0;const g=p.fechaInicio||t.start,b=K(g),y=K(v);let f=0;for(let w=b.getFullYear();w<=y.getFullYear();w++){const S=new Date(w,p.mesActualizacionIPC-1,1);S>b&&S<=y&&f++}if(f===0)return p.bruto||0;const h=ie(new Date(b.getFullYear()+f,0,1));return(p.bruto||0)*Ye(o,g,h)}function d(p,v){const g=u(p,v),b=(p.retribucionFlexible||[]).reduce((_,x)=>_+(x.importe||0)*12,0),y=Math.max(0,g-b);if(p.irpfModo==="manual")return y*((p.irpfPct||0)/100);const f=s(parseInt(v.slice(0,4))),h=p.grupoNomina||"";if(!h)return Te(Ke(g,b),f);const w=l[h].filter(_=>_.activo),S=w.reduce((_,x)=>_+u(x,v),0),I=w.reduce((_,x)=>_+(x.retribucionFlexible||[]).reduce(($,E)=>$+(E.importe||0)*12,0),0),C=Math.max(0,S-I),F=Ke(S,I),A=Math.max(0,g-b),T=C>0?F*(A/C):0,R=w.filter(_=>_._id!==p._id&&(_.bruto||0)>(p.bruto||0)).reduce((_,x)=>{const $=(x.retribucionFlexible||[]).reduce((M,P)=>M+(P.importe||0)*12,0),E=Math.max(0,u(x,v)-$);return _+(C>0?F*(E/C):0)},0);return Te(R+T,f)-Te(R,f)}for(const p of e){if(!p.activo)continue;const v=p.cuenta||"default";if(a&&a.length>0&&!a.includes(v))continue;const g=Math.max(1,p.nPagas||12),b=K(p.fechaInicio||t.start),y=p.fechaFin?K(p.fechaFin):r,f=h=>{const w=u(p,h),S=d(p,h),I=(p.retribucionFlexible||[]).reduce(($,E)=>$+(E.importe||0)*12,0),C=Math.max(0,w-I),F=(p.ssPct??6.35)/100,A=C*F,T=C/g,R=S/g,_=A/g,x=p.representacion==="simplificado"?T-_-R:T;n.push({fecha:h,concepto:p.nombre,cuantia:x,tipo:"ingreso",cuenta:v,tags:p.tags||[],sourceId:p._id,sourceType:"nomina"}),p.representacion==="detallado"&&(_>0&&n.push({fecha:h,concepto:`SS ${p.nombre}`,cuantia:_,tipo:"gasto",cuenta:v,tags:["seguridad-social","fiscal"],sourceId:p._id+"_ss",sourceType:"nomina"}),R>0&&n.push({fecha:h,concepto:`IRPF ${p.nombre}`,cuantia:R,tipo:"gasto",cuenta:v,tags:["irpf","fiscal"],sourceId:p._id+"_irpf",sourceType:"nomina"}));for(const $ of p.retribucionFlexible||[])!$.cuenta||!($.importe>0)||a&&a.length>0&&!a.includes($.cuenta)||n.push({fecha:h,concepto:`${p.nombre} — ${si[$.tipo]||$.tipo}`,cuantia:$.importe,tipo:"ingreso",cuenta:$.cuenta,tags:["retribucion-flexible",$.tipo],sourceId:`${p._id}_flex_${$._id||$.tipo}`,sourceType:"nomina"})};if(g<=12){const h=g===12?1:Math.round(12/g),w=b.getDate();let{year:S,month:I}=ut(b,i,h);for(let C=0;C<300;C++){const F=new Date(S,I+1,0).getDate(),A=new Date(S,I,Math.min(w,F));if(A>r||A>y)break;A>=i&&A>=b&&f(ie(A)),I+=h,I>=12&&(S+=Math.floor(I/12),I=I%12)}}else{const h=g-12,w=b.getDate();let{year:S,month:I}=ut(b,i,1);for(let A=0;A<300;A++){const T=new Date(S,I+1,0).getDate(),R=new Date(S,I,Math.min(w,T));if(R>r||R>y)break;R>=i&&R>=b&&f(ie(R)),I++,I>=12&&(S++,I=0)}const C=Math.max(b.getFullYear(),i.getFullYear()),F=Math.min((p.fechaFin?y:r).getFullYear(),r.getFullYear());for(let A=C;A<=F;A++)for(const T of oi.slice(0,h)){const R=new Date(A,T,15);R>=i&&R<=r&&R>=b&&R<=y&&f(ie(R))}}}return n}function Qo(e,t,a,o=null,s="default"){const n=[];if(!t||t.length===0)return n;const i=K(a.start),r=K(a.end),c=ne(),l=e.filter(d=>d.activo&&d.tipo==="gasto"&&d.tipoFrecuencia==="mensual");let u=new Date(i.getFullYear(),i.getMonth(),1);for(;u<=r;){const d=u.getFullYear(),p=u.getMonth(),v=d+"-"+String(p+1).padStart(2,"0"),g=v+"-01",b=ie(new Date(d,p+1,0)),y=ie(new Date(d,p,15));let f=0;for(const h of l){if(o&&o.length>0&&!o.includes(h.cuenta||"default")||h.fechaInicio&&h.fechaInicio>b||h.fechaFin&&h.fechaFin<g)continue;const w=h.fechaInicio||c,S=Ye(t,w,y);if(S<=1)continue;const I=Math.max(1,h.frecuencia||1);f+=h.cuantia*(S-1)/I}f>.01&&n.push({fecha:y,concepto:"Incremento coste de vida",cuantia:f,tipo:"gasto",tags:["inflacion"],cuenta:s,sourceId:"inflacion_vida_"+v,sourceType:"inflacion"}),u=new Date(d,p+1,1)}return n}function Xo(e,t,a,o="default"){const s=[];if(!t||t.length===0||e<=0)return s;const n=K(a.start),i=K(a.end),r=[...t].sort((l,u)=>l.year-u.year);let c=new Date(n.getFullYear(),n.getMonth(),1);for(;c<=i;){const l=c.getFullYear(),u=c.getMonth(),d=l+"-"+String(u+1).padStart(2,"0"),p=ie(new Date(l,u,15)),v=r.filter(h=>h.year<=l),g=v.length>0?v[v.length-1]:r[0],b=g?g.tasa/100:0,y=Math.pow(1+b,1/12)-1,f=e*y;f>.01&&s.push({fecha:p,concepto:"Pérdida ahorro por inflación",cuantia:f,tipo:"gasto",tags:["inflacion"],cuenta:o,sourceId:"inflacion_ahorro_"+d,sourceType:"inflacion"}),c=new Date(l,u+1,1)}return s}function Zo(e,t){const a=t.fechaReferencia||t.dashboardStart,o=a<t.dashboardStart?t.dashboardStart:a>t.dashboardEnd?t.dashboardEnd:a,s=e.reduce((i,r)=>i+jt(r,o),0),n=Ho(e,o);return{fecha:n&&n<o?n:o,saldo:s,pedida:o}}function es(e,t,a){const{fecha:o,saldo:s}=Zo(t,a),n=e.filter(u=>u.fecha<o),i=e.filter(u=>u.fecha>=o),r=[];let c=s;for(const u of[...n].reverse()){const d=u.tipo==="ingreso"?Math.abs(u.cuantia):-Math.abs(u.cuantia);r.unshift({...u,delta:d,saldoAcum:c}),c-=d}const l=[];c=s;for(const u of i){const d=u.tipo==="ingreso"?Math.abs(u.cuantia):-Math.abs(u.cuantia);c+=d,l.push({...u,delta:d,saldoAcum:c})}return[...r,...l]}function ni(e,t,a,o=null){const s=t.filter(n=>n.activo&&(!o||o.length===0||o.includes(n._id)));return es([...e].sort((n,i)=>n.fecha.localeCompare(i.fecha)),s,a)}function ts(e){const{loans:t,expenses:a,accounts:o,config:s}=e,n=e.filtroAccounts??null,i=e.nominas??[],r=e.inflacionPeriodos??[],c=o.filter(y=>y.activo&&(!n||n.length===0||n.includes(y._id))),l=Zo(c,s),u={start:l.fecha<s.dashboardStart?l.fecha:s.dashboardStart,end:s.dashboardEnd},d=a.filter(y=>y.tipo!=="transferencia"),p=a.filter(y=>y.tipo==="transferencia"),v={accounts:o,nominas:i,resolverTramosIRPF:e.resolverTramosIRPF,resolverTramosGanancias:e.resolverTramosGanancias};let g=[];g=g.concat(Nt(d,u,n)),g=g.concat(Ra(t,u,n)),g=g.concat(Yo(p,u,n,v)),g=g.concat(Wo(o,u,n));const b=Jo(o,u,n,g);if(g=g.concat(b),g=g.concat(Ko(a,s.tramos_irpf,u,n)),g=g.concat(Na(i,u,n,r,e.resolverTramosIRPF)),s.usarInflacion&&r.length>0){const y=(o.find(w=>w.activo&&w.esCuentaPrincipal)||o.find(w=>w.activo)||{_id:"default"})._id;g=g.concat(Qo(d,r,u,n,y));const h=o.filter(w=>w.activo&&(!n||n.length===0||n.includes(w._id))).reduce((w,S)=>w+jt(S,s.dashboardStart),0);g=g.concat(Xo(h,r,u,y))}return g.sort((y,f)=>y.fecha.localeCompare(f.fecha)),es(g,c,s).filter(y=>y.fecha>=s.dashboardStart)}function ii(e,t,a=null){const o=ne(),n=t.filter(r=>r.activo&&(!a||a.length===0||a.includes(r._id))).reduce((r,c)=>r+We(c),0),i=e.filter(r=>r.fecha<=o);return i.length===0?n:i[i.length-1].saldoAcum}function as(e,t){const a=new Map;for(const o of e)if(o.tipo===t&&!(o.sourceType==="transfer-out"||o.sourceType==="transfer-in"||o.sourceType==="loan-amort"))for(const s of o.tags||["sin_tag"])a.set(s,(a.get(s)||0)+Math.abs(o.cuantia));return a}function ri(e,t){const a=[];let o=!1;for(let s=0;s<e.length;s++){const n=e[s],i=n.saldoAcum;i<0&&(s===0||e[s-1].saldoAcum>=0)&&a.push({tipo:"saldo_negativo",fecha:n.fecha,saldo:i,mensaje:`Saldo negativo (${D(i)}) a partir del ${n.fecha}`}),t>0&&(i<t&&!o?(o=!0,a.push({tipo:"bajo_colchon",fecha:n.fecha,saldo:i,mensaje:`Saldo por debajo del colchón (${D(i)} < ${D(t)}) desde ${n.fecha}`})):i>=t&&o&&(o=!1,a.push({tipo:"recuperacion_colchon",fecha:n.fecha,saldo:i,mensaje:`Recuperación del colchón el ${n.fecha} (${D(i)})`})))}return a}function ci(e,t){const a=e.filter(i=>i.tipo==="gasto"&&i.sourceType!=="loan-amort").reduce((i,r)=>i+Math.abs(r.cuantia),0),o=K(t.dashboardStart),s=K(t.dashboardEnd),n=Math.max(1,(s.getTime()-o.getTime())/(30.44*864e5));return a/n}function li(e,t,a=ne()){const o=new Set,s=t.map(r=>{const c=r.fechaInicialSaldo||"",l={};c&&c<=a&&(l[c]=r.saldoInicial||0);for(const u of r.historicoSaldos||[])u.fecha<=a&&(!c||u.fecha>=c)&&(l[u.fecha]=u.saldo);return Object.keys(l).forEach(u=>o.add(u)),l}),n={};for(const r of[...o].sort()){let c=0;for(let l=0;l<t.length;l++){const u=Object.entries(s[l]).filter(([d])=>d<=r);u.length>0?(u.sort(([d],[p])=>p.localeCompare(d)),c+=u[0][1]):c+=t[l].saldoInicial||0}n[r]=c}const i=[];for(const[r,c]of Object.entries(n).sort(([l],[u])=>l.localeCompare(u))){const l=e.filter(v=>v.fecha<=r),u=l.length>0?l[l.length-1].saldoAcum:null;if(u===null)continue;const d=c-u,p=u!==0?d/Math.abs(u)*100:0;i.push({cuenta:"Total",fecha:r,estimado:u,real:c,desv:d,pct:p})}return i}const di=Object.freeze(Object.defineProperty({__proto__:null,calcDesviacion:li,detectarPuntosCriticos:ri,mediaMensualGastos:ci},Symbol.toStringTag,{value:"Module"}));function Lt(e,t=new Date){const a=ie(t),o=new Date(t);o.setMonth(o.getMonth()+1);const s=ie(o),n=e.filter(r=>r.basico&&r.activo&&r.tipo==="gasto");return Nt(n,{start:a,end:s}).reduce((r,c)=>r+Math.abs(c.cuantia),0)}function ui(e){return(e||[]).filter(t=>t.basico&&t.activo&&!t.simulacion).reduce((t,a)=>t+ot(a.capital,a.tin,a.meses),0)}function pi(e,t){return $e(e).tabla.filter(a=>!a.esAmortizacion&&a.fecha>=t).length}function os(e,t,a){return(e||[]).filter(o=>o.basico&&o.activo&&!o.simulacion).reduce((o,s)=>o+ot(s.capital,s.tin,s.meses)*Math.min(t,pi(s,a)),0)}function ss(e,t,a,o=new Date){if(t.colchonTipo==="fijo"&&(t.colchonFijo||0)>0)return t.colchonFijo;const s=Lt(e,o),n=t.colchonMeses||6;return s*n+os(a,n,ie(o))}function mi(e,t,a,o,s){const i=[...t.colchonPuntos||[]].sort((l,u)=>l.fecha.localeCompare(u.fecha)).filter(l=>l.fecha<=o).pop();if(!i)return ss(e,t,a,s);if(i.tipo==="fijo")return i.importe||0;const r=Lt(e,s),c=i.meses||6;return r*c+os(a,c,o)}function La(e,t,a,o,s,n=!1,i){const r=[...e.puntos||[]].sort((u,d)=>u.fecha.localeCompare(d.fecha)),c=r.filter(u=>u.fecha<=s).pop()||(n?r[0]:null);return c?c.tipo==="fijo"?c.importe||0:(Lt(t,i)+ui(o))*(c.meses||1):0}function fi(e){return typeof e.delta=="number"?e.delta:e.tipo==="ingreso"?Math.abs(e.cuantia):-Math.abs(e.cuantia)}function gi(e,t){const a={};for(const o of t)a[o._id]=We(o);return e.map(o=>(o.cuenta&&a[o.cuenta]!==void 0&&(a[o.cuenta]+=fi(o)),{fecha:o.fecha,saldos:{...a}}))}function vi(e,t,a,o,s,n,i){const r=[];for(const c of(e||[]).filter(l=>l.activo!==!1)){let l=!1;for(let u=0;u<t.length;u++){const d=t[u],p=La(c,o,s,n,d.fecha,!1,i);if(p<=0){l=!1;continue}const v=!c.cuentas||c.cuentas.length===0?d.saldoAcum:c.cuentas.reduce((g,b)=>{var y,f;return g+(((f=(y=a[u])==null?void 0:y.saldos)==null?void 0:f[b])||0)},0);v<p&&!l?(l=!0,r.push({tipo:"bajo_margen",fecha:d.fecha,saldo:v,target:p,nombre:c.nombre,mensaje:`⚠ ${c.nombre}: ${D(v)} < ${D(p)} desde ${d.fecha}`})):v>=p&&l&&(l=!1,r.push({tipo:"recuperacion_margen",fecha:d.fecha,saldo:v,target:p,nombre:c.nombre,mensaje:`✓ ${c.nombre}: recuperado el ${d.fecha}`}))}}return r}const bi=Object.freeze(Object.defineProperty({__proto__:null,calcColchon:ss,calcColchonEnFecha:mi,calcGastoBasicoMensual:Lt,calcMargenEnFecha:La,detectarCrucesMargenes:vi,saldosPorCuentaEnExtracto:gi},Symbol.toStringTag,{value:"Module"}));function hi(e){if(!e||e.showColchon===!1)return null;const t=e.colchonPuntos??[];return t.length>0?{nombre:"Colchón",puntos:[...t]}:e.colchonTipo==="fijo"&&(e.colchonFijo||0)>0?{nombre:"Colchón",puntos:[{fecha:"1970-01-01",tipo:"fijo",importe:e.colchonFijo}]}:{nombre:"Colchón",puntos:[{fecha:"1970-01-01",tipo:"meses",meses:e.colchonMeses||6}]}}function ns(e,t){return _t(K(e),K(t))}const yi=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];function is(e,t){const[a,o,s]=e.split("-").map(Number),n=e.slice(0,4)===t.slice(0,4);return`${s} de ${yi[o-1]}${n?"":` de ${a}`}`}function rs(e){return e<=0?"hoy":e===1?"mañana":e<7?`en ${e} días`:e<14?"en una semana":e<31?`en ${Math.round(e/7)} semanas`:e<45?"en un mes":`en ${Math.round(e/30)} meses`}function $i(e,t={}){const{hoy:a=ne(),horizonteCritico:o=365,horizonteAviso:s=120,maximo:n=4,incertidumbre:i}=t,r=[];for(const d of e.puntosCriticos??[])d.tipo==="saldo_negativo"?r.push({id:"saldo-negativo",gravedad:"critico",fecha:d.fecha,distancia:Math.abs(d.saldo),titulo:p=>p?"Podrías quedarte en números rojos":"Te quedas en números rojos",detalle:p=>`El ${p} el saldo proyectado baja a ${D(d.saldo)}.`}):d.tipo==="bajo_colchon"&&r.push({id:"bajo-colchon",gravedad:"aviso",fecha:d.fecha,distancia:Math.abs(d.saldo),titulo:p=>p?"Podrías bajar de tu colchón":"Bajas de tu colchón",detalle:p=>`El ${p} el saldo queda en ${D(d.saldo)}, por debajo del colchón.`});for(const d of e.crucesMargenes??[])d.tipo==="bajo_margen"&&r.push({id:`margen:${d.nombre}`,gravedad:"aviso",fecha:d.fecha,distancia:Math.max(0,d.target-d.saldo),titulo:p=>p?`Podrías bajar de «${d.nombre}»`:`Bajas de «${d.nombre}»`,detalle:p=>`El ${p} tendrías ${D(d.saldo)}, y el margen pide ${D(d.target)}.`});const c=new Map;for(const d of r){const p=c.get(d.id);(!p||d.fecha<p.fecha)&&c.set(d.id,d)}const l=[];for(const d of c.values()){const p=ns(a,d.fecha);if(p<0||p>(d.gravedad==="critico"?o:s))continue;const v=i?i(p):0,g=v>0&&d.distancia<v;l.push({id:d.id,gravedad:d.gravedad,fecha:d.fecha,dias:p,plazo:rs(p),titulo:d.titulo(g),detalle:d.detalle(is(d.fecha,a)),incierto:g})}const u={critico:0,aviso:1};return l.sort((d,p)=>d.fecha.localeCompare(p.fecha)||u[d.gravedad]-u[p.gravedad]),l.slice(0,n)}const xi=Object.freeze(Object.defineProperty({__proto__:null,colchonComoMargen:hi,construirAvisos:$i,describirPlazo:rs,diasEntreISO:ns,fechaEnPalabras:is},Symbol.toStringTag,{value:"Module"})),Ii=30.44*864e5;function cs(e){const t=e.getFullYear(),a=e.getMonth();return{desde:ie(new Date(t,a,1)),hasta:ie(new Date(t,a,Pa(t,a)))}}function ls(e){const[t,a]=e.split("-").map(Number);return cs(new Date(t,a-1,1))}function wi(e,t){return Math.max(1,(K(t).getTime()-K(e).getTime())/Ii)}const Si=e=>e.filter(t=>t.sourceType!=="transfer-out"&&t.sourceType!=="transfer-in"),Qe=e=>e.reduce((t,a)=>t+Math.abs(a.cuantia),0);function Ci(e,t){const a=new Map(t.map(n=>[n._id,n.clasificacion]));let o=0,s=0;for(const n of e){if(n.tipo!=="gasto"||n.sourceType!=="expense")continue;const i=a.get(n.sourceId??"");i!==null&&(i==="deseo"?s+=Math.abs(n.cuantia):o+=Math.abs(n.cuantia))}return{basicos:o,deseo:s}}function Mi(e,t){const a=t.entreMeses&&t.entreMeses>0?t.entreMeses:1,o=p=>p.sourceType==="loan"&&p.tipo==="gasto",s=t.loanIdsIniciados,n=Qe(e.filter(p=>p.tipo==="ingreso")),i=Qe(e.filter(p=>o(p)&&(!s||s.has(p.sourceId??"")))),r=Qe(e.filter(p=>o(p)&&t.hipotecaIds.has(p.sourceId??""))),c=Qe(e.filter(p=>p.sourceType==="loan-amort")),l=Qe(e.filter(p=>p.sourceType==="account-interest")),{basicos:u,deseo:d}=Ci(e,t.expenses);return{ingresos:n/a,cuotas:i/a,cuotasHipoteca:r/a,amortizaciones:c/a,gastosBasicos:u/a,gastosDeseo:d/a,gastosTotales:(i+u+d)/a,intereses:l/a}}function ds(e,t){return e.reduce((a,o)=>{const s=$e(o).tabla.filter(n=>!n.esAmortizacion&&n.fecha<=t);return a+(s.length>0?s[s.length-1].capitalPendiente:o.capital||0)},0)}function Ei(e,t,a,o){const s=e.filter(l=>l.activo&&!l.simulacion&&(l.fechaInicio||"")<=a),n=s.reduce((l,u)=>{if((u.amortizaciones||[]).filter(g=>g.fecha>=t&&g.fecha<=a).length===0)return l;const p=$e(u).totalIntereses,v=$e({...u,amortizaciones:(u.amortizaciones||[]).filter(g=>g.fecha<t||g.fecha>a)}).totalIntereses;return l+Math.max(0,v-p)},0),i=s.filter(l=>l.mostrarFechaFinEnDashboard!==!1).map(l=>({loan:l,fechaFin:$e(l).fechaFin})).filter(l=>!!l.fechaFin&&l.fechaFin>=t&&l.fechaFin<=a),r=s.map(l=>$e(l).tabla),c=l=>{const{desde:u,hasta:d}=ls(l);return r.reduce((p,v)=>{const g=v.find(b=>!b.esAmortizacion&&b.fecha>=u&&b.fecha<=d);return p+(g?g.cuota:0)},0)};return{deudaInicio:ds(s,t),deudaFin:ds(s,a),ahorroIntereses:n,ahorroInteresesMes:o>0?n/o:0,cuotasInicio:c(t.slice(0,7)),cuotasFin:c(a.slice(0,7)),finEnPeriodo:i}}function Ai(e,t){return t.filter(a=>a.activo&&(a.interes??0)>0).map(a=>({nombre:a.nombre,interes:a.interes,total:Qe(e.filter(o=>o.sourceType==="account-interest"&&o.sourceId===a._id))})).filter(a=>a.total>0).sort((a,o)=>o.total-a.total)}function us(e,t=new Set,a="desglosado"){if(t.size===0)return as(e,"gasto");const o=new Map;for(const s of e){if(s.tipo!=="gasto")continue;const n=s.tags||[],i=n.filter(l=>t.has(l)),r=n.filter(l=>!t.has(l)),c=a==="porgrupos"&&i.length>0?i:r;for(const l of c)o.set(l,(o.get(l)||0)+Math.abs(s.cuantia))}return o}function Pi(e,t={}){const a=t.activos,o=t.entreMeses&&t.entreMeses>0?t.entreMeses:1;return[...us(e,t.grupoTags,t.modo).entries()].filter(([s])=>!a||a.size===0||a.has(s)).map(([s,n])=>({tag:s,total:n/o})).sort((s,n)=>n.total-s.total)}function qi(e,t){const a=t.reduce((o,s)=>o+We(s),0);return{saldoBase:a,saldoFinal:e.length>0?e[e.length-1].saldoAcum??a:a,totalGastos:Qe(e.filter(o=>o.tipo==="gasto")),totalIngresos:Qe(e.filter(o=>o.tipo==="ingreso")),tags:[...new Set(e.flatMap(o=>o.tags||[]))]}}function Fi(e,t){return e.filter(a=>a.activo&&(!t||t.length===0||t.includes(a._id)))}function Di(e,t="hipoteca"){return new Set(e.filter(a=>(a.tags||[]).includes(t)).map(a=>a._id))}function Ti(e,t){return new Set(e.filter(a=>(a.fechaInicio||"")<=t).map(a=>a._id))}function _i(e,t){if(e.length===0)return[];const a=l=>t==="mes"?l.slice(0,7):l.slice(0,4),o=l=>t==="mes"?`${l}-01`:`${l}-01-01`,s=e[0],n=s.delta??(s.tipo==="ingreso"?Math.abs(s.cuantia):-Math.abs(s.cuantia));let i=(s.saldoAcum??0)-n;const r=[];let c=null;for(const l of e){const u=a(l.fecha),d=l.saldoAcum??i;(!c||c.periodo!==u)&&(c&&(i=c.cierre),c={periodo:u,inicio:o(u),apertura:i,cierre:d,maximo:Math.max(i,d),minimo:Math.min(i,d),eventos:0},r.push(c)),c.cierre=d,d>c.maximo&&(c.maximo=d),d<c.minimo&&(c.minimo=d),c.eventos+=1}return r}const zi=Object.freeze(Object.defineProperty({__proto__:null,agruparOHLC:_i,cuentasVisibles:Fi,gastoPorTagOrdenado:Pi,idsHipoteca:Di,idsPrestamosIniciados:Ti,interesesPorCuenta:Ai,mesesDelPeriodo:wi,metricasFlujo:Mi,rangoMes:ls,rangoMesDe:cs,resumenPrestamosPeriodo:Ei,sinTransferencias:Si,sumarGastosPorTag:us,totalesPeriodo:qi},Symbol.toStringTag,{value:"Module"}));function ps(e){return e.imprevisto===!0&&e.importeCts<0&&e.tipo!=="transferencia"&&!e.estimacionId}const ji=["luz","electricidad","gas","agua","internet","fibra","movil","telefono","telefonia","seguro","seguros","comunidad","alquiler","ibi","basura","basuras","suscripcion","suscripciones","recibo","recibos","factura","facturas","suministro","suministros","colegio","guarderia","academia","gimnasio","cuota","mutua","hipoteca","netflix","spotify","hbo","disney","prime","icloud","youtube","iberdrola","endesa","naturgy","repsol","movistar","vodafone","orange","digi","yoigo","masmovil","pepephone","calefaccion","alarma","parking","garaje"],ms=e=>e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),Ri=new Set(ji);function Ni(e){return ms([e.concepto??"",...e.tags??[]].join(" ")).split(/[^a-z0-9]+/).some(a=>Ri.has(a))}function na(e){return e?e.esFactura===!0?!0:e.esFactura===!1||(e.tipoFrecuencia??"mensual")!=="mensual"?!1:Ni(e)?!0:!!e.diaPago&&e.diaPago!==""&&(e.basico===!0||e.clasificacion==="necesidad"):!1}const Li=new Set(["transfer-out","transfer-in","aportacion-out","aportacion-in"]),fs=new Set(["account-interest"]),mt="imprevisto-estimado",gs=e=>e.sourceType==="nomina"&&e.tipo==="gasto",ue=e=>Math.round(Math.abs(e)*100);function ia(e,t,a){const o=new Map;for(const r of e){const c=r.sourceId??r.concepto,l=o.get(c)??{concepto:a(r),total:0,vencido:0,fechas:[]},u=ue(r.cuantia);l.total+=u,r.fecha<=t&&(l.vencido+=u),l.fechas.push(r.fecha),o.set(c,l)}const s=[...o.entries()].map(([r,c])=>({id:r,concepto:c.concepto,total:c.total/100,vencido:c.vencido/100,fechas:c.fechas.sort()})).sort((r,c)=>c.total-r.total||r.concepto.localeCompare(c.concepto)),n=[...o.values()].reduce((r,c)=>r+c.total,0),i=[...o.values()].reduce((r,c)=>r+c.vencido,0);return{total:n/100,vencido:i/100,pendiente:(n-i)/100,partidas:s}}function ra(e,t,a,o,s={}){const n=new Map(t.map(_=>[_._id,_])),i=new Map(a.map(_=>[_._id,_])),r=e.filter(_=>!Li.has(_.sourceType??"")&&!fs.has(_.sourceType??"")&&_.sourceType!==mt),c=e.filter(_=>fs.has(_.sourceType??"")).reduce((_,x)=>_+(x.tipo==="ingreso"?ue(x.cuantia):-ue(x.cuantia)),0),l=e.filter(_=>_.sourceType===mt),u=r.filter(_=>_.tipo==="ingreso").reduce((_,x)=>_+ue(x.cuantia),0),d=r.filter(gs).reduce((_,x)=>_+ue(x.cuantia),0),p=[],v=[],g=[],b=[];for(const _ of r){if(_.tipo!=="gasto"||gs(_))continue;const x=_.sourceType==="expense"?n.get(_.sourceId??""):void 0;_.sourceType==="loan"||_.sourceType==="loan-amort"?p.push(_):x!=null&&x.imprevisto?g.push(_):x&&na(x)?v.push(_):b.push(_)}for(const _ of s.movimientos??[]){if(!ps(_))continue;const x=ms(_.concepto).replace(/\s+/g," ").trim();g.push({fecha:_.fecha,concepto:_.concepto,cuantia:_.importeCts/100,tipo:"gasto",tags:[],cuenta:"",sourceId:`mov:${x}`,sourceType:"movimiento"})}const y=_=>{var x;return((x=n.get(_.sourceId??""))==null?void 0:x.concepto)??_.concepto},f=ia(p,o,_=>{var x;return((x=i.get(_.sourceId??""))==null?void 0:x.nombre)??_.concepto}),h=ia(v,o,y),w=ia(b,o,y),S=ia(g,o,y),I=u-d,C=ue(f.total)+ue(h.total)+ue(w.total)+ue(S.total),F=s.estimacionImprevistos??null,A=l.length>0?l.reduce((_,x)=>_+ue(x.cuantia),0):F!==null?Math.max(0,ue(F)-ue(S.total)):0,T=I/100,R=(I-C-A)/100;return{ingresosNetos:T,prestamos:f,facturas:h,otros:w,imprevistos:S,gastosTotales:C/100,estimacionImprevistos:F,reservaImprevistos:A/100,margen:R,margenPct:T>0?R/T*100:null,rendimientos:c/100}}function ki(e,t){const[a,o,s]=e.split("-").map(Number),[n,i,r]=t.split("-").map(Number);if(![a,o,s,n,i,r].every(Number.isFinite)||t<e)return 1;const c=new Date(n,i-1,r+1);let l=(c.getFullYear()-a)*12+(c.getMonth()+1-o);const u=g=>{const b=new Date(a,o-1+g,1),y=new Date(b.getFullYear(),b.getMonth()+1,0).getDate();return new Date(b.getFullYear(),b.getMonth(),Math.min(s,y))};u(l).getTime()>c.getTime()&&(l-=1);const d=u(l),p=Math.round((c.getTime()-d.getTime())/864e5),v=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return Math.max(.03225806451612903,l+p/v)}function _e(e,t){const[a,o]=e.split("-").map(Number),[s,n]=t.split("-").map(Number);if(![a,o,s,n].every(Number.isFinite))return[];const i=[];for(let r=a,c=o;(r<s||r===s&&c<=n)&&(i.push(`${r}-${String(c).padStart(2,"0")}`),!(i.length>240));c===12?(c=1,r++):c++);return i}function be(e,t){const[a,o]=e.split("-").map(Number),s=new Date(a,o-1+t,1);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}`}function ka(e,t,a,o,s,n={}){var c,l;const i=new Map(o.map(u=>[u,[]]));for(const u of e)(c=i.get(u.fecha.slice(0,7)))==null||c.push(u);const r=new Map(o.map(u=>[u,[]]));for(const u of n.movimientos??[])(l=r.get(u.fecha.slice(0,7)))==null||l.push(u);return o.map(u=>{var d;return{mes:u,desglose:ra(i.get(u)??[],t,a,s,{movimientos:r.get(u),estimacionImprevistos:n.estimacionPorMes?n.estimacionPorMes(u):((d=n.estimacion)==null?void 0:d.mes)===u?n.estimacion.importe:null})}})}function ca(e){const t=new Map;for(const n of e)for(const i of n.partidas){const r=t.get(i.id)??{concepto:i.concepto,total:0,vencido:0,fechas:[]};r.total+=ue(i.total),r.vencido+=ue(i.vencido),r.fechas.push(...i.fechas),t.set(i.id,r)}const a=[...t.entries()].map(([n,i])=>({id:n,concepto:i.concepto,total:i.total/100,vencido:i.vencido/100,fechas:i.fechas.sort()})).sort((n,i)=>i.total-n.total||n.concepto.localeCompare(i.concepto)),o=[...t.values()].reduce((n,i)=>n+i.total,0),s=[...t.values()].reduce((n,i)=>n+i.vencido,0);return{total:o/100,vencido:s/100,pendiente:(o-s)/100,partidas:a}}function ft(e){const t=ca(e.map(d=>d.prestamos)),a=ca(e.map(d=>d.facturas)),o=ca(e.map(d=>d.otros)),s=ca(e.map(d=>d.imprevistos)),n=e.reduce((d,p)=>d+Math.round(p.ingresosNetos*100),0),i=ue(t.total)+ue(a.total)+ue(o.total)+ue(s.total),r=e.reduce((d,p)=>d+ue(p.reservaImprevistos),0),c=e.reduce((d,p)=>d+Math.round((p.rendimientos??0)*100),0),l=n/100,u=(n-i-r)/100;return{ingresosNetos:l,prestamos:t,facturas:a,otros:o,imprevistos:s,gastosTotales:i/100,estimacionImprevistos:null,reservaImprevistos:r/100,margen:u,margenPct:l>0?u/l*100:null,rendimientos:c/100}}function vs(e){const t=ft(e),a=e.length;if(a<=1)return t;const o=g=>Math.round(g*100/a)/100,s=g=>{const b=o(g.total),y=o(g.vencido);return{total:b,vencido:y,pendiente:Math.round((b-y)*100)/100,partidas:g.partidas.map(f=>({...f,total:o(f.total),vencido:o(f.vencido)}))}},n=s(t.prestamos),i=s(t.facturas),r=s(t.otros),c=s(t.imprevistos),l=ue(o(t.ingresosNetos)),u=ue(n.total)+ue(i.total)+ue(r.total)+ue(c.total),d=ue(o(t.reservaImprevistos)),p=l/100,v=(l-u-d)/100;return{ingresosNetos:p,prestamos:n,facturas:i,otros:r,imprevistos:c,gastosTotales:u/100,estimacionImprevistos:null,reservaImprevistos:d/100,margen:v,margenPct:p>0?v/p*100:null,rendimientos:Math.round(t.rendimientos*100/a)/100}}function bs(e,t,a){const o={mediaMensual:0,total:0,meses:0,desde:null,hasta:null};if(!a)return o;const s=be(t,-12),n=be(t,-1),i=a.slice(0,7)>s?a.slice(0,7):s;if(i>n)return o;const r=_e(i,n),c=e.filter(l=>l.mes>=i&&l.mes<=n).reduce((l,u)=>l+ue(u.desglose.imprevistos.total),0);return{mediaMensual:Math.round(c/r.length)/100,total:c/100,meses:r.length,desde:i,hasta:n}}function Xe(e){const[t,a]=e.split("-").map(Number);return`${e}-${String(new Date(t,a,0).getDate()).padStart(2,"0")}`}function hs(e){let t=null;for(const a of e.movimientos)(!t||a.fecha<t)&&(t=a.fecha);for(const a of e.gastos)a.imprevisto&&a.fechaInicio&&(!t||a.fechaInicio<t)&&(t=a.fechaInicio);return t}function Oa(e,t){const a=_e(be(e,-12),be(e,-1)),o=t.generarExtracto(`${a[0]}-01`,Xe(a[a.length-1])),s=ka(o,t.gastos,t.prestamos,a,t.hoy,{movimientos:t.movimientos});return bs(s,e,hs(t))}function Ba(e,t,a=!0){const o=e.hoy.slice(0,7),s=Oa(o,e),n=e.movimientos.filter(r=>r.fecha.startsWith(o));return{desglose:ra(a?t:t.filter(r=>r.sourceType!==mt),e.gastos,e.prestamos,e.hoy,{movimientos:n,estimacionImprevistos:a&&s.meses>0?s.mediaMensual:null}),estimacion:s}}function ys(e,t){const a=t.filter(n=>n.sourceType!==mt),{desglose:o,estimacion:s}=Ba(e,a);return s.meses<=0||s.mediaMensual<=0?null:{mediaMensual:s.mediaMensual,hoy:e.hoy,pendienteMesActual:o.reservaImprevistos}}const Oi=Object.freeze(Object.defineProperty({__proto__:null,RESERVA_IMPREVISTOS:mt,desgloseDelMes:ra,desglosePorMeses:ka,esFactura:na,esMovimientoImprevisto:ps,estimacionImprevistosPara:Oa,estimarImprevistos:bs,finDeMes:Xe,mediaDeDesgloses:vs,mesEnCurso:Ba,mesesDeCalendario:ki,mesesEntre:_e,primerDatoDeSeguimiento:hs,reservaParaProyeccion:ys,sumarDesgloses:ft,sumarMesesA:be},Symbol.toStringTag,{value:"Module"})),Ha=3,Bi=20,Hi=45,Gi=3.5,Vi=.3,Ui=100,$s=new Set(["transfer-out","transfer-in","aportacion-out","aportacion-in","ajuste-saldo-real"]),gt=e=>Date.UTC(Number(e.slice(0,4)),Number(e.slice(5,7))-1,Number(e.slice(8,10)))/864e5,xs=e=>{const t=[...e].sort((o,s)=>o-s),a=t.length>>1;return t.length%2?t[a]:(t[a-1]+t[a])/2},kt=e=>Math.round(e*100)/100;function Yi(e,t){const a=[];for(const l of e){if(l.sourceType!=="ajuste-saldo-real"||!l.desdeSaldoReal||l.fecha>t)continue;const u=gt(l.fecha)-gt(l.desdeSaldoReal);u<Bi||u>Hi||a.push({fecha:l.fecha,desde:l.desdeSaldoReal,dias:u,previsto:kt(l.saldoPrevisto??0),real:kt(l.saldoReal??0),error:kt(l.delta??0)})}const o=[];let s=a;if(a.length>=4){const l=xs(a.map(b=>b.error)),u=1.4826*xs(a.map(b=>Math.abs(b.error-l))),d=e.map(b=>b.fecha).sort(),p=d.length?Math.max(1,(gt(d[d.length-1])-gt(d[0]))/30.44):1,v=e.filter(b=>b.tipo==="ingreso"&&!$s.has(b.sourceType??"")&&b.sourceType!=="account-interest").reduce((b,y)=>b+Math.abs(y.cuantia??0),0),g=Math.max(Gi*u,Vi*(v/p),Ui);s=[];for(const b of a){if(Math.abs(b.error-l)<=g){s.push(b);continue}const y=e.filter(f=>!$s.has(f.sourceType??"")&&(f.tipo==="ingreso"||f.tipo==="gasto")&&Math.abs(gt(f.fecha)-gt(b.fecha))<=3&&Math.abs(f.cuantia??0)>=Math.abs(b.error-l)*.5).sort((f,h)=>Math.abs(h.cuantia??0)-Math.abs(f.cuantia??0))[0];o.push({...b,descartado:y?`posible desfase de fechas con «${y.concepto??"un movimiento"}» (previsto el ${y.fecha})`:"mes atípico"})}}const n=s.length,i=n?s.reduce((l,u)=>l+u.error,0)/n:0,r=n>=2?Math.sqrt(s.reduce((l,u)=>l+(u.error-i)**2,0)/(n-1)):0,c=n>=Ha;return{errores:s,atipicos:o,sesgo:kt(i),dispersion:kt(r),variabilidad:{sigmaMensual:c?r:0,sigmaDeriva:c?Math.sqrt(i**2+r**2/n):0,estimaciones:n,mesesMinimos:n,mesesMaximos:n,fiable:c}}}const Ga=e=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(Math.abs(e));function Wi(e){const t=e.errores.length;if(!e.variabilidad.fiable)return`Para medir cuánto se desvía la previsión hacen falta al menos ${Ha} meses seguidos con saldo real anotado${t?` (hay ${t})`:""}: se compara lo que se preveía a un mes con el saldo que hubo.`;const a=Math.abs(e.sesgo)<.5?"de media, acabas el mes justo en lo previsto":`de media, acabas el mes ${Ga(e.sesgo)} ${e.sesgo>0?"mejor":"peor"} de lo previsto`,o=e.atipicos.length?` Se apartan ${e.atipicos.length} ${e.atipicos.length===1?"mes atípico":"meses atípicos"}: ${e.atipicos.map(r=>`${r.fecha} (${r.error>0?"+":"−"}${Ga(r.error)}, ${r.descartado})`).join("; ")}.`:"",s=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],n=r=>`${s[Number(r.slice(5,7))-1]} ${r.slice(0,4)}`,i=`${n(e.errores[0].fecha)} – ${n(e.errores[t-1].fecha)}`;return`Margen de error medido con tu saldo real en ${t} meses (${i}): ${a}, con una dispersión de ±${Ga(e.dispersion)} al mes. La banda (±1 desviación típica, el 68 % de los casos) se ensancha con el tiempo, y más deprisa si hay sesgo: un error que se repite se acumula cada mes.`+o}const Ji=Object.freeze(Object.defineProperty({__proto__:null,MESES_MINIMOS_SALDO:Ha,describirPrecisionSaldo:Wi,medirPrecisionConSaldo:Yi},Symbol.toStringTag,{value:"Module"}));function m(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ze(e){return`<span style="color:${e<0?"var(--red)":e>0?"var(--accent)":"var(--text2)"}">${m(D(e))}</span>`}function Ki(e){return e===null?'<span style="color:var(--text3);font-size:12px">sin datos</span>':`<span style="color:${e>=90?"var(--accent)":e>=70?"var(--yellow)":"var(--red)"};font-weight:600">${e.toFixed(1)}%</span>`}function Is(e){return e.length===0?'<span style="color:var(--text3);font-size:11px">—</span>':e.map(t=>`<span class="tag">${m(t)}</span>`).join(" ")}const Qi=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];function xe(e){const[t,a]=e.split("-").map(Number);return`${Qi[a-1]} ${t}`}function V(e,t="ok"){const a=globalThis.UI;if(a!=null&&a.toast)return a.toast(e,t);console.info("[FinanceApp]",e)}function Se(e){const t=globalThis.UI;return t!=null&&t.confirm?t.confirm(e):typeof confirm=="function"?confirm(e):!0}function ke(e=document){var o;const t=e.getElementById("modal-content");if(!t)return null;const a=t.cloneNode(!1);return t.replaceWith(a),(o=e.getElementById("modal-box"))==null||o.classList.remove("modal-box--ancho"),a}function B(e,t,a){e.addEventListener("click",o=>{var n;const s=(n=o.target)==null?void 0:n.closest(t);s&&e.contains(s)&&a(s,o)})}function ae(e,t,a){e.addEventListener("change",o=>{var n;const s=(n=o.target)==null?void 0:n.closest(t);s&&e.contains(s)&&a(s,o)})}function Fe(e,t){var a;return((a=e.querySelector(t))==null?void 0:a.value)??""}function ws(e,t){const a=parseFloat(Fe(e,t));return Number.isFinite(a)?a:0}const Ie={prestamos:"#9085e9",facturas:"#d95926",otros:"#3987e5",imprevistos:"#d55181"},Xi=e=>String(Number(e.slice(8,10))),Zi=e=>`${e>=0?"+":"−"}${D(Math.abs(e))}`;function Ss(e){return`<label class="mes-toggle-imp" title="Si está activo, la previsión aparta cada mes, desde hoy, la media de lo que has marcado como imprevisto en los últimos 12 meses: baja el margen y también la línea de saldo del cuadro de mando.">
    <span class="toggle"><input type="checkbox" data-contar-imprevistos${e?" checked":""} aria-label="Contar con la estimación de imprevistos"/><span class="toggle-slider"></span></span>
    <span>Contar imprevistos</span>
  </label>`}function Cs(e,t){if(e.partidas.length===0)return"";const a=e.partidas.map(o=>{const s=t.meses!==void 0||t.media?`${o.fechas.length} ${o.fechas.length===1?"cargo":"cargos"}`:o.fechas.length>4?`${o.fechas.length} cargos`:`día ${o.fechas.map(Xi).join(", ")}`;return`<div class="mes-fila${t.meses===void 0&&!t.media&&o.fechas.every(i=>i<=t.hoy)?" mes-fila--hecha":""}">
        <span class="mes-fila-nombre" title="${m(o.concepto)}">${m(o.concepto)}</span>
        <span class="mes-fila-dia">${m(s)}</span>
        <span class="mes-fila-importe">${m(D(o.total))}</span>
      </div>`}).join("");return`<details class="mes-detalle"${t.abierto?" open":""}><summary>${e.partidas.length} ${e.partidas.length===1?"concepto":"conceptos"}</summary>${a}</details>`}function la(e,t,a,o,s,n,i=""){const r=a.total>0?Math.min(100,a.vencido/a.total*100):0;let c;a.total<=0?c="<span>Nada previsto</span>":o.media&&n?c=`<span>Al mes · <strong>${m(D(o.media.acumulado[n].total))}</strong> en ${o.media.meses} meses</span>`:o.meses!==void 0?c=`<span>Media <strong>${m(D(a.total/Math.max(1,o.meses)))}</strong>/mes</span>`:a.pendiente<=.004?c="<span>Ya cargado todo</span>":c=`<span>Quedan <strong>${m(D(a.pendiente))}</strong></span><span>cargado ${m(D(a.vencido))}</span>`;const l=o.meses!==void 0||o.media?"":`<div class="mes-barra" role="img" aria-label="${Math.round(r)} % ya cargado"><span style="width:${r.toFixed(1)}%"></span></div>`;return`<section class="mes-bloque ${s}" aria-label="${m(e)}">
    <div class="mes-bloque-titulo" title="${m(t)}"><span class="mes-punto" aria-hidden="true"></span>${m(e)}</div>
    <div class="mes-bloque-total">${m(D(a.total))}</div>
    ${l}
    <div class="mes-bloque-pie">${c}</div>
    ${i}
    ${Cs(a,o)}
  </section>`}function er(e,t){const a=e.imprevistos,o=t.estimacion;if(!(t.meses===void 0&&!t.media&&o&&o.meses>0)){const u=e.reservaImprevistos>0?`<div class="mes-bloque-pie mes-bloque-nota"><span>+ ${m(D(e.reservaImprevistos))}${t.media?"/mes":""} reservados para los que aún no han llegado</span></div>`:"",d=a.partidas.filter(v=>v.id.startsWith("mov:")).reduce((v,g)=>v+g.total,0),p=d>.004&&t.meses===void 0&&!t.media?`<div class="mes-bloque-pie mes-bloque-nota" title="Son movimientos registrados en Cuentas y marcados como imprevisto. La previsión del cuadro de mando sale de tus gastos configurados, así que no los incluye."><span>${m(D(d))} son movimientos reales: no están en la previsión del cuadro de mando</span></div>`:"";return la("Imprevistos","Gastos marcados como imprevisto: en el gasto o en el movimiento real",a,t,"mes-bloque--imprevistos","imprevistos",u+p)}const n=o.mediaMensual,i=n>0?Math.min(100,a.total/n*100):a.total>0?100:0,r=a.total>n+.004,c=r?`<span>Te has pasado <strong>${m(D(a.total-n))}</strong></span>`:t.contarImprevistos===!1?"<span>No se aparta nada: «Contar imprevistos» está apagado</span>":e.reservaImprevistos>0?`<span>Reservado <strong>${m(D(e.reservaImprevistos))}</strong></span>`:"<span>Sin imprevistos previstos</span>",l=`Estimación ${D(n)}/mes · media de ${o.meses} ${o.meses===1?"mes":"meses"}`;return`<section class="mes-bloque mes-bloque--imprevistos${r?" es-excedido":""}" aria-label="Imprevistos">
    <div class="mes-bloque-titulo" title="Gastos marcados como imprevisto: en el gasto o en el movimiento real. La estimación es la media de lo marcado en los últimos 12 meses."><span class="mes-punto" aria-hidden="true"></span>Imprevistos</div>
    <div class="mes-bloque-total">${m(D(a.total))}<span class="mes-bloque-de"> de ${m(D(n))}</span></div>
    <div class="mes-barra" role="img" aria-label="${Math.round(i)} % de la estimación"><span style="width:${i.toFixed(1)}%"></span></div>
    <div class="mes-bloque-pie">${c}</div>
    <div class="mes-bloque-pie mes-bloque-nota"><span>${m(l)}</span></div>
    ${Cs(a,t)}
  </section>`}function da(e,t){const a=e.margen>=0,o=e.margenPct===null?"":` · ${Math.abs(e.margenPct).toFixed(0)} % de lo que entra`,s=t.meses!==void 0&&t.meses>1?`<div class="mes-bloque-pie"><span>Media ${a?"+":"−"}${m(D(Math.abs(e.margen)/t.meses))}/mes</span></div>`:"",n=e.reservaImprevistos>0?`<div class="mes-bloque-pie"><span>${t.media?"Incluye":"Ya descontados"} ${m(D(e.reservaImprevistos))}${t.media?"/mes":""} para imprevistos</span></div>`:"",i=t.media?`<div class="mes-bloque-pie"><span>En ${t.media.meses} meses: <strong>${t.media.acumulado.margen>=0?"+":"−"}${m(D(Math.abs(t.media.acumulado.margen)))}</strong></span></div>`:"",r=Math.abs(e.rendimientos??0)>=.005?e.rendimientos:0,c=e.margen+r,l=r?`<div class="mes-bloque-pie mes-bloque-nota" title="Intereses de cuentas y rentabilidad de fondos: no cuentan en el margen (no es dinero para gastar), pero sí mueven el saldo. Es la cifra que verás en la gráfica de saldo."><span>Con ${m(Zi(r))}${t.media?"/mes":""} de intereses y rentabilidad, el saldo ${c>=0?"sube":"baja"} <strong>${m(D(Math.abs(c)))}</strong>${t.media?"/mes":""}</span></div>`:"";return`<div class="mes-rejilla">
      ${la("Préstamos","Cuotas y amortizaciones previstas",e.prestamos,t,"mes-bloque--prestamos","prestamos")}
      ${la("Facturas","Gastos fijos y recurrentes: recibos, alquiler, seguros, suscripciones. Se puede marcar a mano en cada gasto.",e.facturas,t,"mes-bloque--facturas","facturas")}
      ${la("Otros gastos","El resto de gastos previstos: compra, ocio, puntuales",e.otros,t,"mes-bloque--otros","otros")}
      ${er(e,t)}
      <section class="mes-bloque mes-bloque--margen ${a?"es-positivo":"es-negativo"}" aria-label="Margen de ahorro esperado">
        <div class="mes-bloque-titulo" title="Ingresos netos menos préstamos, facturas, otros gastos e imprevistos, y menos lo que queda por reservar para imprevistos">Margen de ahorro</div>
        <div class="mes-bloque-total">${a?"+":"−"}${m(D(Math.abs(e.margen)))}</div>
        <div class="mes-bloque-pie"><span>${a?"Te sobra":"Te falta"}${m(o)}</span></div>
        ${s}
        ${i}
        ${n}
        <div class="mes-bloque-pie"><span>Gastos previstos: ${m(D(e.gastosTotales))}${t.media?"/mes":""}</span></div>
        ${l}
      </section>
    </div>`}function tr(e,t,a,o=null,s=!0){return`<div class="card mes-card" data-mes-card>
    <div class="mes-cabecera">
      <div class="card-title" style="margin:0">Este mes · ${m(xe(t))}</div>
      <div class="mes-cabecera-der">
        <span class="mes-ingresos">Entran <strong>${m(D(e.ingresosNetos))}</strong> netos</span>
        ${Ss(s)}
        <button type="button" class="btn-secondary btn-sm" data-mes-historico title="Meses anteriores y previsión de los próximos">Otros meses</button>
      </div>
    </div>
    ${da(e,{hoy:a,estimacion:o,contarImprevistos:s})}
  </div>`}const Va={modo:"noche",tono:160},ar="financeapp-estilo",or=28,sr=[{nombre:"Menta",tono:160},{nombre:"Esmeralda",tono:135},{nombre:"Lima",tono:95},{nombre:"Turquesa",tono:182},{nombre:"Azul",tono:208},{nombre:"Índigo",tono:232},{nombre:"Violeta",tono:262},{nombre:"Orquídea",tono:288},{nombre:"Rosa",tono:318},{nombre:"Naranja",tono:24}],nr={noche:{"--ink-900":"#070b12","--ink-850":"#0b111c","--ink-800":"#111a28","--ink-700":"#182436","--contrast-rgb":"255, 255, 255","--surface":"rgba(255, 255, 255, 0.045)","--surface-strong":"rgba(255, 255, 255, 0.075)","--hairline":"rgba(255, 255, 255, 0.1)","--hairline-soft":"rgba(255, 255, 255, 0.06)","--chrome":"rgba(11, 17, 28, 0.94)","--text":"#eef3fb","--text2":"#a9b6cc","--text3":"#6b7b96","--red":"#ff6b6b","--red-dim":"rgba(255, 107, 107, 0.13)","--yellow":"#ffb020","--yellow-dim":"rgba(255, 176, 32, 0.13)","--blue":"#13c4e0","--blue-dim":"rgba(19, 196, 224, 0.13)","--violet":"#a78bfa","--violet-dim":"rgba(167, 139, 250, 0.13)","--shadow":"0 22px 60px -24px rgba(0, 0, 0, 0.85)","--aurora-opacidad":"0.28"},dia:{"--ink-900":"#f3f6fa","--ink-850":"#e9eef4","--ink-800":"#ffffff","--ink-700":"#dde5ee","--contrast-rgb":"14, 32, 48","--surface":"rgba(255, 255, 255, 0.72)","--surface-strong":"rgba(14, 32, 48, 0.06)","--hairline":"rgba(14, 32, 48, 0.14)","--hairline-soft":"rgba(14, 32, 48, 0.09)","--chrome":"rgba(255, 255, 255, 0.94)","--text":"#0e1b24","--text2":"#3f5566","--text3":"#667a8a","--red":"#d23f36","--red-dim":"rgba(210, 63, 54, 0.11)","--yellow":"#a86a00","--yellow-dim":"rgba(168, 106, 0, 0.12)","--blue":"#0b86a6","--blue-dim":"rgba(11, 134, 166, 0.11)","--violet":"#6d4fd1","--violet-dim":"rgba(109, 79, 209, 0.11)","--shadow":"0 18px 44px -24px rgba(14, 32, 48, 0.35)","--aurora-opacidad":"0.16"}};function ua(e,t,a){const o=(e%360+360)%360,s=t/100,n=a/100,i=l=>(l+o/30)%12,r=s*Math.min(n,1-n),c=l=>n-r*Math.max(-1,Math.min(i(l)-3,Math.min(9-i(l),1)));return[Math.round(c(0)*255),Math.round(c(8)*255),Math.round(c(4)*255)]}const Ua=([e,t,a])=>`#${[e,t,a].map(o=>o.toString(16).padStart(2,"0")).join("")}`;function Ms([e,t,a]){const o=s=>{const n=s/255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4};return .2126*o(e)+.7152*o(t)+.0722*o(a)}function ir(e,t){const[a,o]=[Ms(e),Ms(t)].sort((s,n)=>n-s);return(a+.05)/(o+.05)}function vt(e){const t=(e==null?void 0:e.modo)==="dia"?"dia":"noche",a=Number(e==null?void 0:e.tono),o=Number.isFinite(a)?(Math.round(a)%360+360)%360:Va.tono;return{modo:t,tono:o}}function Ya({modo:e,tono:t}){if(e==="noche"&&t===Va.tono)return{acento:"#2ee6a8",pareja:"#13c4e0",texto:"#04241c",rgb:[46,230,168]};const a=ua(t+5,80,8),s=e==="dia"?[255,255,255]:a;let n=e==="dia"?32:54,i=ua(t,e==="dia"?78:79,n);for(;ir(i,s)<4.5&&n>14&&n<80;)n+=e==="dia"?-1:1,i=ua(t,e==="dia"?78:79,n);const r=ua(t+or,e==="dia"?82:84,n+(e==="dia"?4:-6));return{acento:Ua(i),pareja:Ua(r),texto:Ua(s),rgb:i}}function Es(e){const t=vt(e),{acento:a,pareja:o,texto:s,rgb:n}=Ya(t),[i,r,c]=n,l=nr[t.modo];return{...l,"--bg":l["--ink-900"],"--bg2":l["--surface"],"--bg3":l["--surface-strong"],"--border":l["--hairline-soft"],"--border2":l["--hairline"],"--gradient-accent":`linear-gradient(105deg, ${a}, ${o})`,"--accent":a,"--accent2":o,"--accent-rgb":`${i}, ${r}, ${c}`,"--accent-dim":`rgba(${i}, ${r}, ${c}, 0.13)`,"--accent-line":`rgba(${i}, ${r}, ${c}, 0.32)`,"--on-accent":s,"--glow-accent":`0 0 0 1px rgba(${i}, ${r}, ${c}, 0.25), 0 18px 45px -18px rgba(${i}, ${r}, ${c}, 0.55)`}}function As(e){const t=(e%360+360)%360;return t>=340||t<=12?"Este tono se parece al rojo que marca saldos negativos y errores: puede confundirse.":t>=30&&t<=50?"Este tono se parece al ámbar de las alertas: puede confundirse.":null}function rr(e){const{acento:t,pareja:a,texto:o}=Ya(vt(e));return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0.4" x2="1" y2="0.6"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${a}"/></linearGradient></defs><rect width="32" height="32" rx="10" fill="url(#g)"/><g fill="${o}"><rect x="10" y="7.5" width="4.4" height="17" rx="1.2"/><rect x="10" y="7.5" width="12.5" height="4.2" rx="1.2"/><rect x="10" y="14.3" width="10" height="3.9" rx="1.2"/></g></svg>`}const cr=e=>`data:image/svg+xml,${encodeURIComponent(rr(e))}`;function Ps(e,t=document){var i,r,c,l;const a=vt(e),o=Es(a),s=t.documentElement;for(const[u,d]of Object.entries(o))s.style.setProperty(u,d);s.dataset.tema=a.modo,s.style.colorScheme=a.modo==="dia"?"light":"dark",(i=t.querySelector('meta[name="theme-color"]'))==null||i.setAttribute("content",o["--ink-900"]),(r=t.querySelector('meta[name="color-scheme"]'))==null||r.setAttribute("content",a.modo==="dia"?"light":"dark");const n=cr(a);(c=t.querySelector('link[rel="icon"]'))==null||c.setAttribute("href",n);try{(l=t.defaultView)==null||l.localStorage.setItem(ar,JSON.stringify({estilo:a,vars:o,favicon:n}))}catch{}}function ze(e,t=document){var a;return((a=t.defaultView)==null?void 0:a.getComputedStyle(t.documentElement).getPropertyValue(`--${e}`).trim())??""}function pa(e,t,a=document){return`rgba(${ze(e,a)}, ${t})`}const lr=e=>Object.entries(e).map(([t,a])=>`${t}:${a}`).join(";");function qs(e){const t=Es(e);return`<div class="estilo-preview" data-estilo-preview style="${lr(t)}">
    <div class="estilo-preview-barra">
      <span class="estilo-preview-logo">F</span><strong>Finance<span style="color:var(--accent)">App</span></strong>
      <span class="estilo-preview-menu"><span class="activo">Dashboard</span><span>Préstamos</span></span>
    </div>
    <div class="estilo-preview-cuerpo">
      <div class="card estilo-preview-card">
        <div class="card-title">Saldo actual</div>
        <div class="estilo-preview-cifra">12.480,00 €</div>
        <svg viewBox="0 0 120 34" class="estilo-preview-linea" aria-hidden="true">
          <path d="M0 26 L20 22 L40 24 L60 14 L80 16 L100 8 L120 6" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
        <div class="flex gap-6 flex-wrap">
          <span class="tag active">alquiler</span>
          <span class="badge" style="background:var(--red-dim);color:var(--red)">−120 €</span>
          <span class="badge" style="background:var(--yellow-dim);color:var(--yellow)">Aviso</span>
        </div>
      </div>
      <div class="flex gap-8 items-center flex-wrap">
        <button type="button" class="btn-primary btn-sm" tabindex="-1">Guardar</button>
        <button type="button" class="btn-secondary btn-sm" tabindex="-1">Cancelar</button>
        <label class="toggle" aria-hidden="true"><input type="checkbox" checked tabindex="-1"/><span class="toggle-slider"></span></label>
      </div>
      <div class="text-sm" style="color:var(--text2)">Texto secundario <span style="color:var(--text3)">· y terciario</span></div>
    </div>
  </div>`}function dr(e){const t=e.doc??document,a="btn-estilo";function o(){var p;const n=t.getElementById("modal-overlay"),i=t.getElementById("modal-content");if(!n||!i)return;const r=i.cloneNode(!1);i.replaceWith(r),(p=t.getElementById("modal-box"))==null||p.classList.remove("modal-box--ancho");let c=vt(e.actual());const l=()=>{const v=As(c.tono);r.innerHTML=`
        <div class="modal-title">Estilo</div>
        <p class="text-sm" style="color:var(--text2);margin:0 0 14px">
          Elige el modo y el color de la aplicación. La vista previa cambia al momento; nada se aplica hasta que guardas.
        </p>
        <div class="form-group">
          <span class="form-label" id="estilo-modo-etq">Modo</span>
          <div class="estilo-modos" role="radiogroup" aria-labelledby="estilo-modo-etq">
            ${["noche","dia"].map(g=>`<button type="button" class="estilo-modo${c.modo===g?" activo":""}" role="radio"
                  aria-checked="${c.modo===g}" data-estilo-modo="${g}">
                  <span aria-hidden="true">${g==="noche"?"🌙":"☀️"}</span>${g==="noche"?"Noche":"Día"}</button>`).join("")}
          </div>
        </div>
        <div class="form-group mt-8">
          <span class="form-label" id="estilo-paleta-etq">Paleta</span>
          <div class="estilo-paletas" role="radiogroup" aria-labelledby="estilo-paleta-etq">
            ${sr.map(g=>{const{acento:b,pareja:y}=Ya({modo:c.modo,tono:g.tono}),f=c.tono===g.tono;return`<button type="button" class="estilo-paleta${f?" activa":""}" role="radio" aria-checked="${f}"
                data-estilo-tono="${g.tono}" title="${g.nombre}" aria-label="${g.nombre}">
                <span style="background:linear-gradient(105deg,${b},${y})"></span></button>`}).join("")}
          </div>
        </div>
        <div class="form-group mt-8">
          <label class="form-label" for="estilo-tono">Tono a medida · <span data-estilo-grados>${c.tono}°</span></label>
          <input type="range" id="estilo-tono" class="estilo-tono" min="0" max="359" step="1" value="${c.tono}"
            style="--tono-modo:${c.modo==="dia"?"32%":"54%"}"/>
          <div class="text-sm mt-4" data-estilo-aviso style="color:var(--yellow);min-height:1.2em">${v??""}</div>
        </div>
        <div class="form-group mt-8">
          <span class="form-label">Vista previa</span>
          <div data-estilo-preview-host>${qs(c)}</div>
        </div>
        <div class="flex gap-8 mt-16" style="justify-content:space-between;flex-wrap:wrap">
          <button type="button" class="btn-secondary" data-estilo-restablecer title="Noche y menta, el estilo original">Restablecer</button>
          <div class="flex gap-8">
            <button type="button" class="btn-secondary" data-estilo-cancelar>Cancelar</button>
            <button type="button" class="btn-primary" data-estilo-guardar>Guardar</button>
          </div>
        </div>`},u=()=>{const v=r.querySelector("[data-estilo-preview-host]");v&&(v.innerHTML=qs(c));const g=r.querySelector("[data-estilo-grados]");g&&(g.textContent=`${c.tono}°`);const b=r.querySelector("[data-estilo-aviso]");b&&(b.textContent=As(c.tono)??""),r.querySelectorAll("[data-estilo-tono]").forEach(y=>{const f=Number(y.dataset.estiloTono)===c.tono;y.classList.toggle("activa",f),y.setAttribute("aria-checked",String(f))})},d=()=>n.classList.add("hidden");r.addEventListener("click",v=>{const g=v.target,b=g.closest("[data-estilo-modo]"),y=g.closest("[data-estilo-tono]");if(b)c={...c,modo:b.dataset.estiloModo},l();else if(y){c={...c,tono:Number(y.dataset.estiloTono)};const f=r.querySelector("#estilo-tono");f&&(f.value=String(c.tono)),u()}else g.closest("[data-estilo-restablecer]")?(c={...Va},l()):g.closest("[data-estilo-cancelar]")?d():g.closest("[data-estilo-guardar]")&&(e.guardar(c),Ps(c,t),d())}),r.addEventListener("input",v=>{const g=v.target;g.id==="estilo-tono"&&(c={...c,tono:Number(g.value)},u())}),l(),n.classList.remove("hidden")}function s(){if(t.getElementById(a))return;const n=t.querySelector(".sidebar-footer");if(!n)return;const i=t.createElement("button");i.id=a,i.className="nav-btn",i.title="Modo día o noche y color de la aplicación",i.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg><span>Estilo</span>',i.addEventListener("click",()=>{var r,c;(r=t.getElementById("sidebar"))==null||r.classList.remove("open"),(c=t.getElementById("sidebar-overlay"))==null||c.classList.add("hidden"),o()}),n.insertBefore(i,t.getElementById("btn-data-mgmt"))}return s(),{abrir:o,detener:()=>{var n;return(n=t.getElementById(a))==null?void 0:n.remove()}}}const le={preset:"6",vista:"mes"},Fs=36,ur=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],Wa=e=>`${ur[Number(e.slice(5,7))-1]} ${e.slice(2,4)}`,pr=new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",notation:"compact",maximumFractionDigits:1}),bt=e=>`${e>=0?"+":"−"}${D(Math.abs(e))}`;let Ot=[];function mr(){for(const e of Ot)try{e.destroy()}catch{}Ot=[]}function fr(e,t,a,o){const s=t.slice(0,4);switch(e){case"anio":return _e(`${s}-01`,t);case"aniocompleto":return _e(`${s}-01`,`${s}-12`);case"f3":case"f6":case"f12":return _e(be(t,1),be(t,Number(e.slice(1))));case"personalizado":if(a&&o){const[n,i]=a<=o?[a,o]:[o,a],r=_e(n,i);return n>t?r.slice(0,Fs):r.slice(-Fs)}return _e(be(t,-5),t);default:{const n=Number(e)||6;return _e(be(t,-(n-1)),t)}}}function gr(e){var L;let t=e;const a=()=>t.contarImprevistos!==!1,o=t.doc??document,s=o.getElementById("modal-overlay"),n=ke(o);if(!s||!n)return null;const i=n;(L=o.getElementById("modal-box"))==null||L.classList.add("modal-box--ancho");const r=t.hoy.slice(0,7);let c=[],l=be(r,-1),u=t.movimientos??[],d=null;try{d=Oa(r,{...t,movimientos:u})}catch(z){console.error("[Otros meses] No se ha podido estimar los imprevistos:",z)}function p(){const z=fr(le.preset,r,le.desde,le.hasta);if(z.length===0){c=[];return}const k=z[z.length-1],[O,N]=k.split("-").map(Number),G=`${k}-${String(new Date(O,N,0).getDate()).padStart(2,"0")}`,U=t.generarExtracto(`${z[0]}-01`,G);if(c=ka(U,t.gastos,t.prestamos,z,t.hoy,{movimientos:u,estimacionPorMes:Z=>a()&&d&&d.meses>0&&Z>=r?d.mediaMensual:null}),!z.includes(l)){const Z=z.filter(Q=>Q<r);l=Z.length?Z[Z.length-1]:z[0]}}function v(){const z=(O,N)=>`<button type="button" class="period-btn${le.preset===O?" active":""}" data-hist-preset="${O}" aria-pressed="${le.preset===O}">${N}</button>`,k=le.preset==="personalizado"?`<div class="hist-rango">
            <label>Desde <input class="form-input" type="month" data-hist-desde value="${m(le.desde??"")}"/></label>
            <label>Hasta <input class="form-input" type="month" data-hist-hasta value="${m(le.hasta??r)}"/></label>
          </div>`:"";return`<div class="hist-periodos">
        <div class="hist-filtros" role="group" aria-label="Periodo pasado">
          <span class="hist-filtros-etq">Pasado</span>
          ${z("3","3 meses")}${z("6","6 meses")}${z("12","12 meses")}${z("anio","Este año")}
        </div>
        <div class="hist-filtros" role="group" aria-label="Previsión">
          <span class="hist-filtros-etq">Previsión</span>
          ${z("f3","Próximos 3")}${z("f6","Próximos 6")}${z("f12","Próximos 12")}${z("aniocompleto",`Todo ${r.slice(0,4)}`)}
          ${z("personalizado","Elegir…")}
        </div>
      </div>${k}`}function g(){return c.map(({mes:z,desglose:k})=>{const O=le.vista==="mes"&&z===l,N=z===r,G=z>r;return`<button type="button" class="hist-ficha${O?" activa":""}${G?" es-futuro":""}" data-hist-mes="${z}" aria-pressed="${O}"
            title="${m(xe(z))}${N?" (en curso)":G?" (previsión)":""}: gastos ${m(D(k.gastosTotales))}, margen ${m(bt(k.margen))}">
          <span class="hist-ficha-mes">${m(Wa(z))}${N?"*":""}</span>
          <span class="hist-ficha-margen ${k.margen>=0?"es-positivo":"es-negativo"}">${m(bt(k.margen))}</span>
        </button>`}).join("")}function b(){if(c.length===0)return"";if(le.vista==="media"){const N=c.map(Q=>Q.desglose),G=vs(N),U=ft(N),Z=`${xe(c[0].mes)} – ${xe(c[c.length-1].mes)}`;return`<div class="hist-detalle-cab">
          <div><div class="card-title" style="margin:0">Media mensual · ${c.length} ${c.length===1?"mes":"meses"}</div>
          <div class="text-sm" style="color:var(--text3)">${m(Z)}${y()}</div></div>
          <span class="mes-ingresos">Entran <strong>${m(D(G.ingresosNetos))}</strong> netos al mes</span>
        </div>
        ${da(G,{hoy:t.hoy,media:{meses:c.length,acumulado:U},contarImprevistos:a()})}`}if(le.vista==="acumulado"){const N=ft(c.map(U=>U.desglose)),G=`${xe(c[0].mes)} – ${xe(c[c.length-1].mes)}`;return`<div class="hist-detalle-cab">
          <div><div class="card-title" style="margin:0">Acumulado · ${c.length} ${c.length===1?"mes":"meses"}</div>
          <div class="text-sm" style="color:var(--text3)">${m(G)}${y()}</div></div>
          <span class="mes-ingresos">${c.every(U=>U.mes>r)?"Entrarán":"Entran"} <strong>${m(D(N.ingresosNetos))}</strong> netos</span>
        </div>
        ${da(N,{hoy:t.hoy,meses:c.length,contarImprevistos:a()})}`}const z=c.find(N=>N.mes===l)??c[c.length-1],k=z.mes===r,O=z.mes>r;return`<div class="hist-detalle-cab">
        <div class="card-title" style="margin:0">${m(xe(z.mes))}${k?" · en curso":O?" · previsión":""}</div>
        <span class="mes-ingresos">${O?"Entrarán":k?"Entran":"Entraron"} <strong>${m(D(z.desglose.ingresosNetos))}</strong> netos</span>
      </div>
      ${da(z.desglose,{hoy:t.hoy,abierto:!0,estimacion:k||O?d:null,contarImprevistos:a()})}`}function y(){const z=c.filter(N=>N.mes>r).length,k=c.some(N=>N.mes===r);if(z===c.length)return" · todo previsión";const O=[k?"incluye el mes en curso":"",z?`${z} ${z===1?"mes":"meses"} de previsión`:""].filter(Boolean);return O.length?` · ${O.join(" y ")}`:""}function f(){if(c.length===0)return{gastos:"",ahorro:""};const z=ft(c.map(N=>N.desglose)),k=c.reduce((N,G)=>G.desglose.margen<N.desglose.margen?G:N),O=c.reduce((N,G)=>G.desglose.gastosTotales>N.desglose.gastosTotales?G:N);return{gastos:`Gastos por mes, de ${xe(c[0].mes)} a ${xe(c[c.length-1].mes)}. El mes de más gasto es ${xe(O.mes)}, con ${D(O.desglose.gastosTotales)}.`,ahorro:`Margen de ahorro de cada mes y acumulado. En el periodo: ${bt(z.margen)}. El peor mes es ${xe(k.mes)}, con ${bt(k.desglose.margen)}.`}}function h(){mr(),p();const z=f(),k=c.length?ft(c.map(N=>N.desglose)):null,O=typeof globalThis.Chart=="function";i.innerHTML=`
      <div class="modal-title">Otros meses</div>
      ${v()}
      ${c.length===0?'<p class="text-sm" style="margin-top:14px">Elige un mes de inicio anterior o igual al de fin.</p>':`
      <section class="hist-grafica">
        <div class="hist-grafica-cab">
          <h3 class="hist-titulo">Gastos por mes</h3>
          <span class="text-sm" style="color:var(--text3)">Toca un mes para ver su desglose</span>
        </div>
        <div class="hist-estimacion">${d&&d.meses>0?`<span><span class="mes-punto" style="--grupo:${Ie.imprevistos}" aria-hidden="true"></span>Imprevistos estimados: <strong>${m(D(d.mediaMensual))}/mes</strong> · media de lo marcado en ${d.meses} ${d.meses===1?"mes":"meses"} (${m(D(d.total))} en total)</span>${Ss(a())}`:"Marca gastos o movimientos como «Imprevisto» y aquí aparecerá cuánto suelen costarte al mes."}
        </div>
        ${O?`<div class="hist-lienzo"><canvas data-hist-gastos role="img" aria-label="${m(z.gastos)}"></canvas></div>`:""}
      </section>
      <section class="hist-grafica">
        <div class="hist-grafica-cab">
          <h3 class="hist-titulo">Impacto en el ahorro</h3>
          <span class="hist-total ${k&&k.margen>=0?"es-positivo":"es-negativo"}">Acumulado ${m(bt((k==null?void 0:k.margen)??0))}</span>
        </div>
        ${O?`<div class="hist-lienzo hist-lienzo--bajo"><canvas data-hist-ahorro role="img" aria-label="${m(z.ahorro)}"></canvas></div>`:""}
      </section>
      <div class="hist-fichas" role="group" aria-label="Meses del periodo">${g()}</div>
      ${c.some(N=>N.mes===r)?'<div class="text-sm" style="color:var(--text3);margin-top:4px">* Mes en curso: incluye lo que queda por cargar.</div>':""}
      ${c.some(N=>N.mes>r)?`<div class="text-sm" style="color:var(--text3);margin-top:4px">Los meses de la zona «Previsión» salen de lo que tienes configurado (gastos, nóminas y préstamos)${a()&&d&&d.meses>0?`, y cada uno reserva ${m(D(d.mediaMensual))} para imprevistos`:""}.</div>`:""}
      <div class="hist-filtros hist-vista" role="group" aria-label="Qué desglose ver">
        <button type="button" class="period-btn${le.vista==="mes"?" active":""}" data-hist-vista="mes" aria-pressed="${le.vista==="mes"}">Mes seleccionado</button>
        <button type="button" class="period-btn${le.vista==="media"?" active":""}" data-hist-vista="media" aria-pressed="${le.vista==="media"}">Media del periodo</button>
        <button type="button" class="period-btn${le.vista==="acumulado"?" active":""}" data-hist-vista="acumulado" aria-pressed="${le.vista==="acumulado"}">Acumulado del periodo</button>
      </div>
      <div data-hist-detalle>${b()}</div>`}`,O&&c.length>0&&j()}function w(z){l=z,le.vista="mes";const k=i.querySelector(".hist-fichas");k&&(k.innerHTML=g()),i.querySelectorAll("[data-hist-vista]").forEach(N=>{const G=N.dataset.histVista==="mes";N.classList.toggle("active",G),N.setAttribute("aria-pressed",String(G))});const O=i.querySelector("[data-hist-detalle]");O&&(O.innerHTML=b()),M()}const S=ze("text3"),I=pa("contrast-rgb",.06),C=ze("ink-800"),F="#2ee6a8",A="#ff6b6b",T=ze("text2"),R="#e5b73b",_=(z,k)=>{const O=parseInt(z.slice(1),16);return`rgba(${O>>16&255}, ${O>>8&255}, ${O&255}, ${k})`},x=(z,k,O=1)=>{var N;return le.vista!=="mes"||((N=c[k])==null?void 0:N.mes)===l?_(z,O):_(z,O*.4)},$=.38,E=()=>c.some(z=>z.desglose.reservaImprevistos>0);function M(){const[z,k]=Ot;if(z){const O=[Ie.prestamos,Ie.facturas,Ie.otros,Ie.imprevistos,Ie.imprevistos],N=[1,1,1,1,$];z.data.datasets.forEach((G,U)=>G.backgroundColor=c.map((Z,Q)=>x(O[U],Q,N[U]))),z.update("none")}if(k){const O=k.data.datasets[0];O.backgroundColor=c.map((N,G)=>x(N.desglose.margen>=0?F:A,G)),k.update("none")}}const P=z=>({position:"top",align:"start",labels:{color:ze("text2"),boxWidth:10,boxHeight:10,usePointStyle:!0,font:{size:12},generateLabels:k=>k.data.datasets.map((O,N)=>({text:O.label??"",fillStyle:z[N],strokeStyle:z[N],lineWidth:0,pointStyle:"rectRounded",fontColor:ze("text2"),hidden:!k.isDatasetVisible(N),datasetIndex:N}))}}),q={id:"zonaPrevision",beforeDatasetsDraw(z){const k=c.findIndex(Z=>Z.mes>r);if(k<0)return;const{ctx:O,chartArea:N,scales:G}=z,U=k===0?N.left:(G.x.getPixelForValue(k-1)+G.x.getPixelForValue(k))/2;O.save(),O.fillStyle=pa("contrast-rgb",.035),O.fillRect(U,N.top,N.right-U,N.bottom-N.top),O.strokeStyle=pa("contrast-rgb",.18),O.setLineDash([3,3]),O.beginPath(),O.moveTo(U,N.top),O.lineTo(U,N.bottom),O.stroke(),O.setLineDash([]),O.fillStyle=S,O.font="11px system-ui, sans-serif",O.textBaseline="bottom",O.fillText("Previsión",U+6,N.bottom-4),O.restore()}};function j(){const z=globalThis.Chart,k=c.map(Y=>Y.mes===r?`${Wa(Y.mes)}*`:Wa(Y.mes)),O=Y=>({x:{stacked:Y,grid:{display:!1},ticks:{color:S,font:{size:11}},border:{color:I}},y:{stacked:Y,grid:{color:I},border:{display:!1},ticks:{color:S,font:{size:11},maxTicksLimit:5,callback:X=>pr.format(X)}}}),G={responsive:!0,maintainAspectRatio:!1,animation:{duration:250},interaction:{mode:"index",intersect:!1},onClick:(Y,X,re)=>{const me=re.getElementsAtEventForMode(Y,"index",{intersect:!1},!0);me.length>0&&c[me[0].index]&&w(c[me[0].index].mes)},onHover:(Y,X)=>{var me;const re=(me=Y.native)==null?void 0:me.target;re&&(re.style.cursor=X.length?"pointer":"default")}},U=Y=>({backgroundColor:ze("ink-800"),borderColor:pa("contrast-rgb",.12),borderWidth:1,titleColor:ze("text"),bodyColor:ze("text2"),footerColor:ze("text3"),padding:10,callbacks:{title:X=>xe(c[X[0].dataIndex].mes),label:X=>` ${X.dataset.label}: ${D(X.raw)}`,...Y?{footer:X=>Y(X[0].dataIndex)}:{}}}),Z=i.querySelector("[data-hist-gastos]");if(Z){const Y=(X,re,me,Ae,H=1)=>({label:X,data:me,backgroundColor:c.map((J,te)=>x(re,te,H)),borderColor:C,borderWidth:{top:2},borderSkipped:"bottom",borderRadius:Ae?{topLeft:4,topRight:4}:0,maxBarThickness:38});Ot.push(new z(Z,{type:"bar",data:{labels:k,datasets:[Y("Préstamos",Ie.prestamos,c.map(X=>X.desglose.prestamos.total),!1),Y("Facturas",Ie.facturas,c.map(X=>X.desglose.facturas.total),!1),Y("Otros gastos",Ie.otros,c.map(X=>X.desglose.otros.total),!1),Y("Imprevistos",Ie.imprevistos,c.map(X=>X.desglose.imprevistos.total),!E()),...E()?[Y("Imprevistos estimados",Ie.imprevistos,c.map(X=>X.desglose.reservaImprevistos),!0,$)]:[]]},plugins:[q],options:{...G,scales:O(!0),plugins:{legend:P([Ie.prestamos,Ie.facturas,Ie.otros,Ie.imprevistos,_(Ie.imprevistos,$)]),tooltip:U(X=>`Total: ${D(c[X].desglose.gastosTotales+c[X].desglose.reservaImprevistos)}`)}}}))}const Q=i.querySelector("[data-hist-ahorro]");if(Q){let Y=0;const X=c.map(H=>Y=Math.round((Y+H.desglose.margen)*100)/100),re=c.some(H=>Math.abs(H.desglose.rendimientos??0)>=.005);let me=0;const Ae=c.map(H=>me=Math.round((me+H.desglose.margen+(H.desglose.rendimientos??0))*100)/100);Ot.push(new z(Q,{type:"bar",data:{labels:k,datasets:[{type:"bar",label:"Margen del mes",data:c.map(H=>H.desglose.margen),backgroundColor:c.map((H,J)=>x(H.desglose.margen>=0?F:A,J)),borderRadius:4,borderSkipped:!1,maxBarThickness:38,order:2},{type:"line",label:"Ahorro acumulado",data:X,borderColor:T,backgroundColor:T,borderWidth:2,pointRadius:4,pointHoverRadius:6,pointBorderColor:C,pointBorderWidth:2,tension:0,order:1},...re?[{type:"line",label:"Saldo (con intereses)",data:Ae,borderColor:R,backgroundColor:R,borderWidth:2,borderDash:[6,4],pointRadius:3,pointHoverRadius:5,pointBorderColor:C,pointBorderWidth:2,tension:0,order:0}]:[]]},plugins:[q],options:{...G,scales:O(!1),plugins:{legend:P([F,T,R]),tooltip:U(H=>{const J=c[H].desglose,ve=[J.margenPct===null?"":`${J.margenPct.toFixed(0)} % de lo que ${c[H].mes>r?"entrará":"entra"}`];return J.reservaImprevistos>0&&ve.push(`Descontados ${D(J.reservaImprevistos)} para imprevistos`),Math.abs(J.rendimientos??0)>=.005&&ve.push(`Intereses y rentabilidad: ${bt(J.rendimientos)} (fuera del margen)`),ve.filter(Boolean).join(`
`)})}}}))}}return B(i,"[data-hist-preset]",z=>{const k=z.getAttribute("data-hist-preset");if(le.preset=k,k==="personalizado"){const O=c.map(N=>N.mes);le.desde=le.desde??O[0]??be(r,-5),le.hasta=le.hasta??O[O.length-1]??be(r,6)}h()}),ae(i,"[data-hist-desde], [data-hist-hasta]",()=>{var O,N;const z=(O=i.querySelector("[data-hist-desde]"))==null?void 0:O.value,k=(N=i.querySelector("[data-hist-hasta]"))==null?void 0:N.value;z&&(le.desde=z),k&&(le.hasta=k),h()}),ae(i,"[data-contar-imprevistos]",z=>{var N;const k=z.checked;let O=null;try{O=(N=t.onContarImprevistos)==null?void 0:N.call(t,k)}catch(G){console.error("[Otros meses] No se ha podido cambiar «Contar imprevistos»:",G)}t=O?{...O,doc:t.doc}:{...t,contarImprevistos:k},u=t.movimientos??[],h()}),B(i,"[data-hist-mes]",z=>w(z.getAttribute("data-hist-mes"))),B(i,"[data-hist-vista]",z=>{le.vista=z.getAttribute("data-hist-vista"),i.querySelectorAll("[data-hist-vista]").forEach(N=>{const G=N.dataset.histVista===le.vista;N.classList.toggle("active",G),N.setAttribute("aria-pressed",String(G))});const k=i.querySelector(".hist-fichas");k&&(k.innerHTML=g());const O=i.querySelector("[data-hist-detalle]");O&&(O.innerHTML=b()),M()}),h(),s.classList.remove("hidden"),i}const he={preset:"alrededor"};function Ja(e,t,a,o){const s=t.slice(0,7);switch(e){case"ultimos12":return{desde:`${be(s,-11)}-01`,hasta:t};case"anio":return{desde:`${t.slice(0,4)}-01-01`,hasta:`${t.slice(0,4)}-12-31`};case"proximos12":return{desde:Ue(t,1),hasta:Xe(be(s,12))};case"personalizado":return a&&o?a<=o?{desde:a,hasta:o}:{desde:o,hasta:a}:{desde:`${be(s,-6)}-01`,hasta:Xe(be(s,6))};default:return{desde:`${be(s,-6)}-01`,hasta:Xe(be(s,6))}}}const vr=(e,t,a)=>`informe-${e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"financeapp"}-${t}-a-${a}.html`;function br(e){const t=e.doc??document,a=e.win??window,o=t.getElementById("modal-overlay"),s=ke(t);if(!o||!s)return null;const n=s;function i(){const l=Ja(he.preset,e.hoy,he.desde,he.hasta),u=(d,p,v)=>`<label class="inf-opcion${he.preset===d?" activa":""}">
        <input type="radio" name="inf-periodo" value="${d}"${he.preset===d?" checked":""}/>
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
      ${he.preset==="personalizado"?`<div class="grid-2 mt-8">
              <div class="form-group"><label class="form-label" for="inf-desde">Desde</label><input class="form-input" type="date" id="inf-desde" value="${m(l.desde)}"/></div>
              <div class="form-group"><label class="form-label" for="inf-hasta">Hasta</label><input class="form-input" type="date" id="inf-hasta" value="${m(l.hasta)}"/></div>
            </div>`:`<p class="text-sm mt-8" style="color:var(--text3)">Del ${m(l.desde)} al ${m(l.hasta)}</p>`}
      <div class="flex gap-8 mt-16" style="justify-content:flex-end;flex-wrap:wrap">
        <button type="button" class="btn-secondary" data-inf-descargar>Descargar</button>
        <button type="button" class="btn-primary" data-inf-ver>Ver informe</button>
      </div>`}function r(){const l=Ja(he.preset,e.hoy,he.desde,he.hasta);try{return{html:e.construir(l.desde,l.hasta),...l}}catch(u){return console.error("[informe] No se ha podido generar:",u),V("No se ha podido generar el informe","err"),null}}function c(l){const u=URL.createObjectURL(new Blob([l.html],{type:"text/html;charset=utf-8"})),d=t.createElement("a");d.href=u,d.download=vr(e.proyecto,l.desde,l.hasta),t.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(u),6e4)}return ae(n,'input[name="inf-periodo"]',l=>{if(he.preset=l.value,he.preset==="personalizado"&&!he.desde){const u=Ja("alrededor",e.hoy);he.desde=u.desde,he.hasta=u.hasta}i()}),ae(n,"#inf-desde, #inf-hasta",()=>{var l,u;he.desde=((l=n.querySelector("#inf-desde"))==null?void 0:l.value)||he.desde,he.hasta=((u=n.querySelector("#inf-hasta"))==null?void 0:u.value)||he.hasta}),B(n,"[data-inf-ver]",()=>{const l=r();if(!l)return;const u=URL.createObjectURL(new Blob([l.html],{type:"text/html;charset=utf-8"}));a.open(u,"_blank")||(c(l),V("El navegador no ha dejado abrir una pestaña: el informe se ha descargado")),setTimeout(()=>URL.revokeObjectURL(u),6e4)}),B(n,"[data-inf-descargar]",()=>{const l=r();l&&(c(l),V("Informe descargado"))}),i(),o.classList.remove("hidden"),n}const Ee=e=>Math.round(e*100),oe=e=>e/100,Ka=e=>e.tipo==="ingreso"?Math.abs(e.cuantia):-Math.abs(e.cuantia),ma=(e,t)=>e<t?e:t,hr=(e,t)=>e>t?e:t,yr=e=>`${e<0?"−":"+"}${D(Math.abs(e))}`;function $r(e){const t=e.hoy??ne(),a=e.desde,o=e.hasta<e.desde?e.desde:e.hasta,s=Ue(o,1),n=(H,J)=>Ee(e.saldoEnFecha(H,J)),i=H=>e.cuentas.reduce((J,te)=>J+n(te,H),0),r=(H,J)=>e.ultimoSaldoConocido(H,J)||null,c=e.cuentas.map(H=>r(H,t)??"").reduce((H,J)=>J>H?J:H,""),l=!c||c<a?a:ma(c,s),u=l>a,d=l<=o,p=e.generarExtracto(a,o,t).filter(H=>H.fecha>=a&&H.fecha<=o).sort((H,J)=>H.fecha.localeCompare(J.fecha)),v=H=>H.reduce((J,te)=>J+Ee(Ka(te)),0),g=(H,J)=>p.filter(te=>te.fecha>=H&&te.fecha<J),b=H=>{const J=ra(H,e.gastos,e.prestamos,t),te=v(H),ve=Ee(J.ingresosNetos),lt=Ee(J.gastosTotales),Ve=H.filter(dt=>dt.sourceType===mt).reduce((dt,Tt)=>dt+Ee(Math.abs(Tt.cuantia)),0);return{d:J,total:te,ingresos:ve,gastos:lt,reserva:Ve,otros:te-(ve-lt-Ve)}},y=i(a),f=b(g(a,l)),h=b(g(l,s)),w=y+f.total,S=u?i(l):y,I=u?S-w:0,C=S+h.total,F=h.reserva,A=[{concepto:`Saldo real al empezar (${a})`,importe:oe(y),saldo:!0}],T=(H,J)=>{const te=J?` ${J}`:"";A.push({concepto:`Ingresos previstos${te}`,nota:"netos de retenciones de nómina",importe:oe(H.ingresos)},{concepto:`Gastos previstos${te}`,importe:-oe(H.gastos)}),H.otros&&A.push({concepto:`Intereses y traspasos previstos${te}`,importe:oe(H.otros)}),H.reserva&&A.push({concepto:"Reserva para imprevistos",nota:e.imprevistos&&e.imprevistos.meses>0?`media de ${e.imprevistos.meses} ${e.imprevistos.meses===1?"mes":"meses"}`:void 0,importe:-oe(H.reserva)})};let R=0;u&&(T(f,"hasta el corte"),A.push({concepto:`Saldo previsto al ${l}`,importe:oe(w),saldo:!0}),A.push({concepto:"Diferencia con el saldo real",nota:I>=0?"tienes más de lo que preveías":"tienes menos de lo que preveías",importe:oe(I)}),R=A.length,A.push({concepto:`Saldo real al ${l}`,nota:"último saldo real conocido",importe:oe(S),saldo:!0}));let _=A.length;d&&(T(h,u?"desde el corte":""),_=A.length,A.push({concepto:`Saldo previsto al final (${o})`,importe:oe(C),saldo:!0}));const x=u?[{nombre:"Ingresos netos",importe:oe(f.ingresos)},{nombre:"Préstamos",importe:-f.d.prestamos.total},{nombre:"Facturas",importe:-f.d.facturas.total},{nombre:"Otros gastos",importe:-f.d.otros.total},{nombre:"Imprevistos",importe:-f.d.imprevistos.total},{nombre:"Intereses y traspasos",importe:oe(f.otros)}].filter(H=>Ee(H.importe)!==0):[],$=[];let E=y,M=y;for(const H of _e(a.slice(0,7),o.slice(0,7))){const J=hr(`${H}-01`,a),te=ma(Ue(Xe(H),1),s),ve=b(g(J,te)),lt=E;let Ve,dt=0,Tt;if(te<=l)Tt="real",Ve=i(te),dt=Ve-lt-ve.total;else if(J>=l)Tt="previsto",Ve=lt+ve.total;else{Tt="en-curso";const Ea=v(g(J,l));dt=S-(lt+Ea),Ve=S+(ve.total-Ea)}M+=ve.total;const Eu=Ue(te,-1);$.push({mes:H,tipo:Tt,saldoInicial:oe(lt),ingresos:oe(ve.ingresos),gastos:oe(ve.gastos+ve.reserva),reserva:oe(ve.reserva),otros:oe(ve.otros),desviacion:oe(dt),saldoFinal:oe(Ve),saldoPrevistoDesdeInicio:oe(M),conSaldoReal:e.cuentas.some(Ea=>{const Do=r(Ea,ma(te,l));return!!Do&&Do>J&&Do<=Ue(Eu,1)})}),E=Ve}const P=H=>{const J=new Map;for(const te of H)J.set(te.cuenta||"",(J.get(te.cuenta||"")??0)+Ee(Ka(te)));return J},q=P(g(a,l)),j=P(g(l,s)),L=new Set(e.cuentas.map(H=>H._id)),z=H=>[...H].filter(([J])=>!L.has(J)).reduce((J,[,te])=>J+te,0),k=e.cuentas.map(H=>{const J=n(H,a),te=u?n(H,l):J,ve=J+(q.get(H._id)??0);return{_id:H._id,nombre:H.nombre,saldoInicio:oe(J),saldoReal:oe(te),saldoPrevisto:oe(u?ve:J),diferencia:u?oe(te-ve):0,saldoFinal:oe(te+(j.get(H._id)??0)),ultimoDato:r(H,t)}});let O=null;if(d){let H=S,J={saldo:H,fecha:l};for(const te of g(l,s))H+=Ee(Ka(te)),H<J.saldo&&(J={saldo:H,fecha:te.fecha});O={saldo:oe(J.saldo),fecha:J.fecha}}const N=[{fecha:a,real:oe(y),previstoInicio:oe(y)}];u||(N[0]={fecha:a,prevision:oe(y)});for(const H of $){const J=ma(Xe(H.mes),o);H.tipo==="real"?N.push({fecha:J,real:H.saldoFinal,previstoInicio:H.saldoPrevistoDesdeInicio}):H.tipo==="en-curso"?(N.push({fecha:l,real:oe(S),previstoInicio:oe(w),prevision:oe(S)}),N.push({fecha:J,previstoInicio:H.saldoPrevistoDesdeInicio,prevision:H.saldoFinal})):N.push({fecha:J,prevision:H.saldoFinal})}const G=[...N].reverse().find(H=>H.real!==void 0);G&&d&&G.prevision===void 0&&(G.prevision=G.real);const U=(H,J)=>Math.abs(H-J)<=1,Z=H=>H.reduce((J,te)=>J+(te.saldo?0:Ee(te.importe)),0),Q=[];u&&Q.push({ok:U(y+Z(A.slice(1,R)),S),texto:"El saldo real al empezar más lo previsto y la diferencia da el saldo real del corte."}),d&&Q.push({ok:U(S+Z(A.slice(R+1,_)),C),texto:`El saldo ${u?"real del corte":"real al empezar"} más lo previsto da el saldo final.`});const Y=$[$.length-1];Q.push({ok:!Y||U(Ee(Y.saldoFinal),C),texto:"La tabla mes a mes acaba en el mismo saldo que el puente."});const X=H=>k.reduce((J,te)=>J+Ee(te[H]),0);if(Q.push({ok:U(X("saldoReal"),S)&&U(X("saldoPrevisto")+(u?z(q):0),w)&&U(X("saldoFinal")+z(j),C),texto:"La suma de las cuentas da el saldo total: el real, el previsto y el final."}),e.cuadroDeMando&&d){const H=e.cuadroDeMando,J=U(Ee(H.saldoFinal),C);Q.push({ok:J,texto:J?"El saldo final coincide con el del cuadro de mando.":`El cuadro de mando prevé ${D(H.saldoFinal)} al final (${yr(H.saldoFinal-oe(C))} respecto al informe).`})}const re=[],me=Ue(t,-30);for(const H of k)H.ultimoDato?H.ultimoDato<me&&re.push(`«${H.nombre}»: el último saldo real es del ${H.ultimoDato}. Actualízalo en Cuentas para que la comparación llegue hasta hoy.`):re.push(`«${H.nombre}» no tiene ningún saldo real: cuenta como 0 €.`);const Ae=$.filter(H=>H.tipo==="real"&&!H.conSaldoReal).map(H=>H.mes);return Ae.length&&u&&re.push(`Sin ningún saldo real anotado en ${Ae.join(", ")}: la diferencia de ${Ae.length===1?"ese mes":"esos meses"} aparece en el siguiente que sí lo tiene.`),u&&l<t&&l<=o&&re.push(`El último saldo real es del ${l}: desde ese día hasta hoy el informe ya es previsión.`),{proyecto:e.proyecto,generadoEl:ne(),desde:a,hasta:o,hoy:t,corte:l,tienePasado:u,tieneFuturo:d,saldoInicio:oe(y),saldoPrevistoCorte:oe(w),saldoCorte:oe(S),diferencia:oe(I),saldoFinal:oe(C),reservaImprevistos:oe(F),puente:A,previstoPasado:x,meses:$,cuentas:k,minimo:O,serie:N,comprobaciones:Q,avisos:re,imprevistos:e.imprevistos??null,contarImprevistos:e.contarImprevistos!==!1}}const de=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),xr=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Ds=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],we=e=>{const[t,a,o]=e.split("-").map(Number);return`${o} ${Ds[a-1]} ${t}`},Ir=e=>{const[t,a]=e.split("-").map(Number);return`${xr[a-1]} ${t}`},pe=e=>de(D(e)),Oe=e=>`${e>.004?"+":e<-.004?"−":""}${de(D(Math.abs(e)))}`,et=e=>e>.004?"pos":e<-.004?"neg":"",Be={real:"#1f6fd1",previstoInicio:"#8a94a6",prevision:"#0f9d6b",hoy:"#b4232c"};function wr(e){const t=e.serie;if(t.length<2)return"";const a=760,o=260,s={izq:70,der:16,arr:14,aba:30},n=A=>new Date(`${A}T00:00:00`).getTime(),i=n(t[0].fecha),r=n(t[t.length-1].fecha),c=t.flatMap(A=>[A.real,A.previstoInicio,A.prevision].filter(T=>T!==void 0));e.minimo&&c.push(e.minimo.saldo);let l=Math.min(...c),u=Math.max(...c);const d=(u-l)*.08||Math.abs(u)*.05||1;l-=d,u+=d;const p=A=>s.izq+(n(A)-i)/Math.max(1,r-i)*(a-s.izq-s.der),v=A=>s.arr+(1-(A-l)/(u-l))*(o-s.arr-s.aba),g=(A,T)=>{const R=t.filter($=>$[A]!==void 0);if(R.length<2)return"";const _=R.map(($,E)=>`${E?"L":"M"}${p($.fecha).toFixed(1)},${v($[A]).toFixed(1)}`).join(" "),x=R.map($=>`<circle cx="${p($.fecha).toFixed(1)}" cy="${v($[A]).toFixed(1)}" r="3" fill="${Be[A]}"/>`).join("");return`<path d="${_}" fill="none" stroke="${Be[A]}" stroke-width="2" ${T}/>${x}`},b=new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",notation:"compact",maximumFractionDigits:1}),f=Array.from({length:5},(A,T)=>l+(u-l)*T/4).map(A=>`<line x1="${s.izq}" x2="${a-s.der}" y1="${v(A).toFixed(1)}" y2="${v(A).toFixed(1)}" stroke="#e6e9ef"/><text x="${s.izq-8}" y="${(v(A)+4).toFixed(1)}" text-anchor="end" class="eje">${de(b.format(A))}</text>`).join(""),h=t.map(A=>A.fecha),w=Math.max(1,Math.ceil(h.length/8)),S=h.filter((A,T)=>T%w===0||T===h.length-1).map(A=>{const[T,R]=A.split("-").map(Number);return`<text x="${p(A).toFixed(1)}" y="${o-8}" text-anchor="middle" class="eje">${Ds[R-1]} ${String(T).slice(2)}</text>`}).join(""),I=e.tienePasado&&e.tieneFuturo?`<line x1="${p(e.corte).toFixed(1)}" x2="${p(e.corte).toFixed(1)}" y1="${s.arr}" y2="${o-s.aba}" stroke="${Be.hoy}" stroke-dasharray="3 3"/><text x="${(p(e.corte)+4).toFixed(1)}" y="${s.arr+10}" class="eje" fill="${Be.hoy}">último saldo real</text>`:"",C=e.minimo?`<circle cx="${p(e.minimo.fecha).toFixed(1)}" cy="${v(e.minimo.saldo).toFixed(1)}" r="5" fill="none" stroke="${Be.hoy}" stroke-width="2"/>`:"",F=`Saldo real de ${pe(e.saldoInicio)} al empezar${e.tienePasado?` y ${pe(e.saldoCorte)} el ${de(we(e.corte))}`:""}; previsto ${pe(e.saldoFinal)} al final.`;return`<figure class="grafica">
    <svg viewBox="0 0 ${a} ${o}" role="img" aria-label="${F}">
      ${f}${S}${I}
      ${g("previstoInicio",'stroke-dasharray="2 4"')}
      ${g("real","")}
      ${g("prevision",'stroke-dasharray="7 4"')}
      ${C}
    </svg>
    <figcaption>
      <span><i style="background:${Be.real}"></i>Saldo real</span>
      ${e.tienePasado?`<span><i class="punteada" style="border-color:${Be.previstoInicio}"></i>Lo previsto al empezar el periodo</span>`:""}
      ${e.tieneFuturo?`<span><i class="discontinua" style="border-color:${Be.prevision}"></i>Previsión desde el último saldo real</span>`:""}
      ${e.minimo?'<span><i class="anillo"></i>Saldo mínimo previsto</span>':""}
    </figcaption>
  </figure>`}function Sr(e){return`<div class="tabla-ancha"><table class="puente"><tbody>${e.map(a=>a.saldo?`<tr class="saldo"><th scope="row">${de(a.concepto)}</th><td class="num">${pe(a.importe)}</td></tr>`:`<tr><th scope="row">${de(a.concepto)}${a.nota?`<span class="nota">${de(a.nota)}</span>`:""}</th><td class="num ${et(a.importe)}">${Oe(a.importe)}</td></tr>`).join("")}</tbody></table></div>`}function Cr(e){const t={real:"Real","en-curso":"Real + previsto",previsto:"Previsto"},a=e.some(s=>s.tipo!=="previsto"),o=e.map(s=>`<tr class="${s.tipo}">
      <th scope="row">${de(Ir(s.mes))}<span class="nota">${t[s.tipo]}${s.tipo!=="previsto"&&!s.conSaldoReal?" · sin saldo anotado":""}${s.reserva>0?` · gastos con ${pe(s.reserva)} de reserva para imprevistos`:""}</span></th>
      <td class="num">${pe(s.saldoInicial)}</td>
      <td class="num pos">${pe(s.ingresos)}</td>
      <td class="num neg">${pe(s.gastos)}</td>
      <td class="num tenue">${Oe(s.otros)}</td>
      ${a?`<td class="num ${et(s.desviacion)}">${s.tipo==="previsto"?"—":Oe(s.desviacion)}</td>`:""}
      <td class="num fuerte">${pe(s.saldoFinal)}</td>
    </tr>`).join("");return`<div class="tabla-ancha"><table class="datos meses">
    <thead><tr>
      <th>Mes</th><th class="num">Saldo inicial</th><th class="num" title="Ingresos previstos, netos">Ingresos</th><th class="num" title="Gastos previstos">Gastos</th>
      <th class="num" title="Intereses y traspasos previstos: lo que mueve el saldo sin ser ingreso ni gasto">Otros</th>
      ${a?'<th class="num" title="Saldo real menos el saldo que daban las previsiones">Diferencia</th>':""}
      <th class="num">Saldo final</th>
    </tr></thead>
    <tbody>${o}</tbody>
  </table></div>
  <p class="pie-tabla">Ingresos y gastos son siempre los previstos. En cada fila, saldo inicial + ingresos − gastos + otros${a?" + diferencia":""} = saldo final. ${a?"En los meses pasados el saldo final es el real de tus cuentas, y la diferencia es lo que no explican las previsiones.":""} En los meses de previsión, el saldo final es el previsto.</p>`}function Mr(e){if(!e.tienePasado)return"";const t=e.previstoPasado.map(o=>`<tr><th scope="row">${de(o.nombre)}</th><td class="num ${et(o.importe)}">${Oe(o.importe)}</td></tr>`).join(""),a=e.saldoPrevistoCorte-e.saldoInicio;return`<section>
    <h2>2 · El pasado: saldo previsto frente a saldo real</h2>
    <p class="intro">Del ${de(we(e.desde))} al ${de(we(e.corte))}, el último saldo real que tienes anotado. Lo real es el saldo de tus cuentas; lo previsto, lo que tus estimaciones, nóminas y préstamos decían que pasaría con él. No se mira movimiento a movimiento: solo si el saldo cuadra.</p>
    <div class="cifras">
      <div><span>Debías tener</span><strong>${pe(e.saldoPrevistoCorte)}</strong><em>saldo al empezar + lo previsto</em></div>
      <div><span>Tienes</span><strong>${pe(e.saldoCorte)}</strong><em>saldo real · ${de(we(e.corte))}</em></div>
      <div class="${et(e.diferencia)}"><span>Diferencia</span><strong>${Oe(e.diferencia)}</strong><em>${e.diferencia>=0?"mejor de lo previsto":"peor de lo previsto"}</em></div>
    </div>
    ${t?`<h3>Lo que estaba previsto en ese tramo</h3>
    <div class="tabla-ancha"><table class="datos"><thead><tr><th>Grupo</th><th class="num">Previsto</th></tr></thead>
      <tbody>${t}</tbody>
      <tfoot><tr><th scope="row">Total previsto</th><td class="num ${et(a)}">${Oe(a)}</td></tr></tfoot>
    </table></div>
    <p class="pie-tabla">Solo previsto: el informe no reparte la diferencia entre grupos, porque se hace contra el saldo de las cuentas. Mira en la tabla mes a mes en qué meses aparece.</p>`:""}
  </section>`}function Er(e){const t=e.tienePasado,a=e.cuentas.map(i=>`<tr><th scope="row">${de(i.nombre)}</th>
      <td class="num">${pe(i.saldoInicio)}</td>
      ${t?`<td class="num">${pe(i.saldoPrevisto)}</td><td class="num">${pe(i.saldoReal)}</td><td class="num ${et(i.diferencia)}">${Oe(i.diferencia)}</td>`:""}
      <td class="num">${e.tieneFuturo?pe(i.saldoFinal):"—"}</td>
      <td>${i.ultimoDato?de(we(i.ultimoDato)):"ninguno"}</td></tr>`).join(""),o=e.cuentas.reduce((i,r)=>i+r.saldoPrevisto,0),s=e.cuentas.reduce((i,r)=>i+r.saldoFinal,0),n=t&&Math.abs(o-e.saldoPrevistoCorte)>=.01||Math.abs(s-e.saldoFinal)>=.01;return`<section>
    <h2>4 · Cuentas</h2>
    <div class="tabla-ancha"><table class="datos"><thead><tr><th>Cuenta</th><th class="num">Al empezar</th>
      ${t?`<th class="num">Previsto al ${de(we(e.corte))}</th><th class="num">Real al ${de(we(e.corte))}</th><th class="num">Diferencia</th>`:""}
      <th class="num">Al final (previsto)</th><th>Último saldo anotado</th></tr></thead>
      <tbody>${a}</tbody>
      <tfoot><tr><th scope="row">Total</th><td class="num">${pe(e.saldoInicio)}</td>
      ${t?`<td class="num">${pe(e.saldoPrevistoCorte)}</td><td class="num">${pe(e.saldoCorte)}</td><td class="num ${et(e.diferencia)}">${Oe(e.diferencia)}</td>`:""}
      <td class="num">${e.tieneFuturo?pe(e.saldoFinal):"—"}</td><td></td></tr></tfoot>
    </table></div>
    ${n?'<p class="pie-tabla">El total no es la suma de las filas porque hay previsiones sin cuenta asignada o de cuentas archivadas: cuentan en el total, no en ninguna fila.</p>':""}
  </section>`}function Ar(e){const t=`Informe · ${e.proyecto} · ${we(e.desde)} – ${we(e.hasta)}`,a=e.comprobaciones.map(n=>`<li class="${n.ok?"ok":"mal"}"><span aria-hidden="true">${n.ok?"✓":"✗"}</span> ${de(n.texto)}${n.ok?"":" <strong>No cuadra.</strong>"}</li>`).join(""),o=e.avisos.map(n=>`<li>${de(n)}</li>`).join(""),s=e.tieneFuturo?`<div><span>Previsto al final</span><strong>${pe(e.saldoFinal)}</strong><em>${de(we(e.hasta))}${e.reservaImprevistos>0?` · apartados ${pe(e.reservaImprevistos)} para imprevistos`:""}</em></div>

       ${e.minimo?`<div class="${e.minimo.saldo<0?"neg":""}"><span>Saldo mínimo previsto</span><strong>${pe(e.minimo.saldo)}</strong><em>${de(we(e.minimo.fecha))}</em></div>`:""}`:"";return`<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${de(t)}</title>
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
  figcaption i.anillo { width: 10px; height: 10px; border: 2px solid ${Be.hoy}; border-radius: 50%; }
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
    <h1>Informe financiero · ${de(e.proyecto)}</h1>
    <p>Del ${de(we(e.desde))} al ${de(we(e.hasta))} · ${e.tienePasado&&e.tieneFuturo?`saldo real hasta el ${de(we(e.corte))}, previsión desde entonces`:e.tieneFuturo?"todo el periodo es previsión":"todo el periodo tiene saldo real"} · generado el ${de(we(e.generadoEl))}</p>
  </header>

  <section>
    <h2 style="border-top:0;margin-top:0">1 · Resumen: del saldo inicial al final</h2>
    <div class="cifras">
      <div><span>Saldo al empezar</span><strong>${pe(e.saldoInicio)}</strong><em>real</em></div>
      ${e.tienePasado?`<div><span>Último saldo real</span><strong>${pe(e.saldoCorte)}</strong><em>${de(we(e.corte))}</em></div><div class="${et(e.diferencia)}"><span>Frente a lo previsto</span><strong>${Oe(e.diferencia)}</strong><em>${e.diferencia>=0?"mejor":"peor"} de lo previsto</em></div>`:""}
      ${s}
    </div>
    ${wr(e)}
    <h3>El puente de saldo</h3>
    <p class="intro">Cada línea suma a la anterior. Lo real es el saldo de tus cuentas; lo previsto, tus estimaciones, nóminas y préstamos. El último saldo real anotado cierra el pasado y abre la previsión.</p>
    ${Sr(e.puente)}
  </section>

  ${Mr(e)}

  <section>
    <h2>3 · Mes a mes</h2>
    ${Cr(e.meses)}
  </section>

  ${Er(e)}

  <section>
    <h2>5 · Comprobaciones</h2>
    <ul class="comprobaciones">${a}</ul>
    ${o?`<h3>A tener en cuenta</h3><ul class="avisos">${o}</ul>`:""}
  </section>

  <footer>Generado con FinanceApp. Las cifras previstas son estimaciones: dependen de los gastos, nóminas y préstamos que tengas dados de alta.${e.imprevistos&&e.imprevistos.meses>0&&e.tieneFuturo?` ${e.contarImprevistos?`La previsión aparta para imprevistos la media de lo marcado como imprevisto en ${e.imprevistos.meses} meses (${pe(e.imprevistos.mediaMensual)}/mes).`:`«Contar imprevistos» está apagado: la previsión no aparta nada para imprevistos (la media de lo marcado es ${pe(e.imprevistos.mediaMensual)}/mes).`}`:""}</footer>
</main>
</body>
</html>`}const Pr=[6,12,24],Qa=12;function Ts(e,t){const a=K(e),o=new Date(a.getFullYear(),a.getMonth()+t,1),s=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();return o.setDate(Math.min(a.getDate(),s)),ie(o)}function qr(e){return Pr.includes(Number(e))?Number(e):Qa}function _s(e,t){const a=qr(t);return{desde:Ts(e,-a),hasta:Ts(e,a)}}function Fr(e,t){if(e.periodoModo==="especifico")return e;const{desde:a,hasta:o}=_s(t,e.periodoMeses??Qa);return e.dashboardStart===a&&e.dashboardEnd===o?e:{...e,dashboardStart:a,dashboardEnd:o}}function Dr(e,t,a){if(t.periodoModo!==e.periodoModo||t.periodoModo==="especifico"||!(t.dashboardStart!==e.dashboardStart||t.dashboardEnd!==e.dashboardEnd))return t;const{desde:s,hasta:n}=_s(a,t.periodoMeses??Qa);return t.dashboardStart===s&&t.dashboardEnd===n?t:{...t,periodoModo:"especifico"}}function Tr(e,t,a){const o=e||[];if(!o.length)return t;const s=o.find(i=>i.año===a);if(s)return s.tramos;const n=o.filter(i=>i.año<a).sort((i,r)=>r.año-i.año);return n.length?n[0].tramos:t}function ht(e,t){return a=>Tr(e,t,a)}const st=11,zs=[[0,19],[12450,24],[20200,30],[35200,37],[6e4,45],[3e5,47]],js=[[0,19],[6e3,21],[5e4,23],[2e5,27],[3e5,28]];function Xa(e){return{_id:"default",nombre:"Default",descripcion:"Cuenta principal",saldo:0,saldoInicial:0,fechaInicialSaldo:e,historicoSaldos:[],interes:0,periodoCobro:"mensual",activo:!0,simulacion:!1,esCuentaPrincipal:!0,modeloFondo:"cuenta",aportaciones:[],planAportaciones:[]}}const Rs="default";function Ns(){return{_id:Rs,nombre:"Yo",esPorDefecto:!0,activo:!0}}function Za(e,t){return{dashboardStart:e,dashboardEnd:t,fechaReferencia:e,colchonMeses:6,colchonTipo:"meses",colchonFijo:0,colchonPuntos:[],showColchon:!0,margenesSeguridad:[],usarInflacion:!1,tramos_irpf:zs,tramosGananciasCapital:js,showExecSummary:!0,showCriticos:!0,showHistorico:!0,histCuenta:"",analisisCollapsed:!1,activeTagsFilter:[],cierreOmitidos:[],tagCategorias:[],tagGrupos:[],saludUmbralAhorroVerde:20,saludUmbralAhorroAmarillo:10,saludUmbralDTIVerde:30,saludUmbralDTIAmarillo:40,saludRegla:[50,30,20],saludExcluirHipoteca:!1,saludTagHipoteca:"hipoteca",storageMode:"local",autoSave:!1,autoSaveInterval:15,autoLogoutMinutos:0,onboardingDone:!1,features:{}}}function eo(e,t){return{loans:[],expenses:[],accounts:[Xa(e)],nominas:[],transacciones:[],puntosControl:[],inflacion:[],tramosIRPFHistorico:[],tramosGananciasCapitalHistorico:[],personas:[Ns()],config:Za(e,t)}}const je=e=>Array.isArray(e)?e:[],_r=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:{};function Bt(e){if(Array.isArray(e.escenarioIds))return e;const t=e.escenarioId?[e.escenarioId]:[],{escenarioId:a,...o}=e;return{...o,escenarioIds:t}}function Ls(e){if(!e||typeof e!="string")return"";if(e.startsWith("dia:")||e.startsWith("nthweekday:"))return e;if(e==="ultimo")return"dia:ultimo";if(e==="primer-lunes")return"nthweekday:1:1";const t=parseInt(e);return isNaN(t)?"":`dia:${t}`}function to(e){const{varianza:t,inflacion:a,...o}=e;return o}function zr(e,t){const{hoyISO:a,finISO:o}=t,s={...e},n=_r(e.config),r={...Za(a,o)};for(const[u,d]of Object.entries(n))d!=null&&(r[u]=d);delete r.saldoInicial,delete r.saldoInicialFecha,delete r.inflacionGlobal,delete r.showMC,delete r.mcIteraciones,(!Array.isArray(r.tramos_irpf)||r.tramos_irpf.length===0)&&(r.tramos_irpf=zs),(!Array.isArray(r.tramosGananciasCapital)||r.tramosGananciasCapital.length===0)&&(r.tramosGananciasCapital=js),(!Array.isArray(r.saludRegla)||r.saludRegla.length!==3)&&(r.saludRegla=[50,30,20]),(typeof r.features!="object"||r.features===null||Array.isArray(r.features))&&(r.features={}),s.config=r;let c=je(e.accounts).map(u=>{const d={saldoInicial:0,fechaInicialSaldo:a,historicoSaldos:[],interes:0,periodoCobro:"mensual",activo:!0,simulacion:!1,esCuentaPrincipal:!1,aportaciones:[],planAportaciones:[],bloqueoMeses:120,impuestoRetirada:0,grupoNomina:"",...u};return d.modeloFondo||(d.modeloFondo=d.esFondoPension?"pension":"cuenta"),delete d.esFondoPension,Array.isArray(d.historicoSaldos)||(d.historicoSaldos=[]),Bt(d)});c.length===0&&(c=[Xa(a)]);const l=c.filter(u=>u.esCuentaPrincipal);if(l.length===0){const u=c.find(d=>d._id==="default")||c[0];c=c.map(d=>({...d,esCuentaPrincipal:d._id===u._id}))}else if(l.length>1){let u=!1;c=c.map(d=>d.esCuentaPrincipal?u?{...d,esCuentaPrincipal:!1}:(u=!0,d):d)}return s.accounts=c,s.expenses=je(e.expenses).map(u=>{const d={basico:!1,activo:!0,tags:[],historialPrecios:[],...u};return Array.isArray(d.tags)||(d.tags=[]),Array.isArray(d.historialPrecios)||(d.historialPrecios=[]),d.diaPago=Ls(d.diaPago),to(Bt(d))}),s.loans=je(e.loans).map(u=>{const d={tipoTasa:"fijo",mostrarFechaFinEnDashboard:!0,basico:!0,tags:[],activo:!0,amortizaciones:[],...u};return Array.isArray(d.tags)||(d.tags=[]),d.diaPago=Ls(d.diaPago),d.amortizaciones=je(d.amortizaciones).map(p=>Bt(p)),to(Bt(d))}),s.nominas=je(e.nominas).map(u=>{const d={activo:!0,nPagas:12,irpfModo:"auto",irpfPct:0,bruto:0,representacion:"detallado",tags:[],fechaFin:null,cuenta:"default",grupoNomina:"",mesActualizacionIPC:null,retribucionFlexible:[],...u};return Array.isArray(d.tags)||(d.tags=[]),Array.isArray(d.retribucionFlexible)||(d.retribucionFlexible=[]),to(Bt(d))}),s.goals=je(e.goals).map((u,d)=>{const p=Array.isArray(u.cuentaIds)?u.cuentaIds:u.cuentaId?[u.cuentaId]:[],{cuentaId:v,...g}=u;return{prioridad:d+1,completado:!1,usarColchon:!0,targetAmount:0,...g,cuentaIds:p}}),s.inflacion=je(e.inflacion),s.tramosIRPFHistorico=je(e.tramosIRPFHistorico),s.tramosGananciasCapitalHistorico=je(e.tramosGananciasCapitalHistorico),s.escenarios=je(e.escenarios).map(({inversiones:u,...d})=>d),s}const yt=e=>Array.isArray(e)?e:[];let ao=0;function jr(e){return ao+=1,`${e}_${ao.toString(36)}`}const Rr=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e),Nr=e=>typeof e=="number"&&Number.isFinite(e);function Lr(e,t){const a={...e};ao=0;const o=yt(e.transacciones),s=yt(e.puntosControl),n=[...s],i=new Set(s.map(l=>`${l.cuentaId}|${l.fecha}`)),r=(l,u,d,p)=>{if(!Rr(u)||!Nr(d))return;const v=`${l}|${u}`;i.has(v)||(i.add(v),n.push({_id:jr("pc"),fecha:u,cuentaId:l,saldoCts:Pe(d),...typeof p=="string"&&p?{nota:p}:{}}))};for(const l of yt(e.accounts)){const u=typeof l._id=="string"?l._id:null;if(u)for(const d of yt(l.historicoSaldos))r(u,d.fecha,d.saldo,d.nota)}const c=yt(e.history);if(c.length>0){const l=yt(e.accounts),u=l.find(p=>p.esCuentaPrincipal)||l.find(p=>p.activo)||l[0],d=typeof(u==null?void 0:u._id)=="string"?u._id:"default";for(const p of c){const v=typeof p.cuenta=="string"?p.cuenta:typeof p.cuentaId=="string"?p.cuentaId:d;r(v,p.fecha,p.saldo,p.nota)}}return delete a.history,a.transacciones=o,a.puntosControl=n.sort((l,u)=>String(l.fecha).localeCompare(String(u.fecha))),a}const oo=e=>Array.isArray(e)?e:[],kr=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e),Or=e=>typeof e=="number"&&Number.isFinite(e)&&e>0;let so=0;function Br(){return so+=1,`tx_hp_${so.toString(36)}`}function Hr(e,t){const a={...e};so=0;const o=[...oo(e.transacciones)],s=new Set(o.map(i=>`${i.estimacionId}|${i.fecha}|${i.importeCts}`)),n=oo(e.expenses).map(i=>{const r=oo(i.historialPrecios),c=typeof i._id=="string"?i._id:null,l=typeof i.cuenta=="string"&&i.cuenta?i.cuenta:"default",u=i.tipo==="ingreso"?"ingreso":"gasto",d=Array.isArray(i.tags)?i.tags.filter(g=>typeof g=="string"):[];if(c)for(const g of r){if(!g||!kr(g.fecha)||!Or(g.cuantia))continue;const b=u==="ingreso"?Pe(g.cuantia):-Pe(g.cuantia),y=`${c}|${g.fecha}|${b}`;s.has(y)||(s.add(y),o.push({_id:Br(),fecha:g.fecha,cuentaId:l,importeCts:b,concepto:typeof i.concepto=="string"?i.concepto:"Movimiento",tags:d,estimacionId:c,tipo:u,origen:"importado",nota:typeof g.nota=="string"&&g.nota?g.nota:"Importado del historial de precios"}))}const{historialPrecios:p,...v}=i;return v});return a.expenses=n,a.transacciones=o.sort((i,r)=>String(i.fecha).localeCompare(String(r.fecha))),a}const ks=e=>Array.isArray(e)?e:[],tt=(e,t="")=>typeof e=="string"&&e.trim()?e:t,$t=(e,t=0)=>typeof e=="number"&&Number.isFinite(e)?e:t,Gr=e=>typeof e=="string"&&/^\d{4}-\d{2}/.test(e)?e.slice(0,7):null;function Vr(e,t){var u;const a={...e};if(Array.isArray(a.planes))return a;const o=ks(a.goals),s=ks(a.accounts),n=s.map(d=>{const p=$t(d.bloqueoMeses,0);return{_id:`veh_${tt(d._id,"x")}`,nombre:tt(d.nombre,"Cuenta"),rentabilidadRealAnual:$t(d.interes,0)/100,liquidez:d.modeloFondo==="pension"?"BLOQUEADA_HASTA_JUBILACION":p>0?"MEDIA":"INMEDIATA",fiscalidadRetirada:$t(d.impuestoRetirada,0)/100,topeAportacionAnual:d.modeloFondo==="pension"?Pe(1500):null,riesgo:d.modeloFondo==="pension"?"MEDIO":"NULO",cuentaId:tt(d._id,""),prestamoId:null,esDeuda:!1,revisarRentabilidad:$t(d.interes,0)>0}}),i=new Map(s.map((d,p)=>[tt(d._id,""),n[p]._id])),r=((u=n[0])==null?void 0:u._id)??"",c=o.map((d,p)=>{const v=Array.isArray(d.cuentaIds)?d.cuentaIds.map(b=>tt(b,"")):[],g=Gr(d.targetDate);return{_id:tt(d._id,`obj_mig_${p}`),nombre:tt(d.nombre,`Objetivo ${p+1}`),tipo:"AHORRO_OBJETIVO",importeObjetivo:Pe($t(d.targetAmount,0)),fechaLimite:g,prioridad:$t(d.prioridad,p+1),modoAsignacion:g?"CUOTA_POR_FECHA":"ABSORBE_TODO",vehiculoId:i.get(v[0])??r,saldoActual:0,estado:d.completado===!0?"COMPLETADO":"PENDIENTE",notas:tt(d.notas,"")}}),l={_id:"plan_base",nombre:"Plan base",fechaInicio:t.hoyISO.slice(0,7),horizonteMeses:480,pctDisfrute:0,notas:o.length>0?"Creado al migrar los objetivos de ahorro anteriores. Revisa los saldos de partida y las rentabilidades reales.":"",activo:!0,perfil:{netoMensual:0,gastosFijosMensuales:0,manual:!1},vehiculos:n,objetivos:c,eventos:[],creadoEn:t.hoyISO};return a.planes=[l],a}function Ur(e,t){const a={...e},o=Array.isArray(a.personas)?a.personas:[];return o.some(s=>(s==null?void 0:s._id)===Rs)||(a.personas=[Ns(),...o]),a}const Ht=e=>Array.isArray(e)?e:[];function fa(e){const{escenarioIds:t,...a}=e;return Array.isArray(a.amortizaciones)&&(a.amortizaciones=a.amortizaciones.map(o=>{const{escenarioIds:s,...n}=o;return n})),a}function Yr(e){return e._id!=="plan_base"?!0:Array.isArray(e.objetivos)&&e.objetivos.length>0}function Wr(e,t){const a={...e};if(a.escenarios===void 0&&a.planes===void 0&&a.goals===void 0)return a;if(a.loans=Ht(a.loans).map(fa),a.expenses=Ht(a.expenses).map(fa),a.nominas=Ht(a.nominas).map(fa),a.accounts=Ht(a.accounts).map(fa),delete a.escenarios,a.config&&typeof a.config=="object"){const{escenarioActivo:s,...n}=a.config;a.config=n}delete a.goals;const o=Ht(a.planes).filter(Yr);return o.length>0&&(console.warn(`[migración 010] Se archivan ${o.length} plan(es) del planificador retirado en _migracion010_planesArchivados.`),a._migracion010_planesArchivados=o),delete a.planes,a}const Os="supuesto-archivado",xt=e=>Array.isArray(e)?e:[],Bs=e=>Array.isArray(e.escenarioIds)&&e.escenarioIds.length>0;function Jr(e){return e._id!=="plan_base"?!0:Array.isArray(e.objetivos)&&e.objetivos.length>0}function Kr(e,t){const a={...e};let o=0;const s=[],n=c=>{const{escenarioIds:l,...u}=c;if(!Bs(c))return u;o+=1;const d=Array.isArray(u.tags)?u.tags:[];return{...u,activo:!1,tags:d.includes(Os)?d:[...d,Os]}};a.expenses=xt(a.expenses).map(n),a.nominas=xt(a.nominas).map(n),a.accounts=xt(a.accounts).map(c=>{if(c._id==="default"||c.esCuentaPrincipal){const{escenarioIds:l,...u}=c;return u}return n(c)}),a.loans=xt(a.loans).map(c=>{const l=n(c);if(Array.isArray(l.amortizaciones)){const u=[];for(const d of l.amortizaciones){const{escenarioIds:p,...v}=d;Bs(d)?s.push({...v,loanId:String(c._id??""),loanNombre:c.nombre}):u.push(v)}l.amortizaciones=u}return l});const i=[...xt(a._migracion010_planesArchivados),...xt(a.planes).filter(Jr)];delete a._migracion010_planesArchivados,delete a.planes,delete a.goals,delete a.escenarios;const r=a.config&&typeof a.config=="object"?{...a.config}:{};if(delete r.escenarioActivo,i.length>0||s.length>0||o>0){const c=r.archivoMigracion011??{},l={planes:[...c.planes??[],...i],amortizaciones:[...c.amortizaciones??[],...s],desactivados:(c.desactivados??0)+o};r.archivoMigracion011=l}return(a.config!==void 0||r.archivoMigracion011)&&(a.config=r),a}const Qr=[{version:5,describe:"Formaliza el esquema; limpia restos de features eliminadas; añade config.features",migrate:zr},{version:6,describe:"Contabilidad real: crea transacciones y puntosControl (importa historicoSaldos y la clave history)",migrate:Lr},{version:7,describe:"Retira historialPrecios: cada entrada pasa a ser una transacción real enlazada a su estimación",migrate:Hr},{version:8,describe:"Gestor de objetivos: absorbe `goals` dentro de un Plan, con un vehículo por cuenta",migrate:Vr},{version:9,describe:"Personas: siembra la persona por defecto («Yo») donde ya caía todo implícitamente",migrate:Ur},{version:10,describe:"Simplificación: retira escenarios/supuestos, objetivos de ahorro antiguos y el planificador financiero",migrate:Wr},{version:11,describe:"Termina la 010: desactiva lo que solo existía en un supuesto, archiva planes y retira las claves huérfanas",migrate:Kr}],Hs=["history","escenarios","planes","goals"],Xr=["escenarios","planes","goals"];function Gs(e,t,a){let o=e;const s=[];for(const n of[...Qr].sort((i,r)=>i.version-r.version))(t??0)>=n.version||(o=n.migrate(o,a),s.push(n.version));return{state:o,applied:s}}const De="state_",Gt="state__schemaVersion",It="financeapp_",no="state__modificadoEn",Vs="financeapp:sin-espacio";function Zr(){try{typeof window<"u"&&window.dispatchEvent(new CustomEvent(Vs))}catch{}}function Us(e=localStorage,t=It){const a=o=>`${t}${o}`;return{get(o){try{const s=e.getItem(a(o));return s===null?null:JSON.parse(s)}catch{return null}},set(o,s){try{e.setItem(a(o),JSON.stringify(s)),o!==no&&e.setItem(a(no),JSON.stringify(Date.now()))}catch(n){console.error("No se pudo guardar en localStorage:",o,n),Zr()}},remove(o){try{e.removeItem(a(o))}catch{}},keys(){const o=[];for(let s=0;s<e.length;s++){const n=e.key(s);n!=null&&n.startsWith(t)&&o.push(n.slice(t.length))}return o}}}function ec(e=localStorage,t=It){const a=[];for(let s=0;s<e.length;s++){const n=e.key(s);n!=null&&n.startsWith(De)&&!n.startsWith(t)&&a.push(n)}const o=[];for(const s of a)try{const n=e.getItem(s);n!==null&&e.getItem(`${t}${s}`)===null&&(e.setItem(`${t}${s}`,n),o.push(s)),e.removeItem(s)}catch{}return o}function tc({ventanaMs:e=15e3,ahora:t=()=>Date.now()}={}){let a=null;function o(){return a?t()-a.cuando>e?(a=null,null):a:null}return{registrar(s){a={...s,cuando:t()}},pendiente:o,tomar(){const s=o();return a=null,s},limpiar(){a=null}}}const ac={expenses:{articulo:"El",que:"gasto"},accounts:{articulo:"La",que:"cuenta"},loans:{articulo:"El",que:"préstamo"},nominas:{articulo:"La",que:"nómina"},inflacion:{articulo:"El",que:"periodo de inflación"},transacciones:{articulo:"El",que:"movimiento"},puntosControl:{articulo:"El",que:"punto de control"}};function oc(e,t){const a=ac[e]??{articulo:"El",que:"elemento"},o=t.concepto??t.nombre??t.titulo??(t.year!==void 0?String(t.year):null);return o?`${a.articulo} ${a.que} «${String(o)}»`:`${a.articulo} ${a.que}`}function sc(e){return ie(new Date(e.getFullYear()+1,e.getMonth(),e.getDate()))}function nc({adapter:e,hoy:t}){const a=t??new Date,o=ie(a),s=()=>t?o:ne(),n=sc(a);let i=eo(o,n);const r=new Set;let c=[];const l=tc();function u(q){for(const j of r)j(q)}function d(q){e.set(`${De}${q}`,i[q])}function p(){const q={};for(const k of Object.keys(i)){const O=e.get(`${De}${k}`);O!==null&&(q[k]=O)}for(const k of Hs){const O=e.get(`${De}${k}`);O!==null&&(q[k]=O)}const j=e.get(Gt),{state:L,applied:z}=Gs(q,j,{hoyISO:o,finISO:n});if(i=v(L),g(),z.length>0){for(const k of Object.keys(i))d(k);e.set(Gt,st);for(const k of Xr)e.remove(`${De}${k}`)}return c=z,{applied:z}}function v(q){const j=eo(o,n),L={...j,...q};for(const k of Object.keys(j))k!=="config"&&(Array.isArray(L[k])||(L[k]=j[k]));const z=q.config&&typeof q.config=="object"?q.config:{};return L.config={...Za(o,n),...z},L}function g(){if(!Array.isArray(i.accounts)||i.accounts.length===0){i.accounts=[Xa(o)],d("accounts");return}const q=i.accounts.filter(j=>j.esCuentaPrincipal);if(q.length===0)i.accounts=i.accounts.map((j,L)=>L===0?{...j,esCuentaPrincipal:!0}:j),d("accounts");else if(q.length>1){let j=!1;i.accounts=i.accounts.map(L=>L.esCuentaPrincipal?j?{...L,esCuentaPrincipal:!1}:(j=!0,L):L),d("accounts")}}let b=null;function y(){const q=s();if(b&&b.origen===i.config&&b.dia===q)return b.config;const j=Fr(i.config,q);return b={origen:i.config,dia:q,config:j},j}function f(q){return q==="config"?y():i[q]}function h(q,j){i[q]=q==="config"?Dr(y(),j,s()):j,d(q),u(q)}function w(q){h("config",{...y(),...q})}function S(q){return r.add(q),()=>r.delete(q)}function I(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function C(q,j){const L=[...i[q]],z={...j,_id:I()};return L.push(z),h(q,L),z}function F(q,j,L){const z=i[q].map(k=>k._id===j?{...k,...L}:k);h(q,z)}function A(q,j){const L=i[q],z=L.findIndex(k=>k._id===j);z<0||(l.registrar({col:q,item:L[z],indice:z}),h(q,L.filter((k,O)=>O!==z)))}function T(){const q=l.tomar();if(!q)return null;const j=[...i[q.col]];return j.splice(Math.min(q.indice,j.length),0,q.item),h(q.col,j),q}function R(){return l.pendiente()}function _(){const q=i.accounts||[],j=q.find(L=>L.esCuentaPrincipal&&L.activo)||q.find(L=>L.activo);return j?j._id:"default"}function x(q){var j;return((j=i.accounts.find(L=>L._id===q))==null?void 0:j.nombre)??q}function $(){return ht(i.tramosIRPFHistorico,i.config.tramos_irpf)}function E(){return ht(i.tramosGananciasCapitalHistorico,i.config.tramosGananciasCapital)}function M(){return structuredClone(i)}function P(q,j=null){const{state:L,applied:z}=Gs(q,j,{hoyISO:o,finISO:n});i=v(L),g();for(const k of Object.keys(i))d(k);e.set(Gt,st);for(const k of Object.keys(i))u(k);return{applied:z}}return{load:p,get:f,set:h,patchConfig:w,subscribe:S,addItem:C,updateItem:F,removeItem:A,deshacerBorrado:T,borradoPendiente:R,getPrincipalAccountId:_,accountName:x,resolverTramosIRPF:$,resolverTramosGanancias:E,snapshot:M,replaceAll:P,get schemaVersion(){return st},get migrationsApplied(){return[...c]},get today(){return o||ne()}}}function ic(){let e=0,t=null;const a=new Set;function o(s){e+=1,t=s;for(const n of a)try{n(e,s)}catch(i){console.error("[cambios] un suscriptor ha fallado:",i)}return e}return{revision:()=>e,ultimoOrigen:()=>t,marcar:o,suscribir(s){return a.add(s),()=>a.delete(s)},crearMarca(s){let n=e;return{nombre:s,pendiente:()=>e>n,alDia:i=>{n=Math.max(n,i??e)},vista:()=>n}}}}const nt=Object.keys(eo("1970-01-01","1970-01-01"));function Ys(e){const t={};for(const a of nt){const o=e.get(`${De}${a}`);o!=null&&(t[a]=o)}return t}function rc(e,t){const a=[];for(const o of nt){const s=t[o];s!=null&&(e(`${De}${o}`,s),a.push(o))}return a}function cc(e){return nt.filter(t=>e[t]===void 0||e[t]===null)}function lc(e){var i;const t=r=>{const c=e[r];return Array.isArray(c)?c:[]};if(!nt.filter(r=>r!=="config"&&r!=="accounts"&&r!=="personas").every(r=>t(r).length===0))return!1;const o=t("personas");return o.length===0||o.length===1&&((i=o[0])==null?void 0:i._id)==="default"?t("accounts").every(r=>r._id==="default"&&!(typeof r.saldoInicial=="number"&&r.saldoInicial!==0)&&!(Array.isArray(r.historicoSaldos)&&r.historicoSaldos.length>0)):!1}const Ws="_schemaVersion";function dc(e,t){const a=e[Ws];if(typeof a=="number"&&Number.isFinite(a))return Math.min(a,t);const o=r=>Array.isArray(e[r])?e[r]:[],s=e.config&&typeof e.config=="object"?e.config:null;if(s&&s.features===void 0)return 4;if(e.transacciones===void 0&&e.expenses!==void 0)return 5;if(o("expenses").some(r=>Array.isArray(r.historialPrecios)&&r.historialPrecios.length>0))return 6;if(e.personas===void 0&&e.expenses!==void 0)return 8;const n=r=>r.some(c=>Array.isArray(c.escenarioIds)&&c.escenarioIds.length>0);return e.escenarios!==void 0||e.planes!==void 0||e.goals!==void 0||n(o("expenses"))||n(o("loans"))||n(o("nominas"))||n(o("accounts"))||o("loans").some(r=>n(Array.isArray(r.amortizaciones)?r.amortizaciones:[]))?Math.min(10,t):t}const Js=`${It}meta_proyectos`,Ks=`${It}meta_proyectoActivo`,it="default",uc="Mis finanzas";function io(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function wt(e){return e===it?It:`${It}p_${e}_`}function Qs(){return[...nt.map(e=>`${De}${e}`),Gt,no]}function pc(e=localStorage){function t(){try{const d=e.getItem(Js);if(!d)return[];const p=JSON.parse(d);return Array.isArray(p)?p:[]}catch{return[]}}function a(d){e.setItem(Js,JSON.stringify(d))}function o(){const d=t();if(d.some(g=>g._id===it))return d;const p=Date.now(),v=[{_id:it,nombre:uc,creadoEn:p,actualizadoEn:p},...d];return a(v),v}function s(){try{const d=e.getItem(Ks);if(!d)return it;const p=JSON.parse(d);return typeof p=="string"&&p?p:it}catch{return it}}function n(d){e.setItem(Ks,JSON.stringify(d))}function i(d){const p=d.trim()||"Proyecto sin nombre",v=Date.now(),g={_id:io(),nombre:p,creadoEn:v,actualizadoEn:v};return a([...o(),g]),g}function r(d,p){const v=p.trim();v&&a(o().map(g=>g._id===d?{...g,nombre:v,actualizadoEn:Date.now()}:g))}function c(d,p){const v=o().find(f=>f._id===d);if(!v)throw new Error("Proyecto no encontrado.");const g=wt(d),b={_id:io(),nombre:(p==null?void 0:p.trim())||`${v.nombre} (copia)`,creadoEn:Date.now(),actualizadoEn:Date.now()},y=wt(b._id);for(const f of Qs()){const h=e.getItem(`${g}${f}`);h!==null&&e.setItem(`${y}${f}`,h)}return a([...o(),b]),b}function l(d){if(d===it)throw new Error("No se puede eliminar el proyecto original.");if(d===s())throw new Error("No se puede eliminar el proyecto activo. Cambia a otro primero.");const p=o();if(!p.some(g=>g._id===d))return;const v=wt(d);for(const g of Qs())e.removeItem(`${v}${g}`);a(p.filter(g=>g._id!==d))}function u(d){const p=new Map(o().map(g=>[g._id,g]));for(const g of d){if(!g||typeof g._id!="string")continue;const b=p.get(g._id);(!b||(g.actualizadoEn??0)>b.actualizadoEn)&&p.set(g._id,g)}const v=[...p.values()];return a(v),v}return{listar:o,activo:s,establecerActivo:n,crear:i,renombrar:r,duplicar:c,eliminar:l,fusionarRemotos:u}}function mc(e,t,a){const o=Us(e,wt(t)),s={};for(const n of a){const i=o.get(`${De}${n}`);s[n]=Array.isArray(i)?i:[]}return s}function fc(e){const t=new Map;for(const s of Object.values(e))for(const n of s){const i=n==null?void 0:n._id;typeof i=="string"&&!t.has(i)&&t.set(i,io())}function a(s){if(typeof s=="string")return t.get(s)??s;if(Array.isArray(s))return s.map(a);if(s&&typeof s=="object"){const n={};for(const[i,r]of Object.entries(s))n[i]=a(r);return n}return s}const o={};for(const[s,n]of Object.entries(e))o[s]=n.map(a);return o}const Me={nucleo:"Esenciales",dinero:"Mi dinero",planificacion:"Planificación",analisis:"Análisis del dashboard",datos:"Datos y sincronización"},at=[{id:"dashboard",nombre:"Dashboard",descripcion:"Saldo actual, extracto proyectado y evolución. No se puede desactivar.",grupo:Me.nucleo,porDefecto:!0,nucleo:!0},{id:"expenses",nombre:"Gastos e ingresos",descripcion:"Estimaciones recurrentes y extraordinarias, transferencias entre cuentas y etiquetas.",grupo:Me.dinero,porDefecto:!0},{id:"loans",nombre:"Préstamos",descripcion:"Tablas de amortización, TAE y amortizaciones anticipadas.",grupo:Me.dinero,porDefecto:!0},{id:"nominas",nombre:"Nóminas",descripcion:"Salarios con IRPF por tramos, pagas extra y retribución flexible.",grupo:Me.dinero,porDefecto:!0},{id:"accounts",nombre:"Cuentas y contabilidad",descripcion:"Cuentas, fondos de inversión, planes de pensiones, puntos de control de saldo, registro de movimientos reales, importación de extractos y análisis de precisión de las estimaciones.",grupo:Me.dinero,porDefecto:!0},{id:"margenes",nombre:"Márgenes de seguridad",descripcion:"Umbrales mínimos de saldo por cuenta, con avisos al cruzarlos.",grupo:Me.planificacion,porDefecto:!1},{id:"resumen-ejecutivo",nombre:"Resumen ejecutivo",descripcion:"Titulares del periodo: ingresos, gastos, ahorro y saldo final estimado.",grupo:Me.analisis,porDefecto:!0},{id:"velas-saldo",nombre:"Velas del saldo",descripcion:"Apertura, cierre, máximo y mínimo del saldo por mes o por año.",grupo:Me.analisis,porDefecto:!0},{id:"graficos-etiquetas",nombre:"Gráficos por etiqueta",descripcion:"Reparto y media mensual del gasto por etiqueta, con grupos de etiquetas.",grupo:Me.analisis,porDefecto:!0},{id:"puntos-criticos",nombre:"Puntos críticos",descripcion:"Avisos de saldo negativo o por debajo del colchón en la proyección.",grupo:Me.analisis,porDefecto:!0},{id:"precision-estimaciones",nombre:"Precisión de estimaciones",descripcion:"Acierto de cada estimación frente al gasto real, con ajuste sugerido.",grupo:Me.analisis,porDefecto:!0,dependencias:["accounts","expenses"]},{id:"sync-nube",nombre:"Sincronización en la nube",descripcion:"Copia cifrada en Firebase o Dropbox, además del almacenamiento local.",grupo:Me.datos,porDefecto:!0},{id:"autoguardado",nombre:"Autoguardado",descripcion:"Sube una copia a la nube cada cierto intervalo automáticamente.",grupo:Me.datos,porDefecto:!1,dependencias:["sync-nube"]}],gc=new Map(at.map(e=>[e.id,e]));function Vt(e){return gc.get(e)}function Xs(e){return at.filter(t=>(t.dependencias||[]).includes(e))}function ro(){const e={};for(const t of at)e[t.id]=t.porDefecto;return e}function Zs(){const e=[],t=new Map;for(const a of at)t.has(a.grupo)||(t.set(a.grupo,[]),e.push(a.grupo)),t.get(a.grupo).push(a);return e.map(a=>({grupo:a,features:t.get(a)}))}function vc(e){function t(){return{...ro(),...e.get("config").features||{}}}function a(d){e.patchConfig({features:d})}function o(d,p=t(),v=new Set){const g=Vt(d);if(!g)return!1;if(g.nucleo)return!0;if(p[d]===!1)return!1;if(v.has(d))return!0;v.add(d);for(const b of g.dependencias||[])if(!o(b,p,v))return!1;return!0}function s(d,p=t()){const v=Vt(d);return v?(v.dependencias||[]).filter(g=>!o(g,p)):[]}function n(d,p){var w;const v=Vt(d);if(!v)return{cambiadas:[]};if(v.nucleo)return{cambiadas:[],motivo:"nucleo-inmutable"};const g=t(),b=new Map(at.map(S=>[S.id,o(S.id,g)])),y={...g,[d]:p};let f;if(p){const S=[...v.dependencias||[]];for(;S.length;){const I=S.pop();y[I]===!1&&(y[I]=!0,f="dependencias-activadas"),S.push(...((w=Vt(I))==null?void 0:w.dependencias)||[])}}else{const S=Xs(d).map(I=>I.id);for(;S.length;){const I=S.pop();y[I]!==!1&&(y[I]=!1,f="cascada-apagado"),S.push(...Xs(I).map(C=>C.id))}}return a(y),{cambiadas:at.filter(S=>o(S.id,y)!==b.get(S.id)).map(S=>S.id),motivo:f}}function i(){const d=t();return at.map(p=>{const v=s(p.id,d);return{...p,activa:o(p.id,d),...v.length>0&&d[p.id]!==!1?{bloqueadaPor:v}:{}}})}function r(){const d=t();return Zs().map(({grupo:p,features:v})=>({grupo:p,features:v.map(g=>{const b=s(g.id,d);return{...g,activa:o(g.id,d),...b.length>0&&d[g.id]!==!1?{bloqueadaPor:b}:{}}})}))}function c(){a(ro())}function l(d){return{_app:"financeapp",_tipo:"feature-profile",_v:1,...d?{nombre:d}:{},features:t()}}function u(d){const p=d,v=p&&typeof p=="object"&&p.features&&typeof p.features=="object"?p.features:null;if(!v)throw new Error('El perfil no tiene una sección "features" válida');const g=ro(),b=[],y=[];for(const[f,h]of Object.entries(v)){if(!Vt(f)){y.push(f);continue}if(typeof h!="boolean"){y.push(f);continue}g[f]=h,b.push(f)}return a(g),{aplicadas:b,ignoradas:y}}return{isEnabled:d=>o(d),setEnabled:n,estado:i,estadoPorGrupo:r,reset:c,exportProfile:l,importProfile:u,bloqueadaPor:d=>s(d)}}const Ut=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function St(e,t,a="ok"){if(e.notify)return e.notify(t,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(t,a);console.info("[FinanceApp]",t)}function bc(e){var s,n;const a=(((s=e.bloqueadaPor)==null?void 0:s.length)??0)>0?`<div style="font-size:11px;color:var(--yellow);margin-top:3px">Requiere: ${(n=e.bloqueadaPor)==null?void 0:n.map(Ut).join(", ")}</div>`:"",o=e.nucleo?'<span style="font-size:10px;color:var(--text3);border:1px solid var(--border2);border-radius:3px;padding:1px 5px;margin-left:6px">siempre activa</span>':"";return`
    <div style="display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-bottom:1px solid var(--border)">
      <label class="toggle" style="margin-top:2px">
        <input type="checkbox" data-feature-toggle="${Ut(e.id)}" ${e.activa?"checked":""} ${e.nucleo?"disabled":""}/>
        <span class="toggle-slider"></span>
      </label>
      <div style="flex:1;min-width:0">
        <div style="font-size:13px;color:var(--text);font-weight:500">${Ut(e.nombre)}${o}</div>
        <div style="font-size:12px;color:var(--text2);line-height:1.5;margin-top:2px">${Ut(e.descripcion)}</div>
        ${a}
      </div>
    </div>`}function hc(e){return`
    <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:16px">
      Activa solo lo que uses. Se guarda con tus datos, así que se mantiene entre
      sesiones y viaja en las copias de seguridad. Al desactivar algo se apaga
      también lo que dependa de ello.
    </div>
    <div style="max-height:min(58vh,520px);overflow-y:auto;padding-right:4px">${e.estadoPorGrupo().map(({grupo:o,features:s})=>`
      <div style="margin-bottom:18px">
        <div class="card-title" style="margin-bottom:6px">${Ut(o)}</div>
        ${s.map(bc).join("")}
      </div>`).join("")}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid var(--border2)">
      <button class="btn-secondary" data-feature-action="export">Guardar perfil</button>
      <button class="btn-secondary" data-feature-action="import">Cargar perfil</button>
      <button class="btn-secondary" data-feature-action="reset" style="margin-left:auto">Restablecer</button>
    </div>
    <input type="file" data-feature-file accept=".json" style="display:none"/>`}function yc(e){var s;const t=e.getElementById("modal-overlay"),a=e.getElementById("modal-content");if(t&&a)return{overlay:t,content:a,cerrar:()=>t.classList.add("hidden")};let o=e.getElementById("fa-features-overlay");return o||(o=e.createElement("div"),o.id="fa-features-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-feature-close>×</button><div id="fa-features-content"></div></div>',e.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-feature-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:e.getElementById("fa-features-content"),cerrar:()=>o==null?void 0:o.classList.add("hidden")}}function $c(e){const t=e.document??document,{flags:a}=e;function o(i){i.innerHTML=`<div class="modal-title">Funcionalidades</div>${hc(a)}`,s(i)}function s(i){var c,l,u;i.querySelectorAll("[data-feature-toggle]").forEach(d=>{d.addEventListener("change",()=>{var g;const p=d.dataset.featureToggle,v=a.setEnabled(p,d.checked);v.motivo==="dependencias-activadas"&&St(e,"Se han activado también las funcionalidades necesarias"),v.motivo==="cascada-apagado"&&St(e,"Se han desactivado las funcionalidades que dependían de esta","warn"),(g=e.onChange)==null||g.call(e,v.cambiadas),o(i)})});const r=i.querySelector("[data-feature-file]");(c=i.querySelector('[data-feature-action="export"]'))==null||c.addEventListener("click",()=>{const d=a.exportProfile(),p=new Blob([JSON.stringify(d,null,2)],{type:"application/json"}),v=URL.createObjectURL(p),g=t.createElement("a");g.href=v,g.download=`financeapp-funcionalidades-${ne()}.json`,g.click(),URL.revokeObjectURL(v),St(e,"Perfil de funcionalidades guardado")}),(l=i.querySelector('[data-feature-action="import"]'))==null||l.addEventListener("click",()=>r==null?void 0:r.click()),r==null||r.addEventListener("change",async()=>{var p,v;const d=(p=r.files)==null?void 0:p[0];if(d)try{const{aplicadas:g,ignoradas:b}=a.importProfile(JSON.parse(await d.text()));St(e,b.length>0?`Perfil cargado (${g.length} aplicadas, ${b.length} ignoradas por ser de otra versión)`:`Perfil cargado (${g.length} funcionalidades)`),(v=e.onChange)==null||v.call(e,g),o(i)}catch(g){St(e,"No se pudo cargar el perfil: "+g.message,"err")}finally{r.value=""}}),(u=i.querySelector('[data-feature-action="reset"]'))==null||u.addEventListener("click",()=>{var d;a.reset(),St(e,"Funcionalidades restablecidas"),(d=e.onChange)==null||d.call(e,[]),o(i)})}function n(){const i=yc(t);o(i.content),i.overlay.classList.remove("hidden")}return{open:n,renderInto:o}}const Re=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),xc={loans:"Préstamos",expenses:"Gastos e ingresos",accounts:"Cuentas",nominas:"Nóminas",transacciones:"Contabilidad",puntosControl:"Puntos de control",inflacion:"Inflación",tramosIRPFHistorico:"Tramos IRPF históricos",tramosGananciasCapitalHistorico:"Tramos de ganancias históricos",personas:"Personas"};function en(e){return xc[e]??e}function He(e,t,a="ok"){if(e.notify)return e.notify(t,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(t,a);console.info("[FinanceApp]",t)}function tn(e,t){if(e.confirmar)return e.confirmar(t);const a=globalThis.UI;return a!=null&&a.confirm?a.confirm(t):typeof confirm=="function"?confirm(t):!0}function Ic(e){if(e.recargarPagina)return e.recargarPagina();location.reload()}function wc(){var t,a,o,s;const e=globalThis;(a=(t=e.State)==null?void 0:t.load)==null||a.call(t),(s=(o=e.Router)==null?void 0:o.rerender)==null||s.call(o)}function Sc(e){var s;const t=e.getElementById("modal-overlay"),a=e.getElementById("modal-content");if(t&&a)return{overlay:t,content:a};let o=e.getElementById("fa-proyectos-overlay");return o||(o=e.createElement("div"),o.id="fa-proyectos-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-proyectos-close>×</button><div id="fa-proyectos-content"></div></div>',e.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-proyectos-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:e.getElementById("fa-proyectos-content")}}function Cc(e,t){const a=e._id===t,o=e._id==="default";return`
    <div class="dm-section" data-proyecto-fila="${Re(e._id)}" style="padding:12px 15px">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <div style="flex:1;min-width:0;font-weight:600;font-size:13px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          ${Re(e.nombre)}
        </div>
        ${a?'<span class="dm-badge dm-badge--local">Activo</span>':""}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
        ${a?"":`<button class="btn-primary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="cambiar" data-proyecto-id="${Re(e._id)}">Cambiar a este</button>`}
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="renombrar" data-proyecto-id="${Re(e._id)}">Renombrar</button>
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="duplicar" data-proyecto-id="${Re(e._id)}">Duplicar</button>
        ${o||a?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px;color:var(--red)" data-proyecto-accion="eliminar" data-proyecto-id="${Re(e._id)}">Eliminar</button>`}
      </div>
    </div>`}function Mc(e,t,a){const o=e.filter(i=>i._id!==t);if(o.length===0)return"";const s=o.map(i=>`<option value="${Re(i._id)}">${Re(i.nombre)}</option>`).join(""),n=a.map(i=>`
      <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text2);padding:4px 0">
        <input type="checkbox" data-proyecto-import-col="${Re(i)}"/> ${Re(en(i))}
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
    </div>`}function Ec(){return`
    <div class="dm-section">
      <div class="dm-section-head"><span class="dm-badge dm-badge--local">Nuevo proyecto</span></div>
      <div style="display:flex;gap:8px">
        <input type="text" id="proyecto-nuevo-nombre" class="auth-input" placeholder="Nombre del proyecto" style="flex:1"/>
        <button class="btn-primary dm-btn" style="width:auto;padding:8px 14px" id="proyecto-nuevo-btn">Crear</button>
      </div>
    </div>`}function Ac(e){const t=e.document??document,{proyectos:a}=e;function o(){const r=a.listar(),c=a.activo()._id;return`
      <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:14px">
        Cada proyecto es una instancia separada: sus propias cuentas, gastos,
        préstamos, todo. Cambiar de proyecto recarga la página.
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;max-height:min(46vh,420px);overflow-y:auto;padding-right:2px;margin-bottom:14px">
        ${r.map(l=>Cc(l,c)).join("")}
      </div>
      ${Ec()}
      ${Mc(r,c,a.colecciones)}`}function s(r){r.innerHTML=`<div class="modal-title">Proyectos</div>${o()}`,n(r)}function n(r){var c,l;r.querySelectorAll("[data-proyecto-accion]").forEach(u=>{u.addEventListener("click",()=>{const d=u.dataset.proyectoId,p=u.dataset.proyectoAccion,v=a.listar().find(g=>g._id===d);if(v){if(p==="cambiar"){if(!tn(e,`¿Cambiar a "${v.nombre}"? Se recargará la página.`))return;a.cambiarA(d),Ic(e);return}if(p==="renombrar"){const g=typeof prompt=="function"?prompt("Nuevo nombre",v.nombre):null;if(!g||!g.trim())return;a.renombrar(d,g.trim()),He(e,"Proyecto renombrado"),s(r);return}if(p==="duplicar"){const g=`${v.nombre} (copia)`,b=typeof prompt=="function"?prompt("Nombre de la copia",g):g;if(b===null)return;const y=a.duplicar(d,b.trim()||g);He(e,`"${y.nombre}" creado como copia de "${v.nombre}" ✓`),s(r);return}if(p==="eliminar"){if(!tn(e,`¿Eliminar "${v.nombre}"? Se borran todos sus datos y no se puede deshacer.`))return;try{a.eliminar(d),He(e,`"${v.nombre}" eliminado`),s(r)}catch(g){He(e,g.message,"err")}}}})}),(c=r.querySelector("#proyecto-nuevo-btn"))==null||c.addEventListener("click",()=>{const u=r.querySelector("#proyecto-nuevo-nombre"),d=u==null?void 0:u.value.trim();if(!d){He(e,"Ponle un nombre al proyecto","warn");return}const p=a.crear(d);He(e,`"${p.nombre}" creado ✓`),s(r)}),(l=r.querySelector("#proyecto-import-btn"))==null||l.addEventListener("click",()=>{var v;const u=(v=r.querySelector("#proyecto-import-origen"))==null?void 0:v.value;if(!u)return;const d=[...r.querySelectorAll("[data-proyecto-import-col]:checked")].map(g=>g.dataset.proyectoImportCol);if(d.length===0){He(e,"Elige al menos una colección para importar","warn");return}const{importadas:p}=a.importarDesde(u,d);if(p.length===0){He(e,"El proyecto de origen no tenía nada en esas colecciones","warn");return}He(e,`Importado: ${p.map(en).join(", ")} ✓`),wc(),s(r)})}function i(){const r=Sc(t);s(r.content),r.overlay.classList.remove("hidden")}return{open:i,renderInto:s}}const ga=["#2ee6a8","#6366f1","#f59e0b","#ef4444","#8b5cf6","#06b6d4","#f97316","#ec4899"],rt=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Ct(e,t,a="ok"){if(e.notify)return e.notify(t,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(t,a);console.info("[FinanceApp]",t)}function Pc(e,t){if(e.confirmar)return e.confirmar(t);const a=globalThis.UI;return a!=null&&a.confirm?a.confirm(t):typeof confirm=="function"?confirm(t):!0}function qc(e){var s;const t=e.getElementById("modal-overlay"),a=e.getElementById("modal-content");if(t&&a)return{overlay:t,content:a};let o=e.getElementById("fa-personas-overlay");return o||(o=e.createElement("div"),o.id="fa-personas-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-personas-close>×</button><div id="fa-personas-content"></div></div>',e.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-personas-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:e.getElementById("fa-personas-content")}}function Fc(e){const t=e.color||ga[0];return`
    <div class="dm-section" data-persona-fila="${rt(e._id)}" style="padding:12px 15px;${e.activo?"":"opacity:.55"}">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span style="width:12px;height:12px;border-radius:50%;background:${rt(t)};flex:none"></span>
        <div style="flex:1;min-width:0;font-weight:600;font-size:13px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          ${rt(e.nombre)}
        </div>
        ${e.esPorDefecto?'<span class="dm-badge dm-badge--local">Por defecto</span>':""}
        ${e.activo?"":'<span class="dm-badge">Inactiva</span>'}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="renombrar" data-persona-id="${rt(e._id)}">Renombrar</button>
        ${e.esPorDefecto?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="defecto" data-persona-id="${rt(e._id)}">Hacer por defecto</button>`}
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="activo" data-persona-id="${rt(e._id)}">${e.activo?"Desactivar":"Activar"}</button>
        ${e.esPorDefecto?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px;color:var(--red)" data-persona-accion="eliminar" data-persona-id="${rt(e._id)}">Eliminar</button>`}
      </div>
    </div>`}function Dc(){return`
    <div class="dm-section">
      <div class="dm-section-head"><span class="dm-badge dm-badge--local">Nueva persona</span></div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <input type="text" id="persona-nuevo-nombre" class="auth-input" placeholder="Nombre" style="flex:1;min-width:120px"/>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${ga.map((e,t)=>`<div data-persona-color="${e}" style="width:22px;height:22px;border-radius:50%;background:${e};cursor:pointer;
                border:2px solid ${t===0?"white":"transparent"}"></div>`).join("")}
        </div>
        <input type="hidden" id="persona-nuevo-color" value="${ga[0]}"/>
        <button class="btn-primary dm-btn" style="width:auto;padding:8px 14px" id="persona-nuevo-btn">Crear</button>
      </div>
    </div>`}function Tc(e){const t=e.document??document,{store:a}=e;function o(){return`
      <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:14px">
        Un gasto, una nómina o un préstamo sin reparto es siempre 100% de la
        persona por defecto. Añade más personas solo si quieres repartir algo
        entre varias.
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;max-height:min(46vh,420px);overflow-y:auto;padding-right:2px;margin-bottom:14px">
        ${a.get("personas").map(Fc).join("")}
      </div>
      ${Dc()}`}function s(c){c.innerHTML=`<div class="modal-title">Personas</div>${o()}`,i(c)}function n(){var c;(c=e.onDatosCambiados)==null||c.call(e)}function i(c){var u;c.querySelectorAll("[data-persona-accion]").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.personaId,v=d.dataset.personaAccion,g=a.get("personas"),b=g.find(y=>y._id===p);if(b){if(v==="renombrar"){const y=typeof prompt=="function"?prompt("Nuevo nombre",b.nombre):null;if(!y||!y.trim())return;a.updateItem("personas",p,{nombre:y.trim()}),Ct(e,"Persona renombrada"),n(),s(c);return}if(v==="defecto"){a.set("personas",g.map(y=>({...y,esPorDefecto:y._id===p}))),Ct(e,`"${b.nombre}" es ahora la persona por defecto`),n(),s(c);return}if(v==="activo"){a.updateItem("personas",p,{activo:!b.activo}),n(),s(c);return}if(v==="eliminar"){if(g.length<=1){Ct(e,"No se puede eliminar la única persona del proyecto.","err");return}if(!Pc(e,`¿Eliminar "${b.nombre}"? Lo que tuviera repartido con ella queda sin esa referencia.`))return;a.removeItem("personas",p),Ct(e,`"${b.nombre}" eliminada`),n(),s(c)}}})});const l=c.querySelector("#persona-nuevo-color");c.querySelectorAll("[data-persona-color]").forEach(d=>{d.addEventListener("click",()=>{const p=d.getAttribute("data-persona-color");l&&(l.value=p),c.querySelectorAll("[data-persona-color]").forEach(v=>{v.style.border=v.getAttribute("data-persona-color")===p?"2px solid white":"2px solid transparent"})})}),(u=c.querySelector("#persona-nuevo-btn"))==null||u.addEventListener("click",()=>{const d=c.querySelector("#persona-nuevo-nombre"),p=d==null?void 0:d.value.trim();if(!p){Ct(e,"Ponle un nombre a la persona","warn");return}const v=(l==null?void 0:l.value)||ga[0],g=a.addItem("personas",{nombre:p,color:v,esPorDefecto:!1,activo:!0});Ct(e,`"${g.nombre}" creada ✓`),n(),s(c)})}function r(){const c=qc(t);s(c.content),c.overlay.classList.remove("hidden")}return{open:r,renderInto:s}}const an={expenses:"expenses",loans:"loans",nominas:"nominas",accounts:"accounts",margenes:"margenes"};function on(e,t){e.querySelectorAll("[data-feature]").forEach(a=>{const o=a.dataset.feature;if(!o)return;const s=t(o);a.style.display=s?"":"none",s?(a.removeAttribute("aria-hidden"),"disabled"in a&&(a.disabled=!1)):(a.setAttribute("aria-hidden","true"),"disabled"in a&&(a.disabled=!0))})}function _c({flags:e,document:t=document,router:a,rutasExtra:o}){function s(){const r=t.querySelector(".nav-btn.active[data-view]");return(r==null?void 0:r.dataset.view)??null}function n(){let r=!1;const c=Object.entries((o==null?void 0:o())??{}).map(([l,u])=>[u,l]);for(const[l,u]of[...Object.entries(an),...c]){const d=e.isEnabled(l),p=t.querySelector(`.nav-btn[data-view="${u}"]`);p&&(p.style.display=d?"":"none"),!d&&s()===u&&(r=!0)}if(t.querySelectorAll(".nav-section").forEach(l=>{const u=[...l.querySelectorAll(".nav-btn[data-view]")];if(u.length===0)return;const d=u.some(p=>p.style.display!=="none");l.style.display=d?"":"none"}),on(t,l=>e.isEnabled(l)),r){const l=a??globalThis.Router;l==null||l.navigate("dashboard")}}function i(r=t.body){if(typeof MutationObserver>"u")return()=>{};let c=!1;const l=new MutationObserver(()=>{if(!c){c=!0;try{on(t,u=>e.isEnabled(u))}finally{c=!1}}});return l.observe(r,{childList:!0,subtree:!0}),()=>l.disconnect()}return{apply:n,observar:i,vistaPara:r=>an[r]}}const zc="toast toast-deshacer";function jc(e){const{store:t,rerender:a,duracionMs:o=12e3}=e,s=e.contenedor??(()=>document.getElementById("toast-container"));let n=null,i=null,r=null;function c(){i&&clearTimeout(i),i=null,n==null||n.remove(),n=null}function l(d){const p=s();if(!p)return;c();const v=document.createElement("div");v.className=zc,v.style.display="flex",v.style.alignItems="center",v.style.gap="12px";const g=document.createElement("span");g.textContent=`${oc(d.col,d.item)} se ha eliminado.`,g.style.flex="1";const b=document.createElement("button");b.type="button",b.className="btn-secondary btn-sm",b.textContent="Deshacer",b.style.flexShrink="0",b.addEventListener("click",()=>{const y=t.deshacerBorrado();if(c(),!y)return;const f=s();if(f){const h=document.createElement("div");h.className="toast toast-ok",h.textContent="Deshecho.",f.appendChild(h),setTimeout(()=>h.remove(),2500)}a==null||a()}),v.appendChild(g),v.appendChild(b),p.appendChild(v),n=v,i=setTimeout(c,o)}const u=t.subscribe(()=>{const d=t.borradoPendiente();if(!d){r=null,c();return}d!==r&&(r=d,l(d))});return()=>{u(),c()}}function va(e){return String(e??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}function sn(e,t){const a=va(e),o=va(t);if(!o)return-1;const s=a.indexOf(o);return s<0?-1:s===0?0:/[\s\-/_(«"']/.test(a[s-1])?1:2}const Yt=e=>{const t=Number(e);return Number.isFinite(t)?`${t.toLocaleString("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2})} €`:""};function Rc(e){const t=[],a=o=>{var s,n;return((n=(s=e.accounts)==null?void 0:s.find(i=>i._id===o))==null?void 0:n.nombre)??""};for(const o of e.expenses??[]){const s=o.tipo==="ingreso";t.push({tipo:s?"ingreso":"gasto",etiqueta:s?"Ingreso":"Gasto",id:o._id,titulo:o.concepto,detalle:[Yt(o.cuantia),a(o.cuenta)].filter(Boolean).join(" · "),ruta:"expenses",extra:[...o.tags??[],a(o.cuenta)].join(" ")})}for(const o of e.accounts??[])t.push({tipo:"cuenta",etiqueta:"Cuenta",id:o._id,titulo:o.nombre,detalle:Yt(o.saldoInicial),ruta:"accounts"});for(const o of e.loans??[])t.push({tipo:"prestamo",etiqueta:"Préstamo",id:o._id,titulo:o.nombre,detalle:Yt(o.capital),ruta:"loans",extra:[...o.tags??[],a(o.cuenta)].join(" ")});for(const o of e.nominas??[])t.push({tipo:"nomina",etiqueta:"Nómina",id:o._id,titulo:o.nombre,detalle:`${Yt(o.bruto)} brutos`,ruta:"nominas"});for(const o of e.transacciones??[])t.push({tipo:"movimiento",etiqueta:"Movimiento",id:o._id,titulo:o.concepto,detalle:[o.fecha,Yt(o.importeCts/100),a(o.cuentaId)].filter(Boolean).join(" · "),ruta:"accounts",extra:(o.tags??[]).join(" ")});return t}function Nc(e,t,a={}){const{maximo:o=12,rutasDisponibles:s=null}=a,n=va(t);if(n.length<2)return[];const i=c=>s===null||s.includes(c),r=[];for(const c of Rc(e)){if(!i(c.ruta))continue;const l=sn(c.titulo,n),u=l>=0?-1:Math.min(sn(c.extra??"",n),2);if(l<0&&u<0)continue;const d=l>=0?l:3;r.push({tipo:c.tipo,etiqueta:c.etiqueta,id:c.id,titulo:c.titulo,detalle:c.detalle,ruta:c.ruta,peso:d*1e3+Math.min(999,va(c.titulo).length)})}return r.sort((c,l)=>c.peso-l.peso||c.titulo.localeCompare(l.titulo,"es")),r.slice(0,o)}const Lc="buscador-overlay",nn="btn-buscador";function kc(e){const t=e.doc??document,a=e.rutasDisponibles??(()=>null);let o=null,s=null,n=null,i=[],r=0;function c(){const S=t.createElement("div");S.id=Lc,S.className="modal-overlay",S.style.alignItems="flex-start",S.style.paddingTop="10vh";const I=t.createElement("div");I.className="modal-box",I.style.maxWidth="560px",I.style.padding="14px";const C=t.createElement("input");C.type="search",C.className="form-input",C.placeholder="Buscar gastos, cuentas, préstamos, movimientos…",C.setAttribute("aria-label","Buscar en toda la aplicación"),C.autocomplete="off";const F=t.createElement("div");return F.style.marginTop="10px",F.style.maxHeight="52vh",F.style.overflowY="auto",I.appendChild(C),I.appendChild(F),S.appendChild(I),t.body.appendChild(S),S.addEventListener("click",A=>{A.target===S&&b()}),C.addEventListener("input",()=>{r=0,u()}),C.addEventListener("keydown",v),o=S,s=C,n=F,S}function l(){if(n){if(n.textContent="",i.length===0){const S=t.createElement("div");S.style.padding="14px 4px",S.style.fontSize="13px",S.style.color="var(--text3)";const I=(s==null?void 0:s.value.trim())??"";S.textContent=I.length<2?"Escribe al menos dos letras.":"Nada que se parezca a eso.",n.appendChild(S);return}i.forEach((S,I)=>{const C=t.createElement("button");C.type="button",C.className="buscador-fila",C.dataset.indice=String(I),I===r&&C.classList.add("activa");const F=t.createElement("div");F.style.minWidth="0";const A=t.createElement("div");A.textContent=S.titulo,A.style.fontSize="13px",A.style.overflow="hidden",A.style.textOverflow="ellipsis",A.style.whiteSpace="nowrap";const T=t.createElement("div");T.textContent=S.detalle,T.style.fontSize="11px",T.style.color="var(--text3)",T.style.overflow="hidden",T.style.textOverflow="ellipsis",T.style.whiteSpace="nowrap",F.appendChild(A),S.detalle&&F.appendChild(T);const R=t.createElement("span");R.className="tag",R.textContent=S.etiqueta,R.style.flexShrink="0",C.appendChild(F),C.appendChild(R),C.addEventListener("click",()=>p(I)),n.appendChild(C)})}}function u(){const S=(s==null?void 0:s.value)??"";i=Nc(e.estado(),S,{rutasDisponibles:a()}),r>=i.length&&(r=Math.max(0,i.length-1)),l()}function d(S){var I,C;i.length!==0&&(r=(r+S+i.length)%i.length,l(),(C=(I=n==null?void 0:n.querySelector(".buscador-fila.activa"))==null?void 0:I.scrollIntoView)==null||C.call(I,{block:"nearest"}))}function p(S){const I=i[S];I&&(b(),e.navegar(I.ruta))}function v(S){S.key==="Escape"?(S.preventDefault(),b()):S.key==="ArrowDown"?(S.preventDefault(),d(1)):S.key==="ArrowUp"?(S.preventDefault(),d(-1)):S.key==="Enter"&&(S.preventDefault(),p(r))}function g(){const S=o??c();S.classList.remove("hidden"),S.style.display="",r=0,s&&(s.value="",s.focus()),u()}function b(){o&&(o.style.display="none",i=[])}function y(){return!!o&&o.style.display!=="none"}function f(S){(S.ctrlKey||S.metaKey)&&(S.key==="k"||S.key==="K")&&(S.preventDefault(),y()?b():g())}t.addEventListener("keydown",f);let h=null;function w(){const S=t.getElementById("period-bar");if(!S||t.getElementById(nn))return;const I=t.createElement("button");I.id=nn,I.type="button",I.className="btn-secondary",I.title="Buscar en toda la aplicación (Ctrl+K)",I.setAttribute("aria-label","Buscar"),I.textContent="🔍 Buscar",I.style.marginLeft="auto",I.addEventListener("click",g),S.appendChild(I),h=I}return w(),()=>{t.removeEventListener("keydown",f),h==null||h.remove(),o==null||o.remove(),o=null,s=null,n=null}}const Oc="tour-capa",Mt=6;function Bc(e){const t=e.doc??document,a=t.defaultView??window;let o=[],s=0,n=null,i=null,r=null,c=!1,l=t;const u=()=>{var E;return!!((E=a.matchMedia)!=null&&E.call(a,"(max-width: 768px)").matches)};function d(E){if(!E.sel)return null;const M=l.querySelector(E.sel);return M?(E.contenedor?M.closest(E.contenedor):null)??M:null}function p(E){if(E.closest("[hidden], .hidden"))return!1;const M=E.closest("details");if(M&&!M.open&&!E.closest("summary"))return!1;for(let P=E;P;P=P.parentElement)if(a.getComputedStyle(P).display==="none")return!1;return!0}function v(E){if(!E.sel)return!0;const M=d(E);return!!M&&p(M)}function g(){if(!u())return;const E=t.getElementById("sidebar");!E||E.classList.contains("open")||(E.addEventListener("transitionend",f,{once:!0}),E.classList.add("open"),c=!0)}function b(){var E;c&&((E=t.getElementById("sidebar"))==null||E.classList.remove("open"),c=!1)}function y(){n=t.createElement("div"),n.id=Oc,n.className="tour-capa",n.innerHTML=`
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
      </div>`,i=n.querySelector(".tour-foco"),r=n.querySelector(".tour-tarjeta"),n.addEventListener("click",E=>{const M=E.target;M.closest("[data-tour-cerrar]")?A():M.closest("[data-tour-anterior]")?w(-1):M.closest("[data-tour-siguiente]")&&w(1)}),t.body.appendChild(n)}function f(){if(!n||!i||!r)return;const E=o[s],M=d(E),P=a.innerWidth,q=a.innerHeight;if(!M){i.style.cssText=`top:${q/2}px;left:${P/2}px;width:0;height:0`,r.style.top=`${Math.max(12,(q-r.offsetHeight)/2)}px`,r.style.left=`${Math.max(12,(P-r.offsetWidth)/2)}px`;return}const j=M.getBoundingClientRect();i.style.cssText=`top:${j.top-Mt}px;left:${j.left-Mt}px;width:${j.width+Mt*2}px;height:${j.height+Mt*2}px`;const L=r.offsetHeight,z=r.offsetWidth;let k=j.bottom+Mt+10;k+L>q-12&&(k=j.top-Mt-10-L),k<12&&(k=q-L-12);const O=Math.min(Math.max(12,j.left),Math.max(12,P-z-12));r.style.top=`${k}px`,r.style.left=`${O}px`}function h(){var q;n||y();const E=o[s];E.enMenu?g():b();const M=j=>n==null?void 0:n.querySelector(j);M("[data-tour-paso]").textContent=`${s+1} de ${o.length}${E.enMenu?" · en el menú":""}`,M("#tour-titulo").textContent=E.titulo,M("#tour-texto").textContent=E.texto,M("[data-tour-anterior]").disabled=s===0,M("[data-tour-siguiente]").textContent=s===o.length-1?"Terminar":"Siguiente →";const P=d(E);P&&((q=P.scrollIntoView)==null||q.call(P,{block:"center",inline:"nearest"})),f(),a.setTimeout(f,320),M("[data-tour-siguiente]").focus()}function w(E){const M=s+E;if(M>=o.length)return A();M<0||(s=M,h())}const S=E=>{n&&(E.key==="Escape"?(E.stopImmediatePropagation(),E.preventDefault(),A()):E.key==="ArrowRight"?w(1):E.key==="ArrowLeft"&&w(-1))},I=()=>f();function C(E){F(e.tours[E]??[],t)}function F(E,M=t){A(),l=M,o=E.filter(v),o.length!==0&&(s=0,h(),a.addEventListener("keydown",S,!0),a.addEventListener("resize",I),t.addEventListener("scroll",I,!0))}function A(){b(),n==null||n.remove(),n=i=r=null,a.removeEventListener("keydown",S,!0),a.removeEventListener("resize",I),t.removeEventListener("scroll",I,!0)}function T(E,M,P){const q=t.createElement("button");return q.type="button",q.className="tour-boton",q.title=E,q.setAttribute("aria-label",M),q.textContent="?",q.addEventListener("click",j=>{j.stopPropagation(),j.preventDefault(),P()}),q}function R(E){const M=(e.formularios??[]).find(q=>E.querySelector(q.si));return M?M.pasos:!!E.querySelector('input:not([type="hidden"]):not([type="file"]), select, textarea')&&e.formularioGenerico?e.formularioGenerico:null}function _(){for(const E of Object.keys(e.tours)){const M=t.getElementById(`view-${E}`),P=M==null?void 0:M.querySelector(".page-title");if(!P||P.querySelector("[data-tour-abrir]"))continue;const q=T("Tour guiado: qué es cada cosa de esta pantalla","Abrir el tour guiado de esta pantalla",()=>C(E));q.dataset.tourAbrir=E,P.appendChild(q)}for(const E of t.querySelectorAll(".modal-title")){if(E.querySelector("[data-ayuda-form]"))continue;const M=E.closest(".modal-box")??E.parentElement;if(!M)continue;const P=R(M);if(!P)continue;const q=T("Ayuda: qué es cada campo de esta ventana","Abrir la ayuda de esta ventana",()=>F(P,M));q.dataset.ayudaForm="",E.appendChild(q)}}_();const x=a.MutationObserver,$=x?new x(()=>_()):null;return $==null||$.observe(t.body,{childList:!0,subtree:!0}),{abrir:C,abrirPasos:F,cerrar:A,detener:()=>{$==null||$.disconnect(),A()}}}const Ne=e=>`.nav-btn[data-view="${e}"]`,Hc={dashboard:[{sel:"#view-dashboard .page-title",titulo:"Cuadro de mando",texto:"El resumen de tu dinero: cuánto tienes, cuánto entra y sale este mes y cómo va a evolucionar tu saldo según lo que tienes previsto."},{sel:"#period-bar",titulo:"Periodo",texto:"Qué fechas se miran en todas las pantallas. «Hoy ±12M» va de un año atrás a un año adelante y avanza solo con los días; «Intervalo específico» fija unas fechas concretas."},{sel:"[data-mes-card]",titulo:"Este mes",texto:"Lo que ya ha entrado y salido este mes, lo que falta por llegar y con cuánto margen acabarás."},{sel:"[data-dash-tabs]",titulo:"Pestañas",texto:"Resumen es la vista general. Préstamos, Por persona y Análisis por etiquetas desglosan lo mismo desde otros ángulos."},{sel:"#chart-saldo",contenedor:".card",titulo:"Evolución del saldo",texto:"La línea es tu saldo previsto día a día. Con «∥ Líneas» o «Apilado» lo ves por cuenta, «㏒ Log» cambia la escala, y los puntos son los saldos reales que has registrado."},{sel:"[data-crear-informe]",titulo:"Crear informe",texto:"Un documento del periodo con lo que pasó de verdad y lo que se prevé, para guardar o imprimir."},{sel:Ne("expenses"),enMenu:!0,titulo:"De dónde salen los números",texto:"La previsión se calcula con lo que das de alta en «Gastos e Ingresos», «Nóminas» y «Préstamos». Si algo no cuadra, empieza por ahí."},{sel:Ne("accounts"),enMenu:!0,titulo:"Saldos reales",texto:"En «Cuentas y contabilidad» registras cuánto tienes de verdad en cada cuenta e importas los movimientos del banco. Eso ancla la previsión a la realidad."},{sel:"#btn-data-mgmt",enMenu:!0,titulo:"Guarda tus datos",texto:"Tus datos viven en este navegador. Desde «Administrar datos» puedes exportarlos o guardarlos en la nube."}],expenses:[{sel:"#view-expenses .page-title",titulo:"Gastos e Ingresos",texto:"Tus gastos e ingresos previstos: el alquiler, las facturas, la compra… Cada uno con su importe y cada cuánto se repite. Con ellos se calcula la previsión."},{sel:"#view-expenses [data-nuevo]",titulo:"Añadir",texto:"Crea un gasto, un ingreso o una transferencia entre tus cuentas. Indica cuánto, desde cuándo y cada cuánto se repite (mensual, anual, una sola vez…)."},{sel:"#view-expenses .filter-bar",titulo:"Buscar y filtrar",texto:"Busca por nombre o filtra por tipo, cuenta y fechas."},{sel:"#view-expenses .tag-filter-bar",titulo:"Etiquetas",texto:"Toca una etiqueta para ver solo lo que la lleva. Las etiquetas también agrupan los gastos en los gráficos del cuadro de mando."},{sel:"#view-expenses .exp-table-head",contenedor:".card",titulo:"La lista",texto:"Con el lápiz de cada fila la editas. Tocando las cabeceras ordenas la lista."},{sel:"#view-expenses [data-expirados]",contenedor:"label",titulo:"Expirados",texto:"Enseña también los que ya terminaron. Por defecto se ocultan para que la lista no crezca sin fin."},{sel:Ne("nominas"),enMenu:!0,titulo:"Tu sueldo va en Nóminas",texto:"Las nóminas van aparte, porque ahí se calcula el IRPF y el neto que cobras cada mes."},{sel:Ne("loans"),enMenu:!0,titulo:"Y las cuotas, en Préstamos",texto:"Hipoteca o préstamos: dalos de alta en «Préstamos» y sus cuotas se calculan solas. No hace falta repetirlas aquí."}],loans:[{sel:"#view-loans .page-title",titulo:"Mis préstamos",texto:"Hipotecas y préstamos. Con el capital, el interés y el plazo, la app calcula cada cuota y lo que te queda por pagar."},{sel:"#view-loans [data-nuevo-loan]",titulo:"Nuevo préstamo",texto:"Da de alta un préstamo. Si es de interés variable o ya has hecho amortizaciones, también se pueden indicar."},{sel:"#view-loans [data-persona-tab]",contenedor:"div",titulo:"Por persona",texto:"Si compartes préstamos con otras personas, aquí ves solo los de cada una."},{sel:"#view-loans [data-toggle-loan]",titulo:"Cada préstamo",texto:"Tócalo para desplegarlo: verás el cuadro de amortización y podrás simular amortizaciones anticipadas para ver cuánto ahorras."},{sel:"#view-loans [data-toggle-finalizados]",titulo:"Finalizados",texto:"Los préstamos ya pagados se ocultan; con este botón los vuelves a ver."},{sel:Ne("dashboard"),enMenu:!0,titulo:"El resumen, en el Dashboard",texto:"En el cuadro de mando, la pestaña «Préstamos» resume lo que pagas al mes y cuándo termina cada uno."},{sel:"#btn-personas",enMenu:!0,titulo:"Personas",texto:"Para repartir un préstamo entre varias personas, créalas primero aquí."}],nominas:[{sel:"#view-nominas .page-title",titulo:"Rendimientos del trabajo",texto:"Tus nóminas. A partir del bruto anual y las pagas, la app calcula el IRPF, la Seguridad Social y el neto que cobras cada mes."},{sel:"#view-nominas [data-nueva-nomina]",titulo:"Nueva nómina",texto:"Añade una nómina: bruto anual, número de pagas, la cuenta donde la cobras y desde cuándo."},{sel:"#view-nominas [data-tramos]",titulo:"Tramos de IRPF",texto:"Los tramos del impuesto que se aplican. Vienen configurados; solo hace falta tocarlos si cambian."},{sel:"#view-nominas [data-persona-tab]",contenedor:"div",titulo:"Por persona",texto:"Si hay varias personas, aquí ves las nóminas de cada una."},{sel:"#view-nominas [data-nueva-pension]",titulo:"Planes de pensiones",texto:"Tus planes de pensiones y lo que aportas. Al rescatarlos tributan como rendimiento del trabajo, y se calcula aquí abajo."},{sel:Ne("expenses"),enMenu:!0,titulo:"Otros ingresos",texto:"Lo que no sea una nómina (un alquiler que cobras, una ayuda…) se da de alta en «Gastos e Ingresos»."},{sel:Ne("accounts"),enMenu:!0,titulo:"La cuenta donde cobras",texto:"Las cuentas se crean en «Cuentas y contabilidad». La nómina se ingresa en la que elijas."}],margenes:[{sel:"#view-margenes .page-title",titulo:"Márgenes de seguridad",texto:"El saldo mínimo que no quieres bajar en una cuenta. Si la previsión lo cruza, te avisa."},{sel:"#view-margenes [data-nuevo-margen]",titulo:"Añadir margen",texto:"Elige la cuenta (o varias) y el mínimo: una cantidad fija o unos meses de gastos básicos."},{sel:"#view-margenes [data-toggle-margen]",contenedor:".card",titulo:"Cada margen",texto:"Puedes activarlo o desactivarlo sin borrarlo, y hacer que el mínimo cambie a partir de una fecha."},{sel:Ne("dashboard"),enMenu:!0,titulo:"Dónde se ven los avisos",texto:"En el cuadro de mando: los márgenes salen como líneas en la gráfica del saldo y los cruces, como puntos críticos."}],accounts:[{sel:"#view-accounts .page-title",titulo:"Cuentas y contabilidad",texto:"Tus cuentas, fondos y planes, y lo que de verdad ha pasado en ellas: saldos reales y movimientos del banco."},{sel:"#view-accounts [data-cuentas-tabs]",titulo:"Pestañas",texto:"Cuentas: tus cuentas y su saldo. Movimientos: lo que entró y salió. Importar CSV: trae el extracto del banco. Cierre y precisión: compara lo previsto con lo real."},{sel:"#view-accounts [data-nueva-acc]",titulo:"Nueva cuenta",texto:"Una cuenta corriente, de ahorro, un fondo de inversión o un plan de pensiones."},{sel:"#view-accounts [data-hist-acc]",titulo:"Histórico de saldos",texto:"Apunta aquí el saldo real que te dice el banco en una fecha. Es lo que ancla la previsión: cuanto más reciente, más fiable."},{sel:"#view-accounts [data-reset-base]",titulo:"Actualizar saldo base",texto:"Toma el saldo de hoy como nuevo punto de partida de todas las cuentas."},{sel:'#view-accounts [data-cuentas-tab="importar"]',titulo:"Importar del banco",texto:"Descarga el extracto de tu banco en CSV y súbelo aquí: los movimientos entran solos y el histórico se rellena."},{sel:Ne("expenses"),enMenu:!0,titulo:"Lo previsto, en Gastos e Ingresos",texto:"Aquí está lo que pasó; lo que esperas que pase (gastos fijos, ingresos) se da de alta en «Gastos e Ingresos»."},{sel:Ne("margenes"),enMenu:!0,titulo:"Avísame si baja de…",texto:"Para que te avise si una cuenta va a quedarse por debajo de un mínimo, crea un margen de seguridad."}]},Wt=".form-group, .form-row",fe=(e,t)=>({sel:".modal-title",titulo:e,texto:t}),W=(e,t,a)=>({sel:`#${e}`,contenedor:Wt,titulo:t,texto:a}),se=(e,t,a,o)=>({sel:e,titulo:t,texto:a,contenedor:o}),Jt=e=>({sel:".form-advanced-summary",titulo:"Opciones",texto:`${e} Ábrelo si necesitas alguno; si no, los valores por defecto sirven.`}),Gc=[{si:"#ef-concepto",pasos:[fe("Gasto, ingreso o transferencia","Algo que entra o sale de tus cuentas y se repite (o pasa una vez). Con esto se calcula la previsión del saldo."),W("ef-concepto","Concepto","Un nombre para reconocerlo: «Alquiler», «Luz», «Gimnasio»…"),W("ef-tipo","Tipo","Gasto si sale dinero, ingreso si entra, y transferencia si lo mueves entre dos cuentas tuyas (por ejemplo, al ahorro)."),W("ef-cuantia","Cuantía","Cuánto, en euros, cada vez que ocurre. Sin signo: el tipo ya dice si entra o sale."),W("ef-tipo-frec","Cada cuánto","Junto con «Frecuencia»: 1 y mensual es cada mes, 3 y mensual cada trimestre, 12 y mensual una vez al año. Con «Diaria» la frecuencia son días. «Único / Extraordinario» ocurre una sola vez."),W("ef-fecha-ini","Fecha de inicio","El primer día que ocurre. A partir de ahí se repite según la frecuencia."),W("ef-cuenta","Cuenta","De qué cuenta sale o a cuál entra."),W("ef-cuenta-dest","Cuenta destino","En una transferencia, la cuenta que recibe el dinero."),W("ef-imprevisto","Imprevisto","Márcalo para gastos que no esperabas (una avería, el dentista). Se siguen aparte y sirven para estimar cuánto apartar para imprevistos."),W("ef-activo","Activo","Desactívalo para que deje de contar en la previsión sin borrarlo."),Jt("Aquí están la fecha de fin, el día exacto de cobro, si es una necesidad o un capricho, las etiquetas, si es un gasto básico y el reparto entre personas."),W("ef-fecha-fin","Fecha de fin","Si deja de ocurrir en una fecha (un préstamo, una suscripción), ponla aquí."),W("ef-clasificacion","Necesidad o deseo","Separa lo imprescindible de los caprichos en el análisis del cuadro de mando. «Sin clasificar» lo deja fuera de ese análisis."),W("ef-factura","¿Factura o recibo?","Decide en qué bloque de «Este mes» aparece en el cuadro de mando."),W("ef-tags","Etiquetas","Palabras para agrupar, separadas por coma: «casa, suministros». Sirven para filtrar y en los gráficos."),W("ef-basico","Gasto básico","Lo que pagarías sí o sí cada mes. Con ellos se calcula tu colchón: cuántos meses aguantarías sin ingresos."),W("ef-sujetoIRPF","Retención de IRPF","Para un ingreso al que le retienen impuestos: calcula y proyecta esa retención."),se("[data-guardar]","Guardar","Guarda los cambios. «Cancelar» cierra sin guardar.")]},{si:"#f-capital",pasos:[fe("Préstamo","Una hipoteca o préstamo. Con estos datos se calcula cada cuota y el cuadro de amortización."),W("f-nombre","Nombre","Para reconocerlo: «Hipoteca piso», «Préstamo coche»…"),W("f-capital","Importe pendiente","Lo que queda por devolver en la fecha de inicio que pongas abajo (no lo que pediste en su día)."),W("f-tin","Tipo de interés (TIN)","El interés anual nominal que figura en el contrato, en %."),W("f-meses","Plazo","Cuántos meses quedan desde la fecha de inicio."),W("f-fecha","Fecha de inicio","La fecha a la que corresponde el importe pendiente. Las cuotas se cuentan desde ahí."),Jt("Aquí están la cuenta de cargo, el día de pago, si es de tipo fijo o variable, las comisiones y las etiquetas."),W("f-cuenta","Cuenta","La cuenta donde te cargan la cuota."),W("f-tipo-tasa","Fijo o variable","Con tipo variable la cuota puede cambiar con el mercado."),W("f-com-ap","Comisión de apertura","El % que cobró el banco al firmar, si lo hubo."),W("f-com-am","Comisión de amortización","El % que cobra el banco si devuelves dinero antes de tiempo. Se tiene en cuenta al simular amortizaciones."),W("f-tags","Etiquetas","Para agrupar y filtrar, separadas por coma."),W("f-sim","Simulación","Márcalo para probar un préstamo que aún no tienes: sale en la previsión como «qué pasaría si»."),W("f-mostrar-fin","Fin en el cuadro de mando","Marca en la gráfica del saldo el día en que terminas de pagarlo."),se("[data-guardar-loan]","Guardar","Guarda el préstamo.")]},{si:"#am-cant",pasos:[fe("Amortización anticipada","Dinero que devuelves antes de tiempo para pagar menos intereses."),W("am-fecha","Fecha","El día en que haces (o harías) la amortización."),W("am-cant","Cantidad","Cuánto devuelves de golpe."),W("am-tipo","Efecto","Reducir cuota: pagas menos cada mes, el mismo tiempo. Reducir plazo: pagas lo mismo, pero acabas antes (suele ahorrar más intereses)."),W("am-sim","Simulación","Márcalo para probarla sin que cuente como hecha: verás cuánto ahorrarías.")]},{si:"#nf-bruto",pasos:[fe("Nómina","Tu sueldo. A partir del bruto anual se calcula el IRPF, la Seguridad Social y el neto que cobras."),W("nf-nombre","Nombre o empresa","Para reconocerla si tienes varias."),W("nf-bruto","Bruto anual","Lo que pone tu contrato al año, antes de impuestos."),W("nf-npagas","Número de pagas","12, o 14 si cobras dos pagas extra. Cambia lo que cobras cada mes, no el total del año."),W("nf-cuenta","Cuenta","Donde te ingresan la nómina."),se("#nf-preview","Lo que cobrarás","El cálculo al momento: retención de IRPF, Seguridad Social y neto por paga."),Jt("Aquí están las fechas, el grupo, la subida por IPC, el IRPF manual, cómo se ve en la previsión, la cotización y la retribución flexible."),W("nf-fecha-ini","Fechas","Desde cuándo cobras esta nómina (y hasta cuándo, si va a acabar)."),W("nf-grupo","Grupo","Pon el mismo nombre a nóminas del mismo pagador para que el IRPF se calcule sumándolas, como hace Hacienda."),W("nf-mes-ipc","Actualización por IPC","Si tu sueldo sube con la inflación cada año, el mes en que se actualiza."),W("nf-irpfmodo","Modo de IRPF","Automático lo calcula con los tramos del impuesto. Manual usa el % que te retienen en la nómina real."),W("nf-irpfpct","Retención","El % de IRPF que aparece en tu nómina."),W("nf-representacion","En la previsión","Detallado muestra bruto, IRPF y Seguridad Social por separado; simplificado, solo el neto."),W("nf-sspct","Seguridad Social","Lo que cotizas tú. El valor por defecto es el general; cámbialo solo si tu nómina dice otro."),se("#flex-comp-container","Retribución flexible","Tickets de restaurante, transporte… que se pagan del bruto y no tributan. Reducen el IRPF.")]},{si:"#pen-nombre",pasos:[fe("Plan de pensiones","Un plan de pensiones: lo que tiene, lo que aportas y lo que rinde."),W("pen-nombre","Nombre","Para reconocerlo."),W("pen-saldo","Saldo actual","Lo que vale hoy, según tu gestora."),W("pen-saldo-ini","Saldo inicial","Lo que valía en la fecha de abajo: es el punto de partida de la previsión."),W("pen-fecha-ini","Fecha del saldo inicial","La fecha a la que corresponde el saldo inicial."),W("pen-interes","Rentabilidad","Lo que esperas que rinda al año, en %. Es una estimación: no está garantizada."),W("pen-bloqueo","Bloqueo","Meses que tiene que pasar una aportación antes de poder rescatarla."),W("pen-impuesto","Impuesto al rescatar","El % fijo que pagarías al sacarlo, si no usas el de tus nóminas."),W("pen-grupo","Grupo de nóminas","Para calcular el impuesto del rescate con tu tipo real de IRPF."),se("#pen-aport-container","Aportaciones programadas","Lo que metes periódicamente: importe, cada cuánto y desde cuándo."),W("pen-sim","Simulación","Para probar un plan que aún no tienes.")]},{si:"#ac-modelo",pasos:[fe("Cuenta o fondo","Una cuenta bancaria, un fondo de inversión o una tarjeta de beneficios (restaurante, transporte)."),W("ac-nombre","Nombre","Para reconocerla: «Cuenta nómina», «Fondo indexado»…"),W("ac-modelo","Tipo","Cuenta bancaria, fondo de inversión (calcula plusvalías e impuestos) o tarjeta de beneficios."),W("ac-saldo","Saldo actual","Lo que tienes hoy. Si lo cambias, se guarda como saldo real con la fecha de hoy."),W("ac-saldo-ini","Saldo inicial","Lo que había en la fecha de abajo: el punto de partida del cuadro de mando."),W("ac-fecha-ini","Fecha del saldo inicial","La fecha a la que corresponde el saldo inicial."),W("ac-interes","Rentabilidad","El interés o lo que esperas que rinda al año, en %. 0 si no da nada."),W("ac-activo","Activa","Desactívala si ya no la usas: deja de contar sin perder su historial."),Jt("Aquí están cada cuánto se cobran los intereses, el grupo de nóminas, las aportaciones y la simulación."),W("ac-periodo","Capitalización","Cada cuánto te abonan los intereses."),se("#ac-aport-container","Aportaciones programadas","Dinero que metes periódicamente: importe, cada cuánto y desde cuándo."),W("ac-sim","Simulación","Para probar una cuenta que aún no tienes.")]},{si:"#mg-nombre",pasos:[fe("Margen de seguridad","Un saldo mínimo que no quieres bajar. Si la previsión lo cruza, el cuadro de mando te avisa."),W("mg-nombre","Nombre","Por ejemplo «Colchón» o «Mínimo cuenta nómina»."),se("[data-chip]","Cuentas","Las cuentas que se vigilan, sumadas. Sin ninguna marcada, se vigilan todas las activas.",Wt),W("mg-p-fecha","Desde cuándo","A partir de qué fecha se aplica este mínimo."),W("mg-p-tipo","Tipo de mínimo","Una cantidad fija en euros, o unos meses de tus gastos básicos (crece si tus gastos crecen)."),W("mg-p-importe","Importe","El saldo mínimo, en euros."),W("mg-p-meses","Meses","Cuántos meses de gastos básicos quieres tener siempre.")]},{si:'input[name="inf-periodo"]',pasos:[fe("Crear informe","Un documento con lo que ha pasado en tus cuentas y lo previsto, para leer con calma o imprimir."),se(".inf-opciones","Periodo","Qué fechas abarca. Puedes mirar atrás, adelante o las dos cosas."),W("inf-desde","Fechas","Con «Elegir fechas», el principio y el fin del informe."),se("[data-inf-ver]","Ver informe","Abre el informe en una pestaña nueva, listo para leer o imprimir. «Descargar» lo guarda como archivo.")]},{si:"#hi-saldo",pasos:[fe("Histórico de saldos","Los saldos reales de esta cuenta. Son lo que ancla la previsión a la realidad: cuanto más reciente, más fiable."),se("[data-hist-semanal-activo]","Puntos semanales","La app puede calcular un saldo por semana a partir de los movimientos. Aquí lo activas o desactivas.","label"),se("[data-hist-semanal]","Recalcular","Vuelve a calcular los puntos semanales con los movimientos de ahora."),se("[data-hist-quitar-calculados]","Quitar calculados","Borra los puntos semanales y deja solo los saldos que has apuntado tú."),se("[data-hist-inicial]","Usar como inicio","«⟲ Inicio» toma ese saldo como punto de partida del cuadro de mando. La ✕ lo borra."),W("hi-fecha","Fecha","El día al que corresponde el saldo."),W("hi-saldo","Saldo real","Lo que dice tu banco que tenías ese día."),W("hi-nota","Nota","Opcional: de dónde sale el dato («extracto de enero»)."),se("[data-hist-anadir]","Añadir","Guarda el saldo. Si ya había uno ese día, lo sustituye.")]},{si:"#estilo-tono",pasos:[fe("Estilo","El aspecto de la aplicación. Se guarda en tu configuración y se aplica en todas las pantallas."),se("[data-estilo-modo]","Modo","Noche: fondo oscuro, el de siempre. Día: fondo claro, mejor con mucha luz.",".estilo-modos"),se("[data-estilo-tono]","Paleta","El color de los botones, lo activo y los realces. Al cambiarlo, todos sus tonos giran a la vez para que combinen.",".estilo-paletas"),W("estilo-tono","Tono a medida","Cualquier color del círculo. Si se parece al rojo o al ámbar de los avisos, te lo dice: podría confundirse."),se("[data-estilo-preview]","Vista previa","Así se verá. Nada cambia en la aplicación hasta que pulsas «Guardar»."),se("[data-estilo-restablecer]","Restablecer","Vuelve a noche y menta, el estilo original.")]},{si:"#persona-nuevo-nombre",pasos:[fe("Personas","Las personas con las que compartes gastos, préstamos o nóminas, para repartirlos entre ellas."),se("[data-persona-fila]","Cada persona","Puedes cambiarle el nombre o el color, marcarla por defecto, desactivarla o eliminarla."),W("persona-nuevo-nombre","Nueva persona","Escribe su nombre, elige un color y añádela.")]},{si:"#proyecto-nuevo-nombre",pasos:[fe("Proyectos","Conjuntos de datos separados: por ejemplo, tus finanzas y las de un negocio, o un escenario de prueba."),se("[data-proyecto-fila]","Cada proyecto","Cámbiate a otro, renómbralo, duplícalo para hacer pruebas o elimínalo."),W("proyecto-nuevo-nombre","Nuevo proyecto","Crea uno vacío con este nombre."),W("proyecto-import-origen","Traer datos","Copia datos de otro proyecto a este.")]},{si:"[data-feature-toggle]",pasos:[fe("Funcionalidades","Activa solo lo que uses: lo apagado desaparece del menú y de las pantallas, sin borrar datos."),se("[data-feature-toggle]","Interruptores","Cada uno enciende o apaga una parte de la app. Algunas dependen de otras.",Wt),se("[data-feature-action]","Configuración","Puedes exportar o importar esta selección, o volver a la de por defecto.")]},{si:"#irpf-new-year",pasos:[fe("Tramos de IRPF por año","Las tablas del impuesto sobre el sueldo, una por ejercicio. Si un año no tiene la suya, se usa la del año anterior más cercano o la de por defecto."),se("[data-editar-tabla]","Editar una tabla","Abre los tramos de ese año para cambiarlos."),se("#irpf-new-year","Añadir un año","Crea la tabla de un ejercicio nuevo, por ejemplo cuando Hacienda cambia los tramos.",".flex")]},{si:"#tg-new-year",pasos:[fe("Tramos de ganancias de capital por año","Las tablas del impuesto sobre lo que ganan tus ahorros, una por ejercicio. Si un año no tiene la suya, se usa la más cercana anterior o la de por defecto."),se("[data-editar-tg]","Editar una tabla","Abre los tramos de ese año para cambiarlos."),se("#tg-new-year","Añadir un año","Crea la tabla de un ejercicio nuevo.",".flex")]},{si:"#irpf-tramos-rows",pasos:[fe("Tramos de IRPF","Cuánto se paga de impuesto por cada parte del sueldo: hasta tal cantidad un %, de ahí a la siguiente otro…"),se("#irpf-tramos-rows","Los tramos","Cada fila: desde qué base imponible y qué %. Ordenados de menor a mayor.")]},{si:"#tg-rows",pasos:[fe("Tramos de ganancias de capital","El impuesto sobre lo que ganan tus ahorros: plusvalías de fondos, intereses y dividendos."),se("#tg-rows","Los tramos","Cada fila: desde qué ganancia y qué %. Ordenados de menor a mayor.")]},{si:"#dm-export",pasos:[fe("Administrar datos","Tus datos se guardan en este navegador. Aquí haces copias y los guardas en la nube."),se("#dm-export","Exportar","Descarga un archivo con todos tus datos. Guárdalo: es tu copia de seguridad."),se("#dm-import","Importar","Carga un archivo exportado antes. Sustituye los datos actuales."),se("#dm-connect-firebase","Guardar en la nube","Conecta Firebase o Dropbox para tener una copia fuera del navegador y usar la app en varios dispositivos."),se("#dm-fbx-save","Guardar ahora","Sube a la nube el estado actual."),se("#dm-dbx-save","Guardar ahora","Sube a Dropbox el estado actual."),se("#dm-autosave","Autoguardado","Sube los cambios solos cada cierto tiempo.",Wt),se("#dm-autologout","Cierre de sesión","Cierra la sesión sola tras un rato sin usar la app.",Wt)]}],Vc=[fe("Cómo se usa esta ventana","Rellena los campos y guarda. Los que tienen un valor de ejemplo en gris son opcionales o vienen con un valor razonable."),Jt("Las opciones avanzadas están plegadas aquí."),se(".btn-primary","Guardar","Guarda lo que has puesto. «Cancelar» o la ✕ cierran sin guardar.")],Uc=new Set(["date","month","datetime-local","time","week"]),Yc=/^(\d|Arrow(Up|Down|Left|Right)|Backspace|Delete)$/,ba=Symbol.for("financeapp.camposFecha");function Wc(e){if(e.ownerDocument.activeElement===e)return!0;try{return e.matches(":focus-within")}catch{return!1}}function co(e){return!!e&&e.tagName==="INPUT"&&Uc.has(e.type)}function Jc(e=window){if(e[ba])return e[ba];const t=new WeakSet,a=new WeakSet,o=new WeakSet;function s(l){if(t.delete(l),!!a.has(l)&&(a.delete(l),!!l.isConnected)){o.add(l);try{l.dispatchEvent(new Event("change",{bubbles:!0}))}finally{o.delete(l)}}}const n=l=>{co(l.target)&&(l.key==="Enter"?s(l.target):Yc.test(l.key)&&t.add(l.target))},i=l=>{const u=l.target;!co(u)||o.has(u)||!t.has(u)||Wc(u)&&(l.stopImmediatePropagation(),a.add(u))},r=l=>{co(l.target)&&s(l.target)};e.addEventListener("keydown",n,!0),e.addEventListener("change",i,!0),e.addEventListener("blur",r,!0);const c=()=>{e.removeEventListener("keydown",n,!0),e.removeEventListener("change",i,!0),e.removeEventListener("blur",r,!0),delete e[ba]};return e[ba]=c,c}const lo="aviso-guardado";function Kc(e){const t=e.doc??document,a=e.contenedor??(()=>t.getElementById("toast-container")),o=e.msExito??1800,s=e.cambios.crearMarca("guardado");let n="oculto",i=!1,r=null,c=null;function l(){var g;r&&clearTimeout(r),r=null,(g=t.getElementById(lo))==null||g.remove()}function u(){if(n==="oculto")return l();const g=a();if(!g)return;let b=t.getElementById(lo);b||(b=t.createElement("div"),b.id=lo,g.appendChild(b)),b.className=`toast toast-guardado toast-guardado--${n}`,b.style.display="flex",b.style.alignItems="center",b.style.gap="12px",b.textContent="";const y=t.createElement("span");if(y.style.flex="1",b.appendChild(y),n==="pendiente")y.textContent="Tienes cambios sin guardar.",b.appendChild(d("Guardar ahora","btn-primary btn-sm",()=>void p())),b.appendChild(d("Ocultar","btn-secondary btn-sm",()=>{i=!0,n="oculto",u()}));else if(n==="subiendo"){y.textContent="Subiendo…";const f=t.createElement("span");f.className="guardado-giro",f.setAttribute("aria-hidden","true"),b.appendChild(f)}else n==="guardado"?y.textContent="¡Guardado!":n==="error"&&(y.textContent="No se ha podido guardar.",b.appendChild(d("Reintentar","btn-primary btn-sm",()=>void p())))}function d(g,b,y){const f=t.createElement("button");return f.type="button",f.className=b,f.textContent=g,f.style.flexShrink="0",f.addEventListener("click",y),f}async function p(){if(c)return c;r&&clearTimeout(r);const g=e.cambios.revision();return n="subiendo",u(),c=(async()=>{try{await e.guardar(),s.alDia(g),n="guardado",u(),r=setTimeout(()=>{n=s.pendiente()?"pendiente":"oculto",n==="pendiente"&&(i=!1),u()},o)}catch(b){console.error("[guardado] no se ha podido subir la copia:",b),n=e.hayDestino()?"error":"oculto",u()}finally{c=null}})(),c}const v=e.cambios.suscribir(()=>{e.hayDestino()&&(i=!1,n!=="subiendo"&&(n="pendiente",u()))});return{estado:()=>i&&n==="oculto"?"oculto":n,guardarAhora:p,hayPendiente:()=>s.pendiente(),detener(){v(),l()}}}function Qc({document:e=document,isEnabled:t}={}){const a=new Map;let o=null;function s(g){return`view-${g}`}function n(g){const b=e.getElementById(s(g.route));if(b)return b;const y=e.querySelector(".view-container");if(!y)return null;const f=e.createElement("div");return f.id=s(g.route),f.className="view hidden",y.appendChild(f),f}function i(g){if(e.querySelector(`.nav-btn[data-view="${g.route}"]`))return;const b=e.querySelectorAll(".nav-section"),y=b[g.seccion??Math.max(0,b.length-1)];if(!y)return;const f=e.createElement("button");f.className="nav-btn",f.dataset.view=g.route;const h=g.iconoEmoji?`<span class="nav-emoji" aria-hidden="true">${g.iconoEmoji}</span>`:g.iconoPath?`<svg viewBox="0 0 24 24"><path d="${g.iconoPath}"/></svg>`:"";f.innerHTML=`${h}<span>${g.nombre}</span>`,y.appendChild(f),f.addEventListener("click",()=>{const w=globalThis.Router;w==null||w.navigate(g.route)})}function r(g){a.set(g.route,g),n(g),i(g)}function c(){return[...a.keys()].filter(g=>{const b=a.get(g);return!t||t(b.flagId??b.id)})}function l(g){return c().includes(g)}function u(g){const b=a.get(g);if(!b||t&&!t(b.flagId??b.id))return!1;const y=n(b);if(!y)return!1;if(o&&o!==g){const f=a.get(o),h=e.getElementById(s(o));f!=null&&f.unmount&&h&&f.unmount(h)}return b.mount(y),o=g,!0}function d(){o&&u(o)}function p(){const g={};for(const[b,y]of a)g[b]=y.flagId??y.id;return g}function v(){for(const g of a.values())n(g),i(g)}return{register:r,routes:c,has:l,mount:u,rerender:d,flagPorRuta:p,attachToShell:v,get activa(){return o}}}const Xc="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4l5 2.18V11c0 3.5-2.33 6.79-5 7.93-2.67-1.14-5-4.43-5-7.93V7.18L12 5z";function uo(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function Zc(e){const{store:t}=e,a=e.hoy??ne,o=()=>K(a()),s=()=>t.get("config").margenesSeguridad??[];function n(v){var g;t.patchConfig({margenesSeguridad:v}),(g=e.onDatosCambiados)==null||g.call(e)}function i(v,g){const b=s().map(f=>({...f,puntos:(f.puntos??[]).map(h=>({...h}))})),y=b.find(f=>f._id===v);y&&(g(y),n(b))}function r(v){const g=t.get("config"),b=La(v,t.get("expenses"),g,t.get("loans"),a(),!1,o());return D(b)}function c(v,g,b){const y=g.tipo==="fijo",f=y?"":`<span class="text-sm" style="color:var(--text3)">${m(D((g.meses??0)*b))}</span>`;return`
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
      </tr>`}function l(v,g,b){const y=v.cuentas&&v.cuentas.length>0?v.cuentas.map(S=>{var I;return((I=g.find(C=>C._id===S))==null?void 0:I.nombre)??S}).join(", "):"Todas las cuentas activas",h=[...v.puntos??[]].sort((S,I)=>S.fecha.localeCompare(I.fecha)).map(S=>c(v,S,b)).join(""),w=v.activo?`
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
        ${w}
      </div>`}function u(v,g){const b=g?s().find(w=>w._id===g):null,y=t.get("accounts").filter(w=>w.activo),f=new Set((b==null?void 0:b.cuentas)??[]),h=y.map(w=>`
        <label class="tag" data-chip="${m(w._id)}" style="cursor:pointer;${f.has(w._id)?"border-color:var(--accent);color:var(--accent)":""}">
          <input type="checkbox" class="mg-acc-chip" value="${m(w._id)}" ${f.has(w._id)?"checked":""} style="display:none"/>
          ${m(w.nombre)}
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
          <div class="form-group"><label class="form-label">Fecha</label><input class="form-input" type="date" id="mg-p-fecha" value="${m(ne())}"/></div>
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
      </div>`}function d(v,g){const b=document.getElementById("modal-overlay"),y=ke();!b||!y||(u(y,v),b.classList.remove("hidden"),ae(y,".mg-acc-chip",f=>{const h=f,w=y.querySelector(`[data-chip="${h.value}"]`);w&&(w.style.cssText=`cursor:pointer;${h.checked?"border-color:var(--accent);color:var(--accent)":""}`)}),ae(y,"#mg-p-tipo",f=>{const h=f.value==="fijo",w=y.querySelector("#mg-p-importe-wrap"),S=y.querySelector("#mg-p-meses-wrap");w&&(w.style.display=h?"":"none"),S&&(S.style.display=h?"none":"")}),B(y,"[data-cerrar-form]",()=>b.classList.add("hidden")),B(y,"[data-guardar-margen]",f=>{var C,F,A,T,R;const h=f.getAttribute("data-guardar-margen")||"",w=((C=y.querySelector("#mg-nombre"))==null?void 0:C.value.trim())??"";if(!w)return V("El nombre es obligatorio","err");const S=[...y.querySelectorAll(".mg-acc-chip:checked")].map(_=>_.value),I=s().map(_=>({..._}));if(h){const _=I.findIndex(x=>x._id===h);if(_===-1)return V("Margen no encontrado","err");I[_]={...I[_],nombre:w,cuentas:S}}else{const _=((F=y.querySelector("#mg-p-tipo"))==null?void 0:F.value)??"fijo",x={_id:uo(),fecha:((A=y.querySelector("#mg-p-fecha"))==null?void 0:A.value)||ne(),tipo:_,importe:parseFloat(((T=y.querySelector("#mg-p-importe"))==null?void 0:T.value)??"0")||0,meses:parseFloat(((R=y.querySelector("#mg-p-meses"))==null?void 0:R.value)??"1")||1};I.push({_id:uo(),nombre:w,activo:!0,cuentas:S,puntos:[x]})}n(I),V(h?"Margen actualizado":"Margen creado"),b.classList.add("hidden"),g()}))}function p(v){const g=s(),b=t.get("accounts"),y=Lt(t.get("expenses"),o());v.innerHTML=`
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
             </div>`:g.map(h=>l(h,b,y)).join("")}`;const f=()=>p(v);B(v,"[data-nuevo-margen]",()=>d(null,f)),B(v,"[data-editar-margen]",h=>d(h.getAttribute("data-editar-margen"),f)),B(v,"[data-borrar-margen]",h=>{Se("¿Eliminar este margen de seguridad?")&&(n(s().filter(w=>w._id!==h.getAttribute("data-borrar-margen"))),V("Margen eliminado"),f())}),ae(v,"[data-toggle-margen]",h=>{const w=h.getAttribute("data-toggle-margen");i(w,S=>{S.activo=h.checked}),f()}),B(v,"[data-add-punto]",h=>{const w=h.getAttribute("data-add-punto");i(w,S=>{S.puntos=[...S.puntos??[],{_id:uo(),fecha:ne(),tipo:"fijo",importe:0,meses:1}]}),f()}),B(v,"[data-borrar-punto]",h=>{const w=h.closest("[data-punto]");if(!w)return;const S=w.dataset.margen,I=w.dataset.punto;i(S,C=>{C.puntos=(C.puntos??[]).filter(F=>F._id!==I)}),f()}),ae(v,"[data-campo]",h=>{const w=h.closest("[data-punto]");if(!w)return;const S=h.getAttribute("data-campo"),I=h.value;i(w.dataset.margen,C=>{const F=(C.puntos??[]).find(A=>A._id===w.dataset.punto);F&&(S==="fecha"?F.fecha=I:S==="tipo"?F.tipo=I:S==="importe"?F.importe=parseFloat(I)||0:F.meses=parseFloat(I)||0)}),f()})}return{id:"margenes",route:"margenes",nombre:"Márgenes de seguridad",flagId:"margenes",seccion:2,iconoPath:Xc,mount:p}}const el=[...Array.from({length:31},(e,t)=>String(t+1)),"ultimo"],tl=[["1","1º"],["2","2º"],["3","3º"],["4","4º"],["5","5º"],["-1","Último"]],al=[["1","lunes"],["2","martes"],["3","miércoles"],["4","jueves"],["5","viernes"],["6","sábado"],["0","domingo"]];function ol(e){const t=e||"";if(t.startsWith("dia:"))return{modo:"dia",dia:t.slice(4)||"1",nth:"1",wd:"1"};if(t.startsWith("nthweekday:")){const[,a="1",o="1"]=t.split(":");return{modo:"nthweekday",dia:"1",nth:a,wd:o}}return{modo:"none",dia:"1",nth:"1",wd:"1"}}const po=(e,t)=>e.map(([a,o])=>`<option value="${m(a)}"${a===t?" selected":""}>${m(o)}</option>`).join("");function rn(e,t="dp"){const{modo:a,dia:o,nth:s,wd:n}=ol(e),i=po(el.map(r=>[r,r==="ultimo"?"Último día":r]),o);return`<div class="form-group" data-diapago="${m(t)}">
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
        <select class="form-select" data-dp-n style="width:auto;min-width:72px">${po(tl,s)}</select>
        <select class="form-select" data-dp-wd style="width:auto;min-width:105px">${po(al,n)}</select>
        del mes
      </span>
    </div>
  </div>`}function cn(e){var o,s,n;const t=e.querySelector("[data-diapago]");if(!t)return;const a=((o=t.querySelector("[data-dp-modo]"))==null?void 0:o.value)??"none";(s=t.querySelector("[data-dp-dia]"))==null||s.style.setProperty("display",a==="dia"?"":"none"),(n=t.querySelector("[data-dp-nth]"))==null||n.style.setProperty("display",a==="nthweekday"?"":"none")}function ln(e){const t=e.querySelector("[data-diapago]");if(!t)return"";const a=s=>{var n;return((n=t.querySelector(s))==null?void 0:n.value)??""},o=a("[data-dp-modo]");return o==="dia"?`dia:${a("[data-dp-dnum]")}`:o==="nthweekday"?`nthweekday:${a("[data-dp-n]")}:${a("[data-dp-wd]")}`:""}const sl={partesIguales:"partes iguales",porcentaje:"%",importe:"€ exactos"};function nl(e,t){const a=new Set(((t==null?void 0:t.participantes)??[]).map(o=>o.personaId));return e.filter(o=>o.activo||a.has(o._id))}function Et(e,t,a,o){if(a.filter(c=>c.activo).length<2)return"";const s=(t==null?void 0:t.modo)??"",n=new Map(((t==null?void 0:t.participantes)??[]).map(c=>[c.personaId,c.valor])),i=s==="porcentaje"||s==="importe",r=c=>{const l=n.has(c._id),u=n.get(c._id);return`<label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text2);padding:3px 0">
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
      ${nl(a,t).map(r).join("")}
    </div>
  </div>`}function At(e,t){var i;const a=e.querySelector(`[data-reparto="${t}"]`);if(!a)return;const o=((i=a.querySelector(`[data-reparto-modo="${t}"]`))==null?void 0:i.value)??"",s=a.querySelector(`[data-reparto-participantes="${t}"]`);s&&(s.style.display=o?"":"none");const n=o==="porcentaje"||o==="importe";a.querySelectorAll(`[data-reparto-valor="${t}"]`).forEach(r=>{r.style.display=n?"":"none"})}function Pt(e,t){var i;const a=e.querySelector(`[data-reparto="${t}"]`);if(!a)return;const o=((i=a.querySelector(`[data-reparto-modo="${t}"]`))==null?void 0:i.value)??"";if(!o)return;const s=[...a.querySelectorAll(".reparto-persona:checked")];if(s.length===0)return;const n=s.map(r=>{const c=r.value,l=a.querySelector(`[data-reparto-valor="${t}"][data-persona="${c}"]`),u=l?parseFloat(l.value):NaN;return Number.isFinite(u)?{personaId:c,valor:u}:{personaId:c}});return{modo:o,participantes:n}}function dn(e,t){return!e||e.participantes.length===0?"":`${e.participantes.map(o=>{var s;return((s=t.find(n=>n._id===o.personaId))==null?void 0:s.nombre)??"?"}).join(", ")} (${sl[e.modo]})`}function mo(e,t,a){const o=dn(e,a),s=dn(t,a);return!o&&!s?"":o===s?`Reparto: ${o}`:[s&&`Paga: ${s}`,o&&`Consume: ${o}`].filter(Boolean).join(" · ")}const il="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z",rl=[["extraordinario","Único / Extraordinario"],["diaria","Diaria"],["mensual","Mensual"]];function cl(e){const t=e.hoy??ne,a={mostrarExpirados:!1,orden:"concepto",sentido:1,tipo:"",cuenta:"",desde:"",hasta:"",busqueda:"",tags:new Set},o=()=>{var f;return(f=e.onDatosCambiados)==null?void 0:f.call(e)},s=()=>e.store.get("accounts"),n=f=>{var h;return((h=s().find(w=>w._id===(f||"default")))==null?void 0:h.nombre)??(f||"default")};function i(){const f=t();let h=[...e.store.get("expenses")];if(a.mostrarExpirados||(h=h.filter(w=>!w.fechaFin||w.fechaFin>=f)),a.tipo&&(h=h.filter(w=>w.tipo===a.tipo)),a.cuenta&&(h=h.filter(w=>(w.cuenta||"default")===a.cuenta)),a.desde&&(h=h.filter(w=>(w.fechaInicio??"")>=a.desde)),a.hasta&&(h=h.filter(w=>(w.fechaInicio??"")<=a.hasta)),a.busqueda){const w=a.busqueda.toLowerCase();h=h.filter(S=>S.concepto.toLowerCase().includes(w))}return a.tags.size>0&&(h=h.filter(w=>(w.tags||[]).some(S=>a.tags.has(S)))),h.sort((w,S)=>{const I=w[a.orden]??"",C=S[a.orden]??"";return typeof I=="number"&&typeof C=="number"?(I-C)*a.sentido:String(I).localeCompare(String(C))*a.sentido})}function r(){return[...new Set(e.store.get("expenses").flatMap(f=>f.tags||[]))].filter(Boolean).sort()}function c(f,h){const w=a.orden===f?a.sentido===1?"↑":"↓":"";return`<span class="exp-col-head" data-orden="${f}">${m(h)} <span class="sort-arrow">${w}</span></span>`}function l(f,h=!1){return(h?'<option value="">Todas las cuentas</option>':"")+s().filter(S=>S.activo!==!1).map(S=>`<option value="${m(S._id)}"${S._id===f?" selected":""}>${m(S.nombre)}</option>`).join("")}function u(f){const h=f.tipo==="transferencia",w=mo(f.repartoConsumo,f.repartoPago,e.store.get("personas")),S=qa(f.diaPago??""),I=f.tipoFrecuencia==="extraordinario"?"Único":`Cada ${f.frecuencia??1} ${f.tipoFrecuencia==="diaria"?"día(s)":"mes(es)"}${S?` · ${S}`:""}`,C=!!f.fechaFin&&f.fechaFin<t(),F=h?'<span class="badge badge-purple">⇄ transf.</span>':f.tipo==="ingreso"?'<span class="badge badge-active">ingreso</span>':'<span class="badge badge-red">gasto</span>',A=h?`${m(n(f.cuenta))} → ${m(n(f.cuentaDestino))}`:m(n(f.cuenta)),T=(f.tags||[]).map(R=>`<span class="tag${a.tags.has(R)?" active":""}" data-tag="${m(R)}" title="Filtrar por ${m(R)}">${m(R)}</span>`).join("");return`<div class="exp-table-row">
      <div>
        <div style="font-weight:500">${m(f.concepto)}</div>
        <div class="tag-list mt-4">${T}</div>
      </div>
      <div>${F}</div>
      <div class="num ${f.tipo==="ingreso"?"pos":h?"":"neg"}">${h?"⇄ ":""}${m(D(f.cuantia))}</div>
      <div class="text-sm">${m(I)}</div>
      <div class="text-sm exp-col-hide">${A}</div>
      <div class="flex gap-8 items-center exp-col-hide">
        <label class="toggle"><input type="checkbox" data-activo="${m(f._id)}"${f.activo?" checked":""}/><span class="toggle-slider"></span></label>
        ${f.tipo==="gasto"&&f.clasificacion==="deseo"?'<span class="badge" style="background:rgba(255,209,102,0.15);color:#ffb020" title="Gasto clasificado como deseo">deseo</span>':""}
        ${f.tipo==="gasto"&&f.clasificacion===null?'<span class="badge badge-inactive" title="Excluido del análisis de distribución">sin clasificar</span>':""}
        ${f.basico?'<span class="badge badge-orange" title="Gasto básico">⚑ básico</span>':""}
        ${f.tipo==="gasto"&&f.imprevisto?'<span class="badge" style="background:rgba(213,81,129,0.14);color:#e87ba4" title="Cuenta como imprevisto en «Este mes»">imprevisto</span>':""}
        ${f.tipo==="gasto"&&!f.imprevisto&&na(f)?'<span class="badge" style="background:rgba(77,159,255,0.12);color:#4d9fff" title="Cuenta como factura en «Este mes»">factura</span>':""}
        ${f.ajustadaDesdeId?`<span class="badge" style="background:rgba(99,179,237,0.12);color:#63b3ed" title="Creada por un ajuste automático el ${m(f.ajustadaEn??"")}">ajustada</span>`:""}
        ${w?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(w)}">👥 reparto</span>`:""}
        ${C?'<span class="badge badge-inactive">Exp.</span>':""}
      </div>
      <div class="flex gap-8" style="flex-wrap:nowrap;align-items:center">
        <button class="btn-icon" data-duplicar="${m(f._id)}" title="Duplicar"><svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></button>
        <button class="btn-icon" data-editar="${m(f._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger" data-borrar="${m(f._id)}">✕</button>
      </div>
    </div>`}function d(f){const h=i(),w=r();f.innerHTML=`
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
      ${w.length>0?`<div class="tag-filter-bar">
              <span class="text-sm" style="color:var(--text3);white-space:nowrap">Etiquetas:</span>
              ${w.map(S=>`<span class="tag${a.tags.has(S)?" active":""}" data-tag="${m(S)}">${m(S)}</span>`).join("")}
              ${a.tags.size>0?'<button class="btn-secondary btn-sm" data-limpiar-tags style="white-space:nowrap">✕ Limpiar etiquetas</button>':""}
            </div>`:""}
      <div class="card" style="padding:0;overflow:hidden">
        <div class="exp-table-head">
          ${c("concepto","Concepto")} ${c("tipo","Tipo")} ${c("cuantia","Cuantía")} ${c("tipoFrecuencia","Frecuencia")}
          <span class="exp-col-head exp-col-hide">Cuenta</span> <span class="exp-col-head exp-col-hide">Básico/Estado</span> <span></span>
        </div>
        ${h.length===0?'<div class="text-sm" style="text-align:center;padding:30px">Sin resultados.</div>':h.map(u).join("")}
      </div>`}function p(f){const h=(f==null?void 0:f.tipo)==="transferencia",w=e.store.get("personas"),S=(I,C,F,A,T="")=>`<div class="form-group"><label class="form-label">${m(C)}</label>
       <input class="form-input" type="${F}" id="${I}" value="${m(A)}" placeholder="${m(T)}"/></div>`;return`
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
            ${rl.map(([I,C])=>`<option value="${I}"${((f==null?void 0:f.tipoFrecuencia)??"mensual")===I?" selected":""}>${m(C)}</option>`).join("")}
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
          <div class="mt-8">${rn(f==null?void 0:f.diaPago,"exp")}</div>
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
                  <option value=""${(f==null?void 0:f.esFactura)===void 0?" selected":""}>Automático${f?` (ahora: ${na({...f,esFactura:void 0})?"sí":"no"})`:""}</option>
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
          ${h?"":`${Et("Reparto de consumo",f==null?void 0:f.repartoConsumo,w,"consumo")}
                 ${Et("Reparto de pago",f==null?void 0:f.repartoPago,w,"pago")}`}
        </div>
      </details>

      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-cancelar>Cancelar</button>
        <button class="btn-primary" data-guardar="${m((f==null?void 0:f._id)??"")}">Guardar</button>
      </div>`}function v(f){var S;const h=((S=f.querySelector("#ef-tipo"))==null?void 0:S.value)??"gasto",w=(I,C)=>{const F=f.querySelector(I);F&&(F.style.display=C?"":"none")};w("#ef-destino-wrap",h==="transferencia"),w("#ef-basico-wrap",h!=="transferencia"),w("#ef-irpf-wrap",h==="ingreso"),w("#ef-clasificacion-wrap",h==="gasto"),w("#ef-factura-wrap",h==="gasto"),w("#ef-imprevisto-wrap",h==="gasto")}function g(f,h,w){const S=document.getElementById("modal-overlay"),I=ke();!S||!I||(I.innerHTML=`<div class="modal-title">${m(h)}</div>${p(f)}`,S.classList.remove("hidden"),ae(I,"#ef-tipo",()=>v(I)),ae(I,"[data-dp-modo]",()=>cn(I)),ae(I,'[data-reparto-modo="consumo"]',()=>At(I,"consumo")),ae(I,'[data-reparto-modo="pago"]',()=>At(I,"pago")),B(I,"[data-cancelar]",()=>S.classList.add("hidden")),B(I,"[data-guardar]",C=>{b(I,C.getAttribute("data-guardar")||"")&&(S.classList.add("hidden"),w())}))}function b(f,h){const w=P=>{var q;return((q=f.querySelector(P))==null?void 0:q.value)??""},S=P=>{var q;return!!((q=f.querySelector(P))!=null&&q.checked)},I=w("#ef-tipo")||"gasto",C=I==="transferencia",F=w("#ef-concepto").trim(),A=parseFloat(w("#ef-cuantia").replace(",",".")),T=w("#ef-fecha-ini"),R=w("#ef-fecha-fin")||null,_=F?!Number.isFinite(A)||A<=0?"La cuantía debe ser mayor que 0 (el signo lo pone el tipo: gasto o ingreso)":T?R&&R<T?"La fecha de fin no puede ser anterior a la de inicio":C&&w("#ef-cuenta")===(w("#ef-cuenta-dest")||"default")?"En una transferencia, la cuenta de destino tiene que ser distinta de la de origen":"":"Indica la fecha de inicio":"Escribe un concepto";if(_)return V(_,"err"),!1;const x=w("#ef-tags").split(",").map(P=>P.trim()).filter(P=>P&&P!=="transferencia"),$=C?[...new Set([...x,"transferencia"])]:[...new Set(x)],E=w("#ef-clasificacion"),M={concepto:F,tipo:I,cuantia:A,frecuencia:parseInt(w("#ef-frecuencia"),10)||1,tipoFrecuencia:w("#ef-tipo-frec")||"mensual",fechaInicio:T,fechaFin:R,diaPago:ln(f),cuenta:w("#ef-cuenta"),cuentaDestino:C?w("#ef-cuenta-dest")||"default":void 0,activo:S("#ef-activo"),basico:!C&&S("#ef-basico"),sujetoIRPF:!C&&S("#ef-sujetoIRPF"),clasificacion:I==="gasto"?E||null:void 0,esFactura:I==="gasto"?w("#ef-factura")==="si"?!0:w("#ef-factura")==="no"?!1:void 0:void 0,imprevisto:I==="gasto"&&S("#ef-imprevisto")?!0:void 0,tags:$,repartoConsumo:C?void 0:Pt(f,"consumo"),repartoPago:C?void 0:Pt(f,"pago")};return h?(e.store.updateItem("expenses",h,M),V("Actualizado")):(e.store.addItem("expenses",M),V("Creado")),o(),!0}function y(f,h){const w=f.querySelector("[data-busqueda]");let S;w==null||w.addEventListener("input",()=>{clearTimeout(S),S=setTimeout(()=>{a.busqueda=w.value,h();const I=f.querySelector("[data-busqueda]");I==null||I.focus(),I==null||I.setSelectionRange(I.value.length,I.value.length)},250)}),ae(f,"[data-expirados]",I=>{a.mostrarExpirados=I.checked,h()}),ae(f,"[data-f-tipo]",I=>{a.tipo=I.value,h()}),ae(f,"[data-f-cuenta]",I=>{a.cuenta=I.value,h()}),ae(f,"[data-f-desde]",I=>{a.desde=I.value,h()}),ae(f,"[data-f-hasta]",I=>{a.hasta=I.value,h()}),B(f,"[data-limpiar]",()=>{a.tipo="",a.cuenta="",a.desde="",a.hasta="",a.busqueda="",a.tags=new Set,h()}),B(f,"[data-limpiar-tags]",()=>{a.tags=new Set,h()}),B(f,"[data-tag]",I=>{const C=I.getAttribute("data-tag");a.tags.has(C)?a.tags.delete(C):a.tags.add(C),h()}),B(f,"[data-orden]",I=>{const C=I.getAttribute("data-orden");a.orden===C?a.sentido=a.sentido===1?-1:1:(a.orden=C,a.sentido=1),h()}),B(f,"[data-nuevo]",()=>g(null,"Nuevo gasto/ingreso",h)),B(f,"[data-editar]",I=>{const C=e.store.get("expenses").find(F=>F._id===I.getAttribute("data-editar"));C&&g(C,"Editar",h)}),B(f,"[data-duplicar]",I=>{const C=e.store.get("expenses").find(T=>T._id===I.getAttribute("data-duplicar"));if(!C)return;const{_id:F,...A}=C;g({...A,concepto:`${C.concepto} (copia)`},"Duplicar movimiento",h)}),B(f,"[data-borrar]",I=>{Se("¿Eliminar?")&&(e.store.removeItem("expenses",I.getAttribute("data-borrar")),V("Eliminado"),o(),h())}),ae(f,"[data-activo]",I=>{const C=I;e.store.updateItem("expenses",C.getAttribute("data-activo"),{activo:C.checked}),o(),h()})}return{id:"expenses",route:"expenses",nombre:"Gastos e Ingresos",flagId:"expenses",seccion:1,iconoPath:il,iconoEmoji:"💸",mount(f){const h=()=>d(f);d(f),f.dataset.wired!=="1"&&(y(f,h),f.dataset.wired="1")}}}function ha(e,t,a){return e.reduce((o,s)=>{if(s.esAmortizacion)return o;const n=Ye(t,a,s.fecha);return o+(n>0?s.interes/n:s.interes)},0)}function un(e,t,a,o){return e.reduce((s,n)=>{const i=Ye(t,a,n.fecha),r=n.esAmortizacion?n.amortizacion+n.comisionAmort:n.cuota;return s+(i>0?r/i:r)},0)+o}function ll(e,t,a){const o=e.amortizaciones||[];return o.map((s,n)=>{const i=$e({...e,amortizaciones:o.slice(0,n)}),r=$e({...e,amortizaciones:o.slice(0,n+1)});return{nominal:i.totalIntereses-r.totalIntereses,real:ha(i.tabla,t,a)-ha(r.tabla,t,a)}})}const fo=(e,t,a="",o="")=>`<div class="stat-card">
     <div class="stat-label">${m(e)}</div>
     <div class="stat-value ${o}">${t}</div>
     ${a}
   </div>`;function dl(e,t){const a=ko(e),o=(e.amortizaciones||[]).length>0,s=t.periodos.length>0,n=t.usarInflacion&&s,i=s?Oo(t.periodos,e.fechaInicio||t.hoy,a.fechaFin||t.hoy,0):0,r=s?Bo(e.tin||0,i):null,c=o&&s?ll(e,t.periodos,t.hoy):[],l=c.length?ha(a.sinAmort.tabla,t.periodos,t.hoy)-ha(a.tabla,t.periodos,t.hoy):null,u=l===null?null:l-a.costeTotalAmort,d=n?un(a.tabla,t.periodos,t.hoy,a.comAp):null,p=n&&o?un(a.sinAmort.tabla,t.periodos,t.hoy,a.comAp):null;return`<div class="loan-card" style="${t.completado?"opacity:0.65":""}">
    <div class="loan-card-header" data-toggle-loan="${m(e._id)}">
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        <span class="loan-card-title">${m(e.nombre)}</span>
        ${t.completado?'<span class="badge badge-active" style="background:rgba(var(--accent-rgb),0.15);color:var(--accent)">✓ Finalizado</span>':""}
        ${e.simulacion?'<span class="badge badge-sim">SIM</span>':""}
        ${e.activo?"":'<span class="badge badge-inactive">Inactivo</span>'}
        ${e.tipoTasa==="variable"?'<span class="badge badge-orange">Variable</span>':""}
        ${e.basico!==!1?'<span class="badge badge-orange" title="Cuota incluida en el colchón económico">⚑ básico</span>':""}
        ${(()=>{const v=mo(e.repartoConsumo,e.repartoPago,t.personas);return v?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(v)}">👥 reparto</span>`:""})()}
        ${(e.tags||[]).map(v=>`<span class="tag">${m(v)}</span>`).join("")}
      </div>
      <div class="loan-card-meta">
        <span class="loan-tin">${m(e.tin)}%</span>
        <span class="text-sm">${m(D(a.cuota))}/mes</span>
        <span class="text-sm">${m(a.fechaFin||"—")}</span>
        <button class="btn-icon" data-amort-loan="${m(e._id)}" title="Añadir amortización"><svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg></button>
        <button class="btn-icon" data-editar-loan="${m(e._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger" data-borrar-loan="${m(e._id)}">✕</button>
      </div>
    </div>
    <div class="loan-card-body" data-body-loan="${m(e._id)}">

      <div class="grid-4 mb-12">
        ${fo("Cuota mensual",m(D(a.cuota)),t.cuotaMes>0?`<div class="stat-sub" style="color:var(--accent)">Este mes: ${m(D(t.cuotaMes))}</div>`:"")}
        ${fo("Total intereses",m(D(a.totalIntereses)),o?`<div class="stat-sub" style="text-decoration:line-through;color:var(--text3)" title="Sin amortizaciones">${m(D(a.sinAmort.totalIntereses))}</div>`:"","neg")}
        <div class="stat-card">
          <div class="stat-label">Fecha fin</div>
          <div class="stat-value" style="font-size:14px">${m(a.fechaFin||"—")}</div>
          ${o&&a.fechaFin!==a.sinAmort.fechaFin?`<div class="stat-sub" style="text-decoration:line-through;color:var(--text3)" title="Sin amortizaciones">${m(a.sinAmort.fechaFin||"—")}${a.ahorroTiempo>0?` (−${a.ahorroTiempo}m)`:""}</div>`:""}
        </div>
        ${fo("Total pagado",m(D(a.totalPagado)),e.capital?`<div class="stat-sub">Capital: ${m(D(e.capital))}</div>`:"","neg")}
      </div>

      <div class="grid-2 mb-12" style="gap:10px">
        <div class="stat-card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
          <div><div class="stat-label">TAE</div><div class="stat-value">${m(jo(a.tae))}</div></div>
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
          <div><div class="stat-label">Capital</div><div class="stat-value">${m(D(e.capital))}</div></div>
          <div><div class="stat-label">Apertura</div><div class="stat-value neg">${m(D(a.comAp))}</div></div>
          <div><div class="stat-label">Inicio</div><div class="stat-value" style="font-size:14px">${m(e.fechaInicio)}</div></div>
          ${e.diaPago?`<div><div class="stat-label">Día de cobro</div><div class="stat-value" style="font-size:14px">${m(qa(e.diaPago))}</div></div>`:""}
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
                        <div><div class="stat-label">Ahorro intereses <span style="font-size:10px;color:var(--text3)">(nominal)</span></div><div class="num pos">${m(D(a.ahorroIntereses))}</div></div>
                        <div title="Intereses ahorrados en euros de hoy, descontando la inflación proyectada">
                          <div class="stat-label">Ahorro intereses <span style="font-size:10px;color:var(--yellow)">real (€ hoy)</span></div>
                          <div class="num pos" style="color:var(--yellow)">${m(D(l))}</div>
                        </div>
                        <div><div class="stat-label">Coste amortizaciones</div><div class="num neg">${m(D(a.costeTotalAmort))}</div></div>
                        <div><div class="stat-label">Ahorro neto <span style="font-size:10px;color:var(--text3)">(nominal)</span></div><div class="num ${a.ahorroNeto>=0?"pos":"neg"}">${m(D(a.ahorroNeto))}</div></div>
                        <div title="Ahorro neto en euros de hoy">
                          <div class="stat-label">Ahorro neto <span style="font-size:10px;color:var(--yellow)">real (€ hoy)</span></div>
                          <div class="num ${(u??0)>=0?"pos":"neg"}" style="color:var(--yellow)">${m(D(u??0))}</div>
                        </div>
                        <div><div class="stat-label">Plazo acortado</div><div class="num pos">${a.ahorroTiempo>0?`${a.ahorroTiempo} meses`:"—"}</div></div>
                      </div>
                      <div style="font-size:10px;color:var(--text3);margin-top:4px">Real = euros de hoy descontando una inflación media del ${i.toFixed(1)}% anual</div>`:`<div class="grid-4" style="gap:8px">
                        <div><div class="stat-label">Ahorro intereses</div><div class="num pos">${m(D(a.ahorroIntereses))}</div></div>
                        <div><div class="stat-label">Coste amortizaciones</div><div class="num neg">${m(D(a.costeTotalAmort))}</div></div>
                        <div><div class="stat-label">Ahorro neto</div><div class="num ${a.ahorroNeto>=0?"pos":"neg"}">${m(D(a.ahorroNeto))}</div></div>
                        <div><div class="stat-label">Plazo acortado</div><div class="num pos">${a.ahorroTiempo>0?`${a.ahorroTiempo} meses`:"—"}</div></div>
                      </div>`}
             </div>`:""}

      ${d!==null?ul(e,a.totalPagado,d,p):""}

      <div class="card-title">Cuadro de amortización</div>
      <div class="table-wrap"><table>
        <thead><tr>
          <th>Mes</th><th>Fecha</th><th>Cuota</th><th>Intereses</th><th>Amort.</th><th>Cap. pendiente</th>
          ${n?'<th title="Valor de la cuota en euros de hoy descontando la inflación acumulada">Precio real (€ hoy)</th>':""}
          <th></th>
        </tr></thead>
        <tbody>${a.tabla.map(v=>pl(v,n,t)).join("")}</tbody>
      </table></div>

      ${o?`<div class="card-title mt-12">Amortizaciones programadas</div>
             ${(e.amortizaciones||[]).map((v,g)=>ml(e._id,v,c[g]??null)).join("")}`:""}
    </div>
  </div>`}function ul(e,t,a,o){const s=e.tipoTasa==="variable"?'<div class="text-sm mt-8" style="color:var(--text3)">⚠ Tipo variable: el beneficio real dependerá de cómo evolucione el índice de referencia.</div>':"";if(o!==null){const r=o-a,c=r>=0;return`<div class="card mb-12" style="background:var(--bg3);padding:12px">
      <div class="card-title" style="margin-bottom:8px;color:var(--yellow)">📉 Coste ajustado a inflación</div>
      <div class="grid-3" style="gap:8px">
        <div><div class="stat-label">Real sin amortizar (€ hoy)</div><div class="num neg">${m(D(o))}</div></div>
        <div><div class="stat-label">Real con amortizar (€ hoy)</div><div class="num neg">${m(D(a))}</div></div>
        <div><div class="stat-label">${c?"Ahorro real neto":"Sobrecoste real neto"}</div>
             <div class="num ${c?"pos":"neg"}">${c?"−":"+"}${m(D(Math.abs(r)))}</div></div>
      </div>
      <div class="text-sm mt-4" style="color:var(--text3)">Comparación en euros de hoy: cuánto ahorran las amortizaciones en términos reales.</div>
      ${s}
    </div>`}const n=t-a,i=n>=0;return`<div class="card mb-12" style="background:var(--bg3);padding:12px">
    <div class="card-title" style="margin-bottom:8px;color:var(--yellow)">📉 Coste ajustado a inflación</div>
    <div class="grid-3" style="gap:8px">
      <div><div class="stat-label">Coste total nominal</div><div class="num neg">${m(D(t))}</div></div>
      <div><div class="stat-label">Coste total en € de hoy</div><div class="num ${i?"pos":"neg"}">${m(D(a))}</div></div>
      <div><div class="stat-label">${i?"Ahorro por inflación":"Sobrecoste real"}</div>
           <div class="num ${i?"pos":"neg"}">${i?"−":"+"}${m(D(Math.abs(n)))}</div></div>
    </div>
    ${s}
  </div>`}function pl(e,t,a){let o="";if(t&&!e.esAmortizacion){const s=Ye(a.periodos,a.hoy,e.fecha);o=m(D(s>0?e.cuota/s:e.cuota))}return`<tr ${e.esAmortizacion?'style="background:var(--yellow-dim)"':""}>
    <td class="num">${e.esAmortizacion?"—":m(e.mes)}</td>
    <td class="num">${m(e.fecha)}</td>
    <td class="num">${e.esAmortizacion?"—":m(D(e.cuota))}</td>
    <td class="num ${e.interes>0?"neg":""}">${m(D(e.interes))}</td>
    <td class="num">${m(D(e.amortizacion))}</td>
    <td class="num">${m(D(e.capitalPendiente))}</td>
    ${t?`<td class="num pos" style="font-size:11px">${o}</td>`:""}
    <td>${e.esAmortizacion?`<span class="badge badge-sim">AMORT${e.simulacion?" SIM":""}</span>`:""}</td>
  </tr>`}function ml(e,t,a){return`<div class="amort-item" style="flex-wrap:wrap">
    <span class="num">${m(t.fecha)}</span>
    <span class="num">${m(D(t.cantidad))}</span>
    <span class="badge ${t.simulacion?"badge-sim":"badge-active"}">${t.simulacion?"SIM":"REAL"}</span>
    <span class="badge badge-blue">${t.tipo==="plazo"?"↓ plazo":"↓ cuota"}</span>
    ${a?`<span style="font-size:11px;color:var(--text3);margin-left:4px" title="Ahorro de intereses atribuible a esta amortización">
             Ahorro: <span class="pos">${m(D(a.nominal))}</span> nominal
             · <span style="color:var(--yellow)">${m(D(a.real))} real</span>
           </span>`:""}
    <button class="btn-icon" data-duplicar-amort="${m(e)}|${m(t._id)}" title="Duplicar" aria-label="Duplicar amortización"><svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></button>
    <button class="btn-icon" data-editar-amort="${m(e)}|${m(t._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
    <button class="btn-danger btn-sm" data-borrar-amort="${m(e)}|${m(t._id)}">✕</button>
  </div>`}const Ce=(e,t,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <input class="form-input" type="${a}" id="${e}" value="${m(o)}" placeholder="${m(s)}"/></div>`,Kt=(e,t,a,o)=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <select class="form-select" id="${e}">
     ${a.map(([s,n])=>`<option value="${m(s)}"${s===o?" selected":""}>${m(n)}</option>`).join("")}
   </select></div>`,Qt=(e,t,a,o="")=>`<label class="form-label">${m(t)}</label>
   <label class="toggle"><input type="checkbox" id="${e}"${a?" checked":""}/><span class="toggle-slider"></span></label>
   ${o?`<span class="text-sm" style="margin-left:6px">${m(o)}</span>`:""}`,fl=(e,t)=>e.filter(a=>a.activo!==!1).map(a=>`<option value="${m(a._id)}"${a._id===t?" selected":""}>${m(a.nombre)}</option>`).join("");function gl(e,t,a,o=ne()){return`
    <div class="grid-2">
      ${Ce("f-nombre","Nombre del préstamo","text",(e==null?void 0:e.nombre)??"","Ej: Hipoteca ING")}
      ${Ce("f-capital","Importe pendiente (€)","number",(e==null?void 0:e.capital)??"","150000")}
    </div>
    <div class="grid-3 mt-8">
      ${Ce("f-tin","Tipo de interés TIN (%)","number",(e==null?void 0:e.tin)??"","2.5")}
      ${Ce("f-meses","Plazo (meses)","number",(e==null?void 0:e.meses)??"","360")}
      ${Ce("f-fecha","Fecha de inicio","date",(e==null?void 0:e.fechaInicio)??o)}
    </div>

    <details class="form-advanced mt-12"${e!=null&&e._id?" open":""}>
      <summary class="form-advanced-summary">Opciones</summary>
      <div class="form-advanced-body">
        <div class="grid-2 mt-8">
          <div class="form-group"><label class="form-label">Cuenta bancaria</label>
            <select class="form-select" id="f-cuenta">${fl(t,(e==null?void 0:e.cuenta)??"default")}</select></div>
          ${rn(e==null?void 0:e.diaPago,"loan")}
        </div>
        <div class="mt-8">
          ${Kt("f-tipo-tasa","Tipo de interés",[["fijo","Tipo fijo — la cuota no varía"],["variable","Tipo variable — la cuota puede cambiar con el mercado"]],(e==null?void 0:e.tipoTasa)??"fijo")}
        </div>
        <div class="grid-2 mt-8">
          ${Ce("f-com-ap","Com. apertura (%)","number",(e==null?void 0:e.comisionApertura)??0,"1")}
          ${Ce("f-com-am","Com. amort. anticipada (%)","number",(e==null?void 0:e.comisionAmort)??0,"0.5")}
        </div>
        <div class="form-group mt-8">
          <label class="form-label">Etiquetas (separadas por coma)</label>
          <input class="form-input" type="text" id="f-tags" value="${m(((e==null?void 0:e.tags)??[]).join(", "))}" placeholder="hipoteca, vivienda"/>
        </div>
        <div class="form-row mt-8">
          ${Qt("f-basico","Gasto básico",(e==null?void 0:e.basico)!==!1,"Incluir la cuota en el cálculo del colchón económico")}
        </div>
        ${Et("Reparto de consumo",e==null?void 0:e.repartoConsumo,a,"consumo")}
        ${Et("Reparto de pago",e==null?void 0:e.repartoPago,a,"pago")}
        <div class="form-row mt-8" style="flex-wrap:wrap;row-gap:6px">
          ${Qt("f-activo","Activo",(e==null?void 0:e.activo)!==!1)}
          <span style="margin-left:12px"></span>
          ${Qt("f-sim","Simulación",!!(e!=null&&e.simulacion))}
          <span style="margin-left:12px"></span>
          ${Qt("f-mostrar-fin","Mostrar fin en dashboard",(e==null?void 0:e.mostrarFechaFinEnDashboard)!==!1)}
        </div>
      </div>
    </details>

    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-loan="${m((e==null?void 0:e._id)??"")}">Guardar</button>
    </div>`}function vl(e,t,a=ne()){return`
    <div class="grid-2">
      ${Ce("am-fecha","Fecha","date",(t==null?void 0:t.fecha)??a)}
      ${Ce("am-cant","Cantidad (€)","number",(t==null?void 0:t.cantidad)??"","10000")}
    </div>
    <div class="mt-8">
      ${Kt("am-tipo","Efecto",[["cuota","Reducir cuota (mantener plazo)"],["plazo","Reducir plazo (mantener cuota)"]],(t==null?void 0:t.tipo)??"cuota")}
    </div>
    <div class="form-row mt-8">
      ${Qt("am-sim","Simulación",!!(t!=null&&t.simulacion))}
    </div>
    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-amort="${m(e)}|${m((t==null?void 0:t._id)??"")}">${t!=null&&t._id?"Guardar cambios":"Añadir"}</button>
    </div>`}const bl="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z";function hl(e){const t=e.hoy??ne;let a=!1;const o=new Set;let s=null;const n=()=>{var C;return(C=e.onDatosCambiados)==null?void 0:C.call(e)};function i(C){const F=C.filter(T=>T.activo);if(F.length<2)return"";const A=(T,R)=>`<button class="btn-secondary btn-sm" data-persona-tab="${T===null?"":m(T)}"
               style="${s===T?"background:var(--accent);color:var(--on-accent);border-color:var(--accent)":""}">${m(R)}</button>`;return`<div class="flex gap-6 mb-8 flex-wrap">
      ${A(null,"Todas")}
      ${F.map(T=>A(T._id,T.nombre)).join("")}
    </div>`}function r(C){if(!C.activo||C.simulacion)return!1;const F=$e(C).tabla.filter(A=>!A.esAmortizacion);return F.length===0?!0:F[F.length-1].fecha<t()}function c(C,F){const A=t(),T=A.slice(0,7),R=new Map;let _=0;for(const x of C){if(!x.activo||x.simulacion||F.has(x._id)||(x.fechaInicio||"")>A)continue;const $=$e(x).tabla.filter(M=>!M.esAmortizacion&&M.fecha.startsWith(T)),E=$.length>0?$[0].cuota:0;R.set(x._id,E),_+=E}return{porLoan:R,total:_,activos:[...R.values()].filter(x=>x>0).length}}function l(C){const F=t().slice(0,7),A=[];for(const T of C){if(!T.activo||T.simulacion)continue;const R=$e(T).tabla.filter(x=>!x.esAmortizacion),_=R[R.length-1];_&&_.fecha.slice(0,7)===F&&A.push({loan:T,cuota:_.cuota})}return A}function u(C){return C.length<=1?C[0]??"":`${C.slice(0,-1).join(", ")} y ${C[C.length-1]}`}function d(C){const F=e.store.get("config"),A=F.dashboardStart,T=F.dashboardEnd,R=Math.max(1,(K(T).getTime()-K(A).getTime())/(30.44*864e5));let _=0;for(const x of C)!x.activo||x.simulacion||(_+=$e(x).tabla.filter($=>!$.esAmortizacion&&$.fecha>=A&&$.fecha<=T).reduce(($,E)=>$+E.cuota,0));return{media:_/R,desde:A,hasta:T}}function p(C){const F=e.store.get("personas"),A=oa(F),T=[...e.store.get("loans")].sort((L,z)=>z.tin-L.tin),R=s?T.filter(L=>Ta(L.repartoConsumo,L.repartoPago,A).has(s)):T,_=new Set(R.filter(r).map(L=>L._id)),x=a?R:R.filter(L=>!_.has(L._id)),$=c(T,new Set(T.filter(r).map(L=>L._id))),E=d(T),M=l(T),P=e.store.get("config"),q=e.store.get("inflacion"),j=new Date(K(t())).toLocaleDateString("es-ES",{month:"long",year:"numeric"});C.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Mis <span>Préstamos</span></h1>
        <div class="page-actions">
          ${_.size>0?`<button class="btn-secondary btn-sm" data-toggle-finalizados>${a?"Ocultar":"Mostrar"} finalizados (${_.size})</button>`:""}
          <button class="btn-primary" data-nuevo-loan>+ Nuevo préstamo</button>
        </div>
      </div>
      ${i(F)}
      ${M.length>0?`<div class="card mb-14" style="padding:12px 16px;background:rgba(var(--accent-rgb),0.07);border:1px solid rgba(var(--accent-rgb),0.25)">
               <div style="display:flex;gap:10px;align-items:flex-start">
                 <span style="font-size:16px">🎉</span>
                 <div style="font-size:13px;color:var(--text)">
                   Este mes se ${M.length===1?"acaba":"acaban"} ${m(u(M.map(L=>L.loan.nombre)))}
                   — te liberará <strong style="color:var(--accent)">${m(D(M.reduce((L,z)=>L+z.cuota,0)))}</strong> de cuotas para el mes que viene.
                 </div>
               </div>
             </div>`:""}
      ${$.total>0||E.media>.01?`<div class="card mb-14" style="padding:14px 18px">
               <div class="flex gap-24 items-center flex-wrap">
                 ${$.total>0?`<div>
                          <div class="stat-label">Cuotas este mes (${m(j)})</div>
                          <div style="font-family:var(--font-mono);font-size:24px;font-weight:700;color:var(--text);margin-top:2px">${m(D($.total))}</div>
                          <div class="text-sm" style="color:var(--text3);margin-top:2px">${$.activos} préstamo${$.activos!==1?"s":""} activo${$.activos!==1?"s":""} este mes</div>
                        </div>`:""}
                 ${E.media>.01?`<div>
                          <div class="stat-label">Cuota media del período</div>
                          <div style="font-family:var(--font-mono);font-size:24px;font-weight:700;color:var(--text2);margin-top:2px">${m(D(E.media))}<span style="font-size:13px;font-weight:400;color:var(--text3);margin-left:4px">/mes</span></div>
                          <div class="text-sm" style="color:var(--text3);margin-top:2px">${m(E.desde)} → ${m(E.hasta)}</div>
                        </div>`:""}
               </div>
             </div>`:""}
      <div id="loans-list">
        ${x.length===0?'<div class="text-sm" style="text-align:center;padding:40px 0">Sin préstamos.</div>':x.map(L=>dl(L,{periodos:q,usarInflacion:!!P.usarInflacion,hoy:t(),cuotaMes:$.porLoan.get(L._id)??0,completado:_.has(L._id),personas:F})).join("")}
      </div>`;for(const L of C.querySelectorAll("[data-body-loan]"))o.has(L.dataset.bodyLoan??"")&&L.classList.add("open")}const v=()=>document.getElementById("modal-overlay"),g=()=>ke(),b=()=>{var C;return(C=v())==null?void 0:C.classList.add("hidden")};function y(C,F){const A=v(),T=g();return!A||!T?null:(T.innerHTML=`<div class="modal-title">${m(C)}</div>${F}`,A.classList.remove("hidden"),B(T,"[data-cancelar]",b),T)}function f(C,F){const A=C?e.store.get("loans").find(R=>R._id===C)??null:null,T=y(C?"Editar préstamo":"Nuevo préstamo",gl(A,e.store.get("accounts"),e.store.get("personas"),t()));T&&(T.addEventListener("change",R=>{const _=R.target;_!=null&&_.matches("[data-dp-modo]")&&cn(T),_!=null&&_.matches('[data-reparto-modo="consumo"]')&&At(T,"consumo"),_!=null&&_.matches('[data-reparto-modo="pago"]')&&At(T,"pago")}),B(T,"[data-guardar-loan]",R=>{h(T,R.getAttribute("data-guardar-loan")||"")&&(b(),F())}))}function h(C,F){const A=M=>{var P;return((P=C.querySelector(M))==null?void 0:P.value)??""},T=M=>{var P;return!!((P=C.querySelector(M))!=null&&P.checked)},R=A("#f-nombre").trim(),_=parseFloat(A("#f-capital")),x=parseFloat(A("#f-tin")),$=parseInt(A("#f-meses"),10);if(!R||!Number.isFinite(_)||!Number.isFinite(x)||!Number.isFinite($))return V("Completa los campos obligatorios","err"),!1;const E={nombre:R,capital:_,tin:x,meses:$,fechaInicio:A("#f-fecha"),comisionApertura:parseFloat(A("#f-com-ap"))||0,comisionAmort:parseFloat(A("#f-com-am"))||0,diaPago:ln(C),cuenta:A("#f-cuenta"),simulacion:T("#f-sim"),activo:T("#f-activo"),mostrarFechaFinEnDashboard:T("#f-mostrar-fin"),tipoTasa:A("#f-tipo-tasa"),basico:T("#f-basico"),tags:A("#f-tags").split(",").map(M=>M.trim()).filter(Boolean),repartoConsumo:Pt(C,"consumo"),repartoPago:Pt(C,"pago")};return F?(e.store.updateItem("loans",F,E),V("Préstamo actualizado")):(e.store.addItem("loans",{...E,amortizaciones:[]}),V("Préstamo creado")),n(),!0}function w(C,F,A,{duplicar:T=!1}={}){const R=e.store.get("loans").find(M=>M._id===C);if(!R)return;const _=F?(R.amortizaciones||[]).find(M=>M._id===F)??null:null;if(T&&!_)return;const x=T&&_?{..._,_id:""}:_,E=y(T?"Duplicar amortización":F?"Editar amortización":"Añadir amortización",vl(C,x,t()));E&&B(E,"[data-guardar-amort]",M=>{const[P,q]=(M.getAttribute("data-guardar-amort")||"").split("|");S(E,P,q)&&(b(),A([P]))})}function S(C,F,A){var P;const T=q=>{var j;return((j=C.querySelector(q))==null?void 0:j.value)??""},R=T("#am-fecha"),_=parseFloat(T("#am-cant"));if(!R||!Number.isFinite(_)||_<=0)return V("Fecha y cantidad requeridas","err"),!1;const x=e.store.get("loans").find(q=>q._id===F);if(!x)return!1;const $={fecha:R,cantidad:_,tipo:T("#am-tipo"),simulacion:!!((P=C.querySelector("#am-sim"))!=null&&P.checked)},E=x.amortizaciones||[],M=A?E.map(q=>q._id===A?{...q,...$}:q):[...E,{_id:Date.now().toString(36),...$}];return e.store.updateItem("loans",F,{amortizaciones:M}),V(A?"Amortización actualizada":"Amortización añadida"),n(),!0}function I(C,F){B(C,"[data-toggle-finalizados]",()=>{a=!a,F()}),B(C,"[data-persona-tab]",A=>{s=A.getAttribute("data-persona-tab")||null,F()}),B(C,"[data-nuevo-loan]",()=>f(null,F)),B(C,"[data-toggle-loan]",(A,T)=>{var $;if(($=T.target)!=null&&$.closest("button"))return;const R=A.getAttribute("data-toggle-loan"),_=[...C.querySelectorAll("[data-body-loan]")].find(E=>E.dataset.bodyLoan===R);(_==null?void 0:_.classList.toggle("open"))?o.add(R):o.delete(R)}),B(C,"[data-editar-loan]",A=>f(A.getAttribute("data-editar-loan"),F)),B(C,"[data-borrar-loan]",A=>{if(!Se("¿Eliminar préstamo?"))return;const T=A.getAttribute("data-borrar-loan");e.store.removeItem("loans",T),o.delete(T),V("Eliminado"),n(),F()}),B(C,"[data-amort-loan]",A=>{const T=A.getAttribute("data-amort-loan");o.add(T),w(T,null,F)}),B(C,"[data-duplicar-amort]",A=>{const[T,R]=(A.getAttribute("data-duplicar-amort")||"").split("|");o.add(T),w(T,R,F,{duplicar:!0})}),B(C,"[data-editar-amort]",A=>{const[T,R]=(A.getAttribute("data-editar-amort")||"").split("|");o.add(T),w(T,R,F)}),B(C,"[data-borrar-amort]",A=>{const[T,R]=(A.getAttribute("data-borrar-amort")||"").split("|"),_=e.store.get("loans").find(x=>x._id===T);_&&(e.store.updateItem("loans",T,{amortizaciones:(_.amortizaciones||[]).filter(x=>x._id!==R)}),V("Amortización eliminada"),n(),F([T]))})}return{id:"loans",route:"loans",nombre:"Préstamos",flagId:"loans",seccion:1,iconoPath:bl,iconoEmoji:"🏦",mount(C){const F=(A=[])=>{for(const T of A)o.add(T);p(C)};p(C),C.dataset.wired!=="1"&&(I(C,F),C.dataset.wired="1")}}}const go=6.35;function qt(e){return(e.retribucionFlexible||[]).reduce((t,a)=>t+(a.importe||0)*12,0)}function pn(e){return Math.max(0,(e.bruto||0)-qt(e))}function yl(e){return[...e].sort((t,a)=>(a.bruto||0)-(t.bruto||0)||String(t._id).localeCompare(String(a._id)))}function $l(e){const t=e.reduce((i,r)=>i+(r.bruto||0),0),a=e.reduce((i,r)=>i+qt(r),0),o=Math.max(0,t-a),s=Ke(t,a),n=new Map;for(const i of e)n.set(i._id,o>0?s*(pn(i)/o):0);return n}function mn(e,t,a){if(e.irpfModo==="manual")return pn(e)*((e.irpfPct||0)/100);if(!t||t.length===0)return Te(Ke(e.bruto||0,qt(e)),a);const o=yl(t.filter(i=>i.irpfModo!=="manual")),s=$l(t);let n=0;for(const i of o){const r=s.get(i._id)??0;if(i._id===e._id)return Te(n+r,a)-Te(n,a);n+=r}return Te(Ke(e.bruto||0,qt(e)),a)}function xl(e,t){return e.reduce((a,o)=>a+mn(o,e,t),0)}function Il(e,t){var s;const a=[...t||[]].sort((n,i)=>n[0]-i[0]);let o=((s=a[0])==null?void 0:s[1])??19;for(const[n,i]of a)if(e>=n)o=i;else break;return o}function wl(e,t){if(!e||e.length===0)return 0;const a=e.reduce((s,n)=>s+(n.bruto||0),0),o=e.reduce((s,n)=>s+qt(n),0);return Il(Ke(a,o),t)}function Sl(e,t,a){const o=e.bruto||0,s=qt(e),n=Math.max(0,o-s),i=e.nPagas||12,r=e.ssPct??go,c=n*(r/100),l=mn(e,t,a);return{brutoAnual:o,flexAnual:s,baseDineraria:n,nPagas:i,ssPct:r,ssAnual:c,irpfAnual:l,irpfPct:n>0?l/n*100:0,netoPorPaga:(n-c-l)/i}}function Cl(e){const t=new Map,a=[];for(const o of e){const s=o.grupoNomina||"";if(!s){a.push(o);continue}const n=t.get(s)??[];n.push(o),t.set(s,n)}return{grupos:t,sueltas:a}}const Ml={transporte:125,restaurante:220,otros:null},El={transporte:"Transporte",restaurante:"Restaurante",otros:"Otros"},Al=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],Ft=(e,t,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <input class="form-input" type="${a}" id="${e}" value="${m(o)}" placeholder="${m(s)}"/></div>`,Pl=(e,t)=>e.filter(a=>a.activo!==!1).map(a=>`<option value="${m(a._id)}"${a._id===t?" selected":""}>${m(a.nombre)}</option>`).join("");function ql(e,t){const a=e.map((n,i)=>{const r=t.find(u=>u._id===n.cuenta),c=Ml[n.tipo],l=c!=null&&n.importe>c;return`<div class="flex gap-8 items-center" style="padding:5px 0;border-bottom:1px solid var(--border)">
        <span class="badge badge-blue" style="min-width:88px;text-align:center">${m(El[n.tipo]??n.tipo)}</span>
        <span style="flex:1;font-size:12px">${m(D(n.importe))}/mes${l?` <span style="color:var(--red)" title="Supera el límite orientativo de ${m(D(c))}/mes">⚠</span>`:""}</span>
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
    <button class="btn-secondary btn-sm mt-6" data-flex-anadir>+ Añadir componente</button>`}function Fl(e,t){const a=t.hoy??ne(),o=(e==null?void 0:e.nPagas)??12,s=[12,14,16].includes(o);return`
    <div class="grid-2">
      ${Ft("nf-nombre","Nombre / Empresa","text",(e==null?void 0:e.nombre)??"","Ej: Empresa S.A.")}
      ${Ft("nf-bruto","Bruto anual (€)","number",(e==null?void 0:e.bruto)??"","30000")}
    </div>
    <div class="grid-2 mt-8">
      <div class="form-group"><label class="form-label">Número de pagas</label>
        <select class="form-select" id="nf-npagas">
          ${[12,14,16].map(n=>`<option value="${n}"${s&&o===n?" selected":""}>${n} pagas</option>`).join("")}
          <option value="custom"${s?"":" selected"}>Personalizado</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Cuenta</label>
        <select class="form-select" id="nf-cuenta">${Pl(t.accounts,(e==null?void 0:e.cuenta)??t.cuentaPrincipal)}</select></div>
    </div>
    <div id="nf-preview" class="card mt-12" style="background:var(--surface2);padding:12px;font-size:13px"></div>

    <details class="form-advanced mt-12"${e!=null&&e._id?" open":""}>
      <summary class="form-advanced-summary">Opciones</summary>
      <div class="form-advanced-body">
        <div class="grid-2 mt-8">
          ${Ft("nf-fecha-ini","Fecha inicio","date",(e==null?void 0:e.fechaInicio)??a)}
          ${Ft("nf-fecha-fin","Fecha fin (opcional)","date",(e==null?void 0:e.fechaFin)??"")}
        </div>
        <div class="grid-2 mt-8">
          ${Ft("nf-grupo","Grupo (opcional)","text",(e==null?void 0:e.grupoNomina)??"","Ej: Empresa principal")}
          <div class="form-group"><label class="form-label">Mes actualización IPC (opcional)</label>
            <select class="form-select" id="nf-mes-ipc">
              <option value="">Sin ajuste IPC</option>
              ${Al.map((n,i)=>`<option value="${i+1}"${(e==null?void 0:e.mesActualizacionIPC)===i+1?" selected":""}>${m(n)} (${i+1})</option>`).join("")}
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
          ${Ft("nf-irpfpct","Retención IRPF (%)","number",(e==null?void 0:e.irpfPct)??0,"20")}
        </div>
        <div class="grid-3 mt-8">
          <div class="form-group"><label class="form-label">Representación en predicciones</label>
            <select class="form-select" id="nf-representacion">
              <option value="detallado"${((e==null?void 0:e.representacion)??"detallado")==="detallado"?" selected":""}>Detallado (bruto + gastos SS/IRPF)</option>
              <option value="simplificado"${(e==null?void 0:e.representacion)==="simplificado"?" selected":""}>Simplificado (neto directo)</option>
            </select>
          </div>
          <div class="form-group"><label class="form-label">Cotización SS empleado (%)</label>
            <input class="form-input" type="number" id="nf-sspct" value="${((e==null?void 0:e.ssPct)??go).toFixed(2)}" min="0" max="50" step="0.01" placeholder="6.35"/>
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
        ${Et("Reparto de consumo",e==null?void 0:e.repartoConsumo,t.personas,"consumo")}
        ${Et("Reparto de pago",e==null?void 0:e.repartoPago,t.personas,"pago")}
      </div>
    </details>

    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-nomina="${m((e==null?void 0:e._id)??"")}">Guardar</button>
    </div>`}function fn(e,t){const a=i=>{var r;return((r=e.querySelector(i))==null?void 0:r.value)??""},o=(i,r=0)=>{const c=parseFloat(a(i));return Number.isFinite(c)?c:r},s=a("#nf-npagas"),n=s==="custom"?parseInt(a("#nf-npagas-custom"),10)||12:parseInt(s,10)||12;return{nombre:a("#nf-nombre").trim(),bruto:o("#nf-bruto"),nPagas:n,irpfModo:a("#nf-irpfmodo")||"auto",irpfPct:o("#nf-irpfpct"),ssPct:o("#nf-sspct",go),representacion:a("#nf-representacion")||"detallado",fechaInicio:a("#nf-fecha-ini"),fechaFin:a("#nf-fecha-fin")||null,cuenta:a("#nf-cuenta"),grupoNomina:a("#nf-grupo").trim(),mesActualizacionIPC:parseInt(a("#nf-mes-ipc"),10)||null,retribucionFlexible:t,repartoConsumo:Pt(e,"consumo"),repartoPago:Pt(e,"pago")}}function Dl(e,t,a,o){const s=fn(e,t),n=t.reduce((f,h)=>f+(h.importe||0)*12,0),i=Math.max(0,s.bruto-n),r=i*(s.ssPct/100),c=s.irpfModo==="manual"?i*(s.irpfPct/100):Te(Ke(s.bruto,n),a.tramos),l=i-r-c,u=i/s.nPagas,d=r/s.nPagas,p=c/s.nPagas,v=u-d-p,g=s.grupoNomina?a.nominas.filter(f=>f.grupoNomina===s.grupoNomina&&f._id!==o):[],b=g.length>0?`<div style="margin-top:6px;color:var(--yellow);font-size:11px">⚡ En el grupo "${m(s.grupoNomina)}" con ${m(g.map(f=>f.nombre).join(", "))} — el IRPF final se calculará al tipo marginal del grupo.</div>`:"",y=n>0?`<span style="color:var(--text2)">Retrib. flexible:</span><span style="color:var(--accent)">-${m(D(n))}/año (exento IRPF y SS)</span>
         <span style="color:var(--text2)">Base dineraria:</span><span>${m(D(i))}</span>`:"";return`<strong>Vista previa</strong>
    <div style="margin-top:8px;display:grid;grid-template-columns:1fr 1fr;gap:4px">
      <span style="color:var(--text2)">Bruto total:</span><span>${m(D(s.bruto))}</span>
      ${y}
      <span style="color:var(--text2)">SS empleado:</span><span class="neg">-${m(D(r))} (${s.ssPct.toFixed(2)}%)</span>
      <span style="color:var(--text2)">IRPF anual:</span><span class="neg">-${m(D(c))} (${i>0?(c/i*100).toFixed(1):"0"}%)</span>
      <span style="color:var(--text2)">Neto dinerario:</span><span class="pos">${m(D(l))}</span>
      ${n>0?`<span style="color:var(--text2)">+ Beneficios especie:</span><span style="color:var(--accent)">${m(D(n))}</span>`:""}
      <span style="color:var(--text2)">Neto/paga:</span><span style="font-weight:600">${m(D(v))}</span>
      <span style="color:var(--text2)">En predicciones:</span><span style="font-size:11px">${s.representacion==="simplificado"?`ingreso ${m(D(v))}/paga`:`ingreso ${m(D(u))} − SS ${m(D(d))} − IRPF ${m(D(p))}`}${n>0?" + recargas flex":""}</span>
    </div>${b}`}function Tl(e,t,a,o){const s=()=>{const r=e.querySelector("#flex-comp-container");r&&(r.innerHTML=ql(t,a.accounts))},n=()=>{const r=e.querySelector("#nf-preview");r&&(r.innerHTML=Dl(e,t,a,o))},i=()=>{var c,l;const r=(u,d)=>{const p=e.querySelector(u);p&&(p.style.display=d?"":"none")};r("#nf-custom-pagas-wrap",((c=e.querySelector("#nf-npagas"))==null?void 0:c.value)==="custom"),r("#nf-irpfpct-wrap",((l=e.querySelector("#nf-irpfmodo"))==null?void 0:l.value)==="manual"),n()};e.addEventListener("input",r=>{var c;(c=r.target)!=null&&c.closest("#nf-bruto, #nf-irpfpct, #nf-npagas-custom, #nf-grupo, #nf-sspct")&&n()}),ae(e,"#nf-npagas, #nf-irpfmodo, #nf-representacion",i),ae(e,'[data-reparto-modo="consumo"]',()=>At(e,"consumo")),ae(e,'[data-reparto-modo="pago"]',()=>At(e,"pago")),B(e,"[data-flex-anadir]",()=>{var l,u,d;const r=((l=e.querySelector("#fc-tipo"))==null?void 0:l.value)||"transporte",c=parseFloat(((u=e.querySelector("#fc-importe"))==null?void 0:u.value)??"")||0;if(!c)return V("Importe requerido","err");t.push({_id:Date.now().toString(36),tipo:r,importe:c,cuenta:((d=e.querySelector("#fc-cuenta"))==null?void 0:d.value)||""}),s(),n()}),B(e,"[data-flex-borrar]",r=>{t.splice(Number(r.getAttribute("data-flex-borrar")),1),s(),n()}),s(),n()}const gn=e=>e.slice(0,3).map(([,t])=>`${t}%`).join(" · ")+(e.length>3?" …":"");function _l(e){let t=null,a=[];const o=()=>document.getElementById("modal-overlay"),s=()=>ke(),n=()=>{var p;return(p=o())==null?void 0:p.classList.add("hidden")},i=()=>e.store.get("config").tramos_irpf??Je;function r(p,v){const g=o(),b=s();return!g||!b?null:(b.innerHTML=`<div class="modal-title">${m(p)}</div>${v}`,g.classList.remove("hidden"),B(b,"[data-cerrar]",n),b)}function c(){t=null;const p=[...e.store.get("tramosIRPFHistorico")].sort((b,y)=>b.año-y.año),v="display:grid;grid-template-columns:90px 1fr auto;gap:0;padding:10px 12px;border-top:1px solid var(--border);align-items:center",g=r("Tramos IRPF por ejercicio",`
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
          <span class="text-sm" style="color:var(--text2)">${m(gn(i()))}</span>
          <button class="btn-secondary btn-sm" data-editar-tabla="default">Editar</button>
        </div>
        ${p.map(b=>`<div style="${v}">
              <span style="font-weight:600;font-size:13px">${b.año}</span>
              <span class="text-sm" style="color:var(--text2)">${m(gn(b.tramos))}</span>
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
      </div>`);g&&(B(g,"[data-editar-tabla]",b=>{const y=b.getAttribute("data-editar-tabla");d(y==="default"?"default":Number(y))}),B(g,"[data-borrar-tabla]",b=>{const y=Number(b.getAttribute("data-borrar-tabla"));Se(`¿Eliminar la tabla del ejercicio ${y}?`)&&(e.store.set("tramosIRPFHistorico",e.store.get("tramosIRPFHistorico").filter(f=>f.año!==y)),V(`Tabla ${y} eliminada`),e.onDatosCambiados(),c())}),B(g,"[data-anadir-anyo]",()=>{var f;const b=parseInt(((f=g.querySelector("#irpf-new-year"))==null?void 0:f.value)??"",10);if(!b||b<2e3||b>2100)return V("Año inválido","err");const y=e.store.get("tramosIRPFHistorico");if(y.some(h=>h.año===b))return V("Ya existe una tabla para ese año","err");e.store.set("tramosIRPFHistorico",[...y,{_id:Date.now().toString(36),año:b,tramos:i().map(h=>[...h])}]),e.onDatosCambiados(),d(b)}))}function l(){return a.map(([p,v],g)=>`<div class="grid-2 mt-8">
          <input class="form-input" type="number" data-tr-min="${g}" value="${p}" placeholder="Desde €" min="0"/>
          <div class="flex gap-8">
            <input class="form-input" type="number" data-tr-pct="${g}" value="${v}" placeholder="%" min="0" max="100" style="flex:1"/>
            <button class="btn-danger" data-tr-borrar="${g}">✕</button>
          </div>
        </div>`).join("")}function u(p){a=[...p.querySelectorAll("[data-tr-min]")].map((g,b)=>{const y=p.querySelector(`[data-tr-pct="${b}"]`);return[parseFloat(g.value)||0,parseFloat((y==null?void 0:y.value)??"")||0]})}function d(p){var h;t=p;const v=e.store.get("tramosIRPFHistorico");a=(p==="default"?i():((h=v.find(w=>w.año===p))==null?void 0:h.tramos)??i()).map(w=>[...w]);const b=p==="default"?"tabla por defecto":`ejercicio ${p}`,y=r(`Tramos IRPF — ${p==="default"?"Por defecto":p}`,`
      <button class="btn-secondary btn-sm mb-12" data-volver>← Volver a la lista</button>
      <div class="text-sm mb-8" style="color:var(--text2)">Tramos marginales IRPF — ${m(b)}. Orden ascendente por base imponible.</div>
      <div id="irpf-tramos-rows">${l()}</div>
      <button class="btn-secondary btn-sm mt-8" data-tr-anadir>+ Añadir tramo</button>
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-volver>Cancelar</button>
        <button class="btn-primary" data-tr-guardar>Guardar</button>
      </div>`);if(!y)return;const f=()=>{const w=y.querySelector("#irpf-tramos-rows");w&&(w.innerHTML=l())};B(y,"[data-volver]",c),B(y,"[data-tr-anadir]",()=>{u(y),a.push([0,0]),f()}),B(y,"[data-tr-borrar]",w=>{u(y),a.splice(Number(w.getAttribute("data-tr-borrar")),1),f()}),B(y,"[data-tr-guardar]",()=>{u(y);const w=[...a].sort((S,I)=>S[0]-I[0]);if(w.length===0)return V("Añade al menos un tramo","err");t==="default"?(e.store.patchConfig({tramos_irpf:w}),V("Tabla por defecto guardada")):(e.store.set("tramosIRPFHistorico",e.store.get("tramosIRPFHistorico").map(S=>S.año===t?{...S,tramos:w}:S)),V(`Tabla ${t} guardada`)),e.onDatosCambiados(),c()})}return{abrir:c}}const vn=1500,ct=(e,t,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <input class="form-input" type="${a}" id="${e}" value="${m(o)}" placeholder="${m(s)}"/></div>`,zl=(e,t,a,o)=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <select class="form-select" id="${e}">
     ${a.map(([s,n])=>`<option value="${m(s)}"${s===o?" selected":""}>${m(n)}</option>`).join("")}
   </select></div>`,jl=e=>(e.modeloFondo||"cuenta")==="pension";function Rl(e,t,a,o){return e.length===0?`<div class="card text-sm" style="padding:24px;text-align:center;color:var(--text2)">
      Sin planes de pensiones. Crea uno con el botón "+ Nuevo plan de pensiones".
    </div>`:`<div class="grid-3">${e.map(s=>Nl(s,t,a,o)).join("")}</div>`}function Nl(e,t,a,o){const s=za(e);if(!s)return"";const n=ja(e,t,a),i=o.slice(0,4),r=(e.aportaciones||[]).filter(l=>l.fecha>=`${i}-01-01`).reduce((l,u)=>l+u.cantidad,0),c=Math.min(r,vn)*(n/100);return`<div class="card">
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
      <div class="stat-card"><div class="stat-label">Valor actual</div><div class="stat-value">${m(D(s.saldo))}</div></div>
      <div class="stat-card"><div class="stat-label">Coste base</div><div class="stat-value">${m(D(s.costBase))}</div></div>
    </div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Revalorización</span><span class="num ${s.beneficio>=0?"pos":"neg"}">${m(D(s.beneficio))}</span></div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">🔓 Disponible</span><span class="num pos">${m(D(s.disponible))}</span></div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">🔒 Bloqueado</span><span class="num" style="color:var(--yellow)">${m(D(s.bloqueado))}</span></div>
    <div style="margin-top:10px;padding:8px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border)">
      <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Año ${m(i)}</div>
      <div class="flex justify-between mb-4"><span class="text-sm" style="color:var(--text2)">Aportado</span><span class="num ${r>vn?"neg":""}">${m(D(r))}</span></div>
      <div class="flex justify-between mb-4"><span class="text-sm" style="color:var(--text2)">Ahorro IRPF est.</span><span class="num pos">${m(D(c))}</span></div>
    </div>
    <div style="margin-top:6px;font-size:11px;color:var(--text3)">${e.grupoNomina?`Tipo marginal grupo "${m(e.grupoNomina)}": ${n}%`:`Tipo fijo configurado: ${e.impuestoRetirada||0}%`}</div>
    ${s.proxDesbloqueo?`<div style="font-size:11px;color:var(--text3)">Próx. desbloqueo: ${m(s.proxDesbloqueo)}</div>`:""}
  </div>`}function Ll(e){return`<div>${e.map((a,o)=>`<div class="flex gap-8 items-center" style="padding:4px 0;border-bottom:1px solid var(--border)">
        <span style="min-width:70px;font-size:12px">${m(a.fechaInicio||"—")}</span>
        <span style="flex:1;font-size:12px">${m(D(a.importe))} / ${m(a.periodicidad)}</span>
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
    <button class="btn-secondary btn-sm mt-6" data-aport-anadir>+ Añadir aportación</button>`}function kl(e,t){const a=[...(e==null?void 0:e.historicoSaldos)??[]].sort((i,r)=>r.fecha.localeCompare(i.fecha)),o=a[0]?a[0].saldo:(e==null?void 0:e.saldo)??0,s=[...new Set(t.nominas.filter(i=>i.grupoNomina).map(i=>i.grupoNomina))],n=!!(e!=null&&e.grupoNomina);return`
    <div class="grid-2">
      ${ct("pen-nombre","Nombre del plan","text",(e==null?void 0:e.nombre)??"","Ej: Plan de Pensiones ING")}
      ${ct("pen-saldo","Saldo actual (€)","number",o,"5000")}
    </div>
    <div class="auth-hint mt-8">Cambiar el saldo añade un punto al histórico con la fecha de hoy.</div>
    <div class="grid-2 mt-8">
      ${ct("pen-saldo-ini","Saldo inicial (€)","number",(e==null?void 0:e.saldoInicial)??0,"0")}
      ${ct("pen-fecha-ini","Fecha saldo inicial","date",(e==null?void 0:e.fechaInicialSaldo)??t.hoy)}
    </div>
    <div class="grid-2 mt-8">
      ${ct("pen-interes","Rentabilidad anual (%)","number",(e==null?void 0:e.interes)??0,"4")}
      ${zl("pen-periodo","Capitalización",[["diario","Diario"],["mensual","Mensual"],["anual","Anual"]],(e==null?void 0:e.periodoCobro)??"mensual")}
    </div>
    <div class="grid-2 mt-8">
      ${ct("pen-bloqueo","Bloqueo (meses)","number",(e==null?void 0:e.bloqueoMeses)??120,"120")}
      <div id="pen-impuesto-wrap"${n?' style="display:none"':""}>
        ${ct("pen-impuesto","% impuesto retirada (fijo)","number",(e==null?void 0:e.impuestoRetirada)??0,"24")}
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
    </div>`}function Ol(e,t,a){const o=()=>{const s=e.querySelector("#pen-aport-container");s&&(s.innerHTML=Ll(t))};ae(e,"#pen-grupo",s=>{const n=e.querySelector("#pen-impuesto-wrap");n&&(n.style.display=s.value?"none":"")}),B(e,"[data-aport-anadir]",()=>{var n,i,r,c;const s=parseFloat(((n=e.querySelector("#paport-importe"))==null?void 0:n.value)??"")||0;if(!s)return V("Importe requerido","err");t.push({_id:Date.now().toString(36),importe:s,periodicidad:((i=e.querySelector("#paport-periodo"))==null?void 0:i.value)||"mensual",fechaInicio:((r=e.querySelector("#paport-inicio"))==null?void 0:r.value)||a,fechaFin:((c=e.querySelector("#paport-fin"))==null?void 0:c.value)||""}),o()}),B(e,"[data-aport-borrar]",s=>{t.splice(Number(s.getAttribute("data-aport-borrar")),1),o()}),o()}function Bl(e,t,a,o){var y;const s=f=>{var h;return((h=e.querySelector(f))==null?void 0:h.value)??""},n=(f,h=0)=>{const w=parseFloat(s(f));return Number.isFinite(w)?w:h},i=f=>{var h;return!!((h=e.querySelector(f))!=null&&h.checked)},r=s("#pen-nombre").trim();if(!r)return{datos:{},error:"Nombre obligatorio"};const c=n("#pen-saldo"),l=s("#pen-grupo"),u={nombre:r,grupoNomina:l,saldo:c,saldoInicial:n("#pen-saldo-ini"),fechaInicialSaldo:s("#pen-fecha-ini")||o,interes:n("#pen-interes"),periodoCobro:s("#pen-periodo")||"mensual",modeloFondo:"pension",bloqueoMeses:parseInt(s("#pen-bloqueo"),10)||120,impuestoRetirada:l?0:n("#pen-impuesto"),planAportaciones:t,descripcion:s("#pen-desc").trim(),activo:i("#pen-activo"),simulacion:i("#pen-sim")},d=[...(a==null?void 0:a.historicoSaldos)??[]],p=[...(a==null?void 0:a.aportaciones)??[]],g=((y=[...d].sort((f,h)=>h.fecha.localeCompare(f.fecha))[0])==null?void 0:y.saldo)??(a==null?void 0:a.saldo)??null,b=Date.now().toString(36);return a?(g===null||Math.abs(c-g)>.005)&&(d.push({_id:b,fecha:o,saldo:c,nota:"Actualización manual"}),c>(g??0)&&p.push({_id:`${b}a`,fecha:o,cantidad:c-(g??0)})):c>0&&(d.push({_id:b,fecha:o,saldo:c,nota:"Saldo inicial"}),p.push({_id:`${b}a`,fecha:u.fechaInicialSaldo??o,cantidad:c})),{datos:{...u,historicoSaldos:d,aportaciones:p}}}const Hl="M20 6h-3V4c0-1.11-.89-2-2-2H9c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5 0H9V4h6v2z";function Gl(e){const t=e.hoy??ne,a=()=>{var h;return(h=e.onDatosCambiados)==null?void 0:h.call(e)};let o=null;function s(h){const w=h.filter(I=>I.activo);if(w.length<2)return"";const S=(I,C)=>`<button class="btn-secondary btn-sm" data-persona-tab="${I===null?"":m(I)}"
               style="${o===I?"background:var(--accent);color:var(--on-accent);border-color:var(--accent)":""}">${m(C)}</button>`;return`<div class="flex gap-6 mt-8 flex-wrap">
      ${S(null,"Todas")}
      ${w.map(I=>S(I._id,I.nombre)).join("")}
    </div>`}function n(){const h=e.store.get("config");return ht(e.store.get("tramosIRPFHistorico"),h.tramos_irpf??Je)(Number(t().slice(0,4)))}function i(h,w,S){const I=Sl(h,w,S),C=!!w&&h.irpfModo!=="manual",F=mo(h.repartoConsumo,h.repartoPago,e.store.get("personas")),A=[h.mesActualizacionIPC?`<span class="badge badge-blue" title="Actualización IPC en el mes ${h.mesActualizacionIPC}">IPC m${h.mesActualizacionIPC}</span>`:"",I.flexAnual>0?`<span class="badge" style="background:rgba(99,214,160,0.12);color:#63d6a0" title="Retribución flexible exenta de IRPF y SS">RF ${m(D(I.flexAnual))}/año</span>`:"",Math.abs(I.ssPct-6.35)>.01?`<span class="badge" style="background:rgba(255,200,80,0.12);color:var(--yellow)" title="Cotización SS del empleado personalizada">SS ${I.ssPct.toFixed(2)}%</span>`:"",F?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(F)}">👥 reparto</span>`:""].join("");return`<div class="exp-table-row">
      <div>
        <div style="font-weight:500">${m(h.nombre||"—")}</div>
        <div class="flex gap-4 mt-4 flex-wrap">${A}</div>
      </div>
      <div class="num">${m(D(I.brutoAnual))}
        ${I.flexAnual>0?`<div class="text-sm" style="color:var(--accent)">Diner. ${m(D(I.baseDineraria))}</div>`:""}
        <div class="text-sm" style="color:var(--text2)">${m(D(I.netoPorPaga))}</div>
        <div class="text-sm" style="color:var(--text3)">neto/paga</div></div>
      <div class="text-sm">${I.nPagas} pagas</div>
      <div class="text-sm ${C?"neg":""}">${h.irpfModo==="manual"?`${m(h.irpfPct??0)}% (manual)`:`${I.irpfPct.toFixed(1)}% (auto)`}${C?' <span title="Tipo marginal del grupo" style="font-size:10px;color:var(--text3)">marginal</span>':""}</div>
      <div>${h.representacion==="simplificado"?'<span class="badge badge-orange">Simplificado</span>':'<span class="badge badge-purple">Detallado</span>'}</div>
      <div class="text-sm exp-col-hide">${m(r(h.cuenta))}</div>
      <div class="flex gap-8 items-center">
        <label class="toggle"><input type="checkbox" data-activo-nom="${m(h._id)}"${h.activo!==!1?" checked":""}/><span class="toggle-slider"></span></label>
        <button class="btn-icon" data-editar-nom="${m(h._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger" data-borrar-nom="${m(h._id)}">✕</button>
      </div>
    </div>`}const r=h=>{var w;return((w=e.store.get("accounts").find(S=>S._id===(h||"default")))==null?void 0:w.nombre)??(h||"default")};function c(h,w,S){const I=w.reduce((A,T)=>A+(T.bruto||0),0),C=xl(w,S),F=I>0?C/I*100:0;return`<div style="margin-bottom:16px">
      <div class="exp-table-head" style="background:var(--surface2);padding:8px 12px;border-radius:var(--radius) var(--radius) 0 0;flex-wrap:wrap;gap:6px">
        <span style="font-weight:600;font-size:13px">Grupo: ${m(h)}</span>
        <span class="text-sm" style="color:var(--text2)">Bruto total: <strong>${m(D(I))}</strong></span>
        <span class="text-sm" style="color:var(--red)">IRPF efectivo: <strong>${F.toFixed(1)}%</strong> (${m(D(C))}/año)</span>
      </div>
      <div class="card" style="padding:0;overflow:hidden;border-radius:0 0 var(--radius) var(--radius)">
        ${w.map(A=>i(A,w,S)).join("")}
      </div>
    </div>`}function l(h){const w=n(),S=e.store.get("personas"),I=oa(S),C=[...e.store.get("nominas")].sort((x,$)=>($.bruto||0)-(x.bruto||0)),F=o?C.filter(x=>Ta(x.repartoConsumo,x.repartoPago,I).has(o)):C,{grupos:A,sueltas:T}=Cl(F),R=e.store.get("accounts").filter(jl),_=C.filter(x=>x.activo!==!1);h.innerHTML=`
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
      ${F.length===0?'<div class="card text-sm" style="padding:24px;text-align:center;color:var(--text2)">Sin nóminas configuradas.</div>':""}
      ${[...A.entries()].map(([x,$])=>c(x,$,w)).join("")}
      ${T.length>0?`<div class="card" style="padding:0;overflow:hidden;margin-bottom:16px">
               <div class="exp-table-head">
                 <span class="exp-col-head">Concepto</span><span class="exp-col-head">Bruto anual</span>
                 <span class="exp-col-head">Pagas</span><span class="exp-col-head">IRPF efectivo</span>
                 <span class="exp-col-head">Modo</span><span class="exp-col-head exp-col-hide">Cuenta</span><span></span>
               </div>
               ${T.map(x=>i(x,null,w)).join("")}
             </div>`:""}

      <div class="page-header" style="margin-top:24px">
        <h2 class="page-title" style="font-size:1.1rem">Planes de <span>Pensiones</span></h2>
      </div>
      <div class="auth-hint mb-12" style="border-color:var(--yellow)">
        💼 El rescate tributa como <strong>rendimiento del trabajo</strong> (tramos IRPF generales).
        Asocia un plan a un grupo para que use el tipo marginal real del grupo.
      </div>
      <div>${Rl(R,_,w,t())}</div>`}const u=()=>document.getElementById("modal-overlay"),d=()=>ke(),p=()=>{var h;return(h=u())==null?void 0:h.classList.add("hidden")};function v(h,w){const S=u(),I=d();return!S||!I?null:(I.innerHTML=`<div class="modal-title">${m(h)}</div>${w}`,S.classList.remove("hidden"),B(I,"[data-cancelar]",p),I)}function g(h,w){const S=h?e.store.get("nominas").find(A=>A._id===h)??null:null,I=[...(S==null?void 0:S.retribucionFlexible)??[]].map(A=>({...A})),C={accounts:e.store.get("accounts"),nominas:e.store.get("nominas"),personas:e.store.get("personas"),cuentaPrincipal:e.store.getPrincipalAccountId(),tramos:n(),hoy:t()},F=v(h?"Editar nómina":"Nueva nómina",Fl(S,C));F&&(Tl(F,I,C,h??""),B(F,"[data-guardar-nomina]",A=>{const T=fn(F,I);if(!T.nombre||T.bruto<=0)return V("Nombre y bruto anual son obligatorios","err");const R=A.getAttribute("data-guardar-nomina")||"",_={...T,activo:!0,tags:["nomina"]};R?(e.store.updateItem("nominas",R,_),V("Nómina actualizada")):(e.store.addItem("nominas",_),V("Nómina creada")),a(),p(),w()}))}function b(h,w){const S=h?e.store.get("accounts").find(F=>F._id===h)??null:null,I=[...(S==null?void 0:S.planAportaciones)??[]].map(F=>({...F})),C=v(h?"Editar plan de pensiones":"Nuevo plan de pensiones",kl(S,{nominas:e.store.get("nominas"),hoy:t()}));C&&(Ol(C,I,t()),B(C,"[data-guardar-pension]",F=>{const{datos:A,error:T}=Bl(C,I,S,t());if(T)return V(T,"err");const R=F.getAttribute("data-guardar-pension")||"";R?(e.store.updateItem("accounts",R,A),V("Plan actualizado")):(e.store.addItem("accounts",A),V("Plan creado")),a(),p(),w()}))}function y(h,w,S){B(h,"[data-persona-tab]",I=>{o=I.getAttribute("data-persona-tab")||null,w()}),B(h,"[data-nueva-nomina]",()=>g(null,w)),B(h,"[data-editar-nom]",I=>g(I.getAttribute("data-editar-nom"),w)),B(h,"[data-borrar-nom]",I=>{Se("¿Eliminar esta nómina?")&&(e.store.removeItem("nominas",I.getAttribute("data-borrar-nom")),V("Eliminada"),a(),w())}),ae(h,"[data-activo-nom]",I=>{const C=I;e.store.updateItem("nominas",C.getAttribute("data-activo-nom"),{activo:C.checked}),a(),w()}),B(h,"[data-tramos]",()=>S.abrir()),B(h,"[data-nueva-pension]",()=>b(null,w)),B(h,"[data-editar-pension]",I=>b(I.getAttribute("data-editar-pension"),w)),B(h,"[data-borrar-pension]",I=>{Se("¿Eliminar este plan de pensiones?")&&(e.store.removeItem("accounts",I.getAttribute("data-borrar-pension")),V("Plan eliminado"),a(),w())})}let f=null;return{id:"nominas",route:"nominas",nombre:"Nóminas",flagId:"nominas",seccion:1,iconoPath:Hl,iconoEmoji:"🤑",mount(h){const w=()=>l(h);f??(f=_l({store:e.store,onDatosCambiados:()=>{a(),w()},año:()=>Number(t().slice(0,4))})),l(h),h.dataset.wired!=="1"&&(y(h,w,f),h.dataset.wired="1")}}}const Vl="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",Ul="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",bn={transporte:{label:"Transporte",limiteAnual:1500},restaurante:{label:"Restaurante",limiteAnual:2640},otros:{label:"Otros",limiteAnual:null}},Yl={entradas:[],salidas:[],totalAportaciones:0,totalReembolsos:0,retencion:0};function Wl(e,t){const a=e.filter(c=>c.activo&&qe(c)==="inversion");if(a.length===0)return"";let o=0,s=0,n=0,i=0;for(const c of a){const l=sa(c,t);l&&(o+=l.saldo,s+=l.costBase,n+=l.plusvalia,i+=l.impuesto)}const r=s>0?(n/s*100).toFixed(1):"0";return`
    <div class="card mb-14" style="border-color:rgba(16,185,129,0.3)">
      <div class="card-title" style="color:#10b981">Cartera — Fondos de Inversión</div>
      <div class="grid-4" style="gap:8px;margin-top:10px">
        <div class="stat-card"><div class="stat-label">Valor de mercado</div><div class="stat-value">${m(D(o))}</div></div>
        <div class="stat-card"><div class="stat-label">Coste base total</div><div class="stat-value">${m(D(s))}</div></div>
        <div class="stat-card"><div class="stat-label">Plusvalía latente (${m(r)}%)</div><div class="stat-value ${n>=0?"pos":"neg"}">${m(D(n))}</div></div>
        <div class="stat-card"><div class="stat-label">Impuesto estimado</div><div class="stat-value neg">${m(D(i))}</div><div class="stat-sub">Neto: ${m(D(o-i))}</div></div>
      </div>
      <div class="auth-hint mt-8" style="border-color:rgba(16,185,129,0.3)">
        📈 Los traspasos entre fondos son <strong>neutros fiscalmente</strong> (art. 94 LIRPF). El impuesto solo se devenga al reembolsar (retirar a cuenta bancaria).
      </div>
    </div>`}function Jl(e,t){if(!e.activo||!e.interes||e.interes<=0)return"";const{dashboardStart:a,dashboardEnd:o}=t.config,s=Math.max(1,(K(o).getTime()-K(a).getTime())/(30.44*864e5)),n=jt(e,a),i=n*(Math.pow(1+e.interes/100,s/12)-1);let r="";if(t.config.usarInflacion&&t.inflacion.length>0){const c=n*(Ye(t.inflacion,a,o)-1),l=i-c;r=`
      <div class="flex justify-between mt-6">
        <span class="text-sm" style="color:var(--text2)">Pérdida poder adq.</span>
        <span class="num neg">${m(D(c))}</span>
      </div>
      <div class="flex justify-between mt-6">
        <span class="text-sm" style="font-weight:600">Beneficio real</span>
        <span class="num" style="color:${l>=0?"var(--accent)":"var(--red)"};font-weight:600">${m(D(l))}</span>
      </div>`}return`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border2)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Remuneración estimada (${m(a.slice(0,7))} → ${m(o.slice(0,7))})</div>
    <div class="flex justify-between">
      <span class="text-sm" style="color:var(--text2)">Intereses brutos</span>
      <span class="num pos">${m(D(i))}</span>
    </div>${r}
  </div>`}function Kl(e,t){const a=bn[e.tipoBeneficio??""]??{label:"Beneficio",limiteAnual:null},{limiteAnual:o}=a,s=t.nominas.flatMap(v=>(v.retribucionFlexible??[]).filter(g=>g.cuenta===e._id).map(g=>({nomina:v,importe:g.importe}))),n=s.reduce((v,g)=>v+g.importe,0),i=n*12,r=o!==null&&i>o,c=o!==null?Math.min(i,o):i,l=e.grupoNomina?t.nominas.filter(v=>(v.grupoNomina||"")===e.grupoNomina&&v.activo!==!1):s.slice(0,1).map(v=>v.nomina),u=wl(l,t.tramosIRPF),d=c*u/100,p=e.grupoNomina?`grupo "${e.grupoNomina}", tipo marginal ${u}%`:`tipo marginal ${u}%`;return`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid rgba(99,214,160,0.35)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Tarjeta beneficio — ${m(a.label)}</div>
    <div class="flex justify-between mb-5">
      <span class="text-sm" style="color:var(--text2)">Recarga mensual</span>
      <span class="num pos">${m(D(n))}/mes</span>
    </div>
    <div class="flex justify-between mb-5">
      <span class="text-sm" style="color:var(--text2)">Recarga anual</span>
      <span class="num ${r?"neg":"pos"}">${m(D(i))}/año${r?` ⚠ excede límite ${m(D(o))}`:""}</span>
    </div>
    ${o!==null?`<div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Límite exención</span><span class="num">${m(D(o))}/año</span></div>`:""}
    ${d>0?`<div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Ahorro IRPF estimado</span>
             <span class="num pos" title="Importe exento × ${m(p)}">≈ ${m(D(d))}/año <span style="font-size:10px;color:var(--text3)">(${m(u)}%)</span></span></div>`:""}
    ${s.length>0?s.map(v=>`<div style="font-size:11px;color:var(--text3)">↩ ${m(v.nomina.nombre)}: ${m(D(v.importe))}/mes</div>`).join(""):'<div style="font-size:11px;color:var(--yellow)">Sin nómina vinculada — configúrala en Nóminas.</div>'}
  </div>`}function Ql(e){const t=za(e);return t?`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--yellow-dark, #7a6010)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Análisis fiscal — Pensión</div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">🔓 Disponible</span><span class="num pos">${m(D(t.disponible))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">🔒 Bloqueado</span><span class="num" style="color:var(--yellow)">${m(D(t.bloqueado))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">📈 Revalorización</span><span class="num ${t.beneficio>=0?"pos":"neg"}">${m(D(t.beneficio))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">💰 Coste base</span><span class="num">${m(D(t.costBase))}</span></div>
    <div style="font-size:10px;color:var(--text3);margin-top:4px">
      ${t.proxDesbloqueo?`Próx. desbloqueo: ${m(t.proxDesbloqueo)}`:"Todas las aportaciones disponibles"}
      · ${m(e.impuestoRetirada??0)}% sobre beneficio al retirar · ${t.numAportaciones} aportaciones
    </div>
  </div>`:""}function Xl(e,t){const a=sa(e,t.tramosGanancias);if(!a)return"";const o=t.config,s=t.flujos(e._id),n=K(o.dashboardStart),i=K(o.dashboardEnd),r=Math.max(0,(i.getTime()-n.getTime())/(30.44*864e5)),c=a.saldo+s.totalAportaciones-s.totalReembolsos,l=e.interes>0?Math.pow(1+e.interes/100,1/12)-1:0,u=c>0&&r>0?Math.max(0,c*Math.pow(1+l,r)):Math.max(0,c),d=a.costBase+s.totalAportaciones,p=Math.max(0,u-d),v=_a(p,t.tramosGanancias),g=p>0?(v/p*100).toFixed(1):"0",b=e.interes>0?`${e.interes}% anual`:"sin rentabilidad",y=a.saldo>0?(a.plusvalia/a.saldo*100).toFixed(1):"0",f=(F,A,T)=>F.map(R=>`<div class="flex justify-between mt-4">
          <span class="text-sm" style="color:var(--text2)">${A} ${m(R.contraparte)}: ${m(R.concepto)}</span>
          <span class="num ${T}">${m(D(R.total))} · ${R.ocurrencias} mov.</span>
        </div>`).join(""),w=s.entradas.length>0||s.salidas.length>0?`<div style="margin-top:8px;padding:8px 10px;background:var(--bg2);border-radius:var(--radius);border:1px solid var(--border)">
         <div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">Flujos en período (${m(o.dashboardStart.slice(0,7))} → ${m(o.dashboardEnd.slice(0,7))})</div>
         ${f(s.entradas,"↓","pos")}
         ${f(s.salidas,"↑","neg")}
         <div style="border-top:1px solid var(--border);margin-top:6px;padding-top:6px">
           ${s.totalAportaciones>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Total aportaciones</span><span class="num pos">${m(D(s.totalAportaciones))}</span></div>`:""}
           ${s.totalReembolsos>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Total reembolsos</span><span class="num neg">${m(D(s.totalReembolsos))}</span></div>`:""}
           ${s.retencion>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Retención estimada (art. 101)</span><span class="num neg">${m(D(s.retencion))}</span></div>`:s.salidas.length>0?'<div style="font-size:10px;color:var(--text3);margin-top:4px">Sin plusvalía latente: los reembolsos no generan retención</div>':""}
         </div>
       </div>`:'<div style="font-size:10px;color:var(--text3);margin-top:6px">Gestiona aportaciones/reembolsos en <em>Gastos e Ingresos</em> → tipo Transferencia</div>',S=t.invModo(e._id),I=F=>`padding:3px 10px;border-radius:20px;border:1px solid ${F?"var(--accent)":"var(--border)"};background:${F?"var(--accent-dim)":"transparent"};color:${F?"var(--accent)":"var(--text3)"};cursor:pointer;font-size:11px`,C=S==="real"?`<div class="grid-3 mb-8" style="gap:8px">
           <div class="stat-card"><div class="stat-label">Coste base</div><div class="stat-value">${m(D(a.costBase))}</div></div>
           <div class="stat-card"><div class="stat-label">Valor actual</div><div class="stat-value pos">${m(D(a.saldo))}</div></div>
           <div class="stat-card"><div class="stat-label">Neto actual</div><div class="stat-value pos">${m(D(a.neto))}</div><div class="stat-sub">${m(y)}% plusvalía</div></div>
         </div>`:`<div class="grid-3 mb-8" style="gap:8px">
           <div class="stat-card"><div class="stat-label">Aportaciones totales</div><div class="stat-value">${m(D(d))}</div><div class="stat-sub">Coste base proyectado</div></div>
           <div class="stat-card"><div class="stat-label">Valor proyectado</div><div class="stat-value pos">${m(D(u))}</div><div class="stat-sub">${m(b)} · ${m(o.dashboardEnd)}</div></div>
           <div class="stat-card"><div class="stat-label">Valor neto proyectado</div><div class="stat-value pos">${m(D(u-v))}</div><div class="stat-sub">${m(g)}% imp. efectivo</div></div>
         </div>`;return`
    <div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid rgba(16,185,129,0.3)">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px">Fondo de inversión</div>
        <div style="display:flex;gap:4px">
          <button data-inv-modo="${m(e._id)}|real" style="${I(S==="real")}">Real</button>
          <button data-inv-modo="${m(e._id)}|proyeccion" style="${I(S==="proyeccion")}">Proyección</button>
        </div>
      </div>
      ${C}
      ${w}
    </div>`}function Zl(e,t){const a=[...e.historicoSaldos||[]].sort((c,l)=>l.fecha.localeCompare(c.fecha)),o=a[0],s=We(e),n=qe(e),i=e.esCuentaPrincipal,r=[i?'<span class="badge badge-blue" title="Cuenta seleccionada por defecto en nuevos gastos">Principal</span>':"",n==="pension"?'<span class="badge" style="background:rgba(255,209,102,0.15);color:var(--yellow)">🔒 Pensión</span>':"",n==="inversion"?'<span class="badge" style="background:rgba(16,185,129,0.12);color:#10b981">📈 Inversión</span>':"",n==="beneficio"?`<span class="badge" style="background:rgba(99,214,160,0.12);color:#63d6a0">🎫 ${m((bn[e.tipoBeneficio??""]??{label:"Beneficio"}).label)}</span>`:"",e.simulacion?'<span class="badge badge-sim">SIM</span>':""].join("");return`<div class="card" style="${i?"border-color:var(--accent2)":""}">
    <div class="flex justify-between items-center mb-12">
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        <span class="card-title" style="margin:0">${m(e.nombre)}</span>
        ${r}
      </div>
      <div class="flex gap-8">
        ${i?"":`<button class="btn-icon" data-principal-acc="${m(e._id)}" title="Marcar como cuenta principal" style="font-size:14px">★</button>`}
        <button class="btn-icon" data-hist-acc="${m(e._id)}" title="Histórico de saldos"><svg viewBox="0 0 24 24"><path d="${Ul}"/></svg></button>
        <button class="btn-icon" data-editar-acc="${m(e._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="${Vl}"/></svg></button>
        <button class="btn-danger" data-borrar-acc="${m(e._id)}">✕</button>
      </div>
    </div>
    <div class="grid-2 mb-8" style="gap:8px">
      <div class="stat-card"><div class="stat-label">Saldo inicial</div><div class="stat-value">${m(D(e.saldoInicial||0))}</div><div class="stat-sub">${m(e.fechaInicialSaldo||"—")}</div></div>
      <div class="stat-card"><div class="stat-label">Saldo actual</div><div class="stat-value">${m(D(s))}</div>${o?`<div class="stat-sub">Registro: ${m(o.fecha)}</div>`:'<div class="stat-sub" style="color:var(--text3)">Sin histórico</div>'}</div>
    </div>
    ${e.interes>0?`<div class="flex gap-8 flex-wrap mb-8"><span class="badge badge-active">${m(e.interes)}% rentabilidad</span><span class="badge badge-blue">Cap. ${m(e.periodoCobro??"mensual")}</span></div>`:'<div class="mb-8"><span class="badge badge-inactive">Sin remuneración</span></div>'}
    ${Jl(e,t)}
    ${n==="beneficio"?Kl(e,t):""}
    ${n==="pension"?Ql(e):""}
    ${n==="inversion"?Xl(e,t):""}
    ${a.length>0?`<div class="text-sm mt-8">${a.length} punto${a.length>1?"s":""} en histórico · último ${m(o.fecha)}</div>`:'<div class="text-sm" style="color:var(--text3)">Sin histórico</div>'}
    ${e.descripcion?`<div class="mt-8 text-sm">${m(e.descripcion)}</div>`:""}
  </div>`}const ed=[["cuenta","Cuenta bancaria"],["inversion","Fondo de inversión"],["beneficio","Tarjeta beneficio"]];function td(e){return`<div>${e.map((a,o)=>`<div class="flex gap-8 items-center" style="padding:4px 0;border-bottom:1px solid var(--border)">
        <span style="min-width:70px;font-size:12px">${m(a.fechaInicio||"—")}</span>
        <span style="flex:1;font-size:12px">${m(D(a.importe))} / ${m(a.periodicidad)}</span>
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
    <button class="btn-secondary btn-sm mt-6" data-aport-anadir>+ Añadir aportación</button>`}function ad(e,t){const a=e?qe(e):"cuenta",o=[...new Set(t.nominas.filter(n=>n.grupoNomina).map(n=>n.grupoNomina))],s=n=>n?"":' style="display:none"';return`
    <div class="grid-2">
      ${Ce("ac-nombre","Nombre","text",(e==null?void 0:e.nombre)??"","Ej: Cuenta ING, Fondo Vanguard")}
      ${Kt("ac-modelo","Tipo",ed,a)}
    </div>
    <div class="grid-2 mt-8">
      ${Ce("ac-saldo","Saldo actual (€)","number",t.saldoActual,"5000")}
      ${Ce("ac-saldo-ini","Saldo inicial (€)","number",(e==null?void 0:e.saldoInicial)??0,"5000")}
    </div>
    <div class="auth-hint mt-8">El <strong>saldo inicial</strong> es el punto de arranque del extracto en el Dashboard.
      Cambiar el <strong>saldo actual</strong> registra un punto de control con la fecha de hoy.</div>
    <div class="grid-2 mt-8">
      ${Ce("ac-interes","Rentabilidad anual (%)","number",(e==null?void 0:e.interes)??0,"7")}
      ${Ce("ac-fecha-ini","Fecha saldo inicial","date",(e==null?void 0:e.fechaInicialSaldo)??t.hoy)}
    </div>
    <div class="form-row mt-8">
      <label class="form-label">Activa</label>
      <label class="toggle"><input type="checkbox" id="ac-activo"${(e==null?void 0:e.activo)!==!1?" checked":""}/><span class="toggle-slider"></span></label>
    </div>

    <details class="form-advanced mt-12"${e?" open":""}>
      <summary class="form-advanced-summary">Opciones</summary>
      <div class="form-advanced-body">
        <div class="mt-8">
          ${Kt("ac-periodo","Capitalización",[["diario","Diario"],["semanal","Semanal"],["mensual","Mensual"]],(e==null?void 0:e.periodoCobro)??"mensual")}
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
            ${Kt("ac-tipo-beneficio","Tipo de beneficio",[["transporte","Transporte (límite 1.500 €/año)"],["restaurante","Restaurante (límite 2.640 €/año)"],["otros","Otros beneficios"]],(e==null?void 0:e.tipoBeneficio)??"transporte")}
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
    </div>`}function od(e,t,a){const o=()=>{const s=e.querySelector("#ac-aport-container");s&&(s.innerHTML=td(t))};ae(e,"#ac-modelo",s=>{const n=s.value,i=(r,c)=>{const l=e.querySelector(r);l&&(l.style.display=c?"":"none")};i("#ac-inversion-hint",n==="inversion"),i("#ac-beneficio-fields",n==="beneficio")}),B(e,"[data-aport-anadir]",()=>{var n,i,r,c;const s=parseFloat(((n=e.querySelector("#aport-importe"))==null?void 0:n.value)??"")||0;if(!s)return V("Importe requerido","err");t.push({_id:Date.now().toString(36),importe:s,periodicidad:((i=e.querySelector("#aport-periodo"))==null?void 0:i.value)||"mensual",fechaInicio:((r=e.querySelector("#aport-inicio"))==null?void 0:r.value)||a,fechaFin:((c=e.querySelector("#aport-fin"))==null?void 0:c.value)||""}),o()}),B(e,"[data-aport-borrar]",s=>{t.splice(Number(s.getAttribute("data-aport-borrar")),1),o()}),o()}function sd(e,t,a,o,s){const n=g=>{var b;return((b=e.querySelector(g))==null?void 0:b.value)??""},i=(g,b=0)=>{const y=parseFloat(n(g));return Number.isFinite(y)?y:b},r=g=>{var b;return!!((b=e.querySelector(g))!=null&&b.checked)},c=n("#ac-nombre").trim();if(!c)return{datos:{},error:"Nombre obligatorio"};const l=n("#ac-modelo")||"cuenta",u=l==="beneficio",d=i("#ac-saldo"),p={nombre:c,saldo:d,saldoInicial:i("#ac-saldo-ini"),fechaInicialSaldo:n("#ac-fecha-ini")||s,interes:i("#ac-interes"),periodoCobro:n("#ac-periodo")||"mensual",descripcion:n("#ac-desc").trim(),activo:r("#ac-activo"),simulacion:r("#ac-sim"),modeloFondo:l,planAportaciones:t,tipoBeneficio:u?n("#ac-tipo-beneficio")||"transporte":void 0,grupoNomina:u?n("#ac-beneficio-grupo"):(a==null?void 0:a.grupoNomina)??"",...a?{}:{historicoSaldos:[],aportaciones:[],esCuentaPrincipal:!1}};if(!a&&d<=0)return{datos:p};if(!(o===null||Math.abs(d-o)>.005))return{datos:p};if(l==="inversion"&&d>(o??0)){const g=Date.now().toString(36);p.aportaciones=[...(a==null?void 0:a.aportaciones)??[],{_id:`${g}a`,fecha:a?s:p.fechaInicialSaldo??s,cantidad:d-(o??0)}]}return{datos:p,punto:{fecha:s,saldo:d,nota:a?"Actualización manual":"Saldo inicial"}}}function vo(e){return[...e].sort((t,a)=>a.fecha.localeCompare(t.fecha)).map(t=>({_id:t._id,fecha:t.fecha,saldo:ce(t.saldoCts),nota:t.nota,derivado:t.origen==="derivado"}))}function nd(e,t,a,o,s,{semanalActivo:n=!0}={}){const i=a.map(u=>`<div class="flex gap-8 items-center" style="padding:8px 0;border-bottom:1px solid var(--border)${u.derivado?";opacity:0.75":""}">
        <span class="num" style="min-width:110px">${m(u.fecha)}</span>
        <span class="num" style="flex:1;color:${u.saldo>=o?"var(--accent)":"var(--red)"}">${m(D(u.saldo))}</span>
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
    </div>`}const hn=e=>e.slice(0,3).map(([,t])=>`${t}%`).join(" · ")+(e.length>3?" …":"");function id(e){let t=null,a=[];const o=()=>document.getElementById("modal-overlay"),s=()=>ke(),n=()=>{var p;return(p=o())==null?void 0:p.classList.add("hidden")},i=()=>e.store.get("config").tramosGananciasCapital??Rt;function r(p,v){const g=o(),b=s();return!g||!b?null:(b.innerHTML=`<div class="modal-title">${m(p)}</div>${v}`,g.classList.remove("hidden"),B(b,"[data-cerrar]",n),b)}function c(){t=null;const p=[...e.store.get("tramosGananciasCapitalHistorico")].sort((b,y)=>b.año-y.año),v="display:grid;grid-template-columns:90px 1fr auto;gap:0;padding:10px 12px;border-top:1px solid var(--border);align-items:center",g=r("Tramos — Ganancias de capital",`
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
          <span class="text-sm" style="color:var(--text2)">${m(hn(i()))}</span>
          <button class="btn-secondary btn-sm" data-editar-tg="default">Editar</button>
        </div>
        ${p.map(b=>`<div style="${v}">
              <span style="font-weight:600;font-size:13px">${b.año}</span>
              <span class="text-sm" style="color:var(--text2)">${m(hn(b.tramos))}</span>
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
      </div>`);g&&(B(g,"[data-editar-tg]",b=>{const y=b.getAttribute("data-editar-tg");d(y==="default"?"default":Number(y))}),B(g,"[data-borrar-tg]",b=>{const y=Number(b.getAttribute("data-borrar-tg"));Se(`¿Eliminar la tabla del ejercicio ${y}?`)&&(e.store.set("tramosGananciasCapitalHistorico",e.store.get("tramosGananciasCapitalHistorico").filter(f=>f.año!==y)),V(`Tabla ${y} eliminada`),e.onDatosCambiados(),c())}),B(g,"[data-anadir-anyo-tg]",()=>{var f;const b=parseInt(((f=g.querySelector("#tg-new-year"))==null?void 0:f.value)??"",10);if(!b||b<2e3||b>2100)return V("Año inválido","err");const y=e.store.get("tramosGananciasCapitalHistorico");if(y.some(h=>h.año===b))return V("Ya existe una tabla para ese año","err");e.store.set("tramosGananciasCapitalHistorico",[...y,{_id:Date.now().toString(36),año:b,tramos:i().map(h=>[...h])}]),e.onDatosCambiados(),d(b)}))}function l(){return a.map(([p,v],g)=>`<div class="grid-2 mt-8">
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
      </div>`);if(!b)return;const y=()=>{const h=b.querySelector("#tg-rows");h&&(h.innerHTML=l())};B(b,"[data-volver-tg]",c),B(b,"[data-tg-anadir]",()=>{u(b),a.push([0,0]),y()}),B(b,"[data-tg-borrar]",h=>{u(b),a.splice(Number(h.getAttribute("data-tg-borrar")),1),y()}),B(b,"[data-tg-guardar]",()=>{u(b);const h=[...a].sort((w,S)=>w[0]-S[0]);if(h.length===0)return V("Añade al menos un tramo","err");t==="default"?(e.store.patchConfig({tramosGananciasCapital:h}),V("Tabla por defecto guardada")):(e.store.set("tramosGananciasCapitalHistorico",e.store.get("tramosGananciasCapitalHistorico").map(w=>w.año===t?{...w,tramos:h}:w)),V(`Tabla ${t} guardada`)),e.onDatosCambiados(),c()})}return{abrir:c}}const rd=[{id:"cuentas",etiqueta:"Cuentas"},{id:"movimientos",etiqueta:"Movimientos"},{id:"importar",etiqueta:"Importar CSV"},{id:"cierre",etiqueta:"Cierre y precisión"}];function cd(e){return`<div class="flex gap-6 mb-14 flex-wrap" data-cuentas-tabs>
    ${rd.map(t=>`<button class="btn-secondary btn-sm" data-cuentas-tab="${t.id}" style="${t.id===e?"background:var(--accent);color:var(--on-accent);border-color:var(--accent)":""}">${t.etiqueta}</button>`).join("")}
  </div>`}function ld(e,t){if(e===0)return t===0?100:0;const a=Math.abs(t-e)/Math.abs(e);return Math.max(0,Math.min(100,(1-a)*100))}function yn(e,t){const a=K(e),o=[];for(let s=1;s<=t;s++){const n=new Date(a.getFullYear(),a.getMonth()-s,1);o.push(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`)}return o.reverse()}function dd(e,t,a){const o=yn(a,1)[0],s=t.slice(0,7)<o?t.slice(0,7):o,n=[];let[i,r]=e.slice(0,7).split("-").map(Number);for(;`${i}-${String(r).padStart(2,"0")}`<=s;)n.push(`${i}-${String(r).padStart(2,"0")}`),++r>12&&(r=1,i++);return n}function bo(e){const[t,a]=e.split("-").map(Number),o=new Date(t,a,0);return{inicio:`${e}-01`,fin:`${e}-${String(o.getDate()).padStart(2,"0")}`}}function ud(e,t){const{inicio:a,fin:o}=bo(t);return ho(e,a,o)}function ho(e,t,a){return Nt([e],{start:t,end:a}).reduce((s,n)=>s+Math.abs(n.cuantia),0)}function pd(e,t){const{inicio:a,fin:o}=bo(t);return aa(e.fechaInicio,e.fechaFin,a,o)}function md(e){function t(s,n={}){var _;const{mesesHistorial:i=12,mesesMedia:r=3,hoy:c=ne(),desde:l,hasta:u}=n,d=e.transacciones({estimacionId:s._id}),v=d.length===0&&(((_=s.tags)==null?void 0:_.length)??0)>0?e.transacciones({tags:s.tags}):d,g=l&&u?dd(l,u,c):yn(c,i),b=new Map(g.map(x=>{const{inicio:$,fin:E}=bo(x);return[x,{inicio:l&&l>$?l:$,fin:u&&u<E?u:E}]})),y=new Map;for(const x of v){const $=b.get(x.fecha.slice(0,7));if(!$||x.fecha<$.inicio||x.fecha>$.fin)continue;const E=x.fecha.slice(0,7);y.set(E,(y.get(E)??0)+Math.abs(x.importeCts)/100)}const f=[];for(const x of g){const $=y.get(x);if($===void 0||!pd(s,x))continue;const E=b.get(x),M=ee(ho(s,E.inicio,E.fin));f.push({mes:x,estimado:M,real:ee($),desviacion:ee($-M),precision:ld(M,$)})}const h=ee(f.reduce((x,$)=>x+$.estimado,0)),w=ee(f.reduce((x,$)=>x+$.real,0)),S=f.reduce((x,$)=>x+Math.abs($.estimado),0),I=f.length===0?null:S>0?f.reduce((x,$)=>x+$.precision*Math.abs($.estimado),0)/S:f.reduce((x,$)=>x+$.precision,0)/f.length,C=f.slice(-r),F=C.length>0?ee(C.reduce((x,$)=>x+$.real,0)/C.length):null,A=C.reduce((x,$)=>x+$.estimado,0),T=C.reduce((x,$)=>x+$.real,0),R=A>0?T/A:null;return{estimacionId:s._id,concepto:s.concepto,tags:s.tags??[],meses:f,estimadoTotal:h,realTotal:w,desviacionTotal:ee(w-h),precision:I,mediaRealReciente:F,factorReciente:R,infraestimada:w>h}}function a(s,n={}){return s.filter(i=>i.tipo!=="transferencia").map(i=>t(i,n)).sort((i,r)=>i.precision===null&&r.precision===null?i.concepto.localeCompare(r.concepto):i.precision===null?1:r.precision===null?-1:i.precision-r.precision)}function o(s){const n=new Map;for(const i of s)if(i.precision!==null)for(const r of i.tags.length>0?i.tags:["sin_tag"]){const c=n.get(r)??{estimado:0,real:0,pesoPrecision:0,peso:0,n:0};c.estimado+=i.estimadoTotal,c.real+=i.realTotal,c.pesoPrecision+=i.precision*Math.abs(i.estimadoTotal),c.peso+=Math.abs(i.estimadoTotal),c.n+=1,n.set(r,c)}return[...n.entries()].map(([i,r])=>({tag:i,estimadoTotal:ee(r.estimado),realTotal:ee(r.real),desviacionTotal:ee(r.real-r.estimado),precision:r.peso>0?r.pesoPrecision/r.peso:null,estimaciones:r.n})).sort((i,r)=>(i.precision??101)-(r.precision??101))}return{analizarEstimacion:t,analizarTodas:a,analizarPorTag:o}}function fd(e){const[t,a]=e.split("-").map(Number);return`${e}-${String(new Date(t,a,0).getDate()).padStart(2,"0")}`}function gd(e,t){const a=[];let[o,s]=e.slice(0,7).split("-").map(Number);const[n,i]=t.slice(0,7).split("-").map(Number);for(;o<n||o===n&&s<=i;)a.push(`${o}-${String(s).padStart(2,"0")}`),s+=1,s>12&&(s=1,o+=1);return a}function vd(e,t,a,o){const s=r=>t.filter(c=>c.tipo===r&&c.activo!==!1),n=s("gasto"),i=s("ingreso");return gd(a,o).map(r=>{const c={desde:`${r}-01`,hasta:fd(r)},l=b=>ee(e.transacciones({...c,tipo:b}).reduce((y,f)=>y+Math.abs(f.importeCts)/100,0)),u=b=>ee(b.reduce((y,f)=>y+ud(f,r),0)),d=u(n),p=l("gasto"),v=u(i),g=l("ingreso");return{mes:r,estimado:d,real:p,ingresosEstimados:v,ingresosReales:g,netoEstimado:ee(v-d),netoReal:ee(g-p)}})}const ya=640,Dt=200,ye={top:14,right:16,bottom:26,left:54};function bd(e){return xe(e).slice(0,3)}const hd={gasto:e=>({estimado:e.estimado,real:e.real}),ingreso:e=>({estimado:e.ingresosEstimados,real:e.ingresosReales}),neto:e=>({estimado:e.netoEstimado,real:e.netoReal})};function yd(e,t="gasto"){if(e.length===0)return'<div class="text-sm" style="color:var(--text3)">Sin meses que mostrar en este intervalo.</div>';const a=hd[t],o=e.flatMap(y=>[a(y).estimado,a(y).real]),s=ya-ye.left-ye.right,n=Dt-ye.top-ye.bottom,i=Math.max(1,...o),r=Math.min(0,...o),c=i-r||1,l=y=>ye.left+(e.length===1?s/2:y/(e.length-1)*s),u=y=>ye.top+n-(y-r)/c*n,d=e.map((y,f)=>`${l(f)},${u(a(y).estimado)}`).join(" "),p=e.map((y,f)=>`${l(f)},${u(a(y).real)}`).join(" "),v=r<0?`<line x1="${ye.left}" y1="${u(0).toFixed(1)}" x2="${ya-ye.right}" y2="${u(0).toFixed(1)}" stroke="var(--border)" stroke-width="1" stroke-dasharray="2,3"/>`:"",g=e.map((y,f)=>`<circle cx="${l(f).toFixed(1)}" cy="${u(a(y).real).toFixed(1)}" r="3" fill="var(--accent)"><title>${m(xe(y.mes))}: ${m(D(a(y).real))}</title></circle>`).join(""),b=e.map((y,f)=>`<text x="${l(f).toFixed(1)}" y="${Dt-8}" font-size="9" text-anchor="middle" fill="var(--text3)" font-family="var(--font-mono)">${m(bd(y.mes))}</text>`).join("");return`
    <svg viewBox="0 0 ${ya} ${Dt}" style="width:100%;height:auto;max-height:220px" role="img" aria-label="Real frente a estimado por mes">
      <line x1="${ye.left}" y1="${ye.top}" x2="${ye.left}" y2="${Dt-ye.bottom}" stroke="var(--border)" stroke-width="1"/>
      <line x1="${ye.left}" y1="${Dt-ye.bottom}" x2="${ya-ye.right}" y2="${Dt-ye.bottom}" stroke="var(--border)" stroke-width="1"/>
      <text x="4" y="${ye.top+8}" font-size="9" fill="var(--text3)" font-family="var(--font-mono)">${m(D(i))}</text>
      ${v}
      <polyline points="${d}" fill="none" stroke="var(--text3)" stroke-width="1.5" stroke-dasharray="4,3"/>
      <polyline points="${p}" fill="none" stroke="var(--accent)" stroke-width="2"/>
      ${g}
      ${b}
    </svg>
    <div class="flex gap-14" style="font-size:11px;color:var(--text2);margin-top:4px">
      <span><span style="display:inline-block;width:10px;height:2px;background:var(--accent);vertical-align:middle;margin-right:4px"></span>Real</span>
      <span><span style="display:inline-block;width:10px;border-top:1.5px dashed var(--text3);vertical-align:middle;margin-right:4px"></span>Estimado</span>
    </div>`}const $n={gasto:"Gasto",ingreso:"Ingreso",ajuste:"Ajuste",transferencia:"Transferencia propia"},$d=[25,50,100,250,0];function xd(e){return{cuentaId:"",mes:e,filtroTexto:"",vista:"mensual",periodoDesde:In(e,5),periodoHasta:e,detalleAbierto:new Set,intervaloDesde:Xt(In(e,5)).desde,intervaloHasta:Xt(e).hasta,comparativa:"neto",pagina:1,porPagina:50}}function xn(e,t,a){const o=e.length;if(a<=0)return{pagina:e,actual:1,paginas:1,total:o,desde:o>0?1:0,hasta:o};const s=Math.max(1,Math.ceil(o/a)),n=Math.min(Math.max(1,t),s),i=(n-1)*a;return{pagina:e.slice(i,i+a),actual:n,paginas:s,total:o,desde:o>0?i+1:0,hasta:Math.min(i+a,o)}}function $a(e,t,a){if(e.total===0)return"";const o=(n,i,r,c)=>`<button class="btn-secondary btn-sm" data-acc-pagina="${n}" ${r?"":"disabled"} title="${m(c)}"
             style="padding:2px 9px;font-size:11px${r?"":";opacity:0.4;cursor:default"}">${i}</button>`,s=$d.map(n=>`<option value="${n}"${n===t?" selected":""}>${n===0?"todos":`${n} por página`}</option>`).join("");return`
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
    </div>`}function yo(e,t,a,o){const s=e===t?"background:var(--accent);color:var(--on-accent);border-color:var(--accent)":"";return`<button class="btn-secondary btn-sm" data-acc-comparativa="${e}" title="${m(o)}" style="${s}">${m(a)}</button>`}function Xt(e){const[t,a]=e.split("-").map(Number),o=new Date(t,a,0).getDate();return{desde:`${e}-01`,hasta:`${e}-${String(o).padStart(2,"0")}`}}function In(e,t){const[a,o]=e.split("-").map(Number),s=new Date(a,o-1-t,1);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}`}function $o(e,t){const[a,o]=e<=t?[e,t]:[t,e];return{desde:Xt(a).desde,hasta:Xt(o).hasta}}function Id(e,t){return e<=t?{desde:e,hasta:t}:{desde:t,hasta:e}}function xo(e){const t=new Map;for(const a of e){const o=a.concepto.trim(),s=t.get(o);s?s.push(a):t.set(o,[a])}return[...t.entries()].filter(([,a])=>a.length>1).map(([a,o])=>{const s=new Set(o.map(n=>n.estimacionId??null));return{concepto:a,movimientos:o.slice().sort((n,i)=>n.fecha.localeCompare(i.fecha)),total:o.reduce((n,i)=>n+i.importeCts,0),estimacionComun:s.size===1?s.values().next().value??null:null,tagsComunes:[...new Set(o.flatMap(n=>n.tags))].sort()}}).sort((a,o)=>o.movimientos.length-a.movimientos.length||a.concepto.localeCompare(o.concepto))}function wd(e,t){if(e.tagsComunes.length===0)return null;const a=new Set(e.movimientos.map(n=>n._id)),o=t.filter(n=>!a.has(n._id)&&n.tipo==="gasto"&&n.tags.some(i=>e.tagsComunes.includes(i))).reduce((n,i)=>n+Math.abs(i.importeCts),0),s=Math.abs(e.total);return{tags:e.tagsComunes,transferidoCts:s,gastadoCts:o,diferenciaCts:o-s}}function Sd(e){if(!e)return'<div class="text-sm" style="color:var(--text3)">Añade etiquetas para comparar lo traspasado con el gasto real que cubre.</div>';const t=e.diferenciaCts===0?"var(--text2)":e.diferenciaCts>0?"var(--red)":"var(--accent)",a=e.diferenciaCts>0?"+":"";return`
    <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:12px">
      <span>Traspasado: <strong style="font-family:var(--font-mono)">${m(D(ce(e.transferidoCts)))}</strong></span>
      <span>Gastado en esas etiquetas: <strong style="font-family:var(--font-mono)">${m(D(ce(e.gastadoCts)))}</strong></span>
      <span style="color:${t}">Diferencia: <strong style="font-family:var(--font-mono)">${a}${m(D(ce(e.diferenciaCts)))}</strong></span>
    </div>`}function Cd(e,t){const{ledger:a}=e,o=(e.hoy??ne)(),s=e.accounts().filter($=>$.activo),n=t.vista==="agrupado",i=t.vista==="intervalo",{desde:r,hasta:c}=n?$o(t.periodoDesde,t.periodoHasta):i?Id(t.intervaloDesde,t.intervaloHasta):Xt(t.mes),l={cuentaId:t.cuentaId||void 0,desde:r,hasta:c,texto:t.filtroTexto||void 0},u=a.transacciones(l),d=e.estimaciones().filter($=>$.tipo!=="transferencia"),p=[...d.map($=>({_id:$._id,etiqueta:`${m($.concepto)} (${m(D($.cuantia))})`})),...e.loans().filter($=>$.activo).map($=>({_id:$._id,etiqueta:`Préstamo: ${m($.nombre)}`})),...e.nominas().filter($=>$.activo).map($=>({_id:$._id,etiqueta:`Nómina: ${m($.nombre)}`}))],v=u.filter($=>$.tipo!=="transferencia"&&$.importeCts<0).reduce(($,E)=>$+E.importeCts,0),g=u.filter($=>$.tipo!=="transferencia"&&$.importeCts>0).reduce(($,E)=>$+E.importeCts,0),b=t.cuentaId?a.saldoCuenta(t.cuentaId,c):a.saldoTotal(c),y=t.cuentaId?a.puntosControl(t.cuentaId):a.puntosControl(),f=s.map($=>`<option value="${m($._id)}"${$._id===t.cuentaId?" selected":""}>${m($.nombre)}</option>`).join(""),h=$=>'<option value="">— sin asignar —</option>'+p.map(E=>`<option value="${m(E._id)}"${E._id===$?" selected":""}>${E.etiqueta}</option>`).join(""),w=$=>Object.keys($n).map(E=>`<option value="${E}"${E===$?" selected":""}>${$n[E]}</option>`).join(""),S=xn(u,t.pagina,t.porPagina),I=new Map(e.accounts().map($=>[$._id,$.nombre])),C=S.pagina.map($=>`
      <tr data-tx="${m($._id)}" style="border-bottom:1px solid var(--border)${$.tipo==="transferencia"?";opacity:0.7":""}">
        <td style="padding:7px 8px;font-family:var(--font-mono);font-size:12px;color:var(--text2);white-space:nowrap">${m($.fecha)}</td>
        <td style="padding:7px 8px;font-size:13px">${m($.concepto)}</td>
        <td style="padding:7px 8px">${Is($.tags)}</td>
        <td style="padding:7px 8px;font-size:12px;color:var(--text2)">${m(I.get($.cuentaId)??$.cuentaId)}</td>
        <td style="padding:7px 8px">
          <select class="form-input" data-tx-tipo="${m($._id)}" style="font-size:11px;padding:3px 6px" title="Una transferencia entre tus cuentas no cuenta como gasto ni ingreso">${w($.tipo)}</select>
        </td>
        <td style="padding:7px 8px">
          <select class="form-input" data-tx-estimacion="${m($._id)}" style="font-size:11px;padding:3px 6px;max-width:190px">${h($.estimacionId)}</select>
        </td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:13px;white-space:nowrap">${Ze(ce($.importeCts))}</td>
        <td style="padding:7px 8px;text-align:right;white-space:nowrap">
          ${$.importeCts<0&&$.tipo!=="transferencia"?`<button type="button" class="btn-secondary tx-imprevisto${$.imprevisto?" activo":""}" data-tx-imprevisto="${m($._id)}" aria-pressed="${$.imprevisto?"true":"false"}"
                  title="${$.imprevisto?$.estimacionId?"Marcado como imprevisto, pero cuenta a través de su estimación":"Marcado como imprevisto. Pulsa para quitar la marca":"Marcar como imprevisto"}">⚡${$.imprevisto?" Imprevisto":""}</button>`:""}
          <button class="btn-secondary" data-tx-editar="${m($._id)}" style="padding:3px 7px;font-size:11px">Editar</button>
          <button class="btn-secondary" data-tx-borrar="${m($._id)}" style="padding:3px 7px;font-size:11px;color:var(--red)">×</button>
        </td>
      </tr>`).join(""),F=i?vd(a,d,r,c):[],A=n?a.transacciones({desde:r,hasta:c}):[],T=n?xo(u):[],R=xn(T,t.pagina,t.porPagina),_=R.pagina.map($=>{const E=t.detalleAbierto.has($.concepto),M=E?`<tr style="background:var(--bg2);border-bottom:1px solid var(--border)">
             <td colspan="5" style="padding:9px 8px 9px 26px">
               <div class="text-sm mb-6" style="color:var(--text2)">
                 Etiquetas del grupo — para conciliar un traspaso con el gasto real que cubre (p. ej. «gasolina, super, personal»)
               </div>
               <div class="flex gap-8 items-center flex-wrap mb-8">
                 ${Is($.tagsComunes)}
                 <input class="form-input" type="text" data-grp-tags="${m($.concepto)}" list="acc-tags-list" placeholder="añadir etiquetas…" style="flex:1;min-width:160px;font-size:12px;padding:3px 6px"/>
                 <button class="btn-secondary btn-sm" data-grp-tags-asignar="${m($.concepto)}">Asignar</button>
               </div>
               ${Sd(wd($,A))}
             </td>
           </tr>`:"",P=E?$.movimientos.map(q=>{var j;return`
            <tr style="border-bottom:1px solid var(--border);background:var(--bg2)">
              <td style="padding:5px 8px 5px 26px;font-size:12px;color:var(--text2)">
                <span style="font-family:var(--font-mono)">${m(q.fecha)}</span> · ${m(((j=e.accounts().find(L=>L._id===q.cuentaId))==null?void 0:j.nombre)??q.cuentaId)}
              </td>
              <td></td>
              <td style="padding:5px 8px">
                <select class="form-input" data-tx-estimacion="${m(q._id)}" style="font-size:11px;padding:2px 5px;max-width:190px">${h(q.estimacionId)}</select>
              </td>
              <td style="padding:5px 8px;text-align:right;font-family:var(--font-mono);font-size:12px;white-space:nowrap">${Ze(ce(q.importeCts))}</td>
              <td></td>
            </tr>`}).join(""):"";return`
      <tr data-grp="${m($.concepto)}" style="border-bottom:1px solid var(--border)">
        <td style="padding:7px 8px">
          <button class="btn-secondary" data-grp-detalle="${m($.concepto)}" style="padding:2px 7px;font-size:11px;margin-right:6px">${E?"▾":"▸"}</button>
          <span style="font-size:13px">${m($.concepto)}</span>
        </td>
        <td style="padding:7px 8px;font-size:12px;color:var(--text2);white-space:nowrap">${$.movimientos.length} movimientos</td>
        <td style="padding:7px 8px">
          <select class="form-input" data-grp-estimacion="${m($.concepto)}" style="font-size:11px;padding:3px 6px;max-width:190px" title="Asigna la estimación a los ${$.movimientos.length} movimientos del grupo de golpe">${h($.estimacionComun)}</select>
        </td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:13px;white-space:nowrap">${Ze(ce($.total))}</td>
        <td></td>
      </tr>${M}${P}`}).join(""),x=y.slice().reverse().slice(0,8).map($=>{var E;return`
      <div style="display:flex;align-items:center;gap:10px;padding:5px 0;border-bottom:1px solid var(--border);font-size:12px">
        <span style="font-family:var(--font-mono);color:var(--text2)">${m($.fecha)}</span>
        <span style="color:var(--text3)">${m(((E=e.accounts().find(M=>M._id===$.cuentaId))==null?void 0:E.nombre)??$.cuentaId)}</span>
        <span style="margin-left:auto;font-family:var(--font-mono)">${m(D(ce($.saldoCts)))}</span>
        ${$.nota?`<span style="color:var(--text3)">${m($.nota)}</span>`:""}
        <button class="btn-secondary" data-pc-borrar="${m($._id)}" style="padding:2px 6px;font-size:11px;color:var(--red)">×</button>
      </div>`}).join("");return`
    <div class="grid-2 mb-14" style="align-items:start">
      <div class="card">
        <div class="flex justify-between items-center flex-wrap" style="gap:8px;margin-bottom:10px">
          <div class="card-title" style="margin:0">Movimientos reales</div>
          <div class="flex gap-6">
            <button class="btn-secondary btn-sm" data-acc-vista="mensual" style="${t.vista==="mensual"?"background:var(--accent);color:var(--on-accent);border-color:var(--accent)":""}">Mes</button>
            <button class="btn-secondary btn-sm" data-acc-vista="intervalo" style="${i?"background:var(--accent);color:var(--on-accent);border-color:var(--accent)":""}" title="Elige un rango de fechas concreto, aunque cruce varios meses">Intervalo</button>
            <button class="btn-secondary btn-sm" data-acc-vista="agrupado" style="${n?"background:var(--accent);color:var(--on-accent);border-color:var(--accent)":""}" title="Agrupa los gastos que se repiten con el mismo concepto en un periodo, para asignarles la estimación de golpe">Agrupar por concepto</button>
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
          <span>Gastos: ${Ze(ce(v))}</span>
          <span>Ingresos: ${Ze(ce(g))}</span>
          <span>Neto: ${Ze(ce(g+v))}</span>
          <span style="margin-left:auto">Saldo a ${m(c)}: <strong>${m(D(b))}</strong></span>
        </div>

        ${n?`<div class="text-sm mb-8" style="color:var(--text3)">Conceptos idénticos repetidos entre ${m(t.periodoDesde)} y ${m(t.periodoHasta)}. Cambia la estimación de la fila para asignarla a todos los movimientos del grupo a la vez.</div>
               ${$a(R,t.porPagina,"conceptos")}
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
                     ${_||'<tr><td colspan="5" style="padding:18px;text-align:center;color:var(--text2);font-size:13px">Ningún concepto se repite en este periodo.</td></tr>'}
                   </tbody>
                 </table>
               </div>
               ${$a(R,t.porPagina,"conceptos")}`:`${$a(S,t.porPagina,"movimientos")}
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
                     ${C||'<tr><td colspan="8" style="padding:18px;text-align:center;color:var(--text2);font-size:13px">Sin movimientos en este periodo.</td></tr>'}
                   </tbody>
                 </table>
               </div>
               ${$a(S,t.porPagina,"movimientos")}
               ${i?`<div class="divider"></div>
                      <div class="flex justify-between items-center flex-wrap mb-8" style="gap:8px">
                        <div class="card-title" style="margin:0">Real frente a estimado — ${m(r)} → ${m(c)}</div>
                        <div class="flex gap-6">
                          ${yo("neto",t.comparativa,"Neto","Ingresos menos gastos: no se descuadra por un traspaso entre tus cuentas")}
                          ${yo("gasto",t.comparativa,"Gasto","Solo el gasto")}
                          ${yo("ingreso",t.comparativa,"Ingresos","Solo lo que entra")}
                        </div>
                      </div>
                      ${yd(F,t.comparativa)}`:""}`}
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
          ${x?`<div class="mt-12">${x}</div>`:""}
        </div>
      </div>
    </div>`}function Md(e,t,a,o){const{ledger:s}=t,n=()=>{a.pagina=1,o()};ae(e,"#acc-cuenta",r=>{a.cuentaId=r.value,n()}),ae(e,"#acc-mes",r=>{a.mes=r.value||a.mes,n()}),B(e,"[data-acc-vista]",r=>{a.vista=r.getAttribute("data-acc-vista")||"mensual",n()}),ae(e,"#acc-periodo-desde",r=>{a.periodoDesde=r.value||a.periodoDesde,n()}),ae(e,"#acc-periodo-hasta",r=>{a.periodoHasta=r.value||a.periodoHasta,n()}),B(e,"[data-acc-pagina]",r=>{var c;r.disabled||(a.pagina=Number(r.getAttribute("data-acc-pagina"))||1,o(),(c=e.querySelector("[data-acc-tabla]"))==null||c.scrollIntoView({block:"start"}))}),ae(e,"[data-acc-por-pagina]",r=>{const c=Number(r.value);a.porPagina=Number.isFinite(c)&&c>=0?c:50,a.pagina=1,o()}),B(e,"[data-acc-comparativa]",r=>{a.comparativa=r.getAttribute("data-acc-comparativa")||"neto",o()}),ae(e,"#acc-intervalo-desde",r=>{a.intervaloDesde=r.value||a.intervaloDesde,n()}),ae(e,"#acc-intervalo-hasta",r=>{a.intervaloHasta=r.value||a.intervaloHasta,n()}),B(e,"[data-grp-detalle]",r=>{const c=r.getAttribute("data-grp-detalle");a.detalleAbierto.has(c)?a.detalleAbierto.delete(c):a.detalleAbierto.add(c),o()}),ae(e,"[data-grp-estimacion]",r=>{const c=r.getAttribute("data-grp-estimacion"),l=r.value||null,{desde:u,hasta:d}=$o(a.periodoDesde,a.periodoHasta),p=s.transacciones({cuentaId:a.cuentaId||void 0,desde:u,hasta:d,texto:a.filtroTexto||void 0}),v=xo(p).find(g=>g.concepto===c);if(v){for(const g of v.movimientos)s.asignarEstimacion(g._id,l);V(`Estimación asignada a ${v.movimientos.length} movimientos`),t.onDatosCambiados(),o()}}),B(e,"[data-grp-tags-asignar]",r=>{var b;const c=r.getAttribute("data-grp-tags-asignar"),l=((b=r.closest("tr"))==null?void 0:b.querySelector("[data-grp-tags]"))??null,u=((l==null?void 0:l.value)??"").split(",").map(y=>y.trim().toLowerCase()).filter(Boolean);if(u.length===0)return V("Escribe al menos una etiqueta","err");const{desde:d,hasta:p}=$o(a.periodoDesde,a.periodoHasta),v=s.transacciones({cuentaId:a.cuentaId||void 0,desde:d,hasta:p,texto:a.filtroTexto||void 0}),g=xo(v).find(y=>y.concepto===c);if(g){for(const y of g.movimientos)s.actualizar(y._id,{tags:[...new Set([...y.tags,...u])]});V(`Etiquetas añadidas a ${g.movimientos.length} movimientos`),t.onDatosCambiados(),o()}});const i=e.querySelector("#acc-buscar");i==null||i.addEventListener("input",()=>{a.filtroTexto=i.value,clearTimeout(i._t),i._t=window.setTimeout(()=>{n();const r=document.getElementById("acc-buscar");r&&(r.focus(),r.setSelectionRange(r.value.length,r.value.length))},200)}),B(e,"#nt-guardar",()=>{var u;const r=Fe(e,"#nt-concepto").trim(),c=ws(e,"#nt-importe");if(!r)return V("Indica un concepto","err");if(!(c>0))return V("Indica un importe mayor que cero","err");const l=Fe(e,"#nt-tags").split(",").map(d=>d.trim().toLowerCase()).filter(Boolean);s.registrar({fecha:Fe(e,"#nt-fecha")||(t.hoy??ne)(),cuentaId:Fe(e,"#nt-cuenta"),importe:c,concepto:r,tags:l,tipo:Fe(e,"#nt-tipo"),estimacionId:Fe(e,"#nt-estimacion")||null,imprevisto:((u=e.querySelector("#nt-imprevisto"))==null?void 0:u.checked)||void 0}),V("Movimiento registrado"),t.onDatosCambiados(),o()}),B(e,"[data-tx-borrar]",r=>{const c=r.dataset.txBorrar;Se("¿Eliminar este movimiento?")&&(s.eliminar(c),V("Movimiento eliminado"),t.onDatosCambiados(),o())}),B(e,"[data-tx-editar]",r=>{const c=r.dataset.txEditar,l=s.transacciones().find(p=>p._id===c);if(!l)return;const u=window.prompt(`Importe de "${l.concepto}" (€)`,String(Math.abs(ce(l.importeCts))));if(u===null)return;const d=parseFloat(u.replace(",","."));if(!Number.isFinite(d)||d<=0)return V("Importe no válido","err");s.actualizar(c,{importe:d}),V("Movimiento actualizado"),t.onDatosCambiados(),o()}),B(e,"[data-tx-imprevisto]",r=>{const c=r.getAttribute("data-tx-imprevisto"),l=s.transacciones().find(d=>d._id===c);if(!l)return;const u=!l.imprevisto;s.actualizar(c,{imprevisto:u||void 0}),V(u?l.estimacionId?"Marcado como imprevisto. Ojo: está asignado a una estimación y cuenta a través de ella":"Marcado como imprevisto":"Ya no es un imprevisto"),t.onDatosCambiados(),o()}),ae(e,"[data-tx-estimacion]",r=>{const c=r.getAttribute("data-tx-estimacion");s.asignarEstimacion(c,r.value||null),V("Asignación actualizada"),t.onDatosCambiados()}),ae(e,"[data-tx-tipo]",r=>{const c=r.getAttribute("data-tx-tipo");s.actualizar(c,{tipo:r.value}),V("Tipo actualizado"),t.onDatosCambiados(),o()}),B(e,"#pc-guardar",()=>{if(Fe(e,"#pc-saldo").trim()==="")return V("Indica el saldo","err");const c=ws(e,"#pc-saldo");s.registrarPuntoControl(Fe(e,"#pc-cuenta"),Fe(e,"#pc-fecha")||(t.hoy??ne)(),c,Fe(e,"#pc-nota").trim()||void 0),V("Saldo real registrado"),t.onDatosCambiados(),o()}),B(e,"[data-pc-borrar]",r=>{Se("¿Eliminar este punto de control?")&&(s.eliminarPuntoControl(r.dataset.pcBorrar),V("Punto de control eliminado"),t.onDatosCambiados(),o())})}function Io(e,t,a={}){const{umbralPrecision:o=90,variacionMinimaPct:s=5}=a;if(e.precision===null||e.factorReciente===null||e.meses.length===0||e.precision>=o)return null;const n=ee(t*e.factorReciente),i=ee(n-t),r=t!==0?i/Math.abs(t)*100:n!==0?100:0;if(Math.abs(r)<s)return null;const c=e.meses.slice(-3).length;return{estimacionId:e.estimacionId,concepto:e.concepto,cuantiaActual:ee(t),cuantiaSugerida:n,diferencia:i,variacionPct:r,precision:e.precision,mesesConsiderados:c,motivo:i>0?`El gasto real de los últimos ${c} meses supera lo previsto en un ${Math.round((e.factorReciente-1)*100)} %`:`El gasto real de los últimos ${c} meses se queda un ${Math.round((1-e.factorReciente)*100)} % por debajo de lo previsto`}}function Ed(e){function t(){return`exp_${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`}function a(n,i,r={}){const c=r.hoy??ne(),l=e.get("expenses"),u=l.find(g=>g._id===n);if(!u)throw new Error(`La estimación ${n} no existe`);const d={...u,fechaFin:c},p={...u,_id:t(),cuantia:ee(i),fechaInicio:c,fechaFin:u.fechaFin??null,ajustadaDesdeId:u._id,ajustadaEn:c},v=l.map(g=>g._id===n?d:g);return v.push(p),e.set("expenses",v),{estimacionCerrada:d,estimacionNueva:p}}function o(n,i={}){const r=[],c=[];for(const l of n)try{r.push(a(l.estimacionId,l.cuantiaSugerida,i))}catch(u){c.push({estimacionId:l.estimacionId,error:u.message})}return{aplicadas:r,errores:c}}function s(n){const i=e.get("expenses"),r=new Map(i.map(b=>[b._id,b])),c=r.get(n);if(!c)return[];const l=[];let u=c;const d=new Set;for(;u!=null&&u.ajustadaDesdeId&&!d.has(u._id);){d.add(u._id);const b=r.get(u.ajustadaDesdeId);if(!b)break;l.unshift(b),u=b}const p=[];let v=c;const g=new Set([c._id]);for(;;){const b=i.find(y=>y.ajustadaDesdeId===v._id&&!g.has(y._id));if(!b)break;g.add(b._id),p.push(b),v=b}return[...l,c,...p]}return{aplicar:a,aplicarTodas:o,cadena:s}}function wn(e){var s;const t=e.estimaciones(),a=((s=e.rango)==null?void 0:s.call(e))??null,o=new Map(t.map(n=>[n._id,n]));return e.precision.analizarTodas(t,a?{desde:a.desde,hasta:a.hasta}:{}).map(n=>{const i=o.get(n.estimacionId);return{analisis:n,estimacion:i,sugerencia:Io(n,i.cuantia)}}).filter(n=>!!n.estimacion)}function Ad(e){var a;const t=((a=e.rango)==null?void 0:a.call(e))??null;return t?m(`Limitado al periodo de la cabecera (${t.desde} → ${t.hasta}): se comparan los meses ya cerrados que caen dentro, recortados al intervalo. El mes en curso nunca entra.`):"Se comparan solo los meses ya cerrados que tengan movimientos reales."}function Pd(e){var r;const t=wn(e),a=t.filter(c=>c.analisis.precision!==null),o=t.filter(c=>c.sugerencia!==null),s=e.precision.analizarPorTag(t.map(c=>c.analisis));if(a.length===0)return`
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
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${m(D(c.estimadoTotal))}</td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${m(D(c.realTotal))}</td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${Ze(c.desviacionTotal)}</td>
        <td style="padding:7px 8px;text-align:right">${Ki(c.precision)}</td>
      </tr>`).join(""),i=(c,l="left")=>`<th style="padding:7px 8px;text-align:${l};font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">${c}</th>`;return`
    <div class="card mb-14">
      <div class="flex justify-between items-center mb-12" style="flex-wrap:wrap;gap:8px">
        <span class="card-title" style="margin:0">Ajuste de las estimaciones</span>
        ${o.length>0?`<button class="btn-primary" id="ajustar-todas" style="padding:6px 12px;font-size:12px">Ajustar automáticamente todas (${o.length})</button>`:""}
      </div>
      <div class="text-sm" style="color:var(--text2);line-height:1.6">
        ${Ad(e)}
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
    </div>`}function qd(e,t,a){B(e,"#ajustar-todas",()=>{const o=wn(t).map(r=>r.sugerencia).filter(r=>r!==null);if(o.length===0)return;const s=o.map(r=>`• ${r.concepto}: ${D(r.cuantiaActual)} → ${D(r.cuantiaSugerida)}`).join(`
`);if(!Se(`Se van a ajustar ${o.length} estimaciones:

${s}

¿Continuar?`))return;const{aplicadas:n,errores:i}=t.adjuster.aplicarTodas(o,{hoy:t.hoy()});V(i.length>0?`${n.length} ajustadas, ${i.length} con error`:`${n.length} estimaciones ajustadas`,i.length>0?"warn":"ok"),t.onDatosCambiados(),a()})}const Fd=[";",",","	","|"],Dd={fecha:["fecha","f. valor","fecha valor","fecha operacion","date","f.operacion","f. operacion"],concepto:["concepto","descripcion","detalle","movimiento","referencia","description","observaciones"],importe:["importe","cantidad","amount","euros","import"],debe:["debe","cargo","salida","pago","debito"],haber:["haber","abono","entrada","ingreso","credito"]};function xa(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim()}function Ia(e,t){const a=[];let o="",s=!1;for(let n=0;n<e.length;n++){const i=e[n];s?i==='"'?e[n+1]==='"'?(o+='"',n++):s=!1:o+=i:i==='"'?s=!0:i===t?(a.push(o.trim()),o=""):o+=i}return a.push(o.trim()),a}function Td(e){let t=";",a=-1;for(const o of Fd){const s=e.slice(0,20).map(c=>Ia(c,o).length),n=Math.max(...s);if(n<2)continue;const r=s.filter(c=>c===n).length*10+n;r>a&&(a=r,t=o)}return t}function Zt(e){let t=(e??"").trim();if(!t)return null;let a=!1;if(/^\(.*\)$/.test(t)&&(a=!0,t=t.slice(1,-1).trim()),t.endsWith("-")&&(a=!0,t=t.slice(0,-1).trim()),t.startsWith("-")&&(a=!0,t=t.slice(1).trim()),t.startsWith("+")&&(t=t.slice(1).trim()),t=t.replace(/[€$£\s  ]/g,""),!t)return null;const o=t.lastIndexOf(","),s=t.lastIndexOf(".");let n="";o>=0&&s>=0?n=o>s?",":".":o>=0?n=/,\d{3}$/.test(t)&&t.replace(/,/g,"").length>3?"":",":s>=0&&(n=/\.\d{3}$/.test(t)&&t.replace(/\./g,"").length>3?"":".");let i,r="0";if(n){const u=n===","?o:s;i=t.slice(0,u).replace(/[.,]/g,""),r=t.slice(u+1).replace(/[.,]/g,"")}else i=t.replace(/[.,]/g,"");if(!/^\d*$/.test(i)||!/^\d*$/.test(r)||i===""&&r==="")return null;const c=(r+"00").slice(0,2),l=Number(i||"0")*100+Number(c);return Number.isFinite(l)?a?-l:l:null}function wo(e){const t=(e??"").trim();if(!t)return null;let a=t.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);if(a)return Sn(Number(a[1]),Number(a[2]),Number(a[3]));if(a=t.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/),a){let o=Number(a[3]);return o<100&&(o+=o<70?2e3:1900),Sn(o,Number(a[2]),Number(a[1]))}return null}function Sn(e,t,a){if(t<1||t>12||a<1||a>31)return null;const o=new Date(e,t-1,a);return o.getFullYear()!==e||o.getMonth()!==t-1||o.getDate()!==a?null:`${e}-${String(t).padStart(2,"0")}-${String(a).padStart(2,"0")}`}function Cn(e){const t=e.filter(a=>a.trim());return t.length===0?0:t.filter(a=>wo(a)!==null).length/t.length}function Mn(e){const t=e.filter(a=>a.trim());return t.length===0?0:t.filter(a=>Zt(a)!==null).length/t.length}function _d(e,t){const a={fecha:-1,concepto:-1,importe:-1,debe:-1,haber:-1},o=new Set,s=n=>t.map(i=>i[n]??"");for(const n of["fecha","importe","debe","haber","concepto"])for(let i=0;i<e.length;i++){if(o.has(i))continue;const r=xa(e[i]);if(r&&Dd[n].some(c=>r===c||r.startsWith(c)||r.includes(c))){if(n==="importe"&&xa(e[i]).includes("saldo"))continue;a[n]=i,o.add(i);break}}if(a.fecha<0){let n=-1,i=.6;for(let r=0;r<e.length;r++){if(o.has(r))continue;const c=Cn(s(r));c>i&&(i=c,n=r)}n>=0&&(a.fecha=n,o.add(n))}if(a.importe<0&&a.debe<0&&a.haber<0){let n=-1,i=.6;for(let r=0;r<e.length;r++){if(o.has(r)||xa(e[r]).includes("saldo"))continue;const c=Mn(s(r));c>i&&(i=c,n=r)}n>=0&&(a.importe=n,o.add(n))}if(a.concepto<0){let n=-1,i=0;for(let r=0;r<e.length;r++){if(o.has(r))continue;const c=s(r);if(Mn(c)>.5||Cn(c)>.5)continue;const l=c.reduce((u,d)=>u+d.length,0)/Math.max(1,c.length);l>i&&(i=l,n=r)}n>=0&&(a.concepto=n)}return a}function zd(e){const t=e.replace(/^﻿/,"").split(/\r\n|\n|\r/).filter(u=>u.trim()!=="");if(t.length===0)return{separador:";",cabeceras:[],filas:[],lineaCabecera:0,mapeo:{fecha:-1,concepto:-1,importe:-1,debe:-1,haber:-1}};const a=Td(t),o=t.map(u=>Ia(u,a).length),s=Math.max(...o);let n=o.findIndex(u=>u===s);n<0&&(n=0);const i=Ia(t[n],a);let r=t.slice(n+1).map(u=>Ia(u,a));const c=wo(i[0]??"")!==null||i.some(u=>Zt(u)!==null&&/\d/.test(u));c&&(r=[i,...r]);const l=_d(c?i.map(()=>""):i,r.slice(0,40));return{separador:a,cabeceras:c?i.map((u,d)=>`Columna ${d+1}`):i,filas:r,lineaCabecera:n+1,mapeo:l}}function En(e,t,a){return`${e}|${t}|${xa(a).replace(/\s+/g," ")}`}function jd(e,t,a=[]){const o=new Map;for(const n of a){const i=En(n.fecha,n.importeCts,n.concepto);o.set(i,(o.get(i)??0)+1)}const s=new Map;return e.filas.map((n,i)=>{const r=[],c=t.fecha>=0?wo(n[t.fecha]??""):null;t.fecha<0?r.push("sin columna de fecha"):c||r.push(`fecha ilegible: «${n[t.fecha]??""}»`);let l=null;if(t.importe>=0)l=Zt(n[t.importe]??""),l===null&&r.push(`importe ilegible: «${n[t.importe]??""}»`);else if(t.debe>=0||t.haber>=0){const p=t.debe>=0?Zt(n[t.debe]??""):null,v=t.haber>=0?Zt(n[t.haber]??""):null;p===null&&v===null?r.push("sin importe en Debe ni en Haber"):p!==null&&p!==0?l=-Math.abs(p):v!==null&&v!==0?l=Math.abs(v):l=0}else r.push("sin columna de importe");l===0&&r.push("importe cero");const u=(t.concepto>=0?n[t.concepto]??"":"").trim()||"Movimiento importado";let d=!1;if(c&&l!==null){const p=En(c,l,u),v=(s.get(p)??0)+1;s.set(p,v),d=v<=(o.get(p)??0)}return{linea:e.lineaCabecera+1+i,fecha:c,concepto:u,importeCts:l,errores:r,duplicada:d}})}function Rd(e,t){const a=e.filter(s=>s.errores.length===0&&(t||!s.duplicada)),o=a.map(s=>s.fecha).filter(s=>!!s).sort();return{total:e.length,importables:a.length,conError:e.filter(s=>s.errores.length>0).length,duplicadas:e.filter(s=>s.duplicada).length,sumaCts:a.reduce((s,n)=>s+(n.importeCts??0),0),desde:o[0]??null,hasta:o[o.length-1]??null}}function wa(){return{abierto:!1,nombreFichero:"",analisis:null,mapeo:null,filas:[],cuentaId:"",incluirDuplicadas:!1,error:""}}const Nd=[{clave:"fecha",etiqueta:"Fecha"},{clave:"concepto",etiqueta:"Concepto"},{clave:"importe",etiqueta:"Importe (con signo)"},{clave:"debe",etiqueta:"Debe (salidas)"},{clave:"haber",etiqueta:"Haber (entradas)"}];function So(e,t){if(!t.analisis||!t.mapeo){t.filas=[];return}const a=e.ledger.transacciones(t.cuentaId?{cuentaId:t.cuentaId}:{}).map(o=>({fecha:o.fecha,importeCts:o.importeCts,concepto:o.concepto}));t.filas=jd(t.analisis,t.mapeo,a)}function Ld(e,t){const a=e.accounts().filter(s=>s.activo);if(!t.abierto)return`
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

      ${t.analisis&&t.mapeo?Od(t,t.analisis,t.mapeo):kd()}
    </div>`}function kd(){return`
    <div class="text-sm" style="color:var(--text3);line-height:1.7">
      Se reconocen los formatos habituales de los bancos españoles: separador <code>;</code>,
      importes como <code>1.234,56</code>, fechas <code>dd/mm/aaaa</code> y columnas
      <em>Debe</em>/<em>Haber</em> separadas. Si algo se detecta mal, se puede corregir a mano
      antes de importar.
    </div>`}function Od(e,t,a){const o=Rd(e.filas,e.incluirDuplicadas),s=r=>`<option value="-1"${r<0?" selected":""}>— ninguna —</option>`+t.cabeceras.map((c,l)=>`<option value="${l}"${l===r?" selected":""}>${m(c||`Columna ${l+1}`)}</option>`).join(""),n=e.filas.filter(r=>r.errores.length>0),i=e.filas.slice(0,12);return`
    <div class="divider"></div>

    <div class="text-sm mb-12" style="color:var(--text2)">
      <strong>${m(e.nombreFichero)}</strong> · ${t.filas.length} línea${t.filas.length!==1?"s":""}
      · separador <code>${m(t.separador==="	"?"tabulador":t.separador)}</code>
    </div>

    <div class="card-title mb-8">Qué es cada columna</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:14px">
      ${Nd.map(r=>`<div class="form-group">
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
        <div class="stat-value" style="font-size:1.15rem">${Ze(ce(o.sumaCts))}</div>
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
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${r.importeCts===null?"—":m(D(ce(r.importeCts)))}</td>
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
    ${e.cuentaId?"":'<div class="text-sm mt-8" style="color:var(--yellow);text-align:right">Elige antes la cuenta de destino.</div>'}`}function Bd(e,t,a,o){B(e,"[data-imp-sincronizar]",()=>{const n=t.ledger.sincronizarHistoricoImportado();if(n.length===0)return V("Nada que sincronizar: no hay movimientos importados todavía");const i=u=>{var d;return((d=t.accounts().find(p=>p._id===u))==null?void 0:d.nombre)??u},r=n.reduce((u,d)=>u+d.eliminados,0),c=n.reduce((u,d)=>u+d.semanales,0),l=n.map(u=>`${i(u.cuentaId)} (${u.semanales})`).join(", ");V(`Histórico al día: ${c} punto${c!==1?"s":""} semanal${c!==1?"es":""} · ${l}`+(r>0?` · ${r} manual${r!==1?"es":""} sustituido${r!==1?"s":""}`:"")),t.onDatosCambiados(),o()}),B(e,"[data-imp-abrir]",()=>{const n=t.accounts().filter(i=>i.activo);Object.assign(a,wa(),{abierto:!0,cuentaId:n.length===1?n[0]._id:""}),o()}),B(e,"[data-imp-cerrar]",()=>{Object.assign(a,wa()),o()}),ae(e,"#imp-cuenta",n=>{a.cuentaId=n.value,So(t,a),o()}),ae(e,"#imp-duplicadas",n=>{a.incluirDuplicadas=n.checked,o()}),ae(e,"[data-imp-col]",n=>{const i=n,r=i.dataset.impCol;a.mapeo&&(a.mapeo[r]=Number(i.value),So(t,a),o())});const s=e.querySelector("#imp-fichero");s==null||s.addEventListener("change",()=>{var i;const n=(i=s.files)==null?void 0:i[0];n&&Hd(n).then(r=>{const c=zd(r);a.nombreFichero=n.name,a.error=c.filas.length===0?"El fichero no tiene ninguna línea de datos reconocible.":"",a.analisis=c,a.mapeo={...c.mapeo},So(t,a),o()}).catch(r=>{a.error=`No se ha podido leer el fichero: ${r.message}`,o()})}),B(e,"[data-imp-confirmar]",()=>{if(!a.cuentaId)return;const n=a.filas.filter(l=>l.errores.length===0&&(a.incluirDuplicadas||!l.duplicada));if(n.length===0)return;for(const l of n)t.ledger.registrar({fecha:l.fecha,cuentaId:a.cuentaId,importe:Math.abs(ce(l.importeCts)),tipo:l.importeCts<0?"gasto":"ingreso",concepto:l.concepto,origen:"importado"});const i=n.map(l=>l.fecha).sort(),r=t.ledger.eliminarPuntosControlEnRango(a.cuentaId,i[0],i[i.length-1]),c=t.ledger.generarPuntosSemanales(a.cuentaId);V(`${n.length} movimiento${n.length!==1?"s":""} importado${n.length!==1?"s":""} · histórico con ${c} punto${c!==1?"s":""} semanal${c!==1?"es":""}`+(r>0?` · ${r} punto${r!==1?"s":""} de control manual sustituido${r!==1?"s":""}`:"")),Object.assign(a,wa()),t.onDatosCambiados(),o()})}function Hd(e){return e.arrayBuffer().then(t=>{const a=new TextDecoder("utf-8").decode(t);if(!a.includes("�"))return a;try{return new TextDecoder("iso-8859-1").decode(t)}catch{return a}})}function Gd(e,t){if(t<e)return 0;let a=0,[o,s]=e.slice(0,7).split("-").map(Number);for(;`${o}-${String(s).padStart(2,"0")}`<=t.slice(0,7);){const n=new Date(o,s,0).getDate(),i=`${o}-${String(s).padStart(2,"0")}-01`,r=`${o}-${String(s).padStart(2,"0")}-${String(n).padStart(2,"0")}`,c=e>i?e:i,l=t<r?t:r,u=(K(l).getTime()-K(c).getTime())/864e5+1;a+=u/n,++s>12&&(s=1,o++)}return a}function Vd(e){const[t,a]=e.split("-").map(Number),o=new Date(t,a,0).getDate();return{desde:`${e}-01`,hasta:`${e}-${String(o).padStart(2,"0")}`}}function Ud(e){const[t,a]=e.slice(0,7).split("-").map(Number),o=new Date(t,a-2,1);return`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}`}function Co(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\d+/g,"").replace(/\s+/g," ").trim()}function An(e,t,a){const o=new Map(t.map(n=>[n._id,[]])),s=t.filter(n=>{var i;return!a(n._id)&&(((i=n.tags)==null?void 0:i.length)??0)>0});for(const n of e){if(n.estimacionId&&o.has(n.estimacionId)){o.get(n.estimacionId).push(n);continue}if(n.estimacionId)continue;let i=null,r=0;for(const c of s){const l=(c.tags??[]).filter(u=>n.tags.includes(u)).length;l!==0&&(l>r||l===r&&i&&c._id<i._id)&&(i=c,r=l)}i&&o.get(i._id).push(n)}return o}function Pn(e,t,a,o={}){const n=e.filter(c=>c.tipo!=="transferencia"&&c.activo!==!1&&aa(c.fechaInicio,c.fechaFin,t,a)).map(c=>({_id:c._id,concepto:c.concepto,tipo:c.tipo==="ingreso"?"ingreso":"gasto",tags:c.tags??[],estimado:ee(ho(c,t,a)),origen:"estimacion",periodicidad:zo(c.tipoFrecuencia,c.frecuencia),cuantia:c.cuantia})),i=(o.nominas??[]).filter(c=>c.activo!==!1&&aa(c.fechaInicio,c.fechaFin,t,a));if(i.length>0){const c=Na(i,{start:t,end:a},null,[],o.resolverTramosIRPF);for(const l of i){const d=c.filter(p=>p.sourceId===l._id||p.sourceId.startsWith(`${l._id}_`)).reduce((p,v)=>p+(v.tipo==="ingreso"?Math.abs(v.cuantia):-Math.abs(v.cuantia)),0);n.push({_id:l._id,concepto:l.nombre,tipo:"ingreso",tags:l.tags??[],estimado:ee(d),origen:"nomina",periodicidad:`${l.nPagas} pagas al año`})}}const r=(o.loans??[]).filter(c=>c.activo!==!1);if(r.length>0){const c=Ra(r,{start:t,end:a});for(const l of r){const u=c.filter(d=>d.sourceId===l._id);u.length!==0&&n.push({_id:l._id,concepto:`Cuota ${l.nombre}`,tipo:"gasto",tags:l.tags??[],estimado:ee(u.reduce((d,p)=>d+Math.abs(p.cuantia),0)),origen:"prestamo",periodicidad:"cuota mensual"})}}return n}function Yd(e,t,a,o={}){const{desde:s,hasta:n}=Vd(a);return{...qn(e,t,s,n,o),mes:a}}function qn(e,t,a,o,s={}){const n=e.transacciones({desde:a,hasta:o}),i=new Set(s.omitidos??[]),r=M=>M.tipo!=="transferencia"&&!i.has(Co(M.concepto)),c=n.filter(M=>r(M)&&M.importeCts<0),l=n.filter(M=>r(M)&&M.importeCts>0),u=n.filter(M=>M.tipo!=="transferencia"&&i.has(Co(M.concepto))),d=new Map((s.analisis??[]).map(M=>[M.estimacionId,M])),p=Pn(t,a,o,s),v=M=>new Set(M.filter(P=>e.transacciones({estimacionId:P._id}).length>0).map(P=>P._id)),g=p.filter(M=>M.tipo==="gasto"),b=p.filter(M=>M.tipo==="ingreso"),y=An(c,g,M=>v(g).has(M)),f=An(l,b,M=>v(b).has(M)),h=new Set,w=new Set,S=(M,P,q)=>{for(const z of P)q.add(z._id);const j=ee(P.reduce((z,k)=>z+Math.abs(k.importeCts)/100,0)),L=M.origen==="estimacion"?d.get(M._id):void 0;return{estimacionId:M._id,concepto:M.concepto,tipo:M.tipo,origen:M.origen,periodicidad:M.periodicidad,tags:M.tags,estimado:M.estimado,real:j,desviacion:ee(j-M.estimado),sinMovimiento:P.length===0,sugerencia:L?Io(L,M.cuantia??0,{hoy:s.hoy}):null}},I=g.map(M=>S(M,y.get(M._id)??[],h)),C=b.map(M=>S(M,f.get(M._id)??[],w)),F=(M,P)=>{const q=new Map;for(const j of M){if(P.has(j._id))continue;const L=Co(j.concepto),z=q.get(L)??{concepto:j.concepto,clave:L,total:0,movimientos:0,ids:[]};z.total=ee(z.total+Math.abs(j.importeCts)/100),z.movimientos+=1,z.ids.push(j._id),q.set(L,z)}return[...q.values()].sort((j,L)=>L.total-j.total)},A=F(c,h),T=F(l,w),R=F(u,new Set),_=ee(I.reduce((M,P)=>M+P.estimado,0)),x=ee(c.reduce((M,P)=>M+Math.abs(P.importeCts)/100,0)),$=ee(C.reduce((M,P)=>M+P.estimado,0)),E=ee(l.reduce((M,P)=>M+P.importeCts/100,0));return{mes:a.slice(0,7),desde:a,hasta:o,estimado:_,real:x,desviacion:ee(x-_),ingresosEstimados:$,ingresosReales:E,desviacionIngresos:ee(E-$),netoEstimado:ee($-_),netoReal:ee(E-x),desviacionNeta:ee(E-x-($-_)),filas:[...I,...C].sort((M,P)=>Math.abs(P.desviacion)-Math.abs(M.desviacion)),sinEstimacion:A,totalSinEstimacion:ee(A.reduce((M,P)=>M+P.total,0)),ingresosSinPrever:T,totalIngresosSinPrever:ee(T.reduce((M,P)=>M+P.total,0)),porTag:Wd(g,c),meses:Gd(a,o),omitidos:R,totalOmitido:ee(R.reduce((M,P)=>M+P.total,0)),vacio:n.length===0}}function Wd(e,t){const a=new Map,o=(s,n,i)=>{for(const r of s.length>0?s:["sin etiqueta"]){const c=a.get(r)??{estimado:0,real:0};c[n]+=i,a.set(r,c)}};for(const s of e)o(s.tags,"estimado",s.estimado);for(const s of t)o(s.tags,"real",Math.abs(s.importeCts)/100);return[...a.entries()].map(([s,n])=>({tag:s,estimado:ee(n.estimado),real:ee(n.real),desviacion:ee(n.real-n.estimado)})).filter(s=>s.estimado>0||s.real>0).sort((s,n)=>n.real-s.real||n.estimado-s.estimado)}function Fn(e){const t=new Set;for(const a of e.transacciones())t.add(a.fecha.slice(0,7));return[...t].sort().reverse()}const Sa=26,Mo=7,Eo=(Sa+Mo)*2,Dn=2*Math.PI*Sa,Tn=12;function Jd(e){if(e.estimado<=0)return e.real>0?{color:"var(--yellow)",fraccion:1,etiqueta:["sin","prever"]}:{color:"var(--text3)",fraccion:0,etiqueta:["—"]};const t=e.real/e.estimado*100;return{color:t>110?"var(--red)":t>100?"var(--yellow)":"var(--accent)",fraccion:Math.min(1,e.real/e.estimado),etiqueta:[`${Math.round(t)}%`]}}function Kd(e){const{color:t,fraccion:a,etiqueta:o}=Jd(e),s=Eo/2,n=`${e.tag}: real ${D(e.real)} de ${D(e.estimado)} previsto (${e.desviacion>=0?"+":""}${D(e.desviacion)})`;return`
    <div style="text-align:center;min-width:96px">
      <svg viewBox="0 0 ${Eo} ${Eo}" style="width:78px;height:78px" role="img" aria-label="${m(n)}">
        <title>${m(n)}</title>
        <circle cx="${s}" cy="${s}" r="${Sa}" fill="none" stroke="var(--bg3)" stroke-width="${Mo}"/>
        <circle cx="${s}" cy="${s}" r="${Sa}" fill="none" stroke="${t}" stroke-width="${Mo}"
                stroke-linecap="round" stroke-dasharray="${(Dn*a).toFixed(2)} ${Dn.toFixed(2)}"
                transform="rotate(-90 ${s} ${s})"/>
        ${o.map((i,r)=>{const c=o.length>1?9:12,l=s+(o.length>1?r*10-1:4);return`<text x="${s}" y="${l}" text-anchor="middle" font-size="${c}" font-family="var(--font-mono)" fill="var(--text2)">${m(i)}</text>`}).join("")}
      </svg>
      <div style="font-size:11px;color:var(--text);margin-top:2px;word-break:break-word">${m(e.tag)}</div>
      <div style="font-size:10px;color:var(--text2);font-family:var(--font-mono)">${m(D(e.real))}</div>
      <div style="font-size:10px;color:var(--text3);font-family:var(--font-mono)">de ${m(D(e.estimado))}</div>
    </div>`}function Qd(e){if(e.length===0)return'<div class="text-sm" style="color:var(--text3)">Sin gasto etiquetado en este periodo.</div>';const t=e.slice(0,Tn),a=e.slice(Tn),o=a.reduce((s,n)=>s+n.real,0);return`
    <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start">
      ${t.map(Kd).join("")}
    </div>
    <div class="flex flex-wrap" style="gap:6px 18px;font-size:11px;color:var(--text2);margin-top:10px">
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--accent);margin-right:4px"></span>dentro de lo previsto</span>
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--yellow);margin-right:4px"></span>pasado o sin prever</span>
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--red);margin-right:4px"></span>más de un 10 % por encima</span>
      ${a.length>0?`<span style="color:var(--text3)">y ${a.length} etiqueta(s) más, ${m(D(o))}</span>`:""}
    </div>`}function Xd(){return{mes:"",modo:"mes"}}function _n(e,t){if(t.mes)return t.mes;const a=Fn(e.ledger),o=Ud((e.hoy??ne)());return a.includes(o)?o:a[0]??o}function ea(e,t){var i;const a=(e.hoy??ne)(),o=e.estimaciones(),s={hoy:a,nominas:e.nominas(),loans:e.loans(),resolverTramosIRPF:(i=e.resolverTramosIRPF)==null?void 0:i.call(e),omitidos:e.omitidos()};if(t.modo==="periodo"){const{desde:r,hasta:c}=e.periodo(),l=e.precision.analizarTodas(o,{hoy:a,desde:r,hasta:c});return qn(e.ledger,o,r,c,{...s,analisis:l})}const n=e.precision.analizarTodas(o,{hoy:a});return Yd(e.ledger,o,_n(e,t),{...s,analisis:n})}function zn(e){var s;const t=(e.hoy??ne)(),a=Pn(e.estimaciones(),t,t,{nominas:e.nominas(),loans:e.loans(),resolverTramosIRPF:(s=e.resolverTramosIRPF)==null?void 0:s.call(e)}),o=n=>a.filter(i=>i.tipo===n).map(i=>`<option value="${m(i._id)}">${m(i.concepto)}</option>`).join("");return{gasto:o("gasto"),ingreso:o("ingreso")}}function Ge(e,t){return t<=0?"—":`${m(D(e/t))}/mes`}function jn(e,t,a,o){const s=t?"background:var(--accent);color:var(--on-accent);border-color:var(--accent)":"";return`<button class="btn-secondary btn-sm" data-cie-modo="${e}" title="${m(o)}" style="${s}">${m(a)}</button>`}function Zd(e,t){const a=t.modo==="periodo",o=_n(e,t),s=Fn(e.ledger);s.includes(o)||s.unshift(o);const n=ea(e,t),i=a?"Cierre del periodo":"Cierre de mes",r=a?`del ${m(n.desde)} al ${m(n.hasta)}`:m(xe(o)),c=`
    <div class="flex gap-6 items-center flex-wrap">
      ${jn("mes",!a,"Mes","Cierra un mes natural completo")}
      ${jn("periodo",a,"Periodo del header","Cierra el intervalo configurado arriba, aunque cruce varios meses o corte uno por la mitad")}
      ${a?`<span class="text-sm" style="color:var(--text2);font-family:var(--font-mono);margin-left:4px">${m(n.desde)} → ${m(n.hasta)}</span>`:`<select class="form-select" id="cie-mes" style="width:auto;min-width:150px">
               ${s.map(d=>`<option value="${m(d)}"${d===o?" selected":""}>${m(xe(d))}</option>`).join("")}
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
          <div class="stat-value" style="font-size:1.15rem">${m(D(n.real))}</div>
          <div class="stat-sub">${Ge(n.real,n.meses)} · previsto ${m(D(n.estimado))} (${Ge(n.estimado,n.meses)})</div>
          <div class="stat-sub">${l(n.desviacion)}${m(D(n.desviacion))} · ${l(n.desviacion)}${Ge(n.desviacion,n.meses)}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Ingresos</div>
          <div class="stat-value" style="font-size:1.15rem">${m(D(n.ingresosReales))}</div>
          <div class="stat-sub">${Ge(n.ingresosReales,n.meses)} · previsto ${m(D(n.ingresosEstimados))} (${Ge(n.ingresosEstimados,n.meses)})</div>
          <div class="stat-sub">${l(n.desviacionIngresos)}${m(D(n.desviacionIngresos))} · ${l(n.desviacionIngresos)}${Ge(n.desviacionIngresos,n.meses)}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Desviación neta</div>
          <div class="stat-value" style="font-size:1.15rem;color:${u}">${l(n.desviacionNeta)}${m(D(n.desviacionNeta))}</div>
          <div class="stat-sub">${l(n.desviacionNeta)}${Ge(n.desviacionNeta,n.meses)}</div>
          <div class="stat-sub">neto real ${m(D(n.netoReal))} · previsto ${m(D(n.netoEstimado))}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Sin prever</div>
          <div class="stat-value" style="font-size:1.15rem;color:${n.totalSinEstimacion>0?"var(--yellow)":"var(--text)"}">${m(D(n.totalSinEstimacion))}</div>
          <div class="stat-sub">${Ge(n.totalSinEstimacion,n.meses)} · ${n.sinEstimacion.length} concepto${n.sinEstimacion.length!==1?"s":""} de gasto</div>
          <div class="stat-sub">${n.totalIngresosSinPrever>0?`${m(D(n.totalIngresosSinPrever))} de ingreso`:"sin ingresos sueltos"}</div>
        </div>
      </div>
      <div class="text-sm mb-12" style="color:var(--text3)">
        El periodo son ${m(n.meses.toFixed(1).replace(".",","))} meses; «/mes» es el total repartido entre ellos.
      </div>

      ${eu(n)}
      ${tu(n,zn(e))}
      ${ou(n,zn(e))}
      ${au(n)}
    </div>

    <div class="card mb-14">
      <div class="card-title mb-8">Real frente a previsto por etiqueta</div>
      <div class="text-sm mb-12" style="color:var(--text3)">
        Cada anillo es una etiqueta: cuánto llevas gastado de lo que tenías previsto en el periodo.
        Un movimiento con varias etiquetas cuenta en todas, así que los anillos no reparten el total.
      </div>
      ${Qd(n.porTag)}
    </div>`}function eu(e){const t=e.filas.filter(o=>o.estimado>0||o.real>0);if(t.length===0)return'<div class="text-sm" style="color:var(--text3)">No tienes estimaciones de gasto activas en este periodo.</div>';const a=t.filter(o=>o.sugerencia);return`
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
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${m(D(o.estimado))}</td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${m(D(o.real))}</td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px;color:${n}">
                  ${o.desviacion>0?"+":""}${m(D(o.desviacion))}
                </td>
                <td style="text-align:right">
                  ${i?`<button class="btn-secondary btn-sm" data-cie-ajustar="${m(o.estimacionId)}"
                           title="Pasar el importe de cada pago (${m(o.periodicidad)}) de ${m(D(i.cuantiaActual))} a ${m(D(i.cuantiaSugerida))} · ${m(i.motivo)}"
                           style="font-size:11px;padding:2px 9px">→ ${m(D(i.cuantiaSugerida))}/pago</button>`:""}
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
           </div>`:""}`}function Rn(e,t,a,o){return`<tr>
    <td style="font-size:12px">${m(e.concepto)}</td>
    <td style="text-align:right;font-size:12px;color:var(--text3)">${e.movimientos}</td>
    <td style="text-align:right;font-family:var(--font-mono);font-size:12px;color:${o}">${m(D(e.total))}</td>
    <td style="text-align:right;font-family:var(--font-mono);font-size:11px;color:var(--text3)">${Ge(e.total,t)}</td>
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
  </tr>`}const Nn=`<thead><tr>
  <th style="cursor:default">Concepto</th>
  <th style="cursor:default;text-align:right">Movimientos</th>
  <th style="cursor:default;text-align:right">Total</th>
  <th style="cursor:default;text-align:right">Al mes</th>
  <th style="cursor:default"></th>
</tr></thead>`;function tu(e,t){return e.sinEstimacion.length===0?`<div class="alert-card alert-info">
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
        ${Nn}
        <tbody>
          ${e.sinEstimacion.slice(0,10).map(a=>Rn(a,e.meses,t.gasto,"var(--yellow)")).join("")}
        </tbody>
      </table>
    </div>
    ${e.sinEstimacion.length>10?`<div class="text-sm mt-8" style="color:var(--text3)">…y ${e.sinEstimacion.length-10} concepto(s) más.</div>`:""}`}function au(e){return e.omitidos.length===0?"":`
    <div class="card-title mb-8 mt-14">No se cuentan</div>
    <div class="text-sm mb-8" style="color:var(--text3)">
      ${e.omitidos.length} concepto(s) omitido(s), ${m(D(e.totalOmitido))} en el periodo. No suman ni en gasto ni en ingresos.
    </div>
    <div class="flex gap-6 flex-wrap">
      ${e.omitidos.map(t=>`<button class="btn-secondary btn-sm" data-cie-restaurar="${m(t.clave)}" title="Volver a contarlo"
                    style="font-size:11px;padding:2px 9px">${m(t.concepto)} · ${m(D(t.total))} ✕</button>`).join("")}
    </div>`}function ou(e,t){return e.ingresosSinPrever.length===0?"":`
    <div class="card-title mb-8 mt-14">Ingresos que no tenías previstos</div>
    <div class="text-sm mb-8" style="color:var(--text3)">
      Si alguno es el otro lado de un traspaso entre tus cuentas, márcalo como transferencia en Movimientos
      y dejará de contar en los dos sitios.
    </div>
    <div class="table-wrap">
      <table style="min-width:520px">
        ${Nn}
        <tbody>
          ${e.ingresosSinPrever.slice(0,10).map(a=>Rn(a,e.meses,t.ingreso,"var(--accent)")).join("")}
        </tbody>
      </table>
    </div>
    ${e.ingresosSinPrever.length>10?`<div class="text-sm mt-8" style="color:var(--text3)">…y ${e.ingresosSinPrever.length-10} concepto(s) más.</div>`:""}`}function su(e,t,a,o){ae(e,"#cie-mes",s=>{a.mes=s.value,o()}),B(e,"[data-cie-modo]",s=>{a.modo=s.getAttribute("data-cie-modo")||"mes",o()}),B(e,"[data-cie-omitir]",s=>{const n=s.getAttribute("data-cie-omitir"),i=t.omitidos();i.includes(n)||(t.setOmitidos([...i,n]),V("Concepto omitido: deja de contar en el cierre"),o())}),B(e,"[data-cie-imprevisto]",s=>{var c;const n=s.getAttribute("data-cie-imprevisto"),r=ea(t,a).sinEstimacion.find(l=>l.clave===n);if(r){for(const l of r.ids)t.ledger.actualizar(l,{imprevisto:!0});V(`${r.ids.length} movimiento${r.ids.length===1?"":"s"} marcado${r.ids.length===1?"":"s"} como imprevisto`),(c=t.onDatosCambiados)==null||c.call(t),o()}}),B(e,"[data-cie-restaurar]",s=>{const n=s.getAttribute("data-cie-restaurar");t.setOmitidos(t.omitidos().filter(i=>i!==n)),o()}),ae(e,"[data-cie-asignar]",s=>{const n=s,i=n.getAttribute("data-cie-asignar"),r=n.value;if(!r)return;const c=ea(t,a),l=[...c.sinEstimacion,...c.ingresosSinPrever].find(u=>u.clave===i);if(l){if(!Se(`Se van a asignar ${l.movimientos} movimiento(s) de «${l.concepto}». ¿Continuar?`)){n.value="";return}for(const u of l.ids)t.ledger.asignarEstimacion(u,r);V(`${l.movimientos} movimiento(s) asignados`),t.onDatosCambiados(),o()}}),B(e,"[data-cie-ajustar]",s=>{const n=s.dataset.cieAjustar,r=ea(t,a).filas.find(c=>c.estimacionId===n);r!=null&&r.sugerencia&&(t.adjuster.aplicar(r.sugerencia.estimacionId,r.sugerencia.cuantiaSugerida,{hoy:(t.hoy??ne)()}),V(`«${r.concepto}» ajustada a ${D(r.sugerencia.cuantiaSugerida)}`),t.onDatosCambiados(),o())}),B(e,"[data-cie-ajustar-todas]",()=>{const n=ea(t,a).filas.map(c=>c.sugerencia).filter(c=>c!==null);if(n.length===0)return;const{aplicadas:i,errores:r}=t.adjuster.aplicarTodas(n,{hoy:(t.hoy??ne)()});V((i.length===1?"1 estimación ajustada":`${i.length} estimaciones ajustadas`)+(r.length>0?` · ${r.length} con error`:"")),t.onDatosCambiados(),o()})}const nu="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z";function iu(e){const t=e.hoy??ne,a=()=>{var P;return(P=e.onDatosCambiados)==null?void 0:P.call(e)},o=new Map;let s="cuentas";const n=xd(t().slice(0,7)),i=wa(),r=Xd(),c=()=>e.store.get("expenses"),l=()=>e.store.get("accounts"),u={ledger:e.ledger,accounts:l,estimaciones:c,loans:()=>e.store.get("loans"),nominas:()=>e.store.get("nominas"),tagsConocidas:()=>e.tags.todas(),onDatosCambiados:a,hoy:t},d={ledger:e.ledger,accounts:l,onDatosCambiados:a},p=()=>e.store.get("config"),v=()=>({desde:p().dashboardStart,hasta:p().dashboardEnd}),g={ledger:e.ledger,precision:e.precision,adjuster:e.adjuster,estimaciones:c,nominas:()=>e.store.get("nominas"),loans:()=>e.store.get("loans"),resolverTramosIRPF:()=>ht(e.store.get("tramosIRPFHistorico"),p().tramos_irpf??Je),omitidos:()=>p().cierreOmitidos??[],setOmitidos:P=>e.store.patchConfig({cierreOmitidos:P}),onDatosCambiados:a,periodo:v,hoy:t},b={precision:e.precision,adjuster:e.adjuster,estimaciones:c,onDatosCambiados:a,rango:()=>r.modo==="periodo"?v():null,hoy:t},y=P=>{var q;return((q=e.store.get("accounts").find(j=>j._id===P))==null?void 0:q.nombre)??P},f=()=>ht(e.store.get("tramosIRPFHistorico"),p().tramos_irpf??Je)(Number(t().slice(0,4))),h=()=>ht(e.store.get("tramosGananciasCapitalHistorico"),p().tramosGananciasCapital??Rt),w=()=>h()(Number(t().slice(0,4)));function S(){const P=p(),q=e.store.get("accounts"),j=ts({loans:[],expenses:e.store.get("expenses").filter(N=>N.tipo==="transferencia"),accounts:q,config:{dashboardStart:P.dashboardStart,dashboardEnd:P.dashboardEnd,fechaReferencia:P.dashboardStart},nominas:[],resolverTramosGanancias:h()}),L=new Map,z=N=>{let G=L.get(N);return G||(G={entradas:[],salidas:[],totalAportaciones:0,totalReembolsos:0,retencion:0},L.set(N,G)),G},k=(N,G)=>{const U=`${G.sourceId}`,Z=N.find(Y=>Y.concepto===U),Q=Z??{concepto:U,contraparte:"",total:0,ocurrencias:0};Q.total+=Math.abs(G.cuantia),Q.ocurrencias+=1,Z||N.push(Q)};for(const N of j){if(!N.cuenta)continue;const G=z(N.cuenta);N.sourceType==="transfer-in"||N.sourceType==="traspaso-in"?(G.totalAportaciones+=Math.abs(N.cuantia),k(G.entradas,N)):N.sourceType==="transfer-out"||N.sourceType==="traspaso-out"?(G.totalReembolsos+=Math.abs(N.cuantia),k(G.salidas,N)):N.sourceType==="investment-tax"&&(G.retencion+=Math.abs(N.cuantia))}const O=e.store.get("expenses");for(const N of L.values())for(const[G,U]of[[N.entradas,"cuenta"],[N.salidas,"cuentaDestino"]])for(const Z of G){const Q=O.find(Y=>Y._id===Z.concepto);Z.contraparte=y((Q==null?void 0:Q[U])??"default"),Z.concepto=(Q==null?void 0:Q.concepto)||(U==="cuenta"?"Aportación":"Reembolso")}return L}function I(P){const q=s==="cuentas"?`<div class="page-actions">
          <button class="btn-secondary" data-tramos-ganancias title="Configurar los tramos del impuesto sobre ganancias de capital">⚙ Tramos ganancias capital</button>
          <button class="btn-secondary" data-reset-base>↻ Actualizar saldo base</button>
          <button class="btn-primary" data-nueva-acc>+ Nueva cuenta / fondo</button>
        </div>`:"";let j;if(s==="cuentas"){const k=e.store.get("accounts").filter(G=>qe(G)!=="pension"),O=S(),N={config:p(),inflacion:e.store.get("inflacion"),nominas:e.store.get("nominas"),tramosIRPF:f(),tramosGanancias:w(),flujos:G=>O.get(G)??Yl,invModo:G=>o.get(G)??"proyeccion"};j=`${Wl(k,N.tramosGanancias)}<div class="grid-3">${k.map(G=>Zl(G,N)).join("")}</div>`}else s==="movimientos"?j='<div id="acc-tx"></div>':s==="importar"?j='<div id="acc-import"></div>':j='<div id="acc-cierre"></div><div id="acc-precision" data-feature="precision-estimaciones"></div>';P.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Cuentas y <span>Contabilidad</span></h1>
        ${q}
      </div>
      ${cd(s)}
      ${j}`;const L=()=>I(P);if(s==="movimientos"){const z=P.querySelector("#acc-tx");z.innerHTML=Cd(u,n),Md(z,u,n,L)}else if(s==="importar"){const z=P.querySelector("#acc-import");z.innerHTML=Ld(d,i),Bd(z,d,i,L)}else if(s==="cierre"){const z=P.querySelector("#acc-cierre"),k=P.querySelector("#acc-precision");z.innerHTML=Zd(g,r),k.innerHTML=Pd(b),su(z,g,r,L),qd(k,b,L)}}const C=()=>document.getElementById("modal-overlay"),F=()=>ke(),A=()=>{var P;return(P=C())==null?void 0:P.classList.add("hidden")};function T(P,q){const j=C(),L=F();return!j||!L?null:(L.innerHTML=P?`<div class="modal-title">${m(P)}</div>${q}`:q,j.classList.remove("hidden"),B(L,"[data-cancelar]",A),L)}function R(P,q){const j=P?e.store.get("accounts").find(O=>O._id===P)??null:null,L=[...(j==null?void 0:j.planAportaciones)??[]].map(O=>({...O})),z=j?_(j):null,k=T(P?"Editar cuenta / fondo":"Nueva cuenta / fondo",ad(j,{nominas:e.store.get("nominas"),hoy:t(),saldoActual:z??0}));k&&(od(k,L,t()),B(k,"[data-guardar-acc]",O=>{const N=O.getAttribute("data-guardar-acc")||"",{datos:G,punto:U,error:Z}=sd(k,L,j,z,t());if(Z)return V(Z,"err");let Q=N;N?e.store.updateItem("accounts",N,G):Q=e.store.addItem("accounts",G)._id,U&&e.ledger.registrarPuntoControl(Q,U.fecha,U.saldo,U.nota),V(N?"Actualizada":"Cuenta / fondo creado"),a(),A(),q()}))}function _(P){const q=e.ledger.puntosControl(P._id);return q.length>0?vo(q)[0].saldo:P.saldo??null}function x(P,q){var k;const j=e.store.get("accounts").find(O=>O._id===P);if(!j)return;const L=T("Histórico de saldos",nd(j.nombre,P,vo(e.ledger.puntosControl(P)),j.saldoInicial||0,t(),{semanalActivo:e.ledger.historicoSemanalActivo(P)}));if(!L)return;const z=()=>{q(),x(P,q)};B(L,"[data-hist-anadir]",()=>{var U,Z,Q;const O=((U=L.querySelector("#hi-fecha"))==null?void 0:U.value)??"",N=parseFloat(((Z=L.querySelector("#hi-saldo"))==null?void 0:Z.value)??""),G=((Q=L.querySelector("#hi-nota"))==null?void 0:Q.value.trim())??"";if(!O||!Number.isFinite(N))return V("Fecha y saldo requeridos","err");e.ledger.registrarPuntoControl(P,O,N,G||void 0),V("Punto añadido"),a(),z()}),B(L,"[data-hist-borrar]",O=>{const[,N]=(O.getAttribute("data-hist-borrar")||"").split("|");e.ledger.eliminarPuntoControl(N),V("Eliminado"),a(),z()}),B(L,"[data-hist-semanal]",O=>{const N=O.getAttribute("data-hist-semanal"),G=e.ledger.generarPuntosSemanales(N);V(G>0?`Histórico con ${G} punto${G!==1?"s":""} semanal${G!==1?"es":""}`:"Sin movimientos con los que calcular el histórico"),a(),z()}),B(L,"[data-hist-quitar-calculados]",O=>{const N=O.getAttribute("data-hist-quitar-calculados"),G=e.ledger.eliminarPuntosDerivados(N);V(`${G} punto${G!==1?"s":""} calculado${G!==1?"s":""} quitado${G!==1?"s":""}`),a(),z()}),(k=L.querySelector("[data-hist-semanal-activo]"))==null||k.addEventListener("change",O=>{const N=O.currentTarget,G=N.getAttribute("data-hist-semanal-activo"),U=e.ledger.setHistoricoSemanal(G,N.checked);V(N.checked?`Cálculo semanal activado (${U} punto${U!==1?"s":""})`:"Cálculo semanal desactivado"),a(),z()}),B(L,"[data-hist-inicial]",O=>{const[N,G]=(O.getAttribute("data-hist-inicial")||"").split("|"),U=e.ledger.puntosControl(N).find(Q=>Q._id===G);if(!U)return;const Z=vo([U])[0].saldo;e.store.updateItem("accounts",N,{saldoInicial:Z,fechaInicialSaldo:U.fecha}),V(`Punto inicial → ${U.fecha} (${D(Z)})`),a(),z()})}function $(P){const q=e.store.get("accounts").filter(z=>z.activo);if(q.length===0)return V("No hay cuentas activas","err");const j=t(),L=q.map(z=>`• ${z.nombre}: ${D(_(z)??z.saldoInicial??0)}`).join(`
`);if(Se(`¿Actualizar el saldo inicial de estas cuentas a su saldo actual (${j})?

${L}

Esto recalibra el punto de arranque del dashboard.`)){for(const z of q)e.store.updateItem("accounts",z._id,{saldoInicial:_(z)??z.saldoInicial??0,fechaInicialSaldo:j});V("Saldo base actualizado"),a(),P()}}function E(P,q,j){B(P,"[data-cuentas-tab]",L=>{s=L.getAttribute("data-cuentas-tab")||"cuentas",q()}),B(P,"[data-nueva-acc]",()=>R(null,q)),B(P,"[data-editar-acc]",L=>R(L.getAttribute("data-editar-acc"),q)),B(P,"[data-tramos-ganancias]",()=>j.abrir()),B(P,"[data-reset-base]",()=>$(q)),B(P,"[data-hist-acc]",L=>x(L.getAttribute("data-hist-acc"),q)),B(P,"[data-principal-acc]",L=>{const z=L.getAttribute("data-principal-acc");e.store.set("accounts",e.store.get("accounts").map(k=>({...k,esCuentaPrincipal:k._id===z}))),V("Cuenta marcada como principal"),a(),q()}),B(P,"[data-borrar-acc]",L=>{var Z,Q;const z=L.getAttribute("data-borrar-acc"),k=e.store.get("accounts");if(k.length<=1)return V("Debe existir al menos una cuenta","err");const O=k.find(Y=>Y._id===z);if(!O)return;const G=[[((Z=e.ledger)==null?void 0:Z.transacciones({cuentaId:z}).length)??0,"movimiento","movimientos"],[((Q=e.ledger)==null?void 0:Q.puntosControl(z).filter(Y=>Y.origen!=="derivado").length)??0,"saldo anotado","saldos anotados"],[e.store.get("expenses").filter(Y=>(Y.cuenta||"default")===z||Y.cuentaDestino===z).length,"gasto o ingreso","gastos o ingresos"],[e.store.get("nominas").filter(Y=>Y.cuenta===z).length,"nómina","nóminas"],[e.store.get("loans").filter(Y=>(Y.cuenta||"default")===z).length,"préstamo","préstamos"]].filter(([Y])=>Y>0).map(([Y,X,re])=>`${Y} ${Y===1?X:re}`);if(G.length>0){if(O.activo===!1)return V("Esta cuenta ya está desactivada y tiene datos: no se puede eliminar","warn");if(!Se(`«${O.nombre}» tiene ${G.join(", ")}.

No se puede eliminar sin dejar esos datos sueltos. ¿Desactivarla? Dejará de contar en la proyección y conservará su historial; puedes reactivarla al editarla.`))return;let Y=e.store.get("accounts").map(X=>X._id===z?{...X,activo:!1,esCuentaPrincipal:!1}:X);if(!Y.some(X=>X.esCuentaPrincipal)){const X=Y.find(re=>re.activo!==!1)??Y[0];Y=Y.map(re=>re._id===X._id?{...re,esCuentaPrincipal:!0}:re)}e.store.set("accounts",Y),V("Cuenta desactivada"),a(),q();return}if(!Se(`¿Eliminar la cuenta «${O.nombre}»? No tiene movimientos ni nada asociado.`))return;e.store.removeItem("accounts",z);const U=e.store.get("accounts");U.length>0&&!U.some(Y=>Y.esCuentaPrincipal)&&e.store.set("accounts",U.map((Y,X)=>X===0?{...Y,esCuentaPrincipal:!0}:Y)),V("Cuenta eliminada"),a(),q()}),B(P,"[data-inv-modo]",L=>{const[z,k]=(L.getAttribute("data-inv-modo")||"").split("|");o.set(z,k==="real"?"real":"proyeccion"),q()})}let M=null;return{id:"accounts",route:"accounts",nombre:"Cuentas y contabilidad",flagId:"accounts",seccion:1,iconoPath:nu,mount(P){const q=()=>I(P);M??(M=id({store:e.store,onDatosCambiados:()=>{a(),q()},año:()=>Number(t().slice(0,4))})),I(P),P.dataset.wired!=="1"&&(E(P,q,M),P.dataset.wired="1")}}}function Ln(e,t,a=!1){const o=Math.abs(Pe(t));return e==="ingreso"?o:e==="gasto"||a?-o:o}function ru(e){function t(x){return`${x}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`}function a(x={}){var E;const $=(E=x.texto)==null?void 0:E.trim().toLowerCase();return e.get("transacciones").filter(M=>!(x.cuentaId&&M.cuentaId!==x.cuentaId||x.desde&&M.fecha<x.desde||x.hasta&&M.fecha>x.hasta||x.tipo&&M.tipo!==x.tipo||x.estimacionId&&M.estimacionId!==x.estimacionId||x.tags&&x.tags.length>0&&!x.tags.some(P=>M.tags.includes(P))||$&&!M.concepto.toLowerCase().includes($))).sort((M,P)=>M.fecha.localeCompare(P.fecha)||M._id.localeCompare(P._id))}function o(x){const $={_id:t("tx"),fecha:x.fecha,cuentaId:x.cuentaId,importeCts:Ln(x.tipo,x.importe,x.negativo),concepto:x.concepto,tags:x.tags??[],estimacionId:x.estimacionId??null,tipo:x.tipo,origen:x.origen??"manual",...x.nota?{nota:x.nota}:{},...x.imprevisto?{imprevisto:!0}:{}};return e.set("transacciones",[...e.get("transacciones"),$]),$}function s(x,$){e.set("transacciones",e.get("transacciones").map(E=>{if(E._id!==x)return E;const{importe:M,...P}=$,q={...E,...P};return M!==void 0&&(q.importeCts=Ln(q.tipo,M,q.importeCts<0)),q}))}function n(x){e.set("transacciones",e.get("transacciones").filter($=>$._id!==x))}function i(x,$){s(x,{estimacionId:$})}function r(x){return e.get("puntosControl").filter($=>!x||$.cuentaId===x).sort(($,E)=>$.fecha.localeCompare(E.fecha))}function c(x){return r(x).filter($=>$.origen!=="derivado")}function l(x,$,E,M){const P={_id:t("pc"),fecha:$,cuentaId:x,saldoCts:Pe(E),...M?{nota:M}:{}},q=e.get("puntosControl").filter(j=>!(j.cuentaId===x&&j.fecha===$));return e.set("puntosControl",[...q,P].sort((j,L)=>j.fecha.localeCompare(L.fecha))),p(x),P}function u(x){const $=e.get("puntosControl").find(E=>E._id===x);e.set("puntosControl",e.get("puntosControl").filter(E=>E._id!==x)),$&&($.origen==="derivado"?w($.cuentaId):p($.cuentaId))}function d(x,$,E){const M=q=>q.cuentaId===x&&q.origen!=="derivado"&&q.fecha>=$&&q.fecha<=E,P=e.get("puntosControl").filter(M).length;return P===0?0:(e.set("puntosControl",e.get("puntosControl").filter(q=>!M(q))),w(x),P)}function p(x){var N,G;if(!g(x))return b(x),0;const $=c(x),E=e.get("transacciones").filter(U=>U.cuentaId===x).sort((U,Z)=>U.fecha.localeCompare(Z.fecha)),M=(N=E[0])==null?void 0:N.fecha,P=(G=E[E.length-1])==null?void 0:G.fecha,q=e.get("puntosControl").filter(U=>!(U.cuentaId===x&&U.origen==="derivado"));if(!M)return e.set("puntosControl",q),w(x),0;const j=[];for(let U=zt(M);U<=P;U=zt(Ue(U,1)))j.push(U);j[j.length-1]!==P&&j.push(P);const L=new Set($.map(U=>zt(U.fecha))),z=$[0],k=U=>{const Z=$.filter(Q=>Q.fecha<=U).pop();return!Z&&z?E.filter(Q=>Q.fecha>U&&Q.fecha<=z.fecha).reduce((Q,Y)=>Q-Y.importeCts,z.saldoCts):E.filter(Q=>Q.fecha<=U&&(!Z||Q.fecha>Z.fecha)).reduce((Q,Y)=>Q+Y.importeCts,(Z==null?void 0:Z.saldoCts)??0)},O=j.filter(U=>!L.has(zt(U))).map(U=>({_id:t("pcd"),fecha:U,cuentaId:x,saldoCts:k(U),origen:"derivado"}));return e.set("puntosControl",[...q,...O].sort((U,Z)=>U.fecha.localeCompare(Z.fecha))),v(x,M,k(M)),w(x),O.length}function v(x,$,E){const M=e.get("accounts"),P=M.find(q=>q._id===x);!P||P.fechaInicialSaldo&&P.fechaInicialSaldo<=$||e.set("accounts",M.map(q=>q._id===x?{...q,saldoInicial:ce(E),fechaInicialSaldo:$}:q))}function g(x){var $;return(($=e.get("accounts").find(E=>E._id===x))==null?void 0:$.historicoSemanal)!==!1}function b(x){const $=e.get("puntosControl"),E=$.filter(P=>!(P.cuentaId===x&&P.origen==="derivado")),M=$.length-E.length;return M>0&&e.set("puntosControl",E),w(x),M}function y(x,$){const E=e.get("accounts");return E.some(M=>M._id===x)?(e.set("accounts",E.map(M=>M._id===x?{...M,historicoSemanal:$}:M)),p(x)):0}function f(x){return(x??[...new Set(e.get("transacciones").map(E=>E.cuentaId))]).reduce((E,M)=>E+p(M),0)}function h(x){const $=e.get("transacciones").filter(P=>P.origen==="importado"&&(!x||P.cuentaId===x)),E=new Map;for(const P of $){const q=E.get(P.cuentaId);q?q.push(P.fecha):E.set(P.cuentaId,[P.fecha])}const M=[];for(const[P,q]of E){q.sort();const j=d(P,q[0],q[q.length-1]);M.push({cuentaId:P,eliminados:j,semanales:p(P)})}return M}function w(x){const $=r(x),E=e.get("accounts");E.some(M=>M._id===x)&&e.set("accounts",E.map(M=>M._id===x?{...M,historicoSaldos:$.map(P=>({_id:P._id,fecha:P.fecha,saldo:ce(P.saldoCts),...P.nota?{nota:P.nota}:{}}))}:M))}function S(x,$=ne()){const E=c(x).filter(j=>j.fecha<=$).pop(),M=E==null?void 0:E.fecha,P=(E==null?void 0:E.saldoCts)??0;return e.get("transacciones").filter(j=>j.cuentaId===x&&j.fecha<=$&&(M===void 0||j.fecha>M)).reduce((j,L)=>j+L.importeCts,P)}function I(x,$){return ce(S(x,$))}function C(x=ne(),$){const E=$??e.get("accounts").filter(M=>M.activo).map(M=>M._id);return ce(E.reduce((M,P)=>M+S(P,x),0))}function F(){return e.get("transacciones").length>0||e.get("puntosControl").length>0}function A(){const x=[...e.get("transacciones").map($=>$.fecha),...e.get("puntosControl").map($=>$.fecha)];return x.length>0?x.sort().pop()??null:null}function T(x={}){return ce(a(x).reduce(($,E)=>$+E.importeCts,0))}function R(x={}){const $=new Map;for(const E of a(x)){const M=E.fecha.slice(0,7);$.set(M,($.get(M)??0)+E.importeCts)}return new Map([...$.entries()].sort(([E],[M])=>E.localeCompare(M)).map(([E,M])=>[E,ce(M)]))}function _(x={}){const $=new Map;for(const E of a(x))for(const M of E.tags.length>0?E.tags:["sin_tag"])$.set(M,($.get(M)??0)+E.importeCts);return new Map([...$.entries()].map(([E,M])=>[E,ce(M)]))}return{transacciones:a,registrar:o,actualizar:s,eliminar:n,asignarEstimacion:i,puntosControl:r,registrarPuntoControl:l,eliminarPuntoControl:u,eliminarPuntosControlEnRango:d,sincronizarHistoricoImportado:h,generarPuntosSemanales:p,generarPuntosSemanalesTodas:f,historicoSemanalActivo:g,eliminarPuntosDerivados:b,setHistoricoSemanal:y,saldoCuenta:I,saldoCuentaCts:S,saldoTotal:C,tieneDatos:F,ultimaFecha:A,total:T,totalPorMes:R,totalPorTag:_}}function Le(e){return e.trim().toLowerCase()}function cu(e){function t(){const l=new Map,u=(d,p)=>{const v=Le(d);if(!v)return;const g=l.get(v)??{tag:v,estimaciones:0,reales:0,total:0};g[p]+=1,g.total+=1,l.set(v,g)};for(const d of e.get("expenses"))for(const p of d.tags??[])u(p,"estimaciones");for(const d of e.get("transacciones"))for(const p of d.tags??[])u(p,"reales");return[...l.values()].sort((d,p)=>p.total-d.total||d.tag.localeCompare(p.tag))}function a(){return t().map(l=>l.tag)}function o(l){return t().filter(u=>l==="estimaciones"?u.reales===0:u.estimaciones===0).map(u=>u.tag)}function s(l,u,d){const p=Le(u),v=(l??[]).map(Le);if(!v.includes(p))return l??[];const g=v.filter(b=>b!==p);return d===null?[...new Set(g)]:[...new Set([...g,Le(d)])]}function n(l,u){const d=Le(u);if(!d)throw new Error("El nuevo nombre de la etiqueta no puede estar vacío");return c(l,d)}function i(l,u){let d=0;for(const p of l)Le(p)!==Le(u)&&(d+=c(p,Le(u)).cambiados);return{cambiados:d}}function r(l){return c(l,null)}function c(l,u){let d=0;const p=e.get("expenses").map(F=>{const A=s(F.tags,l,u);return A!==F.tags&&(d+=1),A===F.tags?F:{...F,tags:A}});e.set("expenses",p);const v=e.get("transacciones").map(F=>{const A=s(F.tags,l,u);return A!==F.tags&&(d+=1),A===F.tags?F:{...F,tags:A}});e.set("transacciones",v);const g=e.get("loans").map(F=>{const A=s(F.tags,l,u);return A!==F.tags&&(d+=1),A===F.tags?F:{...F,tags:A}});e.set("loans",g);const b=e.get("nominas").map(F=>{const A=s(F.tags,l,u);return A!==F.tags&&(d+=1),A===F.tags?F:{...F,tags:A}});e.set("nominas",b);const y=e.get("config"),f=Le(l),h=F=>{const A=(F??[]).map(Le);if(!A.includes(f))return F??[];const T=A.filter(R=>R!==f);return u===null?[...new Set(T)]:[...new Set([...T,u])]},w={},S=h(y.activeTagsFilter),I=h(y.tagCategorias),C=h(y.tagGrupos);return S!==y.activeTagsFilter&&(w.activeTagsFilter=S),I!==y.tagCategorias&&(w.tagCategorias=I),C!==y.tagGrupos&&(w.tagGrupos=C),Object.keys(w).length>0&&e.patchConfig(w),{cambiados:d}}return{uso:t,todas:a,soloEn:o,renombrar:n,fusionar:i,eliminar:r}}const lu=3;function kn(e){return e<.005?0:e}function du(e){if(e.length<2)return null;const t=e.reduce((o,s)=>o+s,0)/e.length,a=e.reduce((o,s)=>o+(s-t)**2,0)/(e.length-1);return Math.sqrt(a)}function uu(e){const t=[],a=[],o=[];for(const i of e){if(i.meses.length<lu)continue;const r=du(i.meses.map(c=>c.desviacion));r!==null&&(t.push(r),a.push(r/Math.sqrt(i.meses.length)),o.push(i.meses.length))}if(t.length===0)return{sigmaMensual:0,sigmaDeriva:0,estimaciones:0,mesesMinimos:0,mesesMaximos:0,fiable:!1};const s=Math.sqrt(t.reduce((i,r)=>i+r*r,0)),n=Math.sqrt(a.reduce((i,r)=>i+r*r,0));return{sigmaMensual:kn(s),sigmaDeriva:kn(n),estimaciones:t.length,mesesMinimos:Math.min(...o),mesesMaximos:Math.max(...o),fiable:!0}}function On(e,t,a=1,o=0){if(t<=0)return 0;const s=Math.max(0,e)*Math.sqrt(t),n=Math.max(0,o)*t;return s===0&&n===0?0:ee(a*Math.hypot(s,n))}function pu(e,t,a={}){if(!t.fiable||e.length===0)return[];const{z:o=1}=a,s=a.desde??e[0].fecha,[n,i]=s.slice(0,7).split("-").map(Number);return e.map(r=>{const[c,l]=r.fecha.slice(0,7).split("-").map(Number),u=Math.max(0,(c-n)*12+(l-i)),d=On(t.sigmaMensual,u,o,t.sigmaDeriva);return{fecha:r.fecha,saldo:r.saldoAcum,arriba:ee(r.saldoAcum+d),abajo:ee(r.saldoAcum-d)}})}function mu(e,t=1){if(!e.fiable)return"Necesita al menos 3 meses de contabilidad real para medir cuánto se desvían tus estimaciones.";if(e.sigmaMensual===0)return"Sin margen de error: tus estimaciones se desvían siempre lo mismo, así que no hay incertidumbre que dibujar. Si se desvían de forma sistemática, ajústalas desde el cierre de mes.";const a=t>=2?"95 %":"68 %",o=e.mesesMinimos===e.mesesMaximos?`${e.mesesMinimos}`:`${e.mesesMinimos}–${e.mesesMaximos}`;return`Banda de ±${t} desviación${t!==1?"es":""} típica${t!==1?"s":""} (${a} de los casos), medida sobre ${e.estimaciones} estimación${e.estimaciones!==1?"es":""} con ${o} mes${e.mesesMaximos!==1?"es":""} de datos reales. Se ensancha con el tiempo, y tanto más deprisa cuanto menos historial haya: tu gasto medio también es una estimación.`}const Ao="financeapp_session",fu=["local","dropbox","firebase"];function gu(e){if(!e)return null;try{const t=JSON.parse(e);if(!t||!fu.includes(t.modo))return null;const a=Number(t.creadaEn),o=Number(t.ultimoUso);return!Number.isFinite(a)||!Number.isFinite(o)?null:{modo:t.modo,...typeof t.email=="string"?{email:t.email}:{},...typeof t.passphrase=="string"?{passphrase:t.passphrase}:{},creadaEn:a,ultimoUso:o}}catch{return null}}function vu({storage:e,autoLogoutMinutos:t=()=>0,ahora:a=()=>Date.now(),graciaActiva:o=()=>!1}={}){const s=()=>e??(typeof localStorage<"u"?localStorage:null);function n(v){const g=s();if(g)try{v?g.setItem(Ao,JSON.stringify(v)):g.removeItem(Ao)}catch{}}function i(){const v=s();if(!v)return null;try{return gu(v.getItem(Ao))}catch{return null}}function r(){const v=i();return v?(a()-v.ultimoUso)/6e4:null}function c(){const v=t();if(!Number.isFinite(v)||v<=0||o())return!1;const g=r();return g!==null&&g>=v}function l(){const v=i();return v?c()?(n(null),null):v:null}function u(v){const g=a(),b={modo:v.modo,...v.email?{email:v.email}:{},...v.passphrase?{passphrase:v.passphrase}:{},creadaEn:g,ultimoUso:g};return n(b),b}function d(){const v=i();v&&n({...v,ultimoUso:a()})}function p(){n(null)}return{abrir:u,leer:l,tocar:d,cerrar:p,caducada:c,inactividadMinutos:r,get activa(){return l()!==null}}}const Bn=["pointerdown","keydown","visibilitychange"];function bu({sesion:e,onCaducada:t,intervaloMs:a=3e4,setIntervalImpl:o=setInterval,clearIntervalImpl:s=clearInterval,target:n=typeof document<"u"?document:void 0}){let i=!0;const r=()=>{i&&e.tocar()};for(const u of Bn)n==null||n.addEventListener(u,r);const c=o(()=>{i&&e.caducada()&&(l(),e.cerrar(),t())},a);function l(){if(i){i=!1,s(c);for(const u of Bn)n==null||n.removeEventListener(u,r)}}return l}const hu=[{minutos:0,etiqueta:"Nunca (solo manualmente)"},{minutos:15,etiqueta:"Tras 15 minutos de inactividad"},{minutos:60,etiqueta:"Tras 1 hora de inactividad"},{minutos:480,etiqueta:"Tras 8 horas de inactividad"},{minutos:10080,etiqueta:"Tras 7 días de inactividad"}],yu="FinanceApp",$u=new TextEncoder().encode("financeapp-bio-passphrase-v1");function Hn(e){return new Uint8Array(new ArrayBuffer(e))}const Po="financeapp_bio_credencial",qo="financeapp_bio_secreto",Fo="financeapp_bio_ultimo_desbloqueo",Gn="financeapp_bio_gracia_min",xu=5;function Iu(){return{create:e=>navigator.credentials.create(e),get:e=>navigator.credentials.get(e),async disponiblePlataforma(){if(typeof window>"u"||!window.PublicKeyCredential)return!1;try{return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch{return!1}}}}function Ca(e){const t=e instanceof Uint8Array?e:new Uint8Array(e);let a="";for(const o of t)a+=String.fromCharCode(o);return btoa(a)}function Ma(e){const t=atob(e),a=Hn(t.length);for(let o=0;o<t.length;o++)a[o]=t.charCodeAt(o);return a}function wu(e){return Ca(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Su(e){const t=e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4);return Ma(t)}function Vn(e){return e.getClientExtensionResults()}function Cu(e={}){const t=e.webauthn??Iu(),a=e.subtle??(typeof crypto<"u"?crypto.subtle:void 0),o=e.storage??(typeof localStorage<"u"?localStorage:void 0),s=e.ahora??(()=>Date.now()),n=e.randomBytes??(I=>crypto.getRandomValues(Hn(I)));function i(){if(!o)throw new Error("No hay almacenamiento local disponible.");return o}function r(){return t.disponiblePlataforma()}function c(){const I=o==null?void 0:o.getItem(Po);if(!I)return null;try{const C=JSON.parse(I);return typeof C.credencialId!="string"||typeof C.salt!="string"?null:C}catch{return null}}function l(){return c()!==null}async function u(I){const C=await a.importKey("raw",I,"HKDF",!1,["deriveKey"]);return a.deriveKey({name:"HKDF",hash:"SHA-256",salt:new Uint8Array(0),info:$u},C,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function d(I,C){const F=n(12),A=await a.encrypt({name:"AES-GCM",iv:F},I,new TextEncoder().encode(C));return`${Ca(F)}:${Ca(A)}`}async function p(I,C){const[F,A]=C.split(":"),T=Ma(F),R=Ma(A),_=await a.decrypt({name:"AES-GCM",iv:T},I,R);return new TextDecoder().decode(_)}async function v(I,C){var q,j;if(!I)throw new Error("No hay clave de cifrado que envolver.");const F=n(32),A=n(32),T=n(16),R=await t.create({publicKey:{challenge:A,rp:{name:yu},user:{id:T,name:"financeapp-local",displayName:"FinanceApp en este dispositivo"},pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"required"},extensions:{prf:{eval:{first:F}}},timeout:6e4}});if(!R)throw new Error("No se ha podido crear la credencial biométrica.");const _=Vn(R);if(!((q=_.prf)!=null&&q.enabled))throw new Error("Este dispositivo o navegador no admite desbloqueo con huella (falta soporte de la extensión PRF).");let x=((j=_.prf.results)==null?void 0:j.first)??null;if(x||(x=await g(R.rawId,F)),!x)throw new Error("El sensor no ha devuelto material de cifrado.");const $=await u(x),E=await d($,I),M={credencialId:wu(R.rawId),salt:Ca(F),modo:C,creadaEn:s()},P=i();P.setItem(Po,JSON.stringify(M)),P.setItem(qo,E)}async function g(I,C){var A,T;const F=await t.get({publicKey:{challenge:n(32),allowCredentials:[{id:I,type:"public-key"}],userVerification:"required",extensions:{prf:{eval:{first:C}}},timeout:6e4}});return F?((T=(A=Vn(F).prf)==null?void 0:A.results)==null?void 0:T.first)??null:null}async function b(){const I=c();if(!I)throw new Error("No hay huella configurada en este dispositivo.");const C=o==null?void 0:o.getItem(qo);if(!C)throw new Error("No hay clave guardada. Vuelve a activar el desbloqueo con huella.");const F=await g(Su(I.credencialId).buffer,Ma(I.salt));if(!F)throw new Error("No se ha podido leer la huella. Inténtalo de nuevo o usa la clave.");const A=await u(F),T=await p(A,C);return f(),T}function y(){o==null||o.removeItem(Po),o==null||o.removeItem(qo),o==null||o.removeItem(Fo)}function f(){o==null||o.setItem(Fo,String(s()))}function h(){const I=o==null?void 0:o.getItem(Gn);if(I==null)return xu;const C=Number(I);return Number.isFinite(C)&&C>0?C:0}function w(I){o==null||o.setItem(Gn,String(Math.max(0,Math.floor(I)||0)))}function S(){if(!l())return!1;const I=h();if(I<=0)return!1;const C=o==null?void 0:o.getItem(Fo),F=C?Number(C):NaN;return Number.isFinite(F)?s()-F<I*6e4:!1}return{disponible:r,registrada:l,leerCredencial:c,registrar:v,desbloquear:b,olvidar:y,marcarDesbloqueo:f,dentroDeGracia:S,graciaMinutos:h,configurarGracia:w}}function Un(){if(typeof localStorage<"u"){const x=ec();x.length>0&&console.info(`[FinanceApp] Recuperadas claves escritas fuera del espacio de nombres: ${x.join(", ")}`)}const e=pc(),t=e.activo(),a=wt(t),o=Us(localStorage,a),s=nc({adapter:o}),n=ic(),{applied:i}=s.load();i.length>0&&console.info(`[FinanceApp] Migraciones aplicadas: ${i.join(", ")} (esquema v${st})`),s.subscribe(x=>n.marcar(x));function r(){var $,E,M,P,q;const x=globalThis;(E=($=x.FirebaseService)==null?void 0:$.isConnected)!=null&&E.call($)&&((q=(P=(M=x.FirebaseService).uploadRegistroProyectos)==null?void 0:P.call(M))==null||q.catch(j=>console.warn("[FinanceApp] No se ha podido subir la lista de proyectos:",j instanceof Error?j.message:j)))}const c={listar:()=>e.listar(),activo:()=>e.listar().find(x=>x._id===t)??e.listar()[0],colecciones:nt.filter(x=>x!=="config"),crear:x=>{const $=e.crear(x);return r(),$},renombrar:(x,$)=>{e.renombrar(x,$),r()},duplicar:(x,$)=>{const E=e.duplicar(x,$);return r(),E},eliminar:x=>{e.eliminar(x),r()},cambiarA:x=>e.establecerActivo(x),fusionarRemotos:x=>e.fusionarRemotos(x),importarDesde:(x,$)=>{const E=mc(localStorage,x,$),M=fc(E),P=[];for(const q of $){const j=M[q];if(!Array.isArray(j)||j.length===0)continue;const L=s.get(q);s.set(q,[...L,...j]),P.push(q)}return P.length>0&&n.marcar("importado-de-otro-proyecto"),{importadas:P}}},l=vc(s);typeof window<"u"&&Jc(window);const u=Cu(),d=vu({autoLogoutMinutos:()=>{var $,E;const x=(E=($=globalThis.State)==null?void 0:$.get)==null?void 0:E.call($,"config");return Number((x==null?void 0:x.autoLogoutMinutos)??s.get("config").autoLogoutMinutos??0)},graciaActiva:()=>u.dentroDeGracia()}),p=ru(s),v=cu(s),g=md(p),b=Ed(s),y=Qc({isEnabled:x=>l.isEnabled(x)}),f=_c({flags:l,rutasExtra:()=>y.flagPorRuta()}),h=$c({flags:l,onChange:()=>{var x,$;y.attachToShell(),f.apply(),($=(x=globalThis.Router)==null?void 0:x.rerender)==null||$.call(x)}}),w=Ac({proyectos:c}),S=()=>vt(s.get("config").estilo);let I="";const C=()=>{var M,P;const x=s.get("config").estilo;if(!x||typeof document>"u")return;const $=vt(x),E=`${$.modo}:${$.tono}`;E!==I&&(I=E,Ps($),(P=(M=globalThis.Router)==null?void 0:M.rerender)==null||P.call(M))};C(),s.subscribe(x=>{x==="config"&&C()});let F=null;const A=()=>F??(F=dr({actual:S,guardar:x=>s.patchConfig({estilo:x})})),T=()=>{var $,E,M,P,q,j;const x=globalThis;if((E=($=x.State)==null?void 0:$.load)==null||E.call($),((P=(M=x.Router)==null?void 0:M.current)==null?void 0:P.call(M))==="dashboard")try{(j=(q=x.DashboardModule)==null?void 0:q.render)==null||j.call(q)}catch(L){console.error("[FinanceApp] No se ha podido repintar el cuadro de mando tras el cambio:",L)}};function R(){const $=globalThis.FinanceMath;if(!$){console.error("[informe] FinanceMath no está cargado");return}const E=ne(),M=s.get("config"),P=s.get("accounts").filter(Y=>Y.activo),q=s.get("expenses"),j=s.get("loans"),L=s.get("nominas"),z=M.contarImprevistos!==!1;let k=null;const O=(Y,X=!1)=>(re,me,Ae=E)=>$.generarExtracto(j,q,s.get("accounts"),{...M,dashboardStart:re,dashboardEnd:me,fechaReferencia:Ae,corregirConSaldoReal:X,...Y?{reservaImprevistos:Y}:{}},null,L,s.get("inflacion")),N=O(null),G={generarExtracto:N,gastos:q,prestamos:j,movimientos:s.get("transacciones"),hoy:E};let U=null;try{const Y=E.slice(0,7),X=N(`${Y}-01`,Xe(Y));U=Ba(G,X).estimacion,z&&(k=ys(G,X))}catch(Y){console.error("[informe] Sin estimación de imprevistos:",Y)}const Z=O(k),Q=c.activo().nombre;br({hoy:E,proyecto:Q,construir:(Y,X)=>Ar($r({desde:Y,hasta:X,hoy:E,proyecto:Q,cuentas:P,gastos:q,prestamos:j,generarExtracto:Z,saldoEnFecha:(re,me)=>$.saldoEnFecha(re,me),ultimoSaldoConocido:(re,me)=>$.fechaUltimoSaldoConocido([re],me)??"",imprevistos:U,contarImprevistos:z,cuadroDeMando:(()=>{var re;try{const me=O(k,M.corregirConSaldoReal===!0)(Y,X,E);if(me.length===0)return null;const Ae=Number(((re=me[me.length-1])==null?void 0:re.saldoAcum)??NaN);return Number.isFinite(Ae)?{saldoFinal:Ae}:null}catch{return null}})()}))})}const _=Tc({store:s,onDatosCambiados:T});return y.register(cl({store:s,onDatosCambiados:T})),y.register(hl({store:s,onDatosCambiados:T})),y.register(Gl({store:s,onDatosCambiados:T})),y.register(iu({store:s,ledger:p,tags:v,precision:g,adjuster:b,onDatosCambiados:T})),y.register(Zc({store:s,onDatosCambiados:T})),{version:st,core:ai,engine:{generarExtracto:ts,recomputarSaldoAcum:ni,saldoHoy:ii,sumarPorTags:as,providers:{proyectarGastos:Nt,proyectarPrestamos:Ra,proyectarTransferencias:Yo,proyectarNominas:Na,proyectarInteresesCuentas:Jo,proyectarAportaciones:Wo,proyectarRetencionesFiscales:Ko,proyectarInflacionGastos:Qo,proyectarPerdidaAhorro:Xo},analysis:di,margins:bi,avisos:xi,dashboard:zi,mes:Oi,precisionSaldo:Ji},store:s,flags:l,featureRegistry:{all:at,porGrupo:Zs},ui:{tarjetaMes:tr,abrirHistoricoMeses:gr,abrirCrearInforme:()=>R(),openFeatures:h.open,openProyectos:w.open,openPersonas:_.open,applyGating:f.apply,watchGating:()=>f.observar(),instalarDeshacer:()=>jc({store:s,rerender:()=>{var $,E,M,P;const x=globalThis;(E=($=x.State)==null?void 0:$.load)==null||E.call($),(P=(M=x.Router)==null?void 0:M.rerender)==null||P.call(M)}}),avisoGuardado:null,instalarEstilo:()=>A().detener,abrirEstilo:()=>A().abrir(),instalarTours:()=>Bc({tours:Hc,formularios:Gc,formularioGenerico:Vc}).detener,instalarBuscador:()=>kc({estado:()=>({accounts:s.get("accounts"),expenses:s.get("expenses"),loans:s.get("loans"),nominas:s.get("nominas"),transacciones:s.get("transacciones")}),rutasDisponibles:()=>y.routes(),navegar:x=>{var $,E;return(E=($=globalThis.Router)==null?void 0:$.navigate)==null?void 0:E.call($,x)}})},app:y,session:Object.assign(d,{vigilar:x=>bu({sesion:d,onCaducada:x}),opciones:hu}),biometria:u,cambios:n,datos:{colecciones:nt,snapshot:()=>({...Ys(o),[Ws]:st}),aplicar:(x,{sellar:$=!0}={})=>{const E=$?(P,q)=>o.set(P,q):(P,q)=>{const j=globalThis.StorageAdapter;j!=null&&j.setRestaurando?j.setRestaurando(P,q):o.set(P,q)},M=rc(E,x);for(const P of Hs)x[P]!==void 0&&x[P]!==null&&E(`${De}${P}`,x[P]);return M.length>0&&E(Gt,dc(x,st)),s.load(),n.marcar("copia-restaurada"),M},faltantes:x=>cc(x),esVacioOPorDefecto:()=>lc(Ys(o)),recargar:()=>{s.load(),n.marcar("recarga-externa")}},proyectos:c,accounting:{ledger:p,tags:v,precision:g,adjuster:b,sugerirAjuste:Io,medirVariabilidad:uu,bandaDeConfianza:pu,bandaAcumulada:On,describirBanda:mu}}}function Mu(){try{const e=Un();return window.FinanceApp=e,e}catch(e){const t=e;return window.FinanceAppError={mensaje:(t==null?void 0:t.message)??String(e),stack:t==null?void 0:t.stack},console.error("[FinanceApp] El paquete nuevo no pudo arrancar:",e),null}}const ge=typeof window<"u"?Mu():null;if(ge){let e=!1;const t=()=>{var s,n,i;if(ge.app.attachToShell(),ge.ui.applyGating(),!e){e=!0,ge.ui.watchGating(),ge.ui.instalarDeshacer(),ge.ui.instalarBuscador(),ge.ui.instalarTours(),ge.ui.instalarEstilo();const r=globalThis,c=()=>{var p,v,g,b;return(v=(p=r.FirebaseService)==null?void 0:p.isConnected)!=null&&v.call(p)?r.FirebaseService:(b=(g=r.DropboxService)==null?void 0:g.isConnected)!=null&&b.call(g)?r.DropboxService:null};ge.ui.avisoGuardado=Kc({cambios:ge.cambios,hayDestino:()=>c()!==null,guardar:async()=>{const p=c();if(!(p!=null&&p.uploadBackup))throw new Error("No hay ningún destino de copia conectado.");const v=globalThis.AuthModule;v!=null&&v.guardarEnNube?await v.guardarEnNube():await p.uploadBackup()}});const l=document.getElementById("sidebar-proyecto-activo"),u=document.getElementById("sidebar-proyecto-activo-nombre");l&&u&&(u.textContent=ge.proyectos.activo().nombre,l.classList.remove("hidden"),l.addEventListener("click",()=>ge.ui.openProyectos())),(s=document.getElementById("btn-proyectos"))==null||s.addEventListener("click",()=>ge.ui.openProyectos());const d=ge.store.get("config").archivoMigracion011;if(d&&!d.avisado&&d.desactivados+d.amortizaciones.length>0){const p=d.desactivados+d.amortizaciones.length,v=globalThis.UI;setTimeout(()=>{var g;return(g=v==null?void 0:v.toast)==null?void 0:g.call(v,`Se han desactivado ${p} elemento${p===1?"":"s"} que venía${p===1?"":"n"} de un supuesto. Búscalos con la etiqueta «supuesto-archivado».`,"warn")},1500),ge.store.patchConfig({archivoMigracion011:{...d,avisado:!0}})}(n=document.getElementById("btn-personas"))==null||n.addEventListener("click",()=>ge.ui.openPersonas()),(i=document.getElementById("btn-informe"))==null||i.addEventListener("click",()=>ge.ui.abrirCrearInforme())}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t(),document.addEventListener("click",s=>{const n=s.target;n!=null&&n.closest(".nav-btn[data-view]")&&setTimeout(t,0)}),window.addEventListener(Vs,()=>{if(document.getElementById("aviso-sin-espacio"))return;const s=document.querySelector(".view-container");if(!(s!=null&&s.parentElement))return;const n=document.createElement("div");n.id="aviso-sin-espacio",n.setAttribute("role","alert"),n.className="card",n.style.cssText="border:1px solid var(--red);background:rgba(255,77,109,0.09);padding:10px 16px;margin:10px 20px 0;font-size:13px;display:flex;gap:12px;align-items:center;flex-wrap:wrap";const i=document.createElement("span");i.style.flex="1",i.textContent="No se ha podido guardar: el almacenamiento de este navegador está lleno o bloqueado. Los últimos cambios pueden perderse al recargar. Exporta una copia ahora.";const r=document.createElement("button");r.className="btn-primary btn-sm",r.textContent="Exportar copia",r.addEventListener("click",()=>{var c,l;return(l=(c=globalThis.DataIO)==null?void 0:c.exportJSON)==null?void 0:l.call(c)}),n.append(i,r),s.parentElement.insertBefore(n,s)});let a=null;const o=`${wt(ge.proyectos.activo()._id)}${De}`;window.addEventListener("storage",s=>{!s.key||!s.key.startsWith(o)||s.key.endsWith("_modificadoEn")||s.key.endsWith("_schemaVersion")||(a&&clearTimeout(a),a=setTimeout(()=>{var i,r,c;a=null,ge.store.load(),((i=document.getElementById("modal-overlay"))==null?void 0:i.classList.contains("hidden"))===!1||(c=(r=globalThis.Router)==null?void 0:r.rerender)==null||c.call(r)},150))})}return Aa.bootstrap=Un,Object.defineProperty(Aa,Symbol.toStringTag,{value:"Module"}),Aa}({});
//# sourceMappingURL=financeapp-core.js.map
