var FinanceAppBundle=function(Ca){"use strict";function ne(e){const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${o}`}function Q(e){const[t,a,o]=e.split("-").map(Number);return new Date(t,a-1,o)}function se(){return ne(new Date)}function Sa(e,t){return new Date(e,t+1,0).getDate()}function Mo(e,t,a){return ne(new Date(e,t,Math.min(a,Sa(e,t))))}function Zt(e,t,a){if(!a)return null;if(a.startsWith("dia:")){const o=a.slice(4);if(o==="ultimo")return ne(new Date(e,t+1,0));const s=parseInt(o);if(!isNaN(s))return Mo(e,t,s)}if(a.startsWith("nthweekday:")){const o=a.split(":"),s=parseInt(o[1]),n=parseInt(o[2]);if(s===-1){const r=new Date(e,t+1,0);for(;r.getDay()!==n;)r.setDate(r.getDate()-1);return ne(r)}const i=new Date(e,t,1);for(;i.getDay()!==n;)i.setDate(i.getDate()+1);return i.setDate(i.getDate()+(s-1)*7),i.getMonth()!==t&&i.setDate(i.getDate()-7),ne(i)}return null}function Eo(e,t){if(!t)return e;const a=Q(e);return Zt(a.getFullYear(),a.getMonth(),t)??e}const zn=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],jn={"-1":"último",1:"1º",2:"2º",3:"3º",4:"4º",5:"5º"};function Ma(e){if(!e)return"";if(e.startsWith("dia:")){const t=e.slice(4);return t==="ultimo"?"Último día del mes":`Día ${t} del mes`}if(e.startsWith("nthweekday:")){const t=e.split(":"),a=t[1],o=parseInt(t[2]);return`${jn[a]||a+"º"} ${zn[o]} del mes`}return e}function _t(e,t){const a=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()),o=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate());return Math.round((o-a)/864e5)}function Dt(e){const t=Q(e),a=t.getDay()===0?0:7-t.getDay();return t.setDate(t.getDate()+a),ne(t)}function Ge(e,t){const a=Q(e);return a.setDate(a.getDate()+t),ne(a)}function dt(e,t,a){const o=Math.max(1,a),s=e.getFullYear(),n=e.getMonth(),i=(t.getFullYear()-s)*12+(t.getMonth()-n);if(i<=0)return{year:s,month:n};const r=n+Math.floor(i/o)*o;return{year:s+Math.floor(r/12),month:r%12}}function ea(e,t,a,o){return!(e&&e>o||t&&t<a)}function Ao(e,t){const a=Math.max(1,Math.round(t??1));return e==="extraordinario"?"una vez":e==="diaria"?a===1?"cada día":a===7?"cada semana":a===14?"cada 2 semanas":`cada ${a} días`:a===1?"cada mes":a===3?"cada trimestre":a===6?"cada semestre":a===12?"cada año":`cada ${a} meses`}function Ae(e){return Math.sign(e)*Math.round(Math.abs(e)*100)}function re(e){return e/100}function ee(e){return re(Ae(e))}function T(e){return new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(e||0)}function Po(e){return(e||0).toFixed(2)+"%"}function tt(e,t,a){const o=t/100/12;return o===0?e/a:e*o*Math.pow(1+o,a)/(Math.pow(1+o,a)-1)}function qo(e,t,a,o=0){const s=tt(e,t,a),n=e*(1-o/100);let i=t/100/12;for(let r=0;r<200;r++){const l=s*(1-Math.pow(1+i,-a))/i-n,u=s*(a*Math.pow(1+i,-(a+1))/i-(1-Math.pow(1+i,-a))/(i*i)),d=i-l/u;if(Math.abs(d-i)<1e-10){i=d;break}i=d}return(Math.pow(1+i,12)-1)*100}function Fo(e,t,a,o,s=0,n=[],i={}){const r=[];let c=e;const l=Q(o),u=t/100/12;let d=a,p=tt(c,t,d);const v=[...n].sort((b,y)=>b.fecha.localeCompare(y.fecha));let g=0;for(let b=1;b<=a*2&&c>.01;b++){const y=new Date(l);l.setMonth(l.getMonth()+1);const f=Eo(ne(y),i.diaPago||"");for(;g<v.length&&v[g].fecha<=f;){const C=v[g],x=C.cantidad*(s/100);if(c-=C.cantidad,c=Math.max(0,c),C.tipo==="plazo"?d=Math.ceil(-Math.log(1-c*u/p)/Math.log(1+u)):(d=a-b+1,p=tt(c,t,d)),r.push({mes:"AMORT",fecha:C.fecha,cuota:0,interes:0,amortizacion:C.cantidad,comisionAmort:x,capitalPendiente:c,esAmortizacion:!0,simulacion:C.simulacion||!1}),g++,c<.01)break}if(c<.01)break;const h=c*u,S=Math.min(p-h,c);if(c-=S,c<.01&&(c=0),r.push({mes:b,fecha:f,cuota:p,interes:h,amortizacion:S,comisionAmort:0,capitalPendiente:c,esAmortizacion:!1,simulacion:!1}),d--,d<=0||c<.01)break}return r}const _o=new Map;function ye(e){var y;const t=e.amortizaciones||[],a=`${e.capital}|${e.tin}|${e.meses}|${e.fechaInicio}|${e.comisionAmort||0}|${e.comisionApertura||0}|${e.diaPago||""}|${t.slice().sort((f,h)=>`${f.fecha}|${f.cantidad}|${f.tipo||""}`.localeCompare(`${h.fecha}|${h.cantidad}|${h.tipo||""}`)).map(f=>`${f.fecha}:${f.cantidad}:${f.tipo||""}`).join(";")}`,o=_o.get(a);if(o)return o;const{capital:s,tin:n,meses:i,fechaInicio:r,comisionAmort:c,comisionApertura:l}=e,u=Fo(s,n,i,r,c||0,t,e),d=u.reduce((f,h)=>f+h.interes,0),p=u.reduce((f,h)=>f+h.comisionAmort,0),v=s*((l||0)/100),g=u.filter(f=>!f.esAmortizacion),b={cuota:tt(s,n,i),totalIntereses:d,tae:qo(s,n,i,l||0),costoTotal:d+p+v,comAp:v,totalComAm:p,fechaFin:((y=g.slice(-1)[0])==null?void 0:y.fecha)||"",mesesReales:g.length,tabla:u};return _o.set(a,b),b}function Do(e){const t=ye(e),a=ye({...e,amortizaciones:[]}),o=a.totalIntereses-t.totalIntereses,s=a.mesesReales-t.mesesReales,n=t.totalComAm;return{...t,sinAmort:a,ahorroIntereses:o,ahorroTiempo:s,costeTotalAmort:n,ahorroNeto:o-n,totalPagado:e.capital+t.totalIntereses+t.comAp+t.totalComAm}}function Ve(e,t,a){if(!e||e.length===0)return 1;const o=Q(t),s=Q(a);if(s<=o)return 1;const n=[...e].sort((c,l)=>c.year-l.year);let i=1,r=new Date(o);for(;r<s;){const c=r.getFullYear(),l=n.filter(b=>b.year<=c),u=l.length>0?l[l.length-1]:n[0],d=(u?u.tasa:0)/100,p=new Date(c+1,0,1),v=p<s?p:s,g=_t(r,v);i*=Math.pow(1+d,g/365.25),r=v}return i}function To(e,t,a,o=0){const s=Q(t),n=Q(a);if(n<=s)return o;const i=_t(s,n),r=e?[...e].sort((u,d)=>u.year-d.year):[];let c=0,l=new Date(s);for(;l<n;){const u=l.getFullYear(),d=new Date(u+1,0,1),p=d<n?d:n,v=_t(l,p),g=r.filter(f=>f.year<=u),b=g.length>0?g[g.length-1]:null,y=b!==null?b.tasa:o;c+=y*v,l=p}return i>0?c/i:o}function zo(e,t){return((1+e/100)/(1+t/100)-1)*100}function Rn(e,t,a,o){const s=Ve(t,a,o);return s>0?e/s:e}function Nn(e,t){const a=t.saludUmbralAhorroVerde??20,o=t.saludUmbralAhorroAmarillo??10,s=t.saludUmbralDTIVerde??30,n=t.saludUmbralDTIAmarillo??40,i=t.saludRegla||[50,30,20],r=t.saludExcluirHipoteca||!1,{ingresos:c=0,cuotas:l=0,cuotasHipoteca:u=0,gastosBasicos:d=0,gastosOtros:p=0,amortizaciones:v=0}=e,g=c-l-v-d-p,b=g,y=c>0?b/c*100:null,f=r?l-u:l,h=c>0?f/c*100:null,S=c>0?l/c*100:null,C=c>0?(d+l+v)/c*100:null,x=c>0?p/c*100:null,E=(I,q,j)=>I===null?"neutral":I>=q?"verde":I>=j?"amarillo":"rojo",M=(I,q,j)=>I===null?"neutral":I<=q?"verde":I<=j?"amarillo":"rojo";return{ingresos:c,cuotas:l,cuotasHipoteca:u,gastosBasicos:d,gastosOtros:p,amortizaciones:v,ahorroBruto:g,ahorroReal:b,tasaAhorro:y,dti:h,dtiTotal:S,excluyeHipoteca:r,pctNecesidades:C,pctDeseos:x,semAhorro:E(y,a,o),semDTI:M(h,s,n),semNecesidades:M(C,i[0],i[0]+15),semDeseos:M(x,i[1],i[1]+10),semAhorroRegla:E(y,i[2],i[2]*.5),umbralAhorroVerde:a,umbralAhorroAmarillo:o,umbralDTIVerde:s,umbralDTIAmarillo:n,regla:i}}function Pe(e){return(e==null?void 0:e.modeloFondo)||(e!=null&&e.esFondoPension?"pension":"cuenta")}function Ue(e){const t=[...e.historicoSaldos||[]].sort((a,o)=>o.fecha.localeCompare(a.fecha));return t.length>0?t[0].saldo:e.saldoInicial||0}function Tt(e,t){const a=Ea(e,t);return a?a.saldo:t>=(e.fechaInicialSaldo||"")&&e.saldoInicial||0}function Ea(e,t){const a=e.fechaInicialSaldo||"";if(!a||t>=a){const o=[];return a&&o.push({fecha:a,saldo:e.saldoInicial||0,prioridad:-1}),(e.historicoSaldos||[]).forEach((s,n)=>{s.fecha>=a&&o.push({...s,prioridad:n})}),o.sort((s,n)=>n.fecha.localeCompare(s.fecha)||n.prioridad-s.prioridad),o.find(s=>s.fecha<=t)??null}else return[...e.historicoSaldos||[]].sort((s,n)=>n.fecha.localeCompare(s.fecha)).find(s=>s.fecha<=t)??null}function jo(e,t){let a="";for(const o of e){const s=Ea(o,t);s&&s.fecha>a&&(a=s.fecha)}return a}function Ln(e){const t=a=>!a.simulacion;return{loans:e.loans.filter(t).map(a=>({...a,amortizaciones:(a.amortizaciones||[]).filter(t)})),expenses:e.expenses.filter(t),nominas:e.nominas.filter(t),accounts:e.accounts.filter(t)}}function kn(e){const t=a=>!!a.simulacion;return e.loans.some(a=>t(a)||(a.amortizaciones||[]).some(t))||e.expenses.some(t)||e.nominas.some(t)||e.accounts.some(t)}function ta(e){var t,a;return((t=e.find(o=>o.esPorDefecto))==null?void 0:t._id)??((a=e[0])==null?void 0:a._id)??"default"}function On(e,t){if(t<=0)return[];const a=e<0?-1:1,o=Math.abs(e),s=Math.floor(o/t),n=o-s*t;return Array.from({length:t},(i,r)=>a*(s+(r<n?1:0)))}function Bn(e,t,a,o){if(a===0)return{ids:e,cts:t};const s=e.indexOf(o);if(s>=0){const n=[...t];return n[s]+=a,{ids:e,cts:n}}return{ids:[...e,o],cts:[...t,a]}}function ut(e,t,a){const o=Ae(e);if(!t||t.participantes.length===0)return[{personaId:a,importe:re(o)}];const s=t.participantes.map(d=>d.personaId);if(t.modo==="partesIguales"){const d=On(o,s.length);return s.map((p,v)=>({personaId:p,importe:re(d[v])}))}const n=t.participantes.map(d=>{const p=Math.max(0,d.valor??0);return t.modo==="porcentaje"?Math.round(o*p/100):Ae(p)}),i=n.reduce((d,p)=>d+p,0);if(Math.abs(i)>Math.abs(o)&&i!==0){const d=o/i,p=n.map(g=>Math.round(g*d)),v=p.reduce((g,b)=>g+b,0);return p.length>0&&(p[0]+=o-v),s.map((g,b)=>({personaId:g,importe:re(p[b])}))}const c=o-i,{ids:l,cts:u}=Bn(s,n,c,a);return l.map((d,p)=>({personaId:d,importe:re(u[p])}))}function Aa(e,t){return e.find(a=>a._id===t||t.startsWith(`${a._id}_`))}function Hn(e,t,a){const o=ta(a),s=new Map,n=i=>{let r=s.get(i);return r||(r={personaId:i,pago:0,consumo:0,ingresos:0},s.set(i,r)),r};for(const i of a)n(i._id);for(const i of e){const r=Math.abs(i.cuantia);if(r!==0){if(i.sourceType==="expense"&&i.tipo==="gasto"){const c=Aa(t.expenses,i.sourceId);for(const l of ut(r,c==null?void 0:c.repartoPago,o))n(l.personaId).pago+=l.importe;for(const l of ut(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).consumo+=l.importe}else if(i.sourceType==="loan"){const c=Aa(t.loans,i.sourceId);for(const l of ut(r,c==null?void 0:c.repartoPago,o))n(l.personaId).pago+=l.importe;for(const l of ut(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).consumo+=l.importe}else if(i.sourceType==="nomina"&&i.tipo==="ingreso"){const c=Aa(t.nominas,i.sourceId);for(const l of ut(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).ingresos+=l.importe}}}return[...s.values()]}function Pa(e,t,a){const o=s=>!s||s.participantes.length===0?[a]:s.participantes.map(n=>n.personaId);return new Set([...o(e),...o(t)])}const Ye=[[0,19],[12450,24],[20200,30],[35200,37],[6e4,45],[3e5,47]];function _e(e,t){const a=[...t].sort((n,i)=>n[0]-i[0]);let o=0,s=e;for(let n=a.length-1;n>=0;n--){const[i,r]=a[n];s<=i||(o+=(s-i)*(r/100),s=i)}return o}function Ro(e,t){const a=Math.max(0,e-(t||0)),o=e*.0635,s=Math.min(2e3,a),n=Math.max(0,a-o-s),i=n<=15876?7302:n<=21622?Math.max(0,7302-1.75*(n-15876)):0;return{baseIRPF:a,cotizSS:o,gastosArt19:s,RNT:n,reducArt20:i,baseImponible:Math.max(0,n-i)}}function We(e,t){return Ro(e,t).baseImponible}function No(e,t){return _e(e,t)/12}const zt=[[0,19],[6e3,21],[5e4,23],[2e5,27],[3e5,28]];function qa(e,t){if(!e||e<=0)return 0;const a=t||zt;let o=0,s=e;for(let n=0;n<a.length;n++){const[i,r]=a[n],c=n<a.length-1?a[n+1][0]:1/0,l=Math.min(s,c-i);if(!(l<=0)&&(o+=l*(r/100),s-=l,s<=0))break}return o}function aa(e,t){if(Pe(e)!=="inversion")return null;const a=Ue(e),o=(e.aportaciones||[]).reduce((i,r)=>i+r.cantidad,0)||e.saldoInicial||0,s=Math.max(0,a-o),n=qa(s,t);return{saldo:a,costBase:o,plusvalia:s,impuesto:n,neto:a-n}}function Fa(e,t=new Date){var p;if(Pe(e)!=="pension")return null;const a=e.bloqueoMeses||120,o=Ue(e),s=ne(new Date(t.getFullYear(),t.getMonth()-a,t.getDate())),n=[...e.aportaciones||[]].sort((v,g)=>v.fecha.localeCompare(g.fecha));let i=0;const r=n.reduce((v,g)=>v+g.cantidad,0);for(const v of n)v.fecha<=s&&(i+=v.cantidad);const c=Math.max(0,o-r),l=r>0?i/r:0,u=Math.min(o,i+c*l),d=Math.max(0,o-u);return{saldo:o,disponible:u,bloqueado:d,costBase:r,beneficio:c,numAportaciones:n.length,proxDesbloqueo:((p=n.find(v=>v.fecha>s))==null?void 0:p.fecha)||null}}function Lo(e,t,a){const o=a!==void 0?a:e.impuestoRetirada;if(Pe(e)!=="pension"||!o)return 0;const s=Ue(e);if(s<=0)return 0;const n=(e.aportaciones||[]).reduce((l,u)=>l+u.cantidad,0),i=Math.max(0,s-n);if(i<=0)return 0;const r=i/s;return+(t*r*o/100).toFixed(2)}function _a(e,t,a){var c;const o=e.grupoNomina;if(!o)return e.impuestoRetirada||0;const n=(t||[]).filter(l=>(l.grupoNomina||"")===o&&l.activo!==!1).reduce((l,u)=>l+(u.bruto||0)*(u.nPagas||12),0),i=[...a||[]].sort((l,u)=>l[0]-u[0]);let r=((c=i[0])==null?void 0:c[1])||19;for(const[l,u]of i)if(n>=l)r=u;else break;return r}const Gn=Object.freeze(Object.defineProperty({__proto__:null,TRAMOS_AHORRO_DEFAULT:zt,TRAMOS_IRPF_DEFAULT:Ye,agregarPorPersona:Hn,ajustarFechaPago:Eo,ajustarPrecioReal:Rn,arranqueMensual:dt,calcBaseImponibleTrabajo:We,calcFactorInflacion:Ve,calcFondoInversion:aa,calcFondosPension:Fa,calcGananciasCapital:qa,calcIRPF:_e,calcImpuestoPension:Lo,calcInflacionMediaAnual:To,calcSaludFinanciera:Nn,calcTAE:qo,calcTipoMarginalPension:_a,calcTipoRealFisher:zo,calcularReparto:ut,clampedDate:Mo,cuotaMensual:tt,desgloseBaseTrabajo:Ro,diasEntre:_t,entradaSaldo:Ea,etiquetaPeriodicidad:Ao,fechaUltimoSaldoConocido:jo,finDeSemana:Dt,formatEUR:T,formatLocalDate:ne,formatPct:Po,fromCents:re,haySimulaciones:kn,idPersonaPorDefecto:ta,labelDiaPago:Ma,lastDayOfMonth:Sa,modeloFondoDe:Pe,parseLocalDate:Q,personasImplicadas:Pa,resolverDiaEfectivo:Zt,resumenPrestamo:ye,resumenPrestamoConAhorro:Do,retencionMensual:No,roundMoney:ee,saldoEnFecha:Tt,saldoRealCuenta:Ue,sinSimulaciones:Ln,sumarDias:Ge,tablaAmortizacion:Fo,toCents:Ae,todayISO:se,vigenteEnRango:ea},Symbol.toStringTag,{value:"Module"}));function jt(e,t,a=null){const o=[],s=Q(t.start),n=Q(t.end);for(const i of e){if(!i.activo||a&&a.length>0&&!a.includes(i.cuenta||"default"))continue;const r=Q(i.fechaInicio||t.start),c=i.fechaFin?Q(i.fechaFin):n,l=i.cuantia,u=d=>o.push({fecha:d,concepto:i.concepto,cuantia:l,tipo:i.tipo,tags:i.tags||[],cuenta:i.cuenta||"default",sourceId:i._id,sourceType:"expense"});if(i.tipoFrecuencia==="extraordinario")r>=s&&r<=n&&r<=c&&u(i.fechaInicio);else if(i.tipoFrecuencia==="mensual"){const d=Math.max(1,i.frecuencia||1);let{year:p,month:v}=dt(r,s,d);const g=Math.ceil(240/d)+2;for(let b=0;b<g;b++){const y=Zt(p,v,i.diaPago||"")||(()=>{const h=r.getDate(),S=new Date(p,v+1,0).getDate();return ne(new Date(p,v,Math.min(h,S)))})(),f=Q(y);if(f>n||f>c)break;f>=s&&f>=r&&u(y),v+=d,v>=12&&(p+=Math.floor(v/12),v=v%12)}}else if(i.tipoFrecuencia==="diaria"){const d=Math.max(1,i.frecuencia||1)*864e5;let p=new Date(Math.max(r.getTime(),s.getTime()));if(r<s){const v=Math.ceil((s.getTime()-r.getTime())/d);p=new Date(r.getTime()+v*d)}for(;p<=n&&p<=c;)u(ne(p)),p=new Date(p.getTime()+d)}}return o}function Da(e,t,a=null){const o=[];for(const s of e){if(!s.activo||a&&a.length>0&&!a.includes(s.cuenta||"default"))continue;const{tabla:n}=ye(s);for(const i of n)i.fecha>=t.start&&i.fecha<=t.end&&(i.esAmortizacion?o.push({fecha:i.fecha,concepto:`Amort. ${s.nombre}`,cuantia:-(i.amortizacion+i.comisionAmort),tipo:"gasto",tags:["amortizacion",...s.tags||[]],cuenta:s.cuenta||"default",sourceId:s._id,sourceType:"loan-amort",simulacion:i.simulacion||!1}):o.push({fecha:i.fecha,concepto:`Cuota ${s.nombre}`,cuantia:-i.cuota,tipo:"gasto",tags:["prestamo",...s.tags||[]],cuenta:s.cuenta||"default",sourceId:s._id,sourceType:"loan",simulacion:s.simulacion||!1}))}return o}function ko(e,t,a=null,o={accounts:[]}){const s=[],n=Q(t.start),i=Q(t.end),r=o.accounts||[],c=o.nominas||[],l=o.resolverTramosIRPF||(()=>Ye),u=o.resolverTramosGanancias||(()=>zt),d=p=>{var v;return((v=r.find(g=>g._id===p))==null?void 0:v.nombre)??p};for(const p of e){if(!p.activo||p.tipo!=="transferencia"||a&&a.length>0&&!(a.includes(p.cuenta||"default")||a.includes(p.cuentaDestino||"default")))continue;const v=Q(p.fechaInicio||t.start),g=p.fechaFin?Q(p.fechaFin):i,b=y=>{const f=r.find(_=>_._id===(p.cuenta||"default")),h=r.find(_=>_._id===(p.cuentaDestino||"default")),S=Pe(f),C=Pe(h),x=S==="inversion"&&C==="inversion"||S==="pension"&&C==="pension",E=["transferencia",...x?["traspaso"]:[],...p.tags||[]],M=x?"traspaso-out":"transfer-out",I=x?"traspaso-in":"transfer-in",q=!a||a.length===0||a.includes(p.cuenta||"default"),j=!a||a.length===0||a.includes(p.cuentaDestino||"default");if(q&&s.push({fecha:y,concepto:`Transf. → ${d(p.cuentaDestino||"default")}: ${p.concepto}`,cuantia:p.cuantia,tipo:"gasto",tags:E,cuenta:p.cuenta||"default",sourceId:p._id,sourceType:M}),j&&s.push({fecha:y,concepto:`Transf. ← ${d(p.cuenta||"default")}: ${p.concepto}`,cuantia:p.cuantia,tipo:"ingreso",tags:E,cuenta:p.cuentaDestino||"default",sourceId:p._id,sourceType:I}),q&&!x&&f){if(S==="inversion"){const _=parseInt(y.slice(0,4)),w=aa(f,u(_));if(w&&w.saldo>0&&w.plusvalia>0){const $=Math.min(1,p.cuantia/w.saldo),A=w.plusvalia*$*.19;A>.01&&s.push({fecha:y,concepto:`Retención IRPF reembolso ${f.nombre} (19% s/plusvalía)`,cuantia:A,tipo:"gasto",tags:["impuesto","capital-mobiliario","retencion"],cuenta:p.cuenta||"default",sourceId:p._id,sourceType:"investment-tax"})}}else if(S==="pension"){const _=l(parseInt(y.slice(0,4))),w=_a(f,c,_),$=Lo(f,p.cuantia,w||void 0);if($>0){const P=f.grupoNomina?`IRPF rescate ${f.nombre} (tipo marginal grupo "${f.grupoNomina}": ${w}%)`:`Retención rescate ${f.nombre} (${f.impuestoRetirada}% s/beneficio)`;s.push({fecha:y,concepto:P,cuantia:$,tipo:"gasto",tags:["impuesto","rendimientos-trabajo","pension"],cuenta:p.cuenta||"default",sourceId:p._id,sourceType:"pension-tax"})}}}};if(p.tipoFrecuencia==="extraordinario")v>=n&&v<=i&&v<=g&&b(p.fechaInicio);else if(p.tipoFrecuencia==="mensual"){const y=Math.max(1,p.frecuencia||1);let{year:f,month:h}=dt(v,n,y);const S=Math.ceil(240/y)+2;for(let C=0;C<S;C++){const x=Zt(f,h,p.diaPago||"")||(()=>{const M=v.getDate(),I=new Date(f,h+1,0).getDate();return ne(new Date(f,h,Math.min(M,I)))})(),E=Q(x);if(E>i||E>g)break;E>=n&&E>=v&&b(x),h+=y,h>=12&&(f+=Math.floor(h/12),h=h%12)}}else if(p.tipoFrecuencia==="diaria"){const y=Math.max(1,p.frecuencia||1)*864e5;let f=new Date(Math.max(v.getTime(),n.getTime()));if(v<n){const h=Math.ceil((n.getTime()-v.getTime())/y);f=new Date(v.getTime()+h*y)}for(;f<=i&&f<=g;)b(ne(f)),f=new Date(f.getTime()+y)}}return s}function Oo(e,t,a=null){const o=[],s=Q(t.start),n=Q(t.end);for(const i of e){const r=Pe(i);if(r==="cuenta"||!i.activo)continue;const c=i.planAportaciones||[];for(const l of c){if(!l.importe||l.importe<=0)continue;const u=Q(l.fechaInicio||t.start),d=l.fechaFin?Q(l.fechaFin):n,p=l.cuentaOrigen||"default",v=!a||!a.length||a.includes(p),g=!a||!a.length||a.includes(i._id),b=r==="pension"?"pension":"capital-mobiliario",y=x=>{v&&o.push({fecha:x,concepto:`Aportación → ${i.nombre}`,cuantia:l.importe,tipo:"gasto",tags:["aportacion","transferencia",b],cuenta:p,sourceId:l._id,sourceType:"aportacion-out"}),g&&o.push({fecha:x,concepto:`Aportación ${i.nombre} (${l.periodicidad||"mensual"})`,cuantia:l.importe,tipo:"ingreso",tags:["aportacion","transferencia",b],cuenta:i._id,sourceId:l._id,sourceType:"aportacion-in"})},f={mensual:1,trimestral:3,semestral:6,anual:12}[l.periodicidad||"mensual"]||1;let{year:h,month:S}=dt(u,s,f);const C=Math.ceil(240/f)+2;for(let x=0;x<C;x++){const E=new Date(h,S+1,0).getDate(),M=ne(new Date(h,S,Math.min(u.getDate(),E))),I=Q(M);if(I>n||I>d)break;I>=s&&I>=u&&y(M),S+=f,S>=12&&(h+=Math.floor(S/12),S=S%12)}}}return o}function Bo(e,t,a=null,o=[]){const s=[];for(const n of e){if(!n.activo||!n.interes||n.interes<=0||a&&a.length>0&&!a.includes(n._id))continue;const i=Q(t.start),r=Q(t.end),c=n.periodoCobro||"mensual",l=c==="mensual",u=l?null:{diario:864e5,semanal:7*864e5}[c]||864e5,d=l?1/12:u/(365.25*864e5);let p=Tt(n,t.start);const v=o.filter(y=>y.cuenta===n._id).map(y=>({fecha:y.fecha,delta:y.tipo==="ingreso"?Math.abs(y.cuantia):-Math.abs(y.cuantia)})).sort((y,f)=>y.fecha.localeCompare(f.fecha));let g=0,b=new Date(i);for(;b<=r;){const y=l?new Date(b.getFullYear(),b.getMonth()+1,b.getDate()):new Date(b.getTime()+u),f=new Date(Math.min(y.getTime(),r.getTime()+1)),h=ne(f);let S=0;for(;g<v.length&&v[g].fecha<h;)S+=v[g].delta,g++;const C=p,x=p+S,E=Math.max(0,(C+x)/2);p=x;const M=l?d:(f.getTime()-b.getTime())/(365.25*864e5),I=E*(Math.pow(1+n.interes/100,M)-1);I>.001&&s.push({fecha:ne(b),concepto:`Interés ${n.nombre}`,cuantia:I,tipo:"ingreso",tags:["interes","cuenta"],cuenta:n._id,sourceId:n._id,sourceType:"account-interest"}),b=y}}return s}function Ho(e,t,a,o=null){const s=[],n=t||Ye;for(const i of e){if(!i.activo||i.tipo!=="ingreso"||!i.sujetoIRPF)continue;const r=i.cuantia*(i.tipoFrecuencia==="mensual"?12:1),c=No(r,n),l={...i,_id:i._id+"_irpf",concepto:`IRPF salario ${i.concepto}`,tipo:"gasto",cuantia:c,tags:["irpf","fiscal"]};s.push(...jt([l],a,o))}return s}const Vn=[5,11,2,8],Un={transporte:"Transporte",restaurante:"Restaurante",otros:"Beneficio"};function Ta(e,t,a=null,o=[],s=()=>Ye){const n=[],i=Q(t.start),r=Q(t.end),c=o.length>0,l={};for(const p of e){const v=p.grupoNomina||"";l[v]||(l[v]=[]),l[v].push(p)}for(const p of Object.keys(l))l[p].sort((v,g)=>(g.bruto||0)-(v.bruto||0));function u(p,v){if(!c||!p.mesActualizacionIPC)return p.bruto||0;const g=p.fechaInicio||t.start,b=Q(g),y=Q(v);let f=0;for(let S=b.getFullYear();S<=y.getFullYear();S++){const C=new Date(S,p.mesActualizacionIPC-1,1);C>b&&C<=y&&f++}if(f===0)return p.bruto||0;const h=ne(new Date(b.getFullYear()+f,0,1));return(p.bruto||0)*Ve(o,g,h)}function d(p,v){const g=u(p,v),b=(p.retribucionFlexible||[]).reduce((_,w)=>_+(w.importe||0)*12,0),y=Math.max(0,g-b);if(p.irpfModo==="manual")return y*((p.irpfPct||0)/100);const f=s(parseInt(v.slice(0,4))),h=p.grupoNomina||"";if(!h)return _e(We(g,b),f);const S=l[h].filter(_=>_.activo),C=S.reduce((_,w)=>_+u(w,v),0),x=S.reduce((_,w)=>_+(w.retribucionFlexible||[]).reduce(($,P)=>$+(P.importe||0)*12,0),0),E=Math.max(0,C-x),M=We(C,x),I=Math.max(0,g-b),q=E>0?M*(I/E):0,j=S.filter(_=>_._id!==p._id&&(_.bruto||0)>(p.bruto||0)).reduce((_,w)=>{const $=(w.retribucionFlexible||[]).reduce((A,F)=>A+(F.importe||0)*12,0),P=Math.max(0,u(w,v)-$);return _+(E>0?M*(P/E):0)},0);return _e(j+q,f)-_e(j,f)}for(const p of e){if(!p.activo)continue;const v=p.cuenta||"default";if(a&&a.length>0&&!a.includes(v))continue;const g=Math.max(1,p.nPagas||12),b=Q(p.fechaInicio||t.start),y=p.fechaFin?Q(p.fechaFin):r,f=h=>{const S=u(p,h),C=d(p,h),x=(p.retribucionFlexible||[]).reduce(($,P)=>$+(P.importe||0)*12,0),E=Math.max(0,S-x),M=(p.ssPct??6.35)/100,I=E*M,q=E/g,j=C/g,_=I/g,w=p.representacion==="simplificado"?q-_-j:q;n.push({fecha:h,concepto:p.nombre,cuantia:w,tipo:"ingreso",cuenta:v,tags:p.tags||[],sourceId:p._id,sourceType:"nomina"}),p.representacion==="detallado"&&(_>0&&n.push({fecha:h,concepto:`SS ${p.nombre}`,cuantia:_,tipo:"gasto",cuenta:v,tags:["seguridad-social","fiscal"],sourceId:p._id+"_ss",sourceType:"nomina"}),j>0&&n.push({fecha:h,concepto:`IRPF ${p.nombre}`,cuantia:j,tipo:"gasto",cuenta:v,tags:["irpf","fiscal"],sourceId:p._id+"_irpf",sourceType:"nomina"}));for(const $ of p.retribucionFlexible||[])!$.cuenta||!($.importe>0)||a&&a.length>0&&!a.includes($.cuenta)||n.push({fecha:h,concepto:`${p.nombre} — ${Un[$.tipo]||$.tipo}`,cuantia:$.importe,tipo:"ingreso",cuenta:$.cuenta,tags:["retribucion-flexible",$.tipo],sourceId:`${p._id}_flex_${$._id||$.tipo}`,sourceType:"nomina"})};if(g<=12){const h=g===12?1:Math.round(12/g),S=b.getDate();let{year:C,month:x}=dt(b,i,h);for(let E=0;E<300;E++){const M=new Date(C,x+1,0).getDate(),I=new Date(C,x,Math.min(S,M));if(I>r||I>y)break;I>=i&&I>=b&&f(ne(I)),x+=h,x>=12&&(C+=Math.floor(x/12),x=x%12)}}else{const h=g-12,S=b.getDate();let{year:C,month:x}=dt(b,i,1);for(let I=0;I<300;I++){const q=new Date(C,x+1,0).getDate(),j=new Date(C,x,Math.min(S,q));if(j>r||j>y)break;j>=i&&j>=b&&f(ne(j)),x++,x>=12&&(C++,x=0)}const E=Math.max(b.getFullYear(),i.getFullYear()),M=Math.min((p.fechaFin?y:r).getFullYear(),r.getFullYear());for(let I=E;I<=M;I++)for(const q of Vn.slice(0,h)){const j=new Date(I,q,15);j>=i&&j<=r&&j>=b&&j<=y&&f(ne(j))}}}return n}function Go(e,t,a,o=null,s="default"){const n=[];if(!t||t.length===0)return n;const i=Q(a.start),r=Q(a.end),c=se(),l=e.filter(d=>d.activo&&d.tipo==="gasto"&&d.tipoFrecuencia==="mensual");let u=new Date(i.getFullYear(),i.getMonth(),1);for(;u<=r;){const d=u.getFullYear(),p=u.getMonth(),v=d+"-"+String(p+1).padStart(2,"0"),g=v+"-01",b=ne(new Date(d,p+1,0)),y=ne(new Date(d,p,15));let f=0;for(const h of l){if(o&&o.length>0&&!o.includes(h.cuenta||"default")||h.fechaInicio&&h.fechaInicio>b||h.fechaFin&&h.fechaFin<g)continue;const S=h.fechaInicio||c,C=Ve(t,S,y);if(C<=1)continue;const x=Math.max(1,h.frecuencia||1);f+=h.cuantia*(C-1)/x}f>.01&&n.push({fecha:y,concepto:"Incremento coste de vida",cuantia:f,tipo:"gasto",tags:["inflacion"],cuenta:s,sourceId:"inflacion_vida_"+v,sourceType:"inflacion"}),u=new Date(d,p+1,1)}return n}function Vo(e,t,a,o="default"){const s=[];if(!t||t.length===0||e<=0)return s;const n=Q(a.start),i=Q(a.end),r=[...t].sort((l,u)=>l.year-u.year);let c=new Date(n.getFullYear(),n.getMonth(),1);for(;c<=i;){const l=c.getFullYear(),u=c.getMonth(),d=l+"-"+String(u+1).padStart(2,"0"),p=ne(new Date(l,u,15)),v=r.filter(h=>h.year<=l),g=v.length>0?v[v.length-1]:r[0],b=g?g.tasa/100:0,y=Math.pow(1+b,1/12)-1,f=e*y;f>.01&&s.push({fecha:p,concepto:"Pérdida ahorro por inflación",cuantia:f,tipo:"gasto",tags:["inflacion"],cuenta:o,sourceId:"inflacion_ahorro_"+d,sourceType:"inflacion"}),c=new Date(l,u+1,1)}return s}function Uo(e,t){const a=t.fechaReferencia||t.dashboardStart,o=a<t.dashboardStart?t.dashboardStart:a>t.dashboardEnd?t.dashboardEnd:a,s=e.reduce((i,r)=>i+Tt(r,o),0),n=jo(e,o);return{fecha:n&&n<o?n:o,saldo:s,pedida:o}}function Yo(e,t,a){const{fecha:o,saldo:s}=Uo(t,a),n=e.filter(u=>u.fecha<o),i=e.filter(u=>u.fecha>=o),r=[];let c=s;for(const u of[...n].reverse()){const d=u.tipo==="ingreso"?Math.abs(u.cuantia):-Math.abs(u.cuantia);r.unshift({...u,delta:d,saldoAcum:c}),c-=d}const l=[];c=s;for(const u of i){const d=u.tipo==="ingreso"?Math.abs(u.cuantia):-Math.abs(u.cuantia);c+=d,l.push({...u,delta:d,saldoAcum:c})}return[...r,...l]}function Yn(e,t,a,o=null){const s=t.filter(n=>n.activo&&(!o||o.length===0||o.includes(n._id)));return Yo([...e].sort((n,i)=>n.fecha.localeCompare(i.fecha)),s,a)}function Wo(e){const{loans:t,expenses:a,accounts:o,config:s}=e,n=e.filtroAccounts??null,i=e.nominas??[],r=e.inflacionPeriodos??[],c=o.filter(y=>y.activo&&(!n||n.length===0||n.includes(y._id))),l=Uo(c,s),u={start:l.fecha<s.dashboardStart?l.fecha:s.dashboardStart,end:s.dashboardEnd},d=a.filter(y=>y.tipo!=="transferencia"),p=a.filter(y=>y.tipo==="transferencia"),v={accounts:o,nominas:i,resolverTramosIRPF:e.resolverTramosIRPF,resolverTramosGanancias:e.resolverTramosGanancias};let g=[];g=g.concat(jt(d,u,n)),g=g.concat(Da(t,u,n)),g=g.concat(ko(p,u,n,v)),g=g.concat(Oo(o,u,n));const b=Bo(o,u,n,g);if(g=g.concat(b),g=g.concat(Ho(a,s.tramos_irpf,u,n)),g=g.concat(Ta(i,u,n,r,e.resolverTramosIRPF)),s.usarInflacion&&r.length>0){const y=(o.find(S=>S.activo&&S.esCuentaPrincipal)||o.find(S=>S.activo)||{_id:"default"})._id;g=g.concat(Go(d,r,u,n,y));const h=o.filter(S=>S.activo&&(!n||n.length===0||n.includes(S._id))).reduce((S,C)=>S+Tt(C,s.dashboardStart),0);g=g.concat(Vo(h,r,u,y))}return g.sort((y,f)=>y.fecha.localeCompare(f.fecha)),Yo(g,c,s).filter(y=>y.fecha>=s.dashboardStart)}function Wn(e,t,a=null){const o=se(),n=t.filter(r=>r.activo&&(!a||a.length===0||a.includes(r._id))).reduce((r,c)=>r+Ue(c),0),i=e.filter(r=>r.fecha<=o);return i.length===0?n:i[i.length-1].saldoAcum}function Ko(e,t){const a=new Map;for(const o of e)if(o.tipo===t&&!(o.sourceType==="transfer-out"||o.sourceType==="transfer-in"||o.sourceType==="loan-amort"))for(const s of o.tags||["sin_tag"])a.set(s,(a.get(s)||0)+Math.abs(o.cuantia));return a}function Kn(e,t){const a=[];let o=!1;for(let s=0;s<e.length;s++){const n=e[s],i=n.saldoAcum;i<0&&(s===0||e[s-1].saldoAcum>=0)&&a.push({tipo:"saldo_negativo",fecha:n.fecha,saldo:i,mensaje:`Saldo negativo (${T(i)}) a partir del ${n.fecha}`}),t>0&&(i<t&&!o?(o=!0,a.push({tipo:"bajo_colchon",fecha:n.fecha,saldo:i,mensaje:`Saldo por debajo del colchón (${T(i)} < ${T(t)}) desde ${n.fecha}`})):i>=t&&o&&(o=!1,a.push({tipo:"recuperacion_colchon",fecha:n.fecha,saldo:i,mensaje:`Recuperación del colchón el ${n.fecha} (${T(i)})`})))}return a}function Jn(e,t){const a=e.filter(i=>i.tipo==="gasto"&&i.sourceType!=="loan-amort").reduce((i,r)=>i+Math.abs(r.cuantia),0),o=Q(t.dashboardStart),s=Q(t.dashboardEnd),n=Math.max(1,(s.getTime()-o.getTime())/(30.44*864e5));return a/n}function Qn(e,t,a=se()){const o=new Set,s=t.map(r=>{const c=r.fechaInicialSaldo||"",l={};c&&c<=a&&(l[c]=r.saldoInicial||0);for(const u of r.historicoSaldos||[])u.fecha<=a&&(!c||u.fecha>=c)&&(l[u.fecha]=u.saldo);return Object.keys(l).forEach(u=>o.add(u)),l}),n={};for(const r of[...o].sort()){let c=0;for(let l=0;l<t.length;l++){const u=Object.entries(s[l]).filter(([d])=>d<=r);u.length>0?(u.sort(([d],[p])=>p.localeCompare(d)),c+=u[0][1]):c+=t[l].saldoInicial||0}n[r]=c}const i=[];for(const[r,c]of Object.entries(n).sort(([l],[u])=>l.localeCompare(u))){const l=e.filter(v=>v.fecha<=r),u=l.length>0?l[l.length-1].saldoAcum:null;if(u===null)continue;const d=c-u,p=u!==0?d/Math.abs(u)*100:0;i.push({cuenta:"Total",fecha:r,estimado:u,real:c,desv:d,pct:p})}return i}const Xn=Object.freeze(Object.defineProperty({__proto__:null,calcDesviacion:Qn,detectarPuntosCriticos:Kn,mediaMensualGastos:Jn},Symbol.toStringTag,{value:"Module"}));function Rt(e,t=new Date){const a=ne(t),o=new Date(t);o.setMonth(o.getMonth()+1);const s=ne(o),n=e.filter(r=>r.basico&&r.activo&&r.tipo==="gasto");return jt(n,{start:a,end:s}).reduce((r,c)=>r+Math.abs(c.cuantia),0)}function Zn(e){return(e||[]).filter(t=>t.basico&&t.activo&&!t.simulacion).reduce((t,a)=>t+tt(a.capital,a.tin,a.meses),0)}function ei(e,t){return ye(e).tabla.filter(a=>!a.esAmortizacion&&a.fecha>=t).length}function Jo(e,t,a){return(e||[]).filter(o=>o.basico&&o.activo&&!o.simulacion).reduce((o,s)=>o+tt(s.capital,s.tin,s.meses)*Math.min(t,ei(s,a)),0)}function Qo(e,t,a,o=new Date){if(t.colchonTipo==="fijo"&&(t.colchonFijo||0)>0)return t.colchonFijo;const s=Rt(e,o),n=t.colchonMeses||6;return s*n+Jo(a,n,ne(o))}function ti(e,t,a,o,s){const i=[...t.colchonPuntos||[]].sort((l,u)=>l.fecha.localeCompare(u.fecha)).filter(l=>l.fecha<=o).pop();if(!i)return Qo(e,t,a,s);if(i.tipo==="fijo")return i.importe||0;const r=Rt(e,s),c=i.meses||6;return r*c+Jo(a,c,o)}function za(e,t,a,o,s,n=!1,i){const r=[...e.puntos||[]].sort((u,d)=>u.fecha.localeCompare(d.fecha)),c=r.filter(u=>u.fecha<=s).pop()||(n?r[0]:null);return c?c.tipo==="fijo"?c.importe||0:(Rt(t,i)+Zn(o))*(c.meses||1):0}function ai(e){return typeof e.delta=="number"?e.delta:e.tipo==="ingreso"?Math.abs(e.cuantia):-Math.abs(e.cuantia)}function oi(e,t){const a={};for(const o of t)a[o._id]=Ue(o);return e.map(o=>(o.cuenta&&a[o.cuenta]!==void 0&&(a[o.cuenta]+=ai(o)),{fecha:o.fecha,saldos:{...a}}))}function si(e,t,a,o,s,n,i){const r=[];for(const c of(e||[]).filter(l=>l.activo!==!1)){let l=!1;for(let u=0;u<t.length;u++){const d=t[u],p=za(c,o,s,n,d.fecha,!1,i);if(p<=0){l=!1;continue}const v=!c.cuentas||c.cuentas.length===0?d.saldoAcum:c.cuentas.reduce((g,b)=>{var y,f;return g+(((f=(y=a[u])==null?void 0:y.saldos)==null?void 0:f[b])||0)},0);v<p&&!l?(l=!0,r.push({tipo:"bajo_margen",fecha:d.fecha,saldo:v,target:p,nombre:c.nombre,mensaje:`⚠ ${c.nombre}: ${T(v)} < ${T(p)} desde ${d.fecha}`})):v>=p&&l&&(l=!1,r.push({tipo:"recuperacion_margen",fecha:d.fecha,saldo:v,target:p,nombre:c.nombre,mensaje:`✓ ${c.nombre}: recuperado el ${d.fecha}`}))}}return r}const ni=Object.freeze(Object.defineProperty({__proto__:null,calcColchon:Qo,calcColchonEnFecha:ti,calcGastoBasicoMensual:Rt,calcMargenEnFecha:za,detectarCrucesMargenes:si,saldosPorCuentaEnExtracto:oi},Symbol.toStringTag,{value:"Module"}));function ii(e){if(!e||e.showColchon===!1)return null;const t=e.colchonPuntos??[];return t.length>0?{nombre:"Colchón",puntos:[...t]}:e.colchonTipo==="fijo"&&(e.colchonFijo||0)>0?{nombre:"Colchón",puntos:[{fecha:"1970-01-01",tipo:"fijo",importe:e.colchonFijo}]}:{nombre:"Colchón",puntos:[{fecha:"1970-01-01",tipo:"meses",meses:e.colchonMeses||6}]}}function Xo(e,t){return _t(Q(e),Q(t))}const ri=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];function Zo(e,t){const[a,o,s]=e.split("-").map(Number),n=e.slice(0,4)===t.slice(0,4);return`${s} de ${ri[o-1]}${n?"":` de ${a}`}`}function es(e){return e<=0?"hoy":e===1?"mañana":e<7?`en ${e} días`:e<14?"en una semana":e<31?`en ${Math.round(e/7)} semanas`:e<45?"en un mes":`en ${Math.round(e/30)} meses`}function ci(e,t={}){const{hoy:a=se(),horizonteCritico:o=365,horizonteAviso:s=120,maximo:n=4,incertidumbre:i}=t,r=[];for(const d of e.puntosCriticos??[])d.tipo==="saldo_negativo"?r.push({id:"saldo-negativo",gravedad:"critico",fecha:d.fecha,distancia:Math.abs(d.saldo),titulo:p=>p?"Podrías quedarte en números rojos":"Te quedas en números rojos",detalle:p=>`El ${p} el saldo proyectado baja a ${T(d.saldo)}.`}):d.tipo==="bajo_colchon"&&r.push({id:"bajo-colchon",gravedad:"aviso",fecha:d.fecha,distancia:Math.abs(d.saldo),titulo:p=>p?"Podrías bajar de tu colchón":"Bajas de tu colchón",detalle:p=>`El ${p} el saldo queda en ${T(d.saldo)}, por debajo del colchón.`});for(const d of e.crucesMargenes??[])d.tipo==="bajo_margen"&&r.push({id:`margen:${d.nombre}`,gravedad:"aviso",fecha:d.fecha,distancia:Math.max(0,d.target-d.saldo),titulo:p=>p?`Podrías bajar de «${d.nombre}»`:`Bajas de «${d.nombre}»`,detalle:p=>`El ${p} tendrías ${T(d.saldo)}, y el margen pide ${T(d.target)}.`});const c=new Map;for(const d of r){const p=c.get(d.id);(!p||d.fecha<p.fecha)&&c.set(d.id,d)}const l=[];for(const d of c.values()){const p=Xo(a,d.fecha);if(p<0||p>(d.gravedad==="critico"?o:s))continue;const v=i?i(p):0,g=v>0&&d.distancia<v;l.push({id:d.id,gravedad:d.gravedad,fecha:d.fecha,dias:p,plazo:es(p),titulo:d.titulo(g),detalle:d.detalle(Zo(d.fecha,a)),incierto:g})}const u={critico:0,aviso:1};return l.sort((d,p)=>d.fecha.localeCompare(p.fecha)||u[d.gravedad]-u[p.gravedad]),l.slice(0,n)}const li=Object.freeze(Object.defineProperty({__proto__:null,colchonComoMargen:ii,construirAvisos:ci,describirPlazo:es,diasEntreISO:Xo,fechaEnPalabras:Zo},Symbol.toStringTag,{value:"Module"})),di=30.44*864e5;function ts(e){const t=e.getFullYear(),a=e.getMonth();return{desde:ne(new Date(t,a,1)),hasta:ne(new Date(t,a,Sa(t,a)))}}function as(e){const[t,a]=e.split("-").map(Number);return ts(new Date(t,a-1,1))}function ui(e,t){return Math.max(1,(Q(t).getTime()-Q(e).getTime())/di)}const pi=e=>e.filter(t=>t.sourceType!=="transfer-out"&&t.sourceType!=="transfer-in"),Ke=e=>e.reduce((t,a)=>t+Math.abs(a.cuantia),0);function mi(e,t){const a=new Map(t.map(n=>[n._id,n.clasificacion]));let o=0,s=0;for(const n of e){if(n.tipo!=="gasto"||n.sourceType!=="expense")continue;const i=a.get(n.sourceId??"");i!==null&&(i==="deseo"?s+=Math.abs(n.cuantia):o+=Math.abs(n.cuantia))}return{basicos:o,deseo:s}}function fi(e,t){const a=t.entreMeses&&t.entreMeses>0?t.entreMeses:1,o=p=>p.sourceType==="loan"&&p.tipo==="gasto",s=t.loanIdsIniciados,n=Ke(e.filter(p=>p.tipo==="ingreso")),i=Ke(e.filter(p=>o(p)&&(!s||s.has(p.sourceId??"")))),r=Ke(e.filter(p=>o(p)&&t.hipotecaIds.has(p.sourceId??""))),c=Ke(e.filter(p=>p.sourceType==="loan-amort")),l=Ke(e.filter(p=>p.sourceType==="account-interest")),{basicos:u,deseo:d}=mi(e,t.expenses);return{ingresos:n/a,cuotas:i/a,cuotasHipoteca:r/a,amortizaciones:c/a,gastosBasicos:u/a,gastosDeseo:d/a,gastosTotales:(i+u+d)/a,intereses:l/a}}function os(e,t){return e.reduce((a,o)=>{const s=ye(o).tabla.filter(n=>!n.esAmortizacion&&n.fecha<=t);return a+(s.length>0?s[s.length-1].capitalPendiente:o.capital||0)},0)}function gi(e,t,a,o){const s=e.filter(l=>l.activo&&!l.simulacion&&(l.fechaInicio||"")<=a),n=s.reduce((l,u)=>{if((u.amortizaciones||[]).filter(g=>g.fecha>=t&&g.fecha<=a).length===0)return l;const p=ye(u).totalIntereses,v=ye({...u,amortizaciones:(u.amortizaciones||[]).filter(g=>g.fecha<t||g.fecha>a)}).totalIntereses;return l+Math.max(0,v-p)},0),i=s.filter(l=>l.mostrarFechaFinEnDashboard!==!1).map(l=>({loan:l,fechaFin:ye(l).fechaFin})).filter(l=>!!l.fechaFin&&l.fechaFin>=t&&l.fechaFin<=a),r=s.map(l=>ye(l).tabla),c=l=>{const{desde:u,hasta:d}=as(l);return r.reduce((p,v)=>{const g=v.find(b=>!b.esAmortizacion&&b.fecha>=u&&b.fecha<=d);return p+(g?g.cuota:0)},0)};return{deudaInicio:os(s,t),deudaFin:os(s,a),ahorroIntereses:n,ahorroInteresesMes:o>0?n/o:0,cuotasInicio:c(t.slice(0,7)),cuotasFin:c(a.slice(0,7)),finEnPeriodo:i}}function vi(e,t){return t.filter(a=>a.activo&&(a.interes??0)>0).map(a=>({nombre:a.nombre,interes:a.interes,total:Ke(e.filter(o=>o.sourceType==="account-interest"&&o.sourceId===a._id))})).filter(a=>a.total>0).sort((a,o)=>o.total-a.total)}function ss(e,t=new Set,a="desglosado"){if(t.size===0)return Ko(e,"gasto");const o=new Map;for(const s of e){if(s.tipo!=="gasto")continue;const n=s.tags||[],i=n.filter(l=>t.has(l)),r=n.filter(l=>!t.has(l)),c=a==="porgrupos"&&i.length>0?i:r;for(const l of c)o.set(l,(o.get(l)||0)+Math.abs(s.cuantia))}return o}function bi(e,t={}){const a=t.activos,o=t.entreMeses&&t.entreMeses>0?t.entreMeses:1;return[...ss(e,t.grupoTags,t.modo).entries()].filter(([s])=>!a||a.size===0||a.has(s)).map(([s,n])=>({tag:s,total:n/o})).sort((s,n)=>n.total-s.total)}function hi(e,t){const a=t.reduce((o,s)=>o+Ue(s),0);return{saldoBase:a,saldoFinal:e.length>0?e[e.length-1].saldoAcum??a:a,totalGastos:Ke(e.filter(o=>o.tipo==="gasto")),totalIngresos:Ke(e.filter(o=>o.tipo==="ingreso")),tags:[...new Set(e.flatMap(o=>o.tags||[]))]}}function yi(e,t){return e.filter(a=>a.activo&&(!t||t.length===0||t.includes(a._id)))}function $i(e,t="hipoteca"){return new Set(e.filter(a=>(a.tags||[]).includes(t)).map(a=>a._id))}function xi(e,t){return new Set(e.filter(a=>(a.fechaInicio||"")<=t).map(a=>a._id))}function Ii(e,t){if(e.length===0)return[];const a=l=>t==="mes"?l.slice(0,7):l.slice(0,4),o=l=>t==="mes"?`${l}-01`:`${l}-01-01`,s=e[0],n=s.delta??(s.tipo==="ingreso"?Math.abs(s.cuantia):-Math.abs(s.cuantia));let i=(s.saldoAcum??0)-n;const r=[];let c=null;for(const l of e){const u=a(l.fecha),d=l.saldoAcum??i;(!c||c.periodo!==u)&&(c&&(i=c.cierre),c={periodo:u,inicio:o(u),apertura:i,cierre:d,maximo:Math.max(i,d),minimo:Math.min(i,d),eventos:0},r.push(c)),c.cierre=d,d>c.maximo&&(c.maximo=d),d<c.minimo&&(c.minimo=d),c.eventos+=1}return r}const wi=Object.freeze(Object.defineProperty({__proto__:null,agruparOHLC:Ii,cuentasVisibles:yi,gastoPorTagOrdenado:bi,idsHipoteca:$i,idsPrestamosIniciados:xi,interesesPorCuenta:vi,mesesDelPeriodo:ui,metricasFlujo:fi,rangoMes:as,rangoMesDe:ts,resumenPrestamosPeriodo:gi,sinTransferencias:pi,sumarGastosPorTag:ss,totalesPeriodo:hi},Symbol.toStringTag,{value:"Module"}));function ns(e){return e.imprevisto===!0&&e.importeCts<0&&e.tipo!=="transferencia"&&!e.estimacionId}const Ci=["luz","electricidad","gas","agua","internet","fibra","movil","telefono","telefonia","seguro","seguros","comunidad","alquiler","ibi","basura","basuras","suscripcion","suscripciones","recibo","recibos","factura","facturas","suministro","suministros","colegio","guarderia","academia","gimnasio","cuota","mutua","hipoteca","netflix","spotify","hbo","disney","prime","icloud","youtube","iberdrola","endesa","naturgy","repsol","movistar","vodafone","orange","digi","yoigo","masmovil","pepephone","calefaccion","alarma","parking","garaje"],is=e=>e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),Si=new Set(Ci);function Mi(e){return is([e.concepto??"",...e.tags??[]].join(" ")).split(/[^a-z0-9]+/).some(a=>Si.has(a))}function oa(e){return e?e.esFactura===!0?!0:e.esFactura===!1||(e.tipoFrecuencia??"mensual")!=="mensual"?!1:Mi(e)?!0:!!e.diaPago&&e.diaPago!==""&&(e.basico===!0||e.clasificacion==="necesidad"):!1}const Ei=new Set(["transfer-out","transfer-in","aportacion-out","aportacion-in"]),rs=new Set(["account-interest"]),pt="imprevisto-estimado",cs=e=>e.sourceType==="nomina"&&e.tipo==="gasto",de=e=>Math.round(Math.abs(e)*100);function sa(e,t,a){const o=new Map;for(const r of e){const c=r.sourceId??r.concepto,l=o.get(c)??{concepto:a(r),total:0,vencido:0,fechas:[]},u=de(r.cuantia);l.total+=u,r.fecha<=t&&(l.vencido+=u),l.fechas.push(r.fecha),o.set(c,l)}const s=[...o.entries()].map(([r,c])=>({id:r,concepto:c.concepto,total:c.total/100,vencido:c.vencido/100,fechas:c.fechas.sort()})).sort((r,c)=>c.total-r.total||r.concepto.localeCompare(c.concepto)),n=[...o.values()].reduce((r,c)=>r+c.total,0),i=[...o.values()].reduce((r,c)=>r+c.vencido,0);return{total:n/100,vencido:i/100,pendiente:(n-i)/100,partidas:s}}function na(e,t,a,o,s={}){const n=new Map(t.map(_=>[_._id,_])),i=new Map(a.map(_=>[_._id,_])),r=e.filter(_=>!Ei.has(_.sourceType??"")&&!rs.has(_.sourceType??"")&&_.sourceType!==pt),c=e.filter(_=>rs.has(_.sourceType??"")).reduce((_,w)=>_+(w.tipo==="ingreso"?de(w.cuantia):-de(w.cuantia)),0),l=e.filter(_=>_.sourceType===pt),u=r.filter(_=>_.tipo==="ingreso").reduce((_,w)=>_+de(w.cuantia),0),d=r.filter(cs).reduce((_,w)=>_+de(w.cuantia),0),p=[],v=[],g=[],b=[];for(const _ of r){if(_.tipo!=="gasto"||cs(_))continue;const w=_.sourceType==="expense"?n.get(_.sourceId??""):void 0;_.sourceType==="loan"||_.sourceType==="loan-amort"?p.push(_):w!=null&&w.imprevisto?g.push(_):w&&oa(w)?v.push(_):b.push(_)}for(const _ of s.movimientos??[]){if(!ns(_))continue;const w=is(_.concepto).replace(/\s+/g," ").trim();g.push({fecha:_.fecha,concepto:_.concepto,cuantia:_.importeCts/100,tipo:"gasto",tags:[],cuenta:"",sourceId:`mov:${w}`,sourceType:"movimiento"})}const y=_=>{var w;return((w=n.get(_.sourceId??""))==null?void 0:w.concepto)??_.concepto},f=sa(p,o,_=>{var w;return((w=i.get(_.sourceId??""))==null?void 0:w.nombre)??_.concepto}),h=sa(v,o,y),S=sa(b,o,y),C=sa(g,o,y),x=u-d,E=de(f.total)+de(h.total)+de(S.total)+de(C.total),M=s.estimacionImprevistos??null,I=l.length>0?l.reduce((_,w)=>_+de(w.cuantia),0):M!==null?Math.max(0,de(M)-de(C.total)):0,q=x/100,j=(x-E-I)/100;return{ingresosNetos:q,prestamos:f,facturas:h,otros:S,imprevistos:C,gastosTotales:E/100,estimacionImprevistos:M,reservaImprevistos:I/100,margen:j,margenPct:q>0?j/q*100:null,rendimientos:c/100}}function Ai(e,t){const[a,o,s]=e.split("-").map(Number),[n,i,r]=t.split("-").map(Number);if(![a,o,s,n,i,r].every(Number.isFinite)||t<e)return 1;const c=new Date(n,i-1,r+1);let l=(c.getFullYear()-a)*12+(c.getMonth()+1-o);const u=g=>{const b=new Date(a,o-1+g,1),y=new Date(b.getFullYear(),b.getMonth()+1,0).getDate();return new Date(b.getFullYear(),b.getMonth(),Math.min(s,y))};u(l).getTime()>c.getTime()&&(l-=1);const d=u(l),p=Math.round((c.getTime()-d.getTime())/864e5),v=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return Math.max(.03225806451612903,l+p/v)}function De(e,t){const[a,o]=e.split("-").map(Number),[s,n]=t.split("-").map(Number);if(![a,o,s,n].every(Number.isFinite))return[];const i=[];for(let r=a,c=o;(r<s||r===s&&c<=n)&&(i.push(`${r}-${String(c).padStart(2,"0")}`),!(i.length>240));c===12?(c=1,r++):c++);return i}function fe(e,t){const[a,o]=e.split("-").map(Number),s=new Date(a,o-1+t,1);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}`}function ja(e,t,a,o,s,n={}){var c,l;const i=new Map(o.map(u=>[u,[]]));for(const u of e)(c=i.get(u.fecha.slice(0,7)))==null||c.push(u);const r=new Map(o.map(u=>[u,[]]));for(const u of n.movimientos??[])(l=r.get(u.fecha.slice(0,7)))==null||l.push(u);return o.map(u=>{var d;return{mes:u,desglose:na(i.get(u)??[],t,a,s,{movimientos:r.get(u),estimacionImprevistos:n.estimacionPorMes?n.estimacionPorMes(u):((d=n.estimacion)==null?void 0:d.mes)===u?n.estimacion.importe:null})}})}function ia(e){const t=new Map;for(const n of e)for(const i of n.partidas){const r=t.get(i.id)??{concepto:i.concepto,total:0,vencido:0,fechas:[]};r.total+=de(i.total),r.vencido+=de(i.vencido),r.fechas.push(...i.fechas),t.set(i.id,r)}const a=[...t.entries()].map(([n,i])=>({id:n,concepto:i.concepto,total:i.total/100,vencido:i.vencido/100,fechas:i.fechas.sort()})).sort((n,i)=>i.total-n.total||n.concepto.localeCompare(i.concepto)),o=[...t.values()].reduce((n,i)=>n+i.total,0),s=[...t.values()].reduce((n,i)=>n+i.vencido,0);return{total:o/100,vencido:s/100,pendiente:(o-s)/100,partidas:a}}function mt(e){const t=ia(e.map(d=>d.prestamos)),a=ia(e.map(d=>d.facturas)),o=ia(e.map(d=>d.otros)),s=ia(e.map(d=>d.imprevistos)),n=e.reduce((d,p)=>d+Math.round(p.ingresosNetos*100),0),i=de(t.total)+de(a.total)+de(o.total)+de(s.total),r=e.reduce((d,p)=>d+de(p.reservaImprevistos),0),c=e.reduce((d,p)=>d+Math.round((p.rendimientos??0)*100),0),l=n/100,u=(n-i-r)/100;return{ingresosNetos:l,prestamos:t,facturas:a,otros:o,imprevistos:s,gastosTotales:i/100,estimacionImprevistos:null,reservaImprevistos:r/100,margen:u,margenPct:l>0?u/l*100:null,rendimientos:c/100}}function ls(e){const t=mt(e),a=e.length;if(a<=1)return t;const o=g=>Math.round(g*100/a)/100,s=g=>{const b=o(g.total),y=o(g.vencido);return{total:b,vencido:y,pendiente:Math.round((b-y)*100)/100,partidas:g.partidas.map(f=>({...f,total:o(f.total),vencido:o(f.vencido)}))}},n=s(t.prestamos),i=s(t.facturas),r=s(t.otros),c=s(t.imprevistos),l=de(o(t.ingresosNetos)),u=de(n.total)+de(i.total)+de(r.total)+de(c.total),d=de(o(t.reservaImprevistos)),p=l/100,v=(l-u-d)/100;return{ingresosNetos:p,prestamos:n,facturas:i,otros:r,imprevistos:c,gastosTotales:u/100,estimacionImprevistos:null,reservaImprevistos:d/100,margen:v,margenPct:p>0?v/p*100:null,rendimientos:Math.round(t.rendimientos*100/a)/100}}function ds(e,t,a){const o={mediaMensual:0,total:0,meses:0,desde:null,hasta:null};if(!a)return o;const s=fe(t,-12),n=fe(t,-1),i=a.slice(0,7)>s?a.slice(0,7):s;if(i>n)return o;const r=De(i,n),c=e.filter(l=>l.mes>=i&&l.mes<=n).reduce((l,u)=>l+de(u.desglose.imprevistos.total),0);return{mediaMensual:Math.round(c/r.length)/100,total:c/100,meses:r.length,desde:i,hasta:n}}function Je(e){const[t,a]=e.split("-").map(Number);return`${e}-${String(new Date(t,a,0).getDate()).padStart(2,"0")}`}function us(e){let t=null;for(const a of e.movimientos)(!t||a.fecha<t)&&(t=a.fecha);for(const a of e.gastos)a.imprevisto&&a.fechaInicio&&(!t||a.fechaInicio<t)&&(t=a.fechaInicio);return t}function Ra(e,t){const a=De(fe(e,-12),fe(e,-1)),o=t.generarExtracto(`${a[0]}-01`,Je(a[a.length-1])),s=ja(o,t.gastos,t.prestamos,a,t.hoy,{movimientos:t.movimientos});return ds(s,e,us(t))}function Na(e,t,a=!0){const o=e.hoy.slice(0,7),s=Ra(o,e),n=e.movimientos.filter(r=>r.fecha.startsWith(o));return{desglose:na(a?t:t.filter(r=>r.sourceType!==pt),e.gastos,e.prestamos,e.hoy,{movimientos:n,estimacionImprevistos:a&&s.meses>0?s.mediaMensual:null}),estimacion:s}}function ps(e,t){const a=t.filter(n=>n.sourceType!==pt),{desglose:o,estimacion:s}=Na(e,a);return s.meses<=0||s.mediaMensual<=0?null:{mediaMensual:s.mediaMensual,hoy:e.hoy,pendienteMesActual:o.reservaImprevistos}}const Pi=Object.freeze(Object.defineProperty({__proto__:null,RESERVA_IMPREVISTOS:pt,desgloseDelMes:na,desglosePorMeses:ja,esFactura:oa,esMovimientoImprevisto:ns,estimacionImprevistosPara:Ra,estimarImprevistos:ds,finDeMes:Je,mediaDeDesgloses:ls,mesEnCurso:Na,mesesDeCalendario:Ai,mesesEntre:De,primerDatoDeSeguimiento:us,reservaParaProyeccion:ps,sumarDesgloses:mt,sumarMesesA:fe},Symbol.toStringTag,{value:"Module"})),La=3,qi=20,Fi=45,_i=3.5,Di=.3,Ti=100,ms=new Set(["transfer-out","transfer-in","aportacion-out","aportacion-in","ajuste-saldo-real"]),ft=e=>Date.UTC(Number(e.slice(0,4)),Number(e.slice(5,7))-1,Number(e.slice(8,10)))/864e5,fs=e=>{const t=[...e].sort((o,s)=>o-s),a=t.length>>1;return t.length%2?t[a]:(t[a-1]+t[a])/2},Nt=e=>Math.round(e*100)/100;function zi(e,t){const a=[];for(const l of e){if(l.sourceType!=="ajuste-saldo-real"||!l.desdeSaldoReal||l.fecha>t)continue;const u=ft(l.fecha)-ft(l.desdeSaldoReal);u<qi||u>Fi||a.push({fecha:l.fecha,desde:l.desdeSaldoReal,dias:u,previsto:Nt(l.saldoPrevisto??0),real:Nt(l.saldoReal??0),error:Nt(l.delta??0)})}const o=[];let s=a;if(a.length>=4){const l=fs(a.map(b=>b.error)),u=1.4826*fs(a.map(b=>Math.abs(b.error-l))),d=e.map(b=>b.fecha).sort(),p=d.length?Math.max(1,(ft(d[d.length-1])-ft(d[0]))/30.44):1,v=e.filter(b=>b.tipo==="ingreso"&&!ms.has(b.sourceType??"")&&b.sourceType!=="account-interest").reduce((b,y)=>b+Math.abs(y.cuantia??0),0),g=Math.max(_i*u,Di*(v/p),Ti);s=[];for(const b of a){if(Math.abs(b.error-l)<=g){s.push(b);continue}const y=e.filter(f=>!ms.has(f.sourceType??"")&&(f.tipo==="ingreso"||f.tipo==="gasto")&&Math.abs(ft(f.fecha)-ft(b.fecha))<=3&&Math.abs(f.cuantia??0)>=Math.abs(b.error-l)*.5).sort((f,h)=>Math.abs(h.cuantia??0)-Math.abs(f.cuantia??0))[0];o.push({...b,descartado:y?`posible desfase de fechas con «${y.concepto??"un movimiento"}» (previsto el ${y.fecha})`:"mes atípico"})}}const n=s.length,i=n?s.reduce((l,u)=>l+u.error,0)/n:0,r=n>=2?Math.sqrt(s.reduce((l,u)=>l+(u.error-i)**2,0)/(n-1)):0,c=n>=La;return{errores:s,atipicos:o,sesgo:Nt(i),dispersion:Nt(r),variabilidad:{sigmaMensual:c?r:0,sigmaDeriva:c?Math.sqrt(i**2+r**2/n):0,estimaciones:n,mesesMinimos:n,mesesMaximos:n,fiable:c}}}const ka=e=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(Math.abs(e));function ji(e){const t=e.errores.length;if(!e.variabilidad.fiable)return`Para medir cuánto se desvía la previsión hacen falta al menos ${La} meses seguidos con saldo real anotado${t?` (hay ${t})`:""}: se compara lo que se preveía a un mes con el saldo que hubo.`;const a=Math.abs(e.sesgo)<.5?"de media, acabas el mes justo en lo previsto":`de media, acabas el mes ${ka(e.sesgo)} ${e.sesgo>0?"mejor":"peor"} de lo previsto`,o=e.atipicos.length?` Se apartan ${e.atipicos.length} ${e.atipicos.length===1?"mes atípico":"meses atípicos"}: ${e.atipicos.map(r=>`${r.fecha} (${r.error>0?"+":"−"}${ka(r.error)}, ${r.descartado})`).join("; ")}.`:"",s=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],n=r=>`${s[Number(r.slice(5,7))-1]} ${r.slice(0,4)}`,i=`${n(e.errores[0].fecha)} – ${n(e.errores[t-1].fecha)}`;return`Margen de error medido con tu saldo real en ${t} meses (${i}): ${a}, con una dispersión de ±${ka(e.dispersion)} al mes. La banda (±1 desviación típica, el 68 % de los casos) se ensancha con el tiempo, y más deprisa si hay sesgo: un error que se repite se acumula cada mes.`+o}const Ri=Object.freeze(Object.defineProperty({__proto__:null,MESES_MINIMOS_SALDO:La,describirPrecisionSaldo:ji,medirPrecisionConSaldo:zi},Symbol.toStringTag,{value:"Module"}));function m(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Qe(e){return`<span style="color:${e<0?"var(--red)":e>0?"var(--accent)":"var(--text2)"}">${m(T(e))}</span>`}function Ni(e){return e===null?'<span style="color:var(--text3);font-size:12px">sin datos</span>':`<span style="color:${e>=90?"var(--accent)":e>=70?"var(--yellow)":"var(--red)"};font-weight:600">${e.toFixed(1)}%</span>`}function gs(e){return e.length===0?'<span style="color:var(--text3);font-size:11px">—</span>':e.map(t=>`<span class="tag">${m(t)}</span>`).join(" ")}const Li=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];function $e(e){const[t,a]=e.split("-").map(Number);return`${Li[a-1]} ${t}`}function U(e,t="ok"){const a=globalThis.UI;if(a!=null&&a.toast)return a.toast(e,t);console.info("[FinanceApp]",e)}function we(e){const t=globalThis.UI;return t!=null&&t.confirm?t.confirm(e):typeof confirm=="function"?confirm(e):!0}function Ne(e=document){var o;const t=e.getElementById("modal-content");if(!t)return null;const a=t.cloneNode(!1);return t.replaceWith(a),(o=e.getElementById("modal-box"))==null||o.classList.remove("modal-box--ancho"),a}function B(e,t,a){e.addEventListener("click",o=>{var n;const s=(n=o.target)==null?void 0:n.closest(t);s&&e.contains(s)&&a(s,o)})}function ae(e,t,a){e.addEventListener("change",o=>{var n;const s=(n=o.target)==null?void 0:n.closest(t);s&&e.contains(s)&&a(s,o)})}function qe(e,t){var a;return((a=e.querySelector(t))==null?void 0:a.value)??""}function vs(e,t){const a=parseFloat(qe(e,t));return Number.isFinite(a)?a:0}const xe={prestamos:"#9085e9",facturas:"#d95926",otros:"#3987e5",imprevistos:"#d55181"},ki=e=>String(Number(e.slice(8,10))),Oi=e=>`${e>=0?"+":"−"}${T(Math.abs(e))}`;function bs(e){return`<label class="mes-toggle-imp" title="Si está activo, la previsión aparta cada mes, desde hoy, la media de lo que has marcado como imprevisto en los últimos 12 meses: baja el margen y también la línea de saldo del cuadro de mando.">
    <span class="toggle"><input type="checkbox" data-contar-imprevistos${e?" checked":""} aria-label="Contar con la estimación de imprevistos"/><span class="toggle-slider"></span></span>
    <span>Contar imprevistos</span>
  </label>`}function hs(e,t){if(e.partidas.length===0)return"";const a=e.partidas.map(o=>{const s=t.meses!==void 0||t.media?`${o.fechas.length} ${o.fechas.length===1?"cargo":"cargos"}`:o.fechas.length>4?`${o.fechas.length} cargos`:`día ${o.fechas.map(ki).join(", ")}`;return`<div class="mes-fila${t.meses===void 0&&!t.media&&o.fechas.every(i=>i<=t.hoy)?" mes-fila--hecha":""}">
        <span class="mes-fila-nombre" title="${m(o.concepto)}">${m(o.concepto)}</span>
        <span class="mes-fila-dia">${m(s)}</span>
        <span class="mes-fila-importe">${m(T(o.total))}</span>
      </div>`}).join("");return`<details class="mes-detalle"${t.abierto?" open":""}><summary>${e.partidas.length} ${e.partidas.length===1?"concepto":"conceptos"}</summary>${a}</details>`}function ra(e,t,a,o,s,n,i=""){const r=a.total>0?Math.min(100,a.vencido/a.total*100):0;let c;a.total<=0?c="<span>Nada previsto</span>":o.media&&n?c=`<span>Al mes · <strong>${m(T(o.media.acumulado[n].total))}</strong> en ${o.media.meses} meses</span>`:o.meses!==void 0?c=`<span>Media <strong>${m(T(a.total/Math.max(1,o.meses)))}</strong>/mes</span>`:a.pendiente<=.004?c="<span>Ya cargado todo</span>":c=`<span>Quedan <strong>${m(T(a.pendiente))}</strong></span><span>cargado ${m(T(a.vencido))}</span>`;const l=o.meses!==void 0||o.media?"":`<div class="mes-barra" role="img" aria-label="${Math.round(r)} % ya cargado"><span style="width:${r.toFixed(1)}%"></span></div>`;return`<section class="mes-bloque ${s}" aria-label="${m(e)}">
    <div class="mes-bloque-titulo" title="${m(t)}"><span class="mes-punto" aria-hidden="true"></span>${m(e)}</div>
    <div class="mes-bloque-total">${m(T(a.total))}</div>
    ${l}
    <div class="mes-bloque-pie">${c}</div>
    ${i}
    ${hs(a,o)}
  </section>`}function Bi(e,t){const a=e.imprevistos,o=t.estimacion;if(!(t.meses===void 0&&!t.media&&o&&o.meses>0)){const u=e.reservaImprevistos>0?`<div class="mes-bloque-pie mes-bloque-nota"><span>+ ${m(T(e.reservaImprevistos))}${t.media?"/mes":""} reservados para los que aún no han llegado</span></div>`:"",d=a.partidas.filter(v=>v.id.startsWith("mov:")).reduce((v,g)=>v+g.total,0),p=d>.004&&t.meses===void 0&&!t.media?`<div class="mes-bloque-pie mes-bloque-nota" title="Son movimientos registrados en Cuentas y marcados como imprevisto. La previsión del cuadro de mando sale de tus gastos configurados, así que no los incluye."><span>${m(T(d))} son movimientos reales: no están en la previsión del cuadro de mando</span></div>`:"";return ra("Imprevistos","Gastos marcados como imprevisto: en el gasto o en el movimiento real",a,t,"mes-bloque--imprevistos","imprevistos",u+p)}const n=o.mediaMensual,i=n>0?Math.min(100,a.total/n*100):a.total>0?100:0,r=a.total>n+.004,c=r?`<span>Te has pasado <strong>${m(T(a.total-n))}</strong></span>`:t.contarImprevistos===!1?"<span>No se aparta nada: «Contar imprevistos» está apagado</span>":e.reservaImprevistos>0?`<span>Reservado <strong>${m(T(e.reservaImprevistos))}</strong></span>`:"<span>Sin imprevistos previstos</span>",l=`Estimación ${T(n)}/mes · media de ${o.meses} ${o.meses===1?"mes":"meses"}`;return`<section class="mes-bloque mes-bloque--imprevistos${r?" es-excedido":""}" aria-label="Imprevistos">
    <div class="mes-bloque-titulo" title="Gastos marcados como imprevisto: en el gasto o en el movimiento real. La estimación es la media de lo marcado en los últimos 12 meses."><span class="mes-punto" aria-hidden="true"></span>Imprevistos</div>
    <div class="mes-bloque-total">${m(T(a.total))}<span class="mes-bloque-de"> de ${m(T(n))}</span></div>
    <div class="mes-barra" role="img" aria-label="${Math.round(i)} % de la estimación"><span style="width:${i.toFixed(1)}%"></span></div>
    <div class="mes-bloque-pie">${c}</div>
    <div class="mes-bloque-pie mes-bloque-nota"><span>${m(l)}</span></div>
    ${hs(a,t)}
  </section>`}function ca(e,t){const a=e.margen>=0,o=e.margenPct===null?"":` · ${Math.abs(e.margenPct).toFixed(0)} % de lo que entra`,s=t.meses!==void 0&&t.meses>1?`<div class="mes-bloque-pie"><span>Media ${a?"+":"−"}${m(T(Math.abs(e.margen)/t.meses))}/mes</span></div>`:"",n=e.reservaImprevistos>0?`<div class="mes-bloque-pie"><span>${t.media?"Incluye":"Ya descontados"} ${m(T(e.reservaImprevistos))}${t.media?"/mes":""} para imprevistos</span></div>`:"",i=t.media?`<div class="mes-bloque-pie"><span>En ${t.media.meses} meses: <strong>${t.media.acumulado.margen>=0?"+":"−"}${m(T(Math.abs(t.media.acumulado.margen)))}</strong></span></div>`:"",r=Math.abs(e.rendimientos??0)>=.005?e.rendimientos:0,c=e.margen+r,l=r?`<div class="mes-bloque-pie mes-bloque-nota" title="Intereses de cuentas y rentabilidad de fondos: no cuentan en el margen (no es dinero para gastar), pero sí mueven el saldo. Es la cifra que verás en la gráfica de saldo."><span>Con ${m(Oi(r))}${t.media?"/mes":""} de intereses y rentabilidad, el saldo ${c>=0?"sube":"baja"} <strong>${m(T(Math.abs(c)))}</strong>${t.media?"/mes":""}</span></div>`:"";return`<div class="mes-rejilla">
      ${ra("Préstamos","Cuotas y amortizaciones previstas",e.prestamos,t,"mes-bloque--prestamos","prestamos")}
      ${ra("Facturas","Gastos fijos y recurrentes: recibos, alquiler, seguros, suscripciones. Se puede marcar a mano en cada gasto.",e.facturas,t,"mes-bloque--facturas","facturas")}
      ${ra("Otros gastos","El resto de gastos previstos: compra, ocio, puntuales",e.otros,t,"mes-bloque--otros","otros")}
      ${Bi(e,t)}
      <section class="mes-bloque mes-bloque--margen ${a?"es-positivo":"es-negativo"}" aria-label="Margen de ahorro esperado">
        <div class="mes-bloque-titulo" title="Ingresos netos menos préstamos, facturas, otros gastos e imprevistos, y menos lo que queda por reservar para imprevistos">Margen de ahorro</div>
        <div class="mes-bloque-total">${a?"+":"−"}${m(T(Math.abs(e.margen)))}</div>
        <div class="mes-bloque-pie"><span>${a?"Te sobra":"Te falta"}${m(o)}</span></div>
        ${s}
        ${i}
        ${n}
        <div class="mes-bloque-pie"><span>Gastos previstos: ${m(T(e.gastosTotales))}${t.media?"/mes":""}</span></div>
        ${l}
      </section>
    </div>`}function Hi(e,t,a,o=null,s=!0){return`<div class="card mes-card" data-mes-card>
    <div class="mes-cabecera">
      <div class="card-title" style="margin:0">Este mes · ${m($e(t))}</div>
      <div class="mes-cabecera-der">
        <span class="mes-ingresos">Entran <strong>${m(T(e.ingresosNetos))}</strong> netos</span>
        ${bs(s)}
        <button type="button" class="btn-secondary btn-sm" data-mes-historico title="Meses anteriores y previsión de los próximos">Otros meses</button>
      </div>
    </div>
    ${ca(e,{hoy:a,estimacion:o,contarImprevistos:s})}
  </div>`}const ce={preset:"6",vista:"mes"},ys=36,Gi=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],Oa=e=>`${Gi[Number(e.slice(5,7))-1]} ${e.slice(2,4)}`,Vi=new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",notation:"compact",maximumFractionDigits:1}),gt=e=>`${e>=0?"+":"−"}${T(Math.abs(e))}`;let Lt=[];function Ui(){for(const e of Lt)try{e.destroy()}catch{}Lt=[]}function Yi(e,t,a,o){const s=t.slice(0,4);switch(e){case"anio":return De(`${s}-01`,t);case"aniocompleto":return De(`${s}-01`,`${s}-12`);case"f3":case"f6":case"f12":return De(fe(t,1),fe(t,Number(e.slice(1))));case"personalizado":if(a&&o){const[n,i]=a<=o?[a,o]:[o,a],r=De(n,i);return n>t?r.slice(0,ys):r.slice(-ys)}return De(fe(t,-5),t);default:{const n=Number(e)||6;return De(fe(t,-(n-1)),t)}}}function Wi(e){var k;let t=e;const a=()=>t.contarImprevistos!==!1,o=t.doc??document,s=o.getElementById("modal-overlay"),n=Ne(o);if(!s||!n)return null;const i=n;(k=o.getElementById("modal-box"))==null||k.classList.add("modal-box--ancho");const r=t.hoy.slice(0,7);let c=[],l=fe(r,-1),u=t.movimientos??[],d=null;try{d=Ra(r,{...t,movimientos:u})}catch(z){console.error("[Otros meses] No se ha podido estimar los imprevistos:",z)}function p(){const z=Yi(ce.preset,r,ce.desde,ce.hasta);if(z.length===0){c=[];return}const L=z[z.length-1],[O,R]=L.split("-").map(Number),G=`${L}-${String(new Date(O,R,0).getDate()).padStart(2,"0")}`,V=t.generarExtracto(`${z[0]}-01`,G);if(c=ja(V,t.gastos,t.prestamos,z,t.hoy,{movimientos:u,estimacionPorMes:J=>a()&&d&&d.meses>0&&J>=r?d.mediaMensual:null}),!z.includes(l)){const J=z.filter(X=>X<r);l=J.length?J[J.length-1]:z[0]}}function v(){const z=(O,R)=>`<button type="button" class="period-btn${ce.preset===O?" active":""}" data-hist-preset="${O}" aria-pressed="${ce.preset===O}">${R}</button>`,L=ce.preset==="personalizado"?`<div class="hist-rango">
            <label>Desde <input class="form-input" type="month" data-hist-desde value="${m(ce.desde??"")}"/></label>
            <label>Hasta <input class="form-input" type="month" data-hist-hasta value="${m(ce.hasta??r)}"/></label>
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
      </div>${L}`}function g(){return c.map(({mes:z,desglose:L})=>{const O=ce.vista==="mes"&&z===l,R=z===r,G=z>r;return`<button type="button" class="hist-ficha${O?" activa":""}${G?" es-futuro":""}" data-hist-mes="${z}" aria-pressed="${O}"
            title="${m($e(z))}${R?" (en curso)":G?" (previsión)":""}: gastos ${m(T(L.gastosTotales))}, margen ${m(gt(L.margen))}">
          <span class="hist-ficha-mes">${m(Oa(z))}${R?"*":""}</span>
          <span class="hist-ficha-margen ${L.margen>=0?"es-positivo":"es-negativo"}">${m(gt(L.margen))}</span>
        </button>`}).join("")}function b(){if(c.length===0)return"";if(ce.vista==="media"){const R=c.map(X=>X.desglose),G=ls(R),V=mt(R),J=`${$e(c[0].mes)} – ${$e(c[c.length-1].mes)}`;return`<div class="hist-detalle-cab">
          <div><div class="card-title" style="margin:0">Media mensual · ${c.length} ${c.length===1?"mes":"meses"}</div>
          <div class="text-sm" style="color:var(--text3)">${m(J)}${y()}</div></div>
          <span class="mes-ingresos">Entran <strong>${m(T(G.ingresosNetos))}</strong> netos al mes</span>
        </div>
        ${ca(G,{hoy:t.hoy,media:{meses:c.length,acumulado:V},contarImprevistos:a()})}`}if(ce.vista==="acumulado"){const R=mt(c.map(V=>V.desglose)),G=`${$e(c[0].mes)} – ${$e(c[c.length-1].mes)}`;return`<div class="hist-detalle-cab">
          <div><div class="card-title" style="margin:0">Acumulado · ${c.length} ${c.length===1?"mes":"meses"}</div>
          <div class="text-sm" style="color:var(--text3)">${m(G)}${y()}</div></div>
          <span class="mes-ingresos">${c.every(V=>V.mes>r)?"Entrarán":"Entran"} <strong>${m(T(R.ingresosNetos))}</strong> netos</span>
        </div>
        ${ca(R,{hoy:t.hoy,meses:c.length,contarImprevistos:a()})}`}const z=c.find(R=>R.mes===l)??c[c.length-1],L=z.mes===r,O=z.mes>r;return`<div class="hist-detalle-cab">
        <div class="card-title" style="margin:0">${m($e(z.mes))}${L?" · en curso":O?" · previsión":""}</div>
        <span class="mes-ingresos">${O?"Entrarán":L?"Entran":"Entraron"} <strong>${m(T(z.desglose.ingresosNetos))}</strong> netos</span>
      </div>
      ${ca(z.desglose,{hoy:t.hoy,abierto:!0,estimacion:L||O?d:null,contarImprevistos:a()})}`}function y(){const z=c.filter(R=>R.mes>r).length,L=c.some(R=>R.mes===r);if(z===c.length)return" · todo previsión";const O=[L?"incluye el mes en curso":"",z?`${z} ${z===1?"mes":"meses"} de previsión`:""].filter(Boolean);return O.length?` · ${O.join(" y ")}`:""}function f(){if(c.length===0)return{gastos:"",ahorro:""};const z=mt(c.map(R=>R.desglose)),L=c.reduce((R,G)=>G.desglose.margen<R.desglose.margen?G:R),O=c.reduce((R,G)=>G.desglose.gastosTotales>R.desglose.gastosTotales?G:R);return{gastos:`Gastos por mes, de ${$e(c[0].mes)} a ${$e(c[c.length-1].mes)}. El mes de más gasto es ${$e(O.mes)}, con ${T(O.desglose.gastosTotales)}.`,ahorro:`Margen de ahorro de cada mes y acumulado. En el periodo: ${gt(z.margen)}. El peor mes es ${$e(L.mes)}, con ${gt(L.desglose.margen)}.`}}function h(){Ui(),p();const z=f(),L=c.length?mt(c.map(R=>R.desglose)):null,O=typeof globalThis.Chart=="function";i.innerHTML=`
      <div class="modal-title">Otros meses</div>
      ${v()}
      ${c.length===0?'<p class="text-sm" style="margin-top:14px">Elige un mes de inicio anterior o igual al de fin.</p>':`
      <section class="hist-grafica">
        <div class="hist-grafica-cab">
          <h3 class="hist-titulo">Gastos por mes</h3>
          <span class="text-sm" style="color:var(--text3)">Toca un mes para ver su desglose</span>
        </div>
        <div class="hist-estimacion">${d&&d.meses>0?`<span><span class="mes-punto" style="--grupo:${xe.imprevistos}" aria-hidden="true"></span>Imprevistos estimados: <strong>${m(T(d.mediaMensual))}/mes</strong> · media de lo marcado en ${d.meses} ${d.meses===1?"mes":"meses"} (${m(T(d.total))} en total)</span>${bs(a())}`:"Marca gastos o movimientos como «Imprevisto» y aquí aparecerá cuánto suelen costarte al mes."}
        </div>
        ${O?`<div class="hist-lienzo"><canvas data-hist-gastos role="img" aria-label="${m(z.gastos)}"></canvas></div>`:""}
      </section>
      <section class="hist-grafica">
        <div class="hist-grafica-cab">
          <h3 class="hist-titulo">Impacto en el ahorro</h3>
          <span class="hist-total ${L&&L.margen>=0?"es-positivo":"es-negativo"}">Acumulado ${m(gt((L==null?void 0:L.margen)??0))}</span>
        </div>
        ${O?`<div class="hist-lienzo hist-lienzo--bajo"><canvas data-hist-ahorro role="img" aria-label="${m(z.ahorro)}"></canvas></div>`:""}
      </section>
      <div class="hist-fichas" role="group" aria-label="Meses del periodo">${g()}</div>
      ${c.some(R=>R.mes===r)?'<div class="text-sm" style="color:var(--text3);margin-top:4px">* Mes en curso: incluye lo que queda por cargar.</div>':""}
      ${c.some(R=>R.mes>r)?`<div class="text-sm" style="color:var(--text3);margin-top:4px">Los meses de la zona «Previsión» salen de lo que tienes configurado (gastos, nóminas y préstamos)${a()&&d&&d.meses>0?`, y cada uno reserva ${m(T(d.mediaMensual))} para imprevistos`:""}.</div>`:""}
      <div class="hist-filtros hist-vista" role="group" aria-label="Qué desglose ver">
        <button type="button" class="period-btn${ce.vista==="mes"?" active":""}" data-hist-vista="mes" aria-pressed="${ce.vista==="mes"}">Mes seleccionado</button>
        <button type="button" class="period-btn${ce.vista==="media"?" active":""}" data-hist-vista="media" aria-pressed="${ce.vista==="media"}">Media del periodo</button>
        <button type="button" class="period-btn${ce.vista==="acumulado"?" active":""}" data-hist-vista="acumulado" aria-pressed="${ce.vista==="acumulado"}">Acumulado del periodo</button>
      </div>
      <div data-hist-detalle>${b()}</div>`}`,O&&c.length>0&&N()}function S(z){l=z,ce.vista="mes";const L=i.querySelector(".hist-fichas");L&&(L.innerHTML=g()),i.querySelectorAll("[data-hist-vista]").forEach(R=>{const G=R.dataset.histVista==="mes";R.classList.toggle("active",G),R.setAttribute("aria-pressed",String(G))});const O=i.querySelector("[data-hist-detalle]");O&&(O.innerHTML=b()),A()}const C="#8b98ad",x="rgba(255,255,255,0.06)",E="#141b27",M="#2ee6a8",I="#ff6b6b",q="#c9d3e3",j="#e5b73b",_=(z,L)=>{const O=parseInt(z.slice(1),16);return`rgba(${O>>16&255}, ${O>>8&255}, ${O&255}, ${L})`},w=(z,L,O=1)=>{var R;return ce.vista!=="mes"||((R=c[L])==null?void 0:R.mes)===l?_(z,O):_(z,O*.4)},$=.38,P=()=>c.some(z=>z.desglose.reservaImprevistos>0);function A(){const[z,L]=Lt;if(z){const O=[xe.prestamos,xe.facturas,xe.otros,xe.imprevistos,xe.imprevistos],R=[1,1,1,1,$];z.data.datasets.forEach((G,V)=>G.backgroundColor=c.map((J,X)=>w(O[V],X,R[V]))),z.update("none")}if(L){const O=L.data.datasets[0];O.backgroundColor=c.map((R,G)=>w(R.desglose.margen>=0?M:I,G)),L.update("none")}}const F=z=>({position:"top",align:"start",labels:{color:"#c9d3e3",boxWidth:10,boxHeight:10,usePointStyle:!0,font:{size:12},generateLabels:L=>L.data.datasets.map((O,R)=>({text:O.label??"",fillStyle:z[R],strokeStyle:z[R],lineWidth:0,pointStyle:"rectRounded",fontColor:"#c9d3e3",hidden:!L.isDatasetVisible(R),datasetIndex:R}))}}),D={id:"zonaPrevision",beforeDatasetsDraw(z){const L=c.findIndex(J=>J.mes>r);if(L<0)return;const{ctx:O,chartArea:R,scales:G}=z,V=L===0?R.left:(G.x.getPixelForValue(L-1)+G.x.getPixelForValue(L))/2;O.save(),O.fillStyle="rgba(255,255,255,0.035)",O.fillRect(V,R.top,R.right-V,R.bottom-R.top),O.strokeStyle="rgba(255,255,255,0.18)",O.setLineDash([3,3]),O.beginPath(),O.moveTo(V,R.top),O.lineTo(V,R.bottom),O.stroke(),O.setLineDash([]),O.fillStyle=C,O.font="11px system-ui, sans-serif",O.textBaseline="bottom",O.fillText("Previsión",V+6,R.bottom-4),O.restore()}};function N(){const z=globalThis.Chart,L=c.map(K=>K.mes===r?`${Oa(K.mes)}*`:Oa(K.mes)),O=K=>({x:{stacked:K,grid:{display:!1},ticks:{color:C,font:{size:11}},border:{color:x}},y:{stacked:K,grid:{color:x},border:{display:!1},ticks:{color:C,font:{size:11},maxTicksLimit:5,callback:Z=>Vi.format(Z)}}}),G={responsive:!0,maintainAspectRatio:!1,animation:{duration:250},interaction:{mode:"index",intersect:!1},onClick:(K,Z,pe)=>{const Me=pe.getElementsAtEventForMode(K,"index",{intersect:!1},!0);Me.length>0&&c[Me[0].index]&&S(c[Me[0].index].mes)},onHover:(K,Z)=>{var Me;const pe=(Me=K.native)==null?void 0:Me.target;pe&&(pe.style.cursor=Z.length?"pointer":"default")}},V=K=>({backgroundColor:"#0d131d",borderColor:"rgba(255,255,255,0.12)",borderWidth:1,titleColor:"#eef3fb",bodyColor:"#c9d3e3",footerColor:"#8b98ad",padding:10,callbacks:{title:Z=>$e(c[Z[0].dataIndex].mes),label:Z=>` ${Z.dataset.label}: ${T(Z.raw)}`,...K?{footer:Z=>K(Z[0].dataIndex)}:{}}}),J=i.querySelector("[data-hist-gastos]");if(J){const K=(Z,pe,Me,rt,H=1)=>({label:Z,data:Me,backgroundColor:c.map((W,te)=>w(pe,te,H)),borderColor:E,borderWidth:{top:2},borderSkipped:"bottom",borderRadius:rt?{topLeft:4,topRight:4}:0,maxBarThickness:38});Lt.push(new z(J,{type:"bar",data:{labels:L,datasets:[K("Préstamos",xe.prestamos,c.map(Z=>Z.desglose.prestamos.total),!1),K("Facturas",xe.facturas,c.map(Z=>Z.desglose.facturas.total),!1),K("Otros gastos",xe.otros,c.map(Z=>Z.desglose.otros.total),!1),K("Imprevistos",xe.imprevistos,c.map(Z=>Z.desglose.imprevistos.total),!P()),...P()?[K("Imprevistos estimados",xe.imprevistos,c.map(Z=>Z.desglose.reservaImprevistos),!0,$)]:[]]},plugins:[D],options:{...G,scales:O(!0),plugins:{legend:F([xe.prestamos,xe.facturas,xe.otros,xe.imprevistos,_(xe.imprevistos,$)]),tooltip:V(Z=>`Total: ${T(c[Z].desglose.gastosTotales+c[Z].desglose.reservaImprevistos)}`)}}}))}const X=i.querySelector("[data-hist-ahorro]");if(X){let K=0;const Z=c.map(H=>K=Math.round((K+H.desglose.margen)*100)/100),pe=c.some(H=>Math.abs(H.desglose.rendimientos??0)>=.005);let Me=0;const rt=c.map(H=>Me=Math.round((Me+H.desglose.margen+(H.desglose.rendimientos??0))*100)/100);Lt.push(new z(X,{type:"bar",data:{labels:L,datasets:[{type:"bar",label:"Margen del mes",data:c.map(H=>H.desglose.margen),backgroundColor:c.map((H,W)=>w(H.desglose.margen>=0?M:I,W)),borderRadius:4,borderSkipped:!1,maxBarThickness:38,order:2},{type:"line",label:"Ahorro acumulado",data:Z,borderColor:q,backgroundColor:q,borderWidth:2,pointRadius:4,pointHoverRadius:6,pointBorderColor:E,pointBorderWidth:2,tension:0,order:1},...pe?[{type:"line",label:"Saldo (con intereses)",data:rt,borderColor:j,backgroundColor:j,borderWidth:2,borderDash:[6,4],pointRadius:3,pointHoverRadius:5,pointBorderColor:E,pointBorderWidth:2,tension:0,order:0}]:[]]},plugins:[D],options:{...G,scales:O(!1),plugins:{legend:F([M,q,j]),tooltip:V(H=>{const W=c[H].desglose,me=[W.margenPct===null?"":`${W.margenPct.toFixed(0)} % de lo que ${c[H].mes>r?"entrará":"entra"}`];return W.reservaImprevistos>0&&me.push(`Descontados ${T(W.reservaImprevistos)} para imprevistos`),Math.abs(W.rendimientos??0)>=.005&&me.push(`Intereses y rentabilidad: ${gt(W.rendimientos)} (fuera del margen)`),me.filter(Boolean).join(`
`)})}}}))}}return B(i,"[data-hist-preset]",z=>{const L=z.getAttribute("data-hist-preset");if(ce.preset=L,L==="personalizado"){const O=c.map(R=>R.mes);ce.desde=ce.desde??O[0]??fe(r,-5),ce.hasta=ce.hasta??O[O.length-1]??fe(r,6)}h()}),ae(i,"[data-hist-desde], [data-hist-hasta]",()=>{var O,R;const z=(O=i.querySelector("[data-hist-desde]"))==null?void 0:O.value,L=(R=i.querySelector("[data-hist-hasta]"))==null?void 0:R.value;z&&(ce.desde=z),L&&(ce.hasta=L),h()}),ae(i,"[data-contar-imprevistos]",z=>{var R;const L=z.checked;let O=null;try{O=(R=t.onContarImprevistos)==null?void 0:R.call(t,L)}catch(G){console.error("[Otros meses] No se ha podido cambiar «Contar imprevistos»:",G)}t=O?{...O,doc:t.doc}:{...t,contarImprevistos:L},u=t.movimientos??[],h()}),B(i,"[data-hist-mes]",z=>S(z.getAttribute("data-hist-mes"))),B(i,"[data-hist-vista]",z=>{ce.vista=z.getAttribute("data-hist-vista"),i.querySelectorAll("[data-hist-vista]").forEach(R=>{const G=R.dataset.histVista===ce.vista;R.classList.toggle("active",G),R.setAttribute("aria-pressed",String(G))});const L=i.querySelector(".hist-fichas");L&&(L.innerHTML=g());const O=i.querySelector("[data-hist-detalle]");O&&(O.innerHTML=b()),A()}),h(),s.classList.remove("hidden"),i}const ge={preset:"alrededor"};function Ba(e,t,a,o){const s=t.slice(0,7);switch(e){case"ultimos12":return{desde:`${fe(s,-11)}-01`,hasta:t};case"anio":return{desde:`${t.slice(0,4)}-01-01`,hasta:`${t.slice(0,4)}-12-31`};case"proximos12":return{desde:Ge(t,1),hasta:Je(fe(s,12))};case"personalizado":return a&&o?a<=o?{desde:a,hasta:o}:{desde:o,hasta:a}:{desde:`${fe(s,-6)}-01`,hasta:Je(fe(s,6))};default:return{desde:`${fe(s,-6)}-01`,hasta:Je(fe(s,6))}}}const Ki=(e,t,a)=>`informe-${e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"financeapp"}-${t}-a-${a}.html`;function Ji(e){const t=e.doc??document,a=e.win??window,o=t.getElementById("modal-overlay"),s=Ne(t);if(!o||!s)return null;const n=s;function i(){const l=Ba(ge.preset,e.hoy,ge.desde,ge.hasta),u=(d,p,v)=>`<label class="inf-opcion${ge.preset===d?" activa":""}">
        <input type="radio" name="inf-periodo" value="${d}"${ge.preset===d?" checked":""}/>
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
      ${ge.preset==="personalizado"?`<div class="grid-2 mt-8">
              <div class="form-group"><label class="form-label" for="inf-desde">Desde</label><input class="form-input" type="date" id="inf-desde" value="${m(l.desde)}"/></div>
              <div class="form-group"><label class="form-label" for="inf-hasta">Hasta</label><input class="form-input" type="date" id="inf-hasta" value="${m(l.hasta)}"/></div>
            </div>`:`<p class="text-sm mt-8" style="color:var(--text3)">Del ${m(l.desde)} al ${m(l.hasta)}</p>`}
      <div class="flex gap-8 mt-16" style="justify-content:flex-end;flex-wrap:wrap">
        <button type="button" class="btn-secondary" data-inf-descargar>Descargar</button>
        <button type="button" class="btn-primary" data-inf-ver>Ver informe</button>
      </div>`}function r(){const l=Ba(ge.preset,e.hoy,ge.desde,ge.hasta);try{return{html:e.construir(l.desde,l.hasta),...l}}catch(u){return console.error("[informe] No se ha podido generar:",u),U("No se ha podido generar el informe","err"),null}}function c(l){const u=URL.createObjectURL(new Blob([l.html],{type:"text/html;charset=utf-8"})),d=t.createElement("a");d.href=u,d.download=Ki(e.proyecto,l.desde,l.hasta),t.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(u),6e4)}return ae(n,'input[name="inf-periodo"]',l=>{if(ge.preset=l.value,ge.preset==="personalizado"&&!ge.desde){const u=Ba("alrededor",e.hoy);ge.desde=u.desde,ge.hasta=u.hasta}i()}),ae(n,"#inf-desde, #inf-hasta",()=>{var l,u;ge.desde=((l=n.querySelector("#inf-desde"))==null?void 0:l.value)||ge.desde,ge.hasta=((u=n.querySelector("#inf-hasta"))==null?void 0:u.value)||ge.hasta}),B(n,"[data-inf-ver]",()=>{const l=r();if(!l)return;const u=URL.createObjectURL(new Blob([l.html],{type:"text/html;charset=utf-8"}));a.open(u,"_blank")||(c(l),U("El navegador no ha dejado abrir una pestaña: el informe se ha descargado")),setTimeout(()=>URL.revokeObjectURL(u),6e4)}),B(n,"[data-inf-descargar]",()=>{const l=r();l&&(c(l),U("Informe descargado"))}),i(),o.classList.remove("hidden"),n}const Ee=e=>Math.round(e*100),oe=e=>e/100,Ha=e=>e.tipo==="ingreso"?Math.abs(e.cuantia):-Math.abs(e.cuantia),la=(e,t)=>e<t?e:t,Qi=(e,t)=>e>t?e:t,Xi=e=>`${e<0?"−":"+"}${T(Math.abs(e))}`;function Zi(e){const t=e.hoy??se(),a=e.desde,o=e.hasta<e.desde?e.desde:e.hasta,s=Ge(o,1),n=(H,W)=>Ee(e.saldoEnFecha(H,W)),i=H=>e.cuentas.reduce((W,te)=>W+n(te,H),0),r=(H,W)=>e.ultimoSaldoConocido(H,W)||null,c=e.cuentas.map(H=>r(H,t)??"").reduce((H,W)=>W>H?W:H,""),l=!c||c<a?a:la(c,s),u=l>a,d=l<=o,p=e.generarExtracto(a,o,t).filter(H=>H.fecha>=a&&H.fecha<=o).sort((H,W)=>H.fecha.localeCompare(W.fecha)),v=H=>H.reduce((W,te)=>W+Ee(Ha(te)),0),g=(H,W)=>p.filter(te=>te.fecha>=H&&te.fecha<W),b=H=>{const W=na(H,e.gastos,e.prestamos,t),te=v(H),me=Ee(W.ingresosNetos),ct=Ee(W.gastosTotales),He=H.filter(lt=>lt.sourceType===pt).reduce((lt,Ft)=>lt+Ee(Math.abs(Ft.cuantia)),0);return{d:W,total:te,ingresos:me,gastos:ct,reserva:He,otros:te-(me-ct-He)}},y=i(a),f=b(g(a,l)),h=b(g(l,s)),S=y+f.total,C=u?i(l):y,x=u?C-S:0,E=C+h.total,M=h.reserva,I=[{concepto:`Saldo real al empezar (${a})`,importe:oe(y),saldo:!0}],q=(H,W)=>{const te=W?` ${W}`:"";I.push({concepto:`Ingresos previstos${te}`,nota:"netos de retenciones de nómina",importe:oe(H.ingresos)},{concepto:`Gastos previstos${te}`,importe:-oe(H.gastos)}),H.otros&&I.push({concepto:`Intereses y traspasos previstos${te}`,importe:oe(H.otros)}),H.reserva&&I.push({concepto:"Reserva para imprevistos",nota:e.imprevistos&&e.imprevistos.meses>0?`media de ${e.imprevistos.meses} ${e.imprevistos.meses===1?"mes":"meses"}`:void 0,importe:-oe(H.reserva)})};let j=0;u&&(q(f,"hasta el corte"),I.push({concepto:`Saldo previsto al ${l}`,importe:oe(S),saldo:!0}),I.push({concepto:"Diferencia con el saldo real",nota:x>=0?"tienes más de lo que preveías":"tienes menos de lo que preveías",importe:oe(x)}),j=I.length,I.push({concepto:`Saldo real al ${l}`,nota:"último saldo real conocido",importe:oe(C),saldo:!0}));let _=I.length;d&&(q(h,u?"desde el corte":""),_=I.length,I.push({concepto:`Saldo previsto al final (${o})`,importe:oe(E),saldo:!0}));const w=u?[{nombre:"Ingresos netos",importe:oe(f.ingresos)},{nombre:"Préstamos",importe:-f.d.prestamos.total},{nombre:"Facturas",importe:-f.d.facturas.total},{nombre:"Otros gastos",importe:-f.d.otros.total},{nombre:"Imprevistos",importe:-f.d.imprevistos.total},{nombre:"Intereses y traspasos",importe:oe(f.otros)}].filter(H=>Ee(H.importe)!==0):[],$=[];let P=y,A=y;for(const H of De(a.slice(0,7),o.slice(0,7))){const W=Qi(`${H}-01`,a),te=la(Ge(Je(H),1),s),me=b(g(W,te)),ct=P;let He,lt=0,Ft;if(te<=l)Ft="real",He=i(te),lt=He-ct-me.total;else if(W>=l)Ft="previsto",He=ct+me.total;else{Ft="en-curso";const wa=v(g(W,l));lt=C-(ct+wa),He=C+(me.total-wa)}A+=me.total;const iu=Ge(te,-1);$.push({mes:H,tipo:Ft,saldoInicial:oe(ct),ingresos:oe(me.ingresos),gastos:oe(me.gastos+me.reserva),reserva:oe(me.reserva),otros:oe(me.otros),desviacion:oe(lt),saldoFinal:oe(He),saldoPrevistoDesdeInicio:oe(A),conSaldoReal:e.cuentas.some(wa=>{const So=r(wa,la(te,l));return!!So&&So>W&&So<=Ge(iu,1)})}),P=He}const F=H=>{const W=new Map;for(const te of H)W.set(te.cuenta||"",(W.get(te.cuenta||"")??0)+Ee(Ha(te)));return W},D=F(g(a,l)),N=F(g(l,s)),k=new Set(e.cuentas.map(H=>H._id)),z=H=>[...H].filter(([W])=>!k.has(W)).reduce((W,[,te])=>W+te,0),L=e.cuentas.map(H=>{const W=n(H,a),te=u?n(H,l):W,me=W+(D.get(H._id)??0);return{_id:H._id,nombre:H.nombre,saldoInicio:oe(W),saldoReal:oe(te),saldoPrevisto:oe(u?me:W),diferencia:u?oe(te-me):0,saldoFinal:oe(te+(N.get(H._id)??0)),ultimoDato:r(H,t)}});let O=null;if(d){let H=C,W={saldo:H,fecha:l};for(const te of g(l,s))H+=Ee(Ha(te)),H<W.saldo&&(W={saldo:H,fecha:te.fecha});O={saldo:oe(W.saldo),fecha:W.fecha}}const R=[{fecha:a,real:oe(y),previstoInicio:oe(y)}];u||(R[0]={fecha:a,prevision:oe(y)});for(const H of $){const W=la(Je(H.mes),o);H.tipo==="real"?R.push({fecha:W,real:H.saldoFinal,previstoInicio:H.saldoPrevistoDesdeInicio}):H.tipo==="en-curso"?(R.push({fecha:l,real:oe(C),previstoInicio:oe(S),prevision:oe(C)}),R.push({fecha:W,previstoInicio:H.saldoPrevistoDesdeInicio,prevision:H.saldoFinal})):R.push({fecha:W,prevision:H.saldoFinal})}const G=[...R].reverse().find(H=>H.real!==void 0);G&&d&&G.prevision===void 0&&(G.prevision=G.real);const V=(H,W)=>Math.abs(H-W)<=1,J=H=>H.reduce((W,te)=>W+(te.saldo?0:Ee(te.importe)),0),X=[];u&&X.push({ok:V(y+J(I.slice(1,j)),C),texto:"El saldo real al empezar más lo previsto y la diferencia da el saldo real del corte."}),d&&X.push({ok:V(C+J(I.slice(j+1,_)),E),texto:`El saldo ${u?"real del corte":"real al empezar"} más lo previsto da el saldo final.`});const K=$[$.length-1];X.push({ok:!K||V(Ee(K.saldoFinal),E),texto:"La tabla mes a mes acaba en el mismo saldo que el puente."});const Z=H=>L.reduce((W,te)=>W+Ee(te[H]),0);if(X.push({ok:V(Z("saldoReal"),C)&&V(Z("saldoPrevisto")+(u?z(D):0),S)&&V(Z("saldoFinal")+z(N),E),texto:"La suma de las cuentas da el saldo total: el real, el previsto y el final."}),e.cuadroDeMando&&d){const H=e.cuadroDeMando,W=V(Ee(H.saldoFinal),E);X.push({ok:W,texto:W?"El saldo final coincide con el del cuadro de mando.":`El cuadro de mando prevé ${T(H.saldoFinal)} al final (${Xi(H.saldoFinal-oe(E))} respecto al informe).`})}const pe=[],Me=Ge(t,-30);for(const H of L)H.ultimoDato?H.ultimoDato<Me&&pe.push(`«${H.nombre}»: el último saldo real es del ${H.ultimoDato}. Actualízalo en Cuentas para que la comparación llegue hasta hoy.`):pe.push(`«${H.nombre}» no tiene ningún saldo real: cuenta como 0 €.`);const rt=$.filter(H=>H.tipo==="real"&&!H.conSaldoReal).map(H=>H.mes);return rt.length&&u&&pe.push(`Sin ningún saldo real anotado en ${rt.join(", ")}: la diferencia de ${rt.length===1?"ese mes":"esos meses"} aparece en el siguiente que sí lo tiene.`),u&&l<t&&l<=o&&pe.push(`El último saldo real es del ${l}: desde ese día hasta hoy el informe ya es previsión.`),{proyecto:e.proyecto,generadoEl:se(),desde:a,hasta:o,hoy:t,corte:l,tienePasado:u,tieneFuturo:d,saldoInicio:oe(y),saldoPrevistoCorte:oe(S),saldoCorte:oe(C),diferencia:oe(x),saldoFinal:oe(E),reservaImprevistos:oe(M),puente:I,previstoPasado:w,meses:$,cuentas:L,minimo:O,serie:R,comprobaciones:X,avisos:pe,imprevistos:e.imprevistos??null,contarImprevistos:e.contarImprevistos!==!1}}const le=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),er=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],$s=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],Ie=e=>{const[t,a,o]=e.split("-").map(Number);return`${o} ${$s[a-1]} ${t}`},tr=e=>{const[t,a]=e.split("-").map(Number);return`${er[a-1]} ${t}`},ue=e=>le(T(e)),Le=e=>`${e>.004?"+":e<-.004?"−":""}${le(T(Math.abs(e)))}`,Xe=e=>e>.004?"pos":e<-.004?"neg":"",ke={real:"#1f6fd1",previstoInicio:"#8a94a6",prevision:"#0f9d6b",hoy:"#b4232c"};function ar(e){const t=e.serie;if(t.length<2)return"";const a=760,o=260,s={izq:70,der:16,arr:14,aba:30},n=I=>new Date(`${I}T00:00:00`).getTime(),i=n(t[0].fecha),r=n(t[t.length-1].fecha),c=t.flatMap(I=>[I.real,I.previstoInicio,I.prevision].filter(q=>q!==void 0));e.minimo&&c.push(e.minimo.saldo);let l=Math.min(...c),u=Math.max(...c);const d=(u-l)*.08||Math.abs(u)*.05||1;l-=d,u+=d;const p=I=>s.izq+(n(I)-i)/Math.max(1,r-i)*(a-s.izq-s.der),v=I=>s.arr+(1-(I-l)/(u-l))*(o-s.arr-s.aba),g=(I,q)=>{const j=t.filter($=>$[I]!==void 0);if(j.length<2)return"";const _=j.map(($,P)=>`${P?"L":"M"}${p($.fecha).toFixed(1)},${v($[I]).toFixed(1)}`).join(" "),w=j.map($=>`<circle cx="${p($.fecha).toFixed(1)}" cy="${v($[I]).toFixed(1)}" r="3" fill="${ke[I]}"/>`).join("");return`<path d="${_}" fill="none" stroke="${ke[I]}" stroke-width="2" ${q}/>${w}`},b=new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",notation:"compact",maximumFractionDigits:1}),f=Array.from({length:5},(I,q)=>l+(u-l)*q/4).map(I=>`<line x1="${s.izq}" x2="${a-s.der}" y1="${v(I).toFixed(1)}" y2="${v(I).toFixed(1)}" stroke="#e6e9ef"/><text x="${s.izq-8}" y="${(v(I)+4).toFixed(1)}" text-anchor="end" class="eje">${le(b.format(I))}</text>`).join(""),h=t.map(I=>I.fecha),S=Math.max(1,Math.ceil(h.length/8)),C=h.filter((I,q)=>q%S===0||q===h.length-1).map(I=>{const[q,j]=I.split("-").map(Number);return`<text x="${p(I).toFixed(1)}" y="${o-8}" text-anchor="middle" class="eje">${$s[j-1]} ${String(q).slice(2)}</text>`}).join(""),x=e.tienePasado&&e.tieneFuturo?`<line x1="${p(e.corte).toFixed(1)}" x2="${p(e.corte).toFixed(1)}" y1="${s.arr}" y2="${o-s.aba}" stroke="${ke.hoy}" stroke-dasharray="3 3"/><text x="${(p(e.corte)+4).toFixed(1)}" y="${s.arr+10}" class="eje" fill="${ke.hoy}">último saldo real</text>`:"",E=e.minimo?`<circle cx="${p(e.minimo.fecha).toFixed(1)}" cy="${v(e.minimo.saldo).toFixed(1)}" r="5" fill="none" stroke="${ke.hoy}" stroke-width="2"/>`:"",M=`Saldo real de ${ue(e.saldoInicio)} al empezar${e.tienePasado?` y ${ue(e.saldoCorte)} el ${le(Ie(e.corte))}`:""}; previsto ${ue(e.saldoFinal)} al final.`;return`<figure class="grafica">
    <svg viewBox="0 0 ${a} ${o}" role="img" aria-label="${M}">
      ${f}${C}${x}
      ${g("previstoInicio",'stroke-dasharray="2 4"')}
      ${g("real","")}
      ${g("prevision",'stroke-dasharray="7 4"')}
      ${E}
    </svg>
    <figcaption>
      <span><i style="background:${ke.real}"></i>Saldo real</span>
      ${e.tienePasado?`<span><i class="punteada" style="border-color:${ke.previstoInicio}"></i>Lo previsto al empezar el periodo</span>`:""}
      ${e.tieneFuturo?`<span><i class="discontinua" style="border-color:${ke.prevision}"></i>Previsión desde el último saldo real</span>`:""}
      ${e.minimo?'<span><i class="anillo"></i>Saldo mínimo previsto</span>':""}
    </figcaption>
  </figure>`}function or(e){return`<div class="tabla-ancha"><table class="puente"><tbody>${e.map(a=>a.saldo?`<tr class="saldo"><th scope="row">${le(a.concepto)}</th><td class="num">${ue(a.importe)}</td></tr>`:`<tr><th scope="row">${le(a.concepto)}${a.nota?`<span class="nota">${le(a.nota)}</span>`:""}</th><td class="num ${Xe(a.importe)}">${Le(a.importe)}</td></tr>`).join("")}</tbody></table></div>`}function sr(e){const t={real:"Real","en-curso":"Real + previsto",previsto:"Previsto"},a=e.some(s=>s.tipo!=="previsto"),o=e.map(s=>`<tr class="${s.tipo}">
      <th scope="row">${le(tr(s.mes))}<span class="nota">${t[s.tipo]}${s.tipo!=="previsto"&&!s.conSaldoReal?" · sin saldo anotado":""}${s.reserva>0?` · gastos con ${ue(s.reserva)} de reserva para imprevistos`:""}</span></th>
      <td class="num">${ue(s.saldoInicial)}</td>
      <td class="num pos">${ue(s.ingresos)}</td>
      <td class="num neg">${ue(s.gastos)}</td>
      <td class="num tenue">${Le(s.otros)}</td>
      ${a?`<td class="num ${Xe(s.desviacion)}">${s.tipo==="previsto"?"—":Le(s.desviacion)}</td>`:""}
      <td class="num fuerte">${ue(s.saldoFinal)}</td>
    </tr>`).join("");return`<div class="tabla-ancha"><table class="datos meses">
    <thead><tr>
      <th>Mes</th><th class="num">Saldo inicial</th><th class="num" title="Ingresos previstos, netos">Ingresos</th><th class="num" title="Gastos previstos">Gastos</th>
      <th class="num" title="Intereses y traspasos previstos: lo que mueve el saldo sin ser ingreso ni gasto">Otros</th>
      ${a?'<th class="num" title="Saldo real menos el saldo que daban las previsiones">Diferencia</th>':""}
      <th class="num">Saldo final</th>
    </tr></thead>
    <tbody>${o}</tbody>
  </table></div>
  <p class="pie-tabla">Ingresos y gastos son siempre los previstos. En cada fila, saldo inicial + ingresos − gastos + otros${a?" + diferencia":""} = saldo final. ${a?"En los meses pasados el saldo final es el real de tus cuentas, y la diferencia es lo que no explican las previsiones.":""} En los meses de previsión, el saldo final es el previsto.</p>`}function nr(e){if(!e.tienePasado)return"";const t=e.previstoPasado.map(o=>`<tr><th scope="row">${le(o.nombre)}</th><td class="num ${Xe(o.importe)}">${Le(o.importe)}</td></tr>`).join(""),a=e.saldoPrevistoCorte-e.saldoInicio;return`<section>
    <h2>2 · El pasado: saldo previsto frente a saldo real</h2>
    <p class="intro">Del ${le(Ie(e.desde))} al ${le(Ie(e.corte))}, el último saldo real que tienes anotado. Lo real es el saldo de tus cuentas; lo previsto, lo que tus estimaciones, nóminas y préstamos decían que pasaría con él. No se mira movimiento a movimiento: solo si el saldo cuadra.</p>
    <div class="cifras">
      <div><span>Debías tener</span><strong>${ue(e.saldoPrevistoCorte)}</strong><em>saldo al empezar + lo previsto</em></div>
      <div><span>Tienes</span><strong>${ue(e.saldoCorte)}</strong><em>saldo real · ${le(Ie(e.corte))}</em></div>
      <div class="${Xe(e.diferencia)}"><span>Diferencia</span><strong>${Le(e.diferencia)}</strong><em>${e.diferencia>=0?"mejor de lo previsto":"peor de lo previsto"}</em></div>
    </div>
    ${t?`<h3>Lo que estaba previsto en ese tramo</h3>
    <div class="tabla-ancha"><table class="datos"><thead><tr><th>Grupo</th><th class="num">Previsto</th></tr></thead>
      <tbody>${t}</tbody>
      <tfoot><tr><th scope="row">Total previsto</th><td class="num ${Xe(a)}">${Le(a)}</td></tr></tfoot>
    </table></div>
    <p class="pie-tabla">Solo previsto: el informe no reparte la diferencia entre grupos, porque se hace contra el saldo de las cuentas. Mira en la tabla mes a mes en qué meses aparece.</p>`:""}
  </section>`}function ir(e){const t=e.tienePasado,a=e.cuentas.map(i=>`<tr><th scope="row">${le(i.nombre)}</th>
      <td class="num">${ue(i.saldoInicio)}</td>
      ${t?`<td class="num">${ue(i.saldoPrevisto)}</td><td class="num">${ue(i.saldoReal)}</td><td class="num ${Xe(i.diferencia)}">${Le(i.diferencia)}</td>`:""}
      <td class="num">${e.tieneFuturo?ue(i.saldoFinal):"—"}</td>
      <td>${i.ultimoDato?le(Ie(i.ultimoDato)):"ninguno"}</td></tr>`).join(""),o=e.cuentas.reduce((i,r)=>i+r.saldoPrevisto,0),s=e.cuentas.reduce((i,r)=>i+r.saldoFinal,0),n=t&&Math.abs(o-e.saldoPrevistoCorte)>=.01||Math.abs(s-e.saldoFinal)>=.01;return`<section>
    <h2>4 · Cuentas</h2>
    <div class="tabla-ancha"><table class="datos"><thead><tr><th>Cuenta</th><th class="num">Al empezar</th>
      ${t?`<th class="num">Previsto al ${le(Ie(e.corte))}</th><th class="num">Real al ${le(Ie(e.corte))}</th><th class="num">Diferencia</th>`:""}
      <th class="num">Al final (previsto)</th><th>Último saldo anotado</th></tr></thead>
      <tbody>${a}</tbody>
      <tfoot><tr><th scope="row">Total</th><td class="num">${ue(e.saldoInicio)}</td>
      ${t?`<td class="num">${ue(e.saldoPrevistoCorte)}</td><td class="num">${ue(e.saldoCorte)}</td><td class="num ${Xe(e.diferencia)}">${Le(e.diferencia)}</td>`:""}
      <td class="num">${e.tieneFuturo?ue(e.saldoFinal):"—"}</td><td></td></tr></tfoot>
    </table></div>
    ${n?'<p class="pie-tabla">El total no es la suma de las filas porque hay previsiones sin cuenta asignada o de cuentas archivadas: cuentan en el total, no en ninguna fila.</p>':""}
  </section>`}function rr(e){const t=`Informe · ${e.proyecto} · ${Ie(e.desde)} – ${Ie(e.hasta)}`,a=e.comprobaciones.map(n=>`<li class="${n.ok?"ok":"mal"}"><span aria-hidden="true">${n.ok?"✓":"✗"}</span> ${le(n.texto)}${n.ok?"":" <strong>No cuadra.</strong>"}</li>`).join(""),o=e.avisos.map(n=>`<li>${le(n)}</li>`).join(""),s=e.tieneFuturo?`<div><span>Previsto al final</span><strong>${ue(e.saldoFinal)}</strong><em>${le(Ie(e.hasta))}${e.reservaImprevistos>0?` · apartados ${ue(e.reservaImprevistos)} para imprevistos`:""}</em></div>

       ${e.minimo?`<div class="${e.minimo.saldo<0?"neg":""}"><span>Saldo mínimo previsto</span><strong>${ue(e.minimo.saldo)}</strong><em>${le(Ie(e.minimo.fecha))}</em></div>`:""}`:"";return`<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${le(t)}</title>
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
  figcaption i.anillo { width: 10px; height: 10px; border: 2px solid ${ke.hoy}; border-radius: 50%; }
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
    <h1>Informe financiero · ${le(e.proyecto)}</h1>
    <p>Del ${le(Ie(e.desde))} al ${le(Ie(e.hasta))} · ${e.tienePasado&&e.tieneFuturo?`saldo real hasta el ${le(Ie(e.corte))}, previsión desde entonces`:e.tieneFuturo?"todo el periodo es previsión":"todo el periodo tiene saldo real"} · generado el ${le(Ie(e.generadoEl))}</p>
  </header>

  <section>
    <h2 style="border-top:0;margin-top:0">1 · Resumen: del saldo inicial al final</h2>
    <div class="cifras">
      <div><span>Saldo al empezar</span><strong>${ue(e.saldoInicio)}</strong><em>real</em></div>
      ${e.tienePasado?`<div><span>Último saldo real</span><strong>${ue(e.saldoCorte)}</strong><em>${le(Ie(e.corte))}</em></div><div class="${Xe(e.diferencia)}"><span>Frente a lo previsto</span><strong>${Le(e.diferencia)}</strong><em>${e.diferencia>=0?"mejor":"peor"} de lo previsto</em></div>`:""}
      ${s}
    </div>
    ${ar(e)}
    <h3>El puente de saldo</h3>
    <p class="intro">Cada línea suma a la anterior. Lo real es el saldo de tus cuentas; lo previsto, tus estimaciones, nóminas y préstamos. El último saldo real anotado cierra el pasado y abre la previsión.</p>
    ${or(e.puente)}
  </section>

  ${nr(e)}

  <section>
    <h2>3 · Mes a mes</h2>
    ${sr(e.meses)}
  </section>

  ${ir(e)}

  <section>
    <h2>5 · Comprobaciones</h2>
    <ul class="comprobaciones">${a}</ul>
    ${o?`<h3>A tener en cuenta</h3><ul class="avisos">${o}</ul>`:""}
  </section>

  <footer>Generado con FinanceApp. Las cifras previstas son estimaciones: dependen de los gastos, nóminas y préstamos que tengas dados de alta.${e.imprevistos&&e.imprevistos.meses>0&&e.tieneFuturo?` ${e.contarImprevistos?`La previsión aparta para imprevistos la media de lo marcado como imprevisto en ${e.imprevistos.meses} meses (${ue(e.imprevistos.mediaMensual)}/mes).`:`«Contar imprevistos» está apagado: la previsión no aparta nada para imprevistos (la media de lo marcado es ${ue(e.imprevistos.mediaMensual)}/mes).`}`:""}</footer>
</main>
</body>
</html>`}const cr=[6,12,24],Ga=12;function xs(e,t){const a=Q(e),o=new Date(a.getFullYear(),a.getMonth()+t,1),s=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();return o.setDate(Math.min(a.getDate(),s)),ne(o)}function lr(e){return cr.includes(Number(e))?Number(e):Ga}function Is(e,t){const a=lr(t);return{desde:xs(e,-a),hasta:xs(e,a)}}function dr(e,t){if(e.periodoModo==="especifico")return e;const{desde:a,hasta:o}=Is(t,e.periodoMeses??Ga);return e.dashboardStart===a&&e.dashboardEnd===o?e:{...e,dashboardStart:a,dashboardEnd:o}}function ur(e,t,a){if(t.periodoModo!==e.periodoModo||t.periodoModo==="especifico"||!(t.dashboardStart!==e.dashboardStart||t.dashboardEnd!==e.dashboardEnd))return t;const{desde:s,hasta:n}=Is(a,t.periodoMeses??Ga);return t.dashboardStart===s&&t.dashboardEnd===n?t:{...t,periodoModo:"especifico"}}function pr(e,t,a){const o=e||[];if(!o.length)return t;const s=o.find(i=>i.año===a);if(s)return s.tramos;const n=o.filter(i=>i.año<a).sort((i,r)=>r.año-i.año);return n.length?n[0].tramos:t}function vt(e,t){return a=>pr(e,t,a)}const at=11,ws=[[0,19],[12450,24],[20200,30],[35200,37],[6e4,45],[3e5,47]],Cs=[[0,19],[6e3,21],[5e4,23],[2e5,27],[3e5,28]];function Va(e){return{_id:"default",nombre:"Default",descripcion:"Cuenta principal",saldo:0,saldoInicial:0,fechaInicialSaldo:e,historicoSaldos:[],interes:0,periodoCobro:"mensual",activo:!0,simulacion:!1,esCuentaPrincipal:!0,modeloFondo:"cuenta",aportaciones:[],planAportaciones:[]}}const Ss="default";function Ms(){return{_id:Ss,nombre:"Yo",esPorDefecto:!0,activo:!0}}function Ua(e,t){return{dashboardStart:e,dashboardEnd:t,fechaReferencia:e,colchonMeses:6,colchonTipo:"meses",colchonFijo:0,colchonPuntos:[],showColchon:!0,margenesSeguridad:[],usarInflacion:!1,tramos_irpf:ws,tramosGananciasCapital:Cs,showExecSummary:!0,showCriticos:!0,showHistorico:!0,histCuenta:"",analisisCollapsed:!1,activeTagsFilter:[],cierreOmitidos:[],tagCategorias:[],tagGrupos:[],saludUmbralAhorroVerde:20,saludUmbralAhorroAmarillo:10,saludUmbralDTIVerde:30,saludUmbralDTIAmarillo:40,saludRegla:[50,30,20],saludExcluirHipoteca:!1,saludTagHipoteca:"hipoteca",storageMode:"local",autoSave:!1,autoSaveInterval:15,autoLogoutMinutos:0,onboardingDone:!1,features:{}}}function Ya(e,t){return{loans:[],expenses:[],accounts:[Va(e)],nominas:[],transacciones:[],puntosControl:[],inflacion:[],tramosIRPFHistorico:[],tramosGananciasCapitalHistorico:[],personas:[Ms()],config:Ua(e,t)}}const Te=e=>Array.isArray(e)?e:[],mr=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:{};function kt(e){if(Array.isArray(e.escenarioIds))return e;const t=e.escenarioId?[e.escenarioId]:[],{escenarioId:a,...o}=e;return{...o,escenarioIds:t}}function Es(e){if(!e||typeof e!="string")return"";if(e.startsWith("dia:")||e.startsWith("nthweekday:"))return e;if(e==="ultimo")return"dia:ultimo";if(e==="primer-lunes")return"nthweekday:1:1";const t=parseInt(e);return isNaN(t)?"":`dia:${t}`}function Wa(e){const{varianza:t,inflacion:a,...o}=e;return o}function fr(e,t){const{hoyISO:a,finISO:o}=t,s={...e},n=mr(e.config),r={...Ua(a,o)};for(const[u,d]of Object.entries(n))d!=null&&(r[u]=d);delete r.saldoInicial,delete r.saldoInicialFecha,delete r.inflacionGlobal,delete r.showMC,delete r.mcIteraciones,(!Array.isArray(r.tramos_irpf)||r.tramos_irpf.length===0)&&(r.tramos_irpf=ws),(!Array.isArray(r.tramosGananciasCapital)||r.tramosGananciasCapital.length===0)&&(r.tramosGananciasCapital=Cs),(!Array.isArray(r.saludRegla)||r.saludRegla.length!==3)&&(r.saludRegla=[50,30,20]),(typeof r.features!="object"||r.features===null||Array.isArray(r.features))&&(r.features={}),s.config=r;let c=Te(e.accounts).map(u=>{const d={saldoInicial:0,fechaInicialSaldo:a,historicoSaldos:[],interes:0,periodoCobro:"mensual",activo:!0,simulacion:!1,esCuentaPrincipal:!1,aportaciones:[],planAportaciones:[],bloqueoMeses:120,impuestoRetirada:0,grupoNomina:"",...u};return d.modeloFondo||(d.modeloFondo=d.esFondoPension?"pension":"cuenta"),delete d.esFondoPension,Array.isArray(d.historicoSaldos)||(d.historicoSaldos=[]),kt(d)});c.length===0&&(c=[Va(a)]);const l=c.filter(u=>u.esCuentaPrincipal);if(l.length===0){const u=c.find(d=>d._id==="default")||c[0];c=c.map(d=>({...d,esCuentaPrincipal:d._id===u._id}))}else if(l.length>1){let u=!1;c=c.map(d=>d.esCuentaPrincipal?u?{...d,esCuentaPrincipal:!1}:(u=!0,d):d)}return s.accounts=c,s.expenses=Te(e.expenses).map(u=>{const d={basico:!1,activo:!0,tags:[],historialPrecios:[],...u};return Array.isArray(d.tags)||(d.tags=[]),Array.isArray(d.historialPrecios)||(d.historialPrecios=[]),d.diaPago=Es(d.diaPago),Wa(kt(d))}),s.loans=Te(e.loans).map(u=>{const d={tipoTasa:"fijo",mostrarFechaFinEnDashboard:!0,basico:!0,tags:[],activo:!0,amortizaciones:[],...u};return Array.isArray(d.tags)||(d.tags=[]),d.diaPago=Es(d.diaPago),d.amortizaciones=Te(d.amortizaciones).map(p=>kt(p)),Wa(kt(d))}),s.nominas=Te(e.nominas).map(u=>{const d={activo:!0,nPagas:12,irpfModo:"auto",irpfPct:0,bruto:0,representacion:"detallado",tags:[],fechaFin:null,cuenta:"default",grupoNomina:"",mesActualizacionIPC:null,retribucionFlexible:[],...u};return Array.isArray(d.tags)||(d.tags=[]),Array.isArray(d.retribucionFlexible)||(d.retribucionFlexible=[]),Wa(kt(d))}),s.goals=Te(e.goals).map((u,d)=>{const p=Array.isArray(u.cuentaIds)?u.cuentaIds:u.cuentaId?[u.cuentaId]:[],{cuentaId:v,...g}=u;return{prioridad:d+1,completado:!1,usarColchon:!0,targetAmount:0,...g,cuentaIds:p}}),s.inflacion=Te(e.inflacion),s.tramosIRPFHistorico=Te(e.tramosIRPFHistorico),s.tramosGananciasCapitalHistorico=Te(e.tramosGananciasCapitalHistorico),s.escenarios=Te(e.escenarios).map(({inversiones:u,...d})=>d),s}const bt=e=>Array.isArray(e)?e:[];let Ka=0;function gr(e){return Ka+=1,`${e}_${Ka.toString(36)}`}const vr=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e),br=e=>typeof e=="number"&&Number.isFinite(e);function hr(e,t){const a={...e};Ka=0;const o=bt(e.transacciones),s=bt(e.puntosControl),n=[...s],i=new Set(s.map(l=>`${l.cuentaId}|${l.fecha}`)),r=(l,u,d,p)=>{if(!vr(u)||!br(d))return;const v=`${l}|${u}`;i.has(v)||(i.add(v),n.push({_id:gr("pc"),fecha:u,cuentaId:l,saldoCts:Ae(d),...typeof p=="string"&&p?{nota:p}:{}}))};for(const l of bt(e.accounts)){const u=typeof l._id=="string"?l._id:null;if(u)for(const d of bt(l.historicoSaldos))r(u,d.fecha,d.saldo,d.nota)}const c=bt(e.history);if(c.length>0){const l=bt(e.accounts),u=l.find(p=>p.esCuentaPrincipal)||l.find(p=>p.activo)||l[0],d=typeof(u==null?void 0:u._id)=="string"?u._id:"default";for(const p of c){const v=typeof p.cuenta=="string"?p.cuenta:typeof p.cuentaId=="string"?p.cuentaId:d;r(v,p.fecha,p.saldo,p.nota)}}return delete a.history,a.transacciones=o,a.puntosControl=n.sort((l,u)=>String(l.fecha).localeCompare(String(u.fecha))),a}const Ja=e=>Array.isArray(e)?e:[],yr=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e),$r=e=>typeof e=="number"&&Number.isFinite(e)&&e>0;let Qa=0;function xr(){return Qa+=1,`tx_hp_${Qa.toString(36)}`}function Ir(e,t){const a={...e};Qa=0;const o=[...Ja(e.transacciones)],s=new Set(o.map(i=>`${i.estimacionId}|${i.fecha}|${i.importeCts}`)),n=Ja(e.expenses).map(i=>{const r=Ja(i.historialPrecios),c=typeof i._id=="string"?i._id:null,l=typeof i.cuenta=="string"&&i.cuenta?i.cuenta:"default",u=i.tipo==="ingreso"?"ingreso":"gasto",d=Array.isArray(i.tags)?i.tags.filter(g=>typeof g=="string"):[];if(c)for(const g of r){if(!g||!yr(g.fecha)||!$r(g.cuantia))continue;const b=u==="ingreso"?Ae(g.cuantia):-Ae(g.cuantia),y=`${c}|${g.fecha}|${b}`;s.has(y)||(s.add(y),o.push({_id:xr(),fecha:g.fecha,cuentaId:l,importeCts:b,concepto:typeof i.concepto=="string"?i.concepto:"Movimiento",tags:d,estimacionId:c,tipo:u,origen:"importado",nota:typeof g.nota=="string"&&g.nota?g.nota:"Importado del historial de precios"}))}const{historialPrecios:p,...v}=i;return v});return a.expenses=n,a.transacciones=o.sort((i,r)=>String(i.fecha).localeCompare(String(r.fecha))),a}const As=e=>Array.isArray(e)?e:[],Ze=(e,t="")=>typeof e=="string"&&e.trim()?e:t,ht=(e,t=0)=>typeof e=="number"&&Number.isFinite(e)?e:t,wr=e=>typeof e=="string"&&/^\d{4}-\d{2}/.test(e)?e.slice(0,7):null;function Cr(e,t){var u;const a={...e};if(Array.isArray(a.planes))return a;const o=As(a.goals),s=As(a.accounts),n=s.map(d=>{const p=ht(d.bloqueoMeses,0);return{_id:`veh_${Ze(d._id,"x")}`,nombre:Ze(d.nombre,"Cuenta"),rentabilidadRealAnual:ht(d.interes,0)/100,liquidez:d.modeloFondo==="pension"?"BLOQUEADA_HASTA_JUBILACION":p>0?"MEDIA":"INMEDIATA",fiscalidadRetirada:ht(d.impuestoRetirada,0)/100,topeAportacionAnual:d.modeloFondo==="pension"?Ae(1500):null,riesgo:d.modeloFondo==="pension"?"MEDIO":"NULO",cuentaId:Ze(d._id,""),prestamoId:null,esDeuda:!1,revisarRentabilidad:ht(d.interes,0)>0}}),i=new Map(s.map((d,p)=>[Ze(d._id,""),n[p]._id])),r=((u=n[0])==null?void 0:u._id)??"",c=o.map((d,p)=>{const v=Array.isArray(d.cuentaIds)?d.cuentaIds.map(b=>Ze(b,"")):[],g=wr(d.targetDate);return{_id:Ze(d._id,`obj_mig_${p}`),nombre:Ze(d.nombre,`Objetivo ${p+1}`),tipo:"AHORRO_OBJETIVO",importeObjetivo:Ae(ht(d.targetAmount,0)),fechaLimite:g,prioridad:ht(d.prioridad,p+1),modoAsignacion:g?"CUOTA_POR_FECHA":"ABSORBE_TODO",vehiculoId:i.get(v[0])??r,saldoActual:0,estado:d.completado===!0?"COMPLETADO":"PENDIENTE",notas:Ze(d.notas,"")}}),l={_id:"plan_base",nombre:"Plan base",fechaInicio:t.hoyISO.slice(0,7),horizonteMeses:480,pctDisfrute:0,notas:o.length>0?"Creado al migrar los objetivos de ahorro anteriores. Revisa los saldos de partida y las rentabilidades reales.":"",activo:!0,perfil:{netoMensual:0,gastosFijosMensuales:0,manual:!1},vehiculos:n,objetivos:c,eventos:[],creadoEn:t.hoyISO};return a.planes=[l],a}function Sr(e,t){const a={...e},o=Array.isArray(a.personas)?a.personas:[];return o.some(s=>(s==null?void 0:s._id)===Ss)||(a.personas=[Ms(),...o]),a}const Ot=e=>Array.isArray(e)?e:[];function da(e){const{escenarioIds:t,...a}=e;return Array.isArray(a.amortizaciones)&&(a.amortizaciones=a.amortizaciones.map(o=>{const{escenarioIds:s,...n}=o;return n})),a}function Mr(e){return e._id!=="plan_base"?!0:Array.isArray(e.objetivos)&&e.objetivos.length>0}function Er(e,t){const a={...e};if(a.escenarios===void 0&&a.planes===void 0&&a.goals===void 0)return a;if(a.loans=Ot(a.loans).map(da),a.expenses=Ot(a.expenses).map(da),a.nominas=Ot(a.nominas).map(da),a.accounts=Ot(a.accounts).map(da),delete a.escenarios,a.config&&typeof a.config=="object"){const{escenarioActivo:s,...n}=a.config;a.config=n}delete a.goals;const o=Ot(a.planes).filter(Mr);return o.length>0&&(console.warn(`[migración 010] Se archivan ${o.length} plan(es) del planificador retirado en _migracion010_planesArchivados.`),a._migracion010_planesArchivados=o),delete a.planes,a}const Ps="supuesto-archivado",yt=e=>Array.isArray(e)?e:[],qs=e=>Array.isArray(e.escenarioIds)&&e.escenarioIds.length>0;function Ar(e){return e._id!=="plan_base"?!0:Array.isArray(e.objetivos)&&e.objetivos.length>0}function Pr(e,t){const a={...e};let o=0;const s=[],n=c=>{const{escenarioIds:l,...u}=c;if(!qs(c))return u;o+=1;const d=Array.isArray(u.tags)?u.tags:[];return{...u,activo:!1,tags:d.includes(Ps)?d:[...d,Ps]}};a.expenses=yt(a.expenses).map(n),a.nominas=yt(a.nominas).map(n),a.accounts=yt(a.accounts).map(c=>{if(c._id==="default"||c.esCuentaPrincipal){const{escenarioIds:l,...u}=c;return u}return n(c)}),a.loans=yt(a.loans).map(c=>{const l=n(c);if(Array.isArray(l.amortizaciones)){const u=[];for(const d of l.amortizaciones){const{escenarioIds:p,...v}=d;qs(d)?s.push({...v,loanId:String(c._id??""),loanNombre:c.nombre}):u.push(v)}l.amortizaciones=u}return l});const i=[...yt(a._migracion010_planesArchivados),...yt(a.planes).filter(Ar)];delete a._migracion010_planesArchivados,delete a.planes,delete a.goals,delete a.escenarios;const r=a.config&&typeof a.config=="object"?{...a.config}:{};if(delete r.escenarioActivo,i.length>0||s.length>0||o>0){const c=r.archivoMigracion011??{},l={planes:[...c.planes??[],...i],amortizaciones:[...c.amortizaciones??[],...s],desactivados:(c.desactivados??0)+o};r.archivoMigracion011=l}return(a.config!==void 0||r.archivoMigracion011)&&(a.config=r),a}const qr=[{version:5,describe:"Formaliza el esquema; limpia restos de features eliminadas; añade config.features",migrate:fr},{version:6,describe:"Contabilidad real: crea transacciones y puntosControl (importa historicoSaldos y la clave history)",migrate:hr},{version:7,describe:"Retira historialPrecios: cada entrada pasa a ser una transacción real enlazada a su estimación",migrate:Ir},{version:8,describe:"Gestor de objetivos: absorbe `goals` dentro de un Plan, con un vehículo por cuenta",migrate:Cr},{version:9,describe:"Personas: siembra la persona por defecto («Yo») donde ya caía todo implícitamente",migrate:Sr},{version:10,describe:"Simplificación: retira escenarios/supuestos, objetivos de ahorro antiguos y el planificador financiero",migrate:Er},{version:11,describe:"Termina la 010: desactiva lo que solo existía en un supuesto, archiva planes y retira las claves huérfanas",migrate:Pr}],Fs=["history","escenarios","planes","goals"],Fr=["escenarios","planes","goals"];function _s(e,t,a){let o=e;const s=[];for(const n of[...qr].sort((i,r)=>i.version-r.version))(t??0)>=n.version||(o=n.migrate(o,a),s.push(n.version));return{state:o,applied:s}}const Fe="state_",Bt="state__schemaVersion",$t="financeapp_",Xa="state__modificadoEn",Ds="financeapp:sin-espacio";function _r(){try{typeof window<"u"&&window.dispatchEvent(new CustomEvent(Ds))}catch{}}function Ts(e=localStorage,t=$t){const a=o=>`${t}${o}`;return{get(o){try{const s=e.getItem(a(o));return s===null?null:JSON.parse(s)}catch{return null}},set(o,s){try{e.setItem(a(o),JSON.stringify(s)),o!==Xa&&e.setItem(a(Xa),JSON.stringify(Date.now()))}catch(n){console.error("No se pudo guardar en localStorage:",o,n),_r()}},remove(o){try{e.removeItem(a(o))}catch{}},keys(){const o=[];for(let s=0;s<e.length;s++){const n=e.key(s);n!=null&&n.startsWith(t)&&o.push(n.slice(t.length))}return o}}}function Dr(e=localStorage,t=$t){const a=[];for(let s=0;s<e.length;s++){const n=e.key(s);n!=null&&n.startsWith(Fe)&&!n.startsWith(t)&&a.push(n)}const o=[];for(const s of a)try{const n=e.getItem(s);n!==null&&e.getItem(`${t}${s}`)===null&&(e.setItem(`${t}${s}`,n),o.push(s)),e.removeItem(s)}catch{}return o}function Tr({ventanaMs:e=15e3,ahora:t=()=>Date.now()}={}){let a=null;function o(){return a?t()-a.cuando>e?(a=null,null):a:null}return{registrar(s){a={...s,cuando:t()}},pendiente:o,tomar(){const s=o();return a=null,s},limpiar(){a=null}}}const zr={expenses:{articulo:"El",que:"gasto"},accounts:{articulo:"La",que:"cuenta"},loans:{articulo:"El",que:"préstamo"},nominas:{articulo:"La",que:"nómina"},inflacion:{articulo:"El",que:"periodo de inflación"},transacciones:{articulo:"El",que:"movimiento"},puntosControl:{articulo:"El",que:"punto de control"}};function jr(e,t){const a=zr[e]??{articulo:"El",que:"elemento"},o=t.concepto??t.nombre??t.titulo??(t.year!==void 0?String(t.year):null);return o?`${a.articulo} ${a.que} «${String(o)}»`:`${a.articulo} ${a.que}`}function Rr(e){return ne(new Date(e.getFullYear()+1,e.getMonth(),e.getDate()))}function Nr({adapter:e,hoy:t}){const a=t??new Date,o=ne(a),s=()=>t?o:se(),n=Rr(a);let i=Ya(o,n);const r=new Set;let c=[];const l=Tr();function u(D){for(const N of r)N(D)}function d(D){e.set(`${Fe}${D}`,i[D])}function p(){const D={};for(const L of Object.keys(i)){const O=e.get(`${Fe}${L}`);O!==null&&(D[L]=O)}for(const L of Fs){const O=e.get(`${Fe}${L}`);O!==null&&(D[L]=O)}const N=e.get(Bt),{state:k,applied:z}=_s(D,N,{hoyISO:o,finISO:n});if(i=v(k),g(),z.length>0){for(const L of Object.keys(i))d(L);e.set(Bt,at);for(const L of Fr)e.remove(`${Fe}${L}`)}return c=z,{applied:z}}function v(D){const N=Ya(o,n),k={...N,...D};for(const L of Object.keys(N))L!=="config"&&(Array.isArray(k[L])||(k[L]=N[L]));const z=D.config&&typeof D.config=="object"?D.config:{};return k.config={...Ua(o,n),...z},k}function g(){if(!Array.isArray(i.accounts)||i.accounts.length===0){i.accounts=[Va(o)],d("accounts");return}const D=i.accounts.filter(N=>N.esCuentaPrincipal);if(D.length===0)i.accounts=i.accounts.map((N,k)=>k===0?{...N,esCuentaPrincipal:!0}:N),d("accounts");else if(D.length>1){let N=!1;i.accounts=i.accounts.map(k=>k.esCuentaPrincipal?N?{...k,esCuentaPrincipal:!1}:(N=!0,k):k),d("accounts")}}let b=null;function y(){const D=s();if(b&&b.origen===i.config&&b.dia===D)return b.config;const N=dr(i.config,D);return b={origen:i.config,dia:D,config:N},N}function f(D){return D==="config"?y():i[D]}function h(D,N){i[D]=D==="config"?ur(y(),N,s()):N,d(D),u(D)}function S(D){h("config",{...y(),...D})}function C(D){return r.add(D),()=>r.delete(D)}function x(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function E(D,N){const k=[...i[D]],z={...N,_id:x()};return k.push(z),h(D,k),z}function M(D,N,k){const z=i[D].map(L=>L._id===N?{...L,...k}:L);h(D,z)}function I(D,N){const k=i[D],z=k.findIndex(L=>L._id===N);z<0||(l.registrar({col:D,item:k[z],indice:z}),h(D,k.filter((L,O)=>O!==z)))}function q(){const D=l.tomar();if(!D)return null;const N=[...i[D.col]];return N.splice(Math.min(D.indice,N.length),0,D.item),h(D.col,N),D}function j(){return l.pendiente()}function _(){const D=i.accounts||[],N=D.find(k=>k.esCuentaPrincipal&&k.activo)||D.find(k=>k.activo);return N?N._id:"default"}function w(D){var N;return((N=i.accounts.find(k=>k._id===D))==null?void 0:N.nombre)??D}function $(){return vt(i.tramosIRPFHistorico,i.config.tramos_irpf)}function P(){return vt(i.tramosGananciasCapitalHistorico,i.config.tramosGananciasCapital)}function A(){return structuredClone(i)}function F(D,N=null){const{state:k,applied:z}=_s(D,N,{hoyISO:o,finISO:n});i=v(k),g();for(const L of Object.keys(i))d(L);e.set(Bt,at);for(const L of Object.keys(i))u(L);return{applied:z}}return{load:p,get:f,set:h,patchConfig:S,subscribe:C,addItem:E,updateItem:M,removeItem:I,deshacerBorrado:q,borradoPendiente:j,getPrincipalAccountId:_,accountName:w,resolverTramosIRPF:$,resolverTramosGanancias:P,snapshot:A,replaceAll:F,get schemaVersion(){return at},get migrationsApplied(){return[...c]},get today(){return o||se()}}}function Lr(){let e=0,t=null;const a=new Set;function o(s){e+=1,t=s;for(const n of a)try{n(e,s)}catch(i){console.error("[cambios] un suscriptor ha fallado:",i)}return e}return{revision:()=>e,ultimoOrigen:()=>t,marcar:o,suscribir(s){return a.add(s),()=>a.delete(s)},crearMarca(s){let n=e;return{nombre:s,pendiente:()=>e>n,alDia:i=>{n=Math.max(n,i??e)},vista:()=>n}}}}const ot=Object.keys(Ya("1970-01-01","1970-01-01"));function zs(e){const t={};for(const a of ot){const o=e.get(`${Fe}${a}`);o!=null&&(t[a]=o)}return t}function kr(e,t){const a=[];for(const o of ot){const s=t[o];s!=null&&(e(`${Fe}${o}`,s),a.push(o))}return a}function Or(e){return ot.filter(t=>e[t]===void 0||e[t]===null)}function Br(e){var i;const t=r=>{const c=e[r];return Array.isArray(c)?c:[]};if(!ot.filter(r=>r!=="config"&&r!=="accounts"&&r!=="personas").every(r=>t(r).length===0))return!1;const o=t("personas");return o.length===0||o.length===1&&((i=o[0])==null?void 0:i._id)==="default"?t("accounts").every(r=>r._id==="default"&&!(typeof r.saldoInicial=="number"&&r.saldoInicial!==0)&&!(Array.isArray(r.historicoSaldos)&&r.historicoSaldos.length>0)):!1}const js="_schemaVersion";function Hr(e,t){const a=e[js];if(typeof a=="number"&&Number.isFinite(a))return Math.min(a,t);const o=r=>Array.isArray(e[r])?e[r]:[],s=e.config&&typeof e.config=="object"?e.config:null;if(s&&s.features===void 0)return 4;if(e.transacciones===void 0&&e.expenses!==void 0)return 5;if(o("expenses").some(r=>Array.isArray(r.historialPrecios)&&r.historialPrecios.length>0))return 6;if(e.personas===void 0&&e.expenses!==void 0)return 8;const n=r=>r.some(c=>Array.isArray(c.escenarioIds)&&c.escenarioIds.length>0);return e.escenarios!==void 0||e.planes!==void 0||e.goals!==void 0||n(o("expenses"))||n(o("loans"))||n(o("nominas"))||n(o("accounts"))||o("loans").some(r=>n(Array.isArray(r.amortizaciones)?r.amortizaciones:[]))?Math.min(10,t):t}const Rs=`${$t}meta_proyectos`,Ns=`${$t}meta_proyectoActivo`,st="default",Gr="Mis finanzas";function Za(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function xt(e){return e===st?$t:`${$t}p_${e}_`}function Ls(){return[...ot.map(e=>`${Fe}${e}`),Bt,Xa]}function Vr(e=localStorage){function t(){try{const d=e.getItem(Rs);if(!d)return[];const p=JSON.parse(d);return Array.isArray(p)?p:[]}catch{return[]}}function a(d){e.setItem(Rs,JSON.stringify(d))}function o(){const d=t();if(d.some(g=>g._id===st))return d;const p=Date.now(),v=[{_id:st,nombre:Gr,creadoEn:p,actualizadoEn:p},...d];return a(v),v}function s(){try{const d=e.getItem(Ns);if(!d)return st;const p=JSON.parse(d);return typeof p=="string"&&p?p:st}catch{return st}}function n(d){e.setItem(Ns,JSON.stringify(d))}function i(d){const p=d.trim()||"Proyecto sin nombre",v=Date.now(),g={_id:Za(),nombre:p,creadoEn:v,actualizadoEn:v};return a([...o(),g]),g}function r(d,p){const v=p.trim();v&&a(o().map(g=>g._id===d?{...g,nombre:v,actualizadoEn:Date.now()}:g))}function c(d,p){const v=o().find(f=>f._id===d);if(!v)throw new Error("Proyecto no encontrado.");const g=xt(d),b={_id:Za(),nombre:(p==null?void 0:p.trim())||`${v.nombre} (copia)`,creadoEn:Date.now(),actualizadoEn:Date.now()},y=xt(b._id);for(const f of Ls()){const h=e.getItem(`${g}${f}`);h!==null&&e.setItem(`${y}${f}`,h)}return a([...o(),b]),b}function l(d){if(d===st)throw new Error("No se puede eliminar el proyecto original.");if(d===s())throw new Error("No se puede eliminar el proyecto activo. Cambia a otro primero.");const p=o();if(!p.some(g=>g._id===d))return;const v=xt(d);for(const g of Ls())e.removeItem(`${v}${g}`);a(p.filter(g=>g._id!==d))}function u(d){const p=new Map(o().map(g=>[g._id,g]));for(const g of d){if(!g||typeof g._id!="string")continue;const b=p.get(g._id);(!b||(g.actualizadoEn??0)>b.actualizadoEn)&&p.set(g._id,g)}const v=[...p.values()];return a(v),v}return{listar:o,activo:s,establecerActivo:n,crear:i,renombrar:r,duplicar:c,eliminar:l,fusionarRemotos:u}}function Ur(e,t,a){const o=Ts(e,xt(t)),s={};for(const n of a){const i=o.get(`${Fe}${n}`);s[n]=Array.isArray(i)?i:[]}return s}function Yr(e){const t=new Map;for(const s of Object.values(e))for(const n of s){const i=n==null?void 0:n._id;typeof i=="string"&&!t.has(i)&&t.set(i,Za())}function a(s){if(typeof s=="string")return t.get(s)??s;if(Array.isArray(s))return s.map(a);if(s&&typeof s=="object"){const n={};for(const[i,r]of Object.entries(s))n[i]=a(r);return n}return s}const o={};for(const[s,n]of Object.entries(e))o[s]=n.map(a);return o}const Se={nucleo:"Esenciales",dinero:"Mi dinero",planificacion:"Planificación",analisis:"Análisis del dashboard",datos:"Datos y sincronización"},et=[{id:"dashboard",nombre:"Dashboard",descripcion:"Saldo actual, extracto proyectado y evolución. No se puede desactivar.",grupo:Se.nucleo,porDefecto:!0,nucleo:!0},{id:"expenses",nombre:"Gastos e ingresos",descripcion:"Estimaciones recurrentes y extraordinarias, transferencias entre cuentas y etiquetas.",grupo:Se.dinero,porDefecto:!0},{id:"loans",nombre:"Préstamos",descripcion:"Tablas de amortización, TAE y amortizaciones anticipadas.",grupo:Se.dinero,porDefecto:!0},{id:"nominas",nombre:"Nóminas",descripcion:"Salarios con IRPF por tramos, pagas extra y retribución flexible.",grupo:Se.dinero,porDefecto:!0},{id:"accounts",nombre:"Cuentas y contabilidad",descripcion:"Cuentas, fondos de inversión, planes de pensiones, puntos de control de saldo, registro de movimientos reales, importación de extractos y análisis de precisión de las estimaciones.",grupo:Se.dinero,porDefecto:!0},{id:"margenes",nombre:"Márgenes de seguridad",descripcion:"Umbrales mínimos de saldo por cuenta, con avisos al cruzarlos.",grupo:Se.planificacion,porDefecto:!1},{id:"resumen-ejecutivo",nombre:"Resumen ejecutivo",descripcion:"Titulares del periodo: ingresos, gastos, ahorro y saldo final estimado.",grupo:Se.analisis,porDefecto:!0},{id:"velas-saldo",nombre:"Velas del saldo",descripcion:"Apertura, cierre, máximo y mínimo del saldo por mes o por año.",grupo:Se.analisis,porDefecto:!0},{id:"graficos-etiquetas",nombre:"Gráficos por etiqueta",descripcion:"Reparto y media mensual del gasto por etiqueta, con grupos de etiquetas.",grupo:Se.analisis,porDefecto:!0},{id:"puntos-criticos",nombre:"Puntos críticos",descripcion:"Avisos de saldo negativo o por debajo del colchón en la proyección.",grupo:Se.analisis,porDefecto:!0},{id:"precision-estimaciones",nombre:"Precisión de estimaciones",descripcion:"Acierto de cada estimación frente al gasto real, con ajuste sugerido.",grupo:Se.analisis,porDefecto:!0,dependencias:["accounts","expenses"]},{id:"sync-nube",nombre:"Sincronización en la nube",descripcion:"Copia cifrada en Firebase o Dropbox, además del almacenamiento local.",grupo:Se.datos,porDefecto:!0},{id:"autoguardado",nombre:"Autoguardado",descripcion:"Sube una copia a la nube cada cierto intervalo automáticamente.",grupo:Se.datos,porDefecto:!1,dependencias:["sync-nube"]}],Wr=new Map(et.map(e=>[e.id,e]));function Ht(e){return Wr.get(e)}function ks(e){return et.filter(t=>(t.dependencias||[]).includes(e))}function eo(){const e={};for(const t of et)e[t.id]=t.porDefecto;return e}function Os(){const e=[],t=new Map;for(const a of et)t.has(a.grupo)||(t.set(a.grupo,[]),e.push(a.grupo)),t.get(a.grupo).push(a);return e.map(a=>({grupo:a,features:t.get(a)}))}function Kr(e){function t(){return{...eo(),...e.get("config").features||{}}}function a(d){e.patchConfig({features:d})}function o(d,p=t(),v=new Set){const g=Ht(d);if(!g)return!1;if(g.nucleo)return!0;if(p[d]===!1)return!1;if(v.has(d))return!0;v.add(d);for(const b of g.dependencias||[])if(!o(b,p,v))return!1;return!0}function s(d,p=t()){const v=Ht(d);return v?(v.dependencias||[]).filter(g=>!o(g,p)):[]}function n(d,p){var S;const v=Ht(d);if(!v)return{cambiadas:[]};if(v.nucleo)return{cambiadas:[],motivo:"nucleo-inmutable"};const g=t(),b=new Map(et.map(C=>[C.id,o(C.id,g)])),y={...g,[d]:p};let f;if(p){const C=[...v.dependencias||[]];for(;C.length;){const x=C.pop();y[x]===!1&&(y[x]=!0,f="dependencias-activadas"),C.push(...((S=Ht(x))==null?void 0:S.dependencias)||[])}}else{const C=ks(d).map(x=>x.id);for(;C.length;){const x=C.pop();y[x]!==!1&&(y[x]=!1,f="cascada-apagado"),C.push(...ks(x).map(E=>E.id))}}return a(y),{cambiadas:et.filter(C=>o(C.id,y)!==b.get(C.id)).map(C=>C.id),motivo:f}}function i(){const d=t();return et.map(p=>{const v=s(p.id,d);return{...p,activa:o(p.id,d),...v.length>0&&d[p.id]!==!1?{bloqueadaPor:v}:{}}})}function r(){const d=t();return Os().map(({grupo:p,features:v})=>({grupo:p,features:v.map(g=>{const b=s(g.id,d);return{...g,activa:o(g.id,d),...b.length>0&&d[g.id]!==!1?{bloqueadaPor:b}:{}}})}))}function c(){a(eo())}function l(d){return{_app:"financeapp",_tipo:"feature-profile",_v:1,...d?{nombre:d}:{},features:t()}}function u(d){const p=d,v=p&&typeof p=="object"&&p.features&&typeof p.features=="object"?p.features:null;if(!v)throw new Error('El perfil no tiene una sección "features" válida');const g=eo(),b=[],y=[];for(const[f,h]of Object.entries(v)){if(!Ht(f)){y.push(f);continue}if(typeof h!="boolean"){y.push(f);continue}g[f]=h,b.push(f)}return a(g),{aplicadas:b,ignoradas:y}}return{isEnabled:d=>o(d),setEnabled:n,estado:i,estadoPorGrupo:r,reset:c,exportProfile:l,importProfile:u,bloqueadaPor:d=>s(d)}}const Gt=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function It(e,t,a="ok"){if(e.notify)return e.notify(t,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(t,a);console.info("[FinanceApp]",t)}function Jr(e){var s,n;const a=(((s=e.bloqueadaPor)==null?void 0:s.length)??0)>0?`<div style="font-size:11px;color:var(--yellow);margin-top:3px">Requiere: ${(n=e.bloqueadaPor)==null?void 0:n.map(Gt).join(", ")}</div>`:"",o=e.nucleo?'<span style="font-size:10px;color:var(--text3);border:1px solid var(--border2);border-radius:3px;padding:1px 5px;margin-left:6px">siempre activa</span>':"";return`
    <div style="display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-bottom:1px solid var(--border)">
      <label class="toggle" style="margin-top:2px">
        <input type="checkbox" data-feature-toggle="${Gt(e.id)}" ${e.activa?"checked":""} ${e.nucleo?"disabled":""}/>
        <span class="toggle-slider"></span>
      </label>
      <div style="flex:1;min-width:0">
        <div style="font-size:13px;color:var(--text);font-weight:500">${Gt(e.nombre)}${o}</div>
        <div style="font-size:12px;color:var(--text2);line-height:1.5;margin-top:2px">${Gt(e.descripcion)}</div>
        ${a}
      </div>
    </div>`}function Qr(e){return`
    <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:16px">
      Activa solo lo que uses. Se guarda con tus datos, así que se mantiene entre
      sesiones y viaja en las copias de seguridad. Al desactivar algo se apaga
      también lo que dependa de ello.
    </div>
    <div style="max-height:min(58vh,520px);overflow-y:auto;padding-right:4px">${e.estadoPorGrupo().map(({grupo:o,features:s})=>`
      <div style="margin-bottom:18px">
        <div class="card-title" style="margin-bottom:6px">${Gt(o)}</div>
        ${s.map(Jr).join("")}
      </div>`).join("")}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid var(--border2)">
      <button class="btn-secondary" data-feature-action="export">Guardar perfil</button>
      <button class="btn-secondary" data-feature-action="import">Cargar perfil</button>
      <button class="btn-secondary" data-feature-action="reset" style="margin-left:auto">Restablecer</button>
    </div>
    <input type="file" data-feature-file accept=".json" style="display:none"/>`}function Xr(e){var s;const t=e.getElementById("modal-overlay"),a=e.getElementById("modal-content");if(t&&a)return{overlay:t,content:a,cerrar:()=>t.classList.add("hidden")};let o=e.getElementById("fa-features-overlay");return o||(o=e.createElement("div"),o.id="fa-features-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-feature-close>×</button><div id="fa-features-content"></div></div>',e.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-feature-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:e.getElementById("fa-features-content"),cerrar:()=>o==null?void 0:o.classList.add("hidden")}}function Zr(e){const t=e.document??document,{flags:a}=e;function o(i){i.innerHTML=`<div class="modal-title">Funcionalidades</div>${Qr(a)}`,s(i)}function s(i){var c,l,u;i.querySelectorAll("[data-feature-toggle]").forEach(d=>{d.addEventListener("change",()=>{var g;const p=d.dataset.featureToggle,v=a.setEnabled(p,d.checked);v.motivo==="dependencias-activadas"&&It(e,"Se han activado también las funcionalidades necesarias"),v.motivo==="cascada-apagado"&&It(e,"Se han desactivado las funcionalidades que dependían de esta","warn"),(g=e.onChange)==null||g.call(e,v.cambiadas),o(i)})});const r=i.querySelector("[data-feature-file]");(c=i.querySelector('[data-feature-action="export"]'))==null||c.addEventListener("click",()=>{const d=a.exportProfile(),p=new Blob([JSON.stringify(d,null,2)],{type:"application/json"}),v=URL.createObjectURL(p),g=t.createElement("a");g.href=v,g.download=`financeapp-funcionalidades-${se()}.json`,g.click(),URL.revokeObjectURL(v),It(e,"Perfil de funcionalidades guardado")}),(l=i.querySelector('[data-feature-action="import"]'))==null||l.addEventListener("click",()=>r==null?void 0:r.click()),r==null||r.addEventListener("change",async()=>{var p,v;const d=(p=r.files)==null?void 0:p[0];if(d)try{const{aplicadas:g,ignoradas:b}=a.importProfile(JSON.parse(await d.text()));It(e,b.length>0?`Perfil cargado (${g.length} aplicadas, ${b.length} ignoradas por ser de otra versión)`:`Perfil cargado (${g.length} funcionalidades)`),(v=e.onChange)==null||v.call(e,g),o(i)}catch(g){It(e,"No se pudo cargar el perfil: "+g.message,"err")}finally{r.value=""}}),(u=i.querySelector('[data-feature-action="reset"]'))==null||u.addEventListener("click",()=>{var d;a.reset(),It(e,"Funcionalidades restablecidas"),(d=e.onChange)==null||d.call(e,[]),o(i)})}function n(){const i=Xr(t);o(i.content),i.overlay.classList.remove("hidden")}return{open:n,renderInto:o}}const ze=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),ec={loans:"Préstamos",expenses:"Gastos e ingresos",accounts:"Cuentas",nominas:"Nóminas",transacciones:"Contabilidad",puntosControl:"Puntos de control",inflacion:"Inflación",tramosIRPFHistorico:"Tramos IRPF históricos",tramosGananciasCapitalHistorico:"Tramos de ganancias históricos",personas:"Personas"};function Bs(e){return ec[e]??e}function Oe(e,t,a="ok"){if(e.notify)return e.notify(t,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(t,a);console.info("[FinanceApp]",t)}function Hs(e,t){if(e.confirmar)return e.confirmar(t);const a=globalThis.UI;return a!=null&&a.confirm?a.confirm(t):typeof confirm=="function"?confirm(t):!0}function tc(e){if(e.recargarPagina)return e.recargarPagina();location.reload()}function ac(){var t,a,o,s;const e=globalThis;(a=(t=e.State)==null?void 0:t.load)==null||a.call(t),(s=(o=e.Router)==null?void 0:o.rerender)==null||s.call(o)}function oc(e){var s;const t=e.getElementById("modal-overlay"),a=e.getElementById("modal-content");if(t&&a)return{overlay:t,content:a};let o=e.getElementById("fa-proyectos-overlay");return o||(o=e.createElement("div"),o.id="fa-proyectos-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-proyectos-close>×</button><div id="fa-proyectos-content"></div></div>',e.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-proyectos-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:e.getElementById("fa-proyectos-content")}}function sc(e,t){const a=e._id===t,o=e._id==="default";return`
    <div class="dm-section" data-proyecto-fila="${ze(e._id)}" style="padding:12px 15px">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <div style="flex:1;min-width:0;font-weight:600;font-size:13px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          ${ze(e.nombre)}
        </div>
        ${a?'<span class="dm-badge dm-badge--local">Activo</span>':""}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
        ${a?"":`<button class="btn-primary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="cambiar" data-proyecto-id="${ze(e._id)}">Cambiar a este</button>`}
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="renombrar" data-proyecto-id="${ze(e._id)}">Renombrar</button>
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="duplicar" data-proyecto-id="${ze(e._id)}">Duplicar</button>
        ${o||a?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px;color:var(--red)" data-proyecto-accion="eliminar" data-proyecto-id="${ze(e._id)}">Eliminar</button>`}
      </div>
    </div>`}function nc(e,t,a){const o=e.filter(i=>i._id!==t);if(o.length===0)return"";const s=o.map(i=>`<option value="${ze(i._id)}">${ze(i.nombre)}</option>`).join(""),n=a.map(i=>`
      <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text2);padding:4px 0">
        <input type="checkbox" data-proyecto-import-col="${ze(i)}"/> ${ze(Bs(i))}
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
    </div>`}function ic(){return`
    <div class="dm-section">
      <div class="dm-section-head"><span class="dm-badge dm-badge--local">Nuevo proyecto</span></div>
      <div style="display:flex;gap:8px">
        <input type="text" id="proyecto-nuevo-nombre" class="auth-input" placeholder="Nombre del proyecto" style="flex:1"/>
        <button class="btn-primary dm-btn" style="width:auto;padding:8px 14px" id="proyecto-nuevo-btn">Crear</button>
      </div>
    </div>`}function rc(e){const t=e.document??document,{proyectos:a}=e;function o(){const r=a.listar(),c=a.activo()._id;return`
      <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:14px">
        Cada proyecto es una instancia separada: sus propias cuentas, gastos,
        préstamos, todo. Cambiar de proyecto recarga la página.
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;max-height:min(46vh,420px);overflow-y:auto;padding-right:2px;margin-bottom:14px">
        ${r.map(l=>sc(l,c)).join("")}
      </div>
      ${ic()}
      ${nc(r,c,a.colecciones)}`}function s(r){r.innerHTML=`<div class="modal-title">Proyectos</div>${o()}`,n(r)}function n(r){var c,l;r.querySelectorAll("[data-proyecto-accion]").forEach(u=>{u.addEventListener("click",()=>{const d=u.dataset.proyectoId,p=u.dataset.proyectoAccion,v=a.listar().find(g=>g._id===d);if(v){if(p==="cambiar"){if(!Hs(e,`¿Cambiar a "${v.nombre}"? Se recargará la página.`))return;a.cambiarA(d),tc(e);return}if(p==="renombrar"){const g=typeof prompt=="function"?prompt("Nuevo nombre",v.nombre):null;if(!g||!g.trim())return;a.renombrar(d,g.trim()),Oe(e,"Proyecto renombrado"),s(r);return}if(p==="duplicar"){const g=`${v.nombre} (copia)`,b=typeof prompt=="function"?prompt("Nombre de la copia",g):g;if(b===null)return;const y=a.duplicar(d,b.trim()||g);Oe(e,`"${y.nombre}" creado como copia de "${v.nombre}" ✓`),s(r);return}if(p==="eliminar"){if(!Hs(e,`¿Eliminar "${v.nombre}"? Se borran todos sus datos y no se puede deshacer.`))return;try{a.eliminar(d),Oe(e,`"${v.nombre}" eliminado`),s(r)}catch(g){Oe(e,g.message,"err")}}}})}),(c=r.querySelector("#proyecto-nuevo-btn"))==null||c.addEventListener("click",()=>{const u=r.querySelector("#proyecto-nuevo-nombre"),d=u==null?void 0:u.value.trim();if(!d){Oe(e,"Ponle un nombre al proyecto","warn");return}const p=a.crear(d);Oe(e,`"${p.nombre}" creado ✓`),s(r)}),(l=r.querySelector("#proyecto-import-btn"))==null||l.addEventListener("click",()=>{var v;const u=(v=r.querySelector("#proyecto-import-origen"))==null?void 0:v.value;if(!u)return;const d=[...r.querySelectorAll("[data-proyecto-import-col]:checked")].map(g=>g.dataset.proyectoImportCol);if(d.length===0){Oe(e,"Elige al menos una colección para importar","warn");return}const{importadas:p}=a.importarDesde(u,d);if(p.length===0){Oe(e,"El proyecto de origen no tenía nada en esas colecciones","warn");return}Oe(e,`Importado: ${p.map(Bs).join(", ")} ✓`),ac(),s(r)})}function i(){const r=oc(t);s(r.content),r.overlay.classList.remove("hidden")}return{open:i,renderInto:s}}const ua=["#2ee6a8","#6366f1","#f59e0b","#ef4444","#8b5cf6","#06b6d4","#f97316","#ec4899"],nt=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function wt(e,t,a="ok"){if(e.notify)return e.notify(t,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(t,a);console.info("[FinanceApp]",t)}function cc(e,t){if(e.confirmar)return e.confirmar(t);const a=globalThis.UI;return a!=null&&a.confirm?a.confirm(t):typeof confirm=="function"?confirm(t):!0}function lc(e){var s;const t=e.getElementById("modal-overlay"),a=e.getElementById("modal-content");if(t&&a)return{overlay:t,content:a};let o=e.getElementById("fa-personas-overlay");return o||(o=e.createElement("div"),o.id="fa-personas-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-personas-close>×</button><div id="fa-personas-content"></div></div>',e.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-personas-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:e.getElementById("fa-personas-content")}}function dc(e){const t=e.color||ua[0];return`
    <div class="dm-section" data-persona-fila="${nt(e._id)}" style="padding:12px 15px;${e.activo?"":"opacity:.55"}">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span style="width:12px;height:12px;border-radius:50%;background:${nt(t)};flex:none"></span>
        <div style="flex:1;min-width:0;font-weight:600;font-size:13px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          ${nt(e.nombre)}
        </div>
        ${e.esPorDefecto?'<span class="dm-badge dm-badge--local">Por defecto</span>':""}
        ${e.activo?"":'<span class="dm-badge">Inactiva</span>'}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="renombrar" data-persona-id="${nt(e._id)}">Renombrar</button>
        ${e.esPorDefecto?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="defecto" data-persona-id="${nt(e._id)}">Hacer por defecto</button>`}
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="activo" data-persona-id="${nt(e._id)}">${e.activo?"Desactivar":"Activar"}</button>
        ${e.esPorDefecto?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px;color:var(--red)" data-persona-accion="eliminar" data-persona-id="${nt(e._id)}">Eliminar</button>`}
      </div>
    </div>`}function uc(){return`
    <div class="dm-section">
      <div class="dm-section-head"><span class="dm-badge dm-badge--local">Nueva persona</span></div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <input type="text" id="persona-nuevo-nombre" class="auth-input" placeholder="Nombre" style="flex:1;min-width:120px"/>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${ua.map((e,t)=>`<div data-persona-color="${e}" style="width:22px;height:22px;border-radius:50%;background:${e};cursor:pointer;
                border:2px solid ${t===0?"white":"transparent"}"></div>`).join("")}
        </div>
        <input type="hidden" id="persona-nuevo-color" value="${ua[0]}"/>
        <button class="btn-primary dm-btn" style="width:auto;padding:8px 14px" id="persona-nuevo-btn">Crear</button>
      </div>
    </div>`}function pc(e){const t=e.document??document,{store:a}=e;function o(){return`
      <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:14px">
        Un gasto, una nómina o un préstamo sin reparto es siempre 100% de la
        persona por defecto. Añade más personas solo si quieres repartir algo
        entre varias.
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;max-height:min(46vh,420px);overflow-y:auto;padding-right:2px;margin-bottom:14px">
        ${a.get("personas").map(dc).join("")}
      </div>
      ${uc()}`}function s(c){c.innerHTML=`<div class="modal-title">Personas</div>${o()}`,i(c)}function n(){var c;(c=e.onDatosCambiados)==null||c.call(e)}function i(c){var u;c.querySelectorAll("[data-persona-accion]").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.personaId,v=d.dataset.personaAccion,g=a.get("personas"),b=g.find(y=>y._id===p);if(b){if(v==="renombrar"){const y=typeof prompt=="function"?prompt("Nuevo nombre",b.nombre):null;if(!y||!y.trim())return;a.updateItem("personas",p,{nombre:y.trim()}),wt(e,"Persona renombrada"),n(),s(c);return}if(v==="defecto"){a.set("personas",g.map(y=>({...y,esPorDefecto:y._id===p}))),wt(e,`"${b.nombre}" es ahora la persona por defecto`),n(),s(c);return}if(v==="activo"){a.updateItem("personas",p,{activo:!b.activo}),n(),s(c);return}if(v==="eliminar"){if(g.length<=1){wt(e,"No se puede eliminar la única persona del proyecto.","err");return}if(!cc(e,`¿Eliminar "${b.nombre}"? Lo que tuviera repartido con ella queda sin esa referencia.`))return;a.removeItem("personas",p),wt(e,`"${b.nombre}" eliminada`),n(),s(c)}}})});const l=c.querySelector("#persona-nuevo-color");c.querySelectorAll("[data-persona-color]").forEach(d=>{d.addEventListener("click",()=>{const p=d.getAttribute("data-persona-color");l&&(l.value=p),c.querySelectorAll("[data-persona-color]").forEach(v=>{v.style.border=v.getAttribute("data-persona-color")===p?"2px solid white":"2px solid transparent"})})}),(u=c.querySelector("#persona-nuevo-btn"))==null||u.addEventListener("click",()=>{const d=c.querySelector("#persona-nuevo-nombre"),p=d==null?void 0:d.value.trim();if(!p){wt(e,"Ponle un nombre a la persona","warn");return}const v=(l==null?void 0:l.value)||ua[0],g=a.addItem("personas",{nombre:p,color:v,esPorDefecto:!1,activo:!0});wt(e,`"${g.nombre}" creada ✓`),n(),s(c)})}function r(){const c=lc(t);s(c.content),c.overlay.classList.remove("hidden")}return{open:r,renderInto:s}}const Gs={expenses:"expenses",loans:"loans",nominas:"nominas",accounts:"accounts",margenes:"margenes"};function Vs(e,t){e.querySelectorAll("[data-feature]").forEach(a=>{const o=a.dataset.feature;if(!o)return;const s=t(o);a.style.display=s?"":"none",s?(a.removeAttribute("aria-hidden"),"disabled"in a&&(a.disabled=!1)):(a.setAttribute("aria-hidden","true"),"disabled"in a&&(a.disabled=!0))})}function mc({flags:e,document:t=document,router:a,rutasExtra:o}){function s(){const r=t.querySelector(".nav-btn.active[data-view]");return(r==null?void 0:r.dataset.view)??null}function n(){let r=!1;const c=Object.entries((o==null?void 0:o())??{}).map(([l,u])=>[u,l]);for(const[l,u]of[...Object.entries(Gs),...c]){const d=e.isEnabled(l),p=t.querySelector(`.nav-btn[data-view="${u}"]`);p&&(p.style.display=d?"":"none"),!d&&s()===u&&(r=!0)}if(t.querySelectorAll(".nav-section").forEach(l=>{const u=[...l.querySelectorAll(".nav-btn[data-view]")];if(u.length===0)return;const d=u.some(p=>p.style.display!=="none");l.style.display=d?"":"none"}),Vs(t,l=>e.isEnabled(l)),r){const l=a??globalThis.Router;l==null||l.navigate("dashboard")}}function i(r=t.body){if(typeof MutationObserver>"u")return()=>{};let c=!1;const l=new MutationObserver(()=>{if(!c){c=!0;try{Vs(t,u=>e.isEnabled(u))}finally{c=!1}}});return l.observe(r,{childList:!0,subtree:!0}),()=>l.disconnect()}return{apply:n,observar:i,vistaPara:r=>Gs[r]}}const fc="toast toast-deshacer";function gc(e){const{store:t,rerender:a,duracionMs:o=12e3}=e,s=e.contenedor??(()=>document.getElementById("toast-container"));let n=null,i=null,r=null;function c(){i&&clearTimeout(i),i=null,n==null||n.remove(),n=null}function l(d){const p=s();if(!p)return;c();const v=document.createElement("div");v.className=fc,v.style.display="flex",v.style.alignItems="center",v.style.gap="12px";const g=document.createElement("span");g.textContent=`${jr(d.col,d.item)} se ha eliminado.`,g.style.flex="1";const b=document.createElement("button");b.type="button",b.className="btn-secondary btn-sm",b.textContent="Deshacer",b.style.flexShrink="0",b.addEventListener("click",()=>{const y=t.deshacerBorrado();if(c(),!y)return;const f=s();if(f){const h=document.createElement("div");h.className="toast toast-ok",h.textContent="Deshecho.",f.appendChild(h),setTimeout(()=>h.remove(),2500)}a==null||a()}),v.appendChild(g),v.appendChild(b),p.appendChild(v),n=v,i=setTimeout(c,o)}const u=t.subscribe(()=>{const d=t.borradoPendiente();if(!d){r=null,c();return}d!==r&&(r=d,l(d))});return()=>{u(),c()}}function pa(e){return String(e??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}function Us(e,t){const a=pa(e),o=pa(t);if(!o)return-1;const s=a.indexOf(o);return s<0?-1:s===0?0:/[\s\-/_(«"']/.test(a[s-1])?1:2}const Vt=e=>{const t=Number(e);return Number.isFinite(t)?`${t.toLocaleString("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2})} €`:""};function vc(e){const t=[],a=o=>{var s,n;return((n=(s=e.accounts)==null?void 0:s.find(i=>i._id===o))==null?void 0:n.nombre)??""};for(const o of e.expenses??[]){const s=o.tipo==="ingreso";t.push({tipo:s?"ingreso":"gasto",etiqueta:s?"Ingreso":"Gasto",id:o._id,titulo:o.concepto,detalle:[Vt(o.cuantia),a(o.cuenta)].filter(Boolean).join(" · "),ruta:"expenses",extra:[...o.tags??[],a(o.cuenta)].join(" ")})}for(const o of e.accounts??[])t.push({tipo:"cuenta",etiqueta:"Cuenta",id:o._id,titulo:o.nombre,detalle:Vt(o.saldoInicial),ruta:"accounts"});for(const o of e.loans??[])t.push({tipo:"prestamo",etiqueta:"Préstamo",id:o._id,titulo:o.nombre,detalle:Vt(o.capital),ruta:"loans",extra:[...o.tags??[],a(o.cuenta)].join(" ")});for(const o of e.nominas??[])t.push({tipo:"nomina",etiqueta:"Nómina",id:o._id,titulo:o.nombre,detalle:`${Vt(o.bruto)} brutos`,ruta:"nominas"});for(const o of e.transacciones??[])t.push({tipo:"movimiento",etiqueta:"Movimiento",id:o._id,titulo:o.concepto,detalle:[o.fecha,Vt(o.importeCts/100),a(o.cuentaId)].filter(Boolean).join(" · "),ruta:"accounts",extra:(o.tags??[]).join(" ")});return t}function bc(e,t,a={}){const{maximo:o=12,rutasDisponibles:s=null}=a,n=pa(t);if(n.length<2)return[];const i=c=>s===null||s.includes(c),r=[];for(const c of vc(e)){if(!i(c.ruta))continue;const l=Us(c.titulo,n),u=l>=0?-1:Math.min(Us(c.extra??"",n),2);if(l<0&&u<0)continue;const d=l>=0?l:3;r.push({tipo:c.tipo,etiqueta:c.etiqueta,id:c.id,titulo:c.titulo,detalle:c.detalle,ruta:c.ruta,peso:d*1e3+Math.min(999,pa(c.titulo).length)})}return r.sort((c,l)=>c.peso-l.peso||c.titulo.localeCompare(l.titulo,"es")),r.slice(0,o)}const hc="buscador-overlay",Ys="btn-buscador";function yc(e){const t=e.doc??document,a=e.rutasDisponibles??(()=>null);let o=null,s=null,n=null,i=[],r=0;function c(){const C=t.createElement("div");C.id=hc,C.className="modal-overlay",C.style.alignItems="flex-start",C.style.paddingTop="10vh";const x=t.createElement("div");x.className="modal-box",x.style.maxWidth="560px",x.style.padding="14px";const E=t.createElement("input");E.type="search",E.className="form-input",E.placeholder="Buscar gastos, cuentas, préstamos, movimientos…",E.setAttribute("aria-label","Buscar en toda la aplicación"),E.autocomplete="off";const M=t.createElement("div");return M.style.marginTop="10px",M.style.maxHeight="52vh",M.style.overflowY="auto",x.appendChild(E),x.appendChild(M),C.appendChild(x),t.body.appendChild(C),C.addEventListener("click",I=>{I.target===C&&b()}),E.addEventListener("input",()=>{r=0,u()}),E.addEventListener("keydown",v),o=C,s=E,n=M,C}function l(){if(n){if(n.textContent="",i.length===0){const C=t.createElement("div");C.style.padding="14px 4px",C.style.fontSize="13px",C.style.color="var(--text3)";const x=(s==null?void 0:s.value.trim())??"";C.textContent=x.length<2?"Escribe al menos dos letras.":"Nada que se parezca a eso.",n.appendChild(C);return}i.forEach((C,x)=>{const E=t.createElement("button");E.type="button",E.className="buscador-fila",E.dataset.indice=String(x),x===r&&E.classList.add("activa");const M=t.createElement("div");M.style.minWidth="0";const I=t.createElement("div");I.textContent=C.titulo,I.style.fontSize="13px",I.style.overflow="hidden",I.style.textOverflow="ellipsis",I.style.whiteSpace="nowrap";const q=t.createElement("div");q.textContent=C.detalle,q.style.fontSize="11px",q.style.color="var(--text3)",q.style.overflow="hidden",q.style.textOverflow="ellipsis",q.style.whiteSpace="nowrap",M.appendChild(I),C.detalle&&M.appendChild(q);const j=t.createElement("span");j.className="tag",j.textContent=C.etiqueta,j.style.flexShrink="0",E.appendChild(M),E.appendChild(j),E.addEventListener("click",()=>p(x)),n.appendChild(E)})}}function u(){const C=(s==null?void 0:s.value)??"";i=bc(e.estado(),C,{rutasDisponibles:a()}),r>=i.length&&(r=Math.max(0,i.length-1)),l()}function d(C){var x,E;i.length!==0&&(r=(r+C+i.length)%i.length,l(),(E=(x=n==null?void 0:n.querySelector(".buscador-fila.activa"))==null?void 0:x.scrollIntoView)==null||E.call(x,{block:"nearest"}))}function p(C){const x=i[C];x&&(b(),e.navegar(x.ruta))}function v(C){C.key==="Escape"?(C.preventDefault(),b()):C.key==="ArrowDown"?(C.preventDefault(),d(1)):C.key==="ArrowUp"?(C.preventDefault(),d(-1)):C.key==="Enter"&&(C.preventDefault(),p(r))}function g(){const C=o??c();C.classList.remove("hidden"),C.style.display="",r=0,s&&(s.value="",s.focus()),u()}function b(){o&&(o.style.display="none",i=[])}function y(){return!!o&&o.style.display!=="none"}function f(C){(C.ctrlKey||C.metaKey)&&(C.key==="k"||C.key==="K")&&(C.preventDefault(),y()?b():g())}t.addEventListener("keydown",f);let h=null;function S(){const C=t.getElementById("period-bar");if(!C||t.getElementById(Ys))return;const x=t.createElement("button");x.id=Ys,x.type="button",x.className="btn-secondary",x.title="Buscar en toda la aplicación (Ctrl+K)",x.setAttribute("aria-label","Buscar"),x.textContent="🔍 Buscar",x.style.marginLeft="auto",x.addEventListener("click",g),C.appendChild(x),h=x}return S(),()=>{t.removeEventListener("keydown",f),h==null||h.remove(),o==null||o.remove(),o=null,s=null,n=null}}const $c="tour-capa",Ct=6;function xc(e){const t=e.doc??document,a=t.defaultView??window;let o=[],s=0,n=null,i=null,r=null,c=!1,l=t;const u=()=>{var P;return!!((P=a.matchMedia)!=null&&P.call(a,"(max-width: 768px)").matches)};function d(P){if(!P.sel)return null;const A=l.querySelector(P.sel);return A?(P.contenedor?A.closest(P.contenedor):null)??A:null}function p(P){if(P.closest("[hidden], .hidden"))return!1;const A=P.closest("details");if(A&&!A.open&&!P.closest("summary"))return!1;for(let F=P;F;F=F.parentElement)if(a.getComputedStyle(F).display==="none")return!1;return!0}function v(P){if(!P.sel)return!0;const A=d(P);return!!A&&p(A)}function g(){if(!u())return;const P=t.getElementById("sidebar");!P||P.classList.contains("open")||(P.addEventListener("transitionend",f,{once:!0}),P.classList.add("open"),c=!0)}function b(){var P;c&&((P=t.getElementById("sidebar"))==null||P.classList.remove("open"),c=!1)}function y(){n=t.createElement("div"),n.id=$c,n.className="tour-capa",n.innerHTML=`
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
      </div>`,i=n.querySelector(".tour-foco"),r=n.querySelector(".tour-tarjeta"),n.addEventListener("click",P=>{const A=P.target;A.closest("[data-tour-cerrar]")?I():A.closest("[data-tour-anterior]")?S(-1):A.closest("[data-tour-siguiente]")&&S(1)}),t.body.appendChild(n)}function f(){if(!n||!i||!r)return;const P=o[s],A=d(P),F=a.innerWidth,D=a.innerHeight;if(!A){i.style.cssText=`top:${D/2}px;left:${F/2}px;width:0;height:0`,r.style.top=`${Math.max(12,(D-r.offsetHeight)/2)}px`,r.style.left=`${Math.max(12,(F-r.offsetWidth)/2)}px`;return}const N=A.getBoundingClientRect();i.style.cssText=`top:${N.top-Ct}px;left:${N.left-Ct}px;width:${N.width+Ct*2}px;height:${N.height+Ct*2}px`;const k=r.offsetHeight,z=r.offsetWidth;let L=N.bottom+Ct+10;L+k>D-12&&(L=N.top-Ct-10-k),L<12&&(L=D-k-12);const O=Math.min(Math.max(12,N.left),Math.max(12,F-z-12));r.style.top=`${L}px`,r.style.left=`${O}px`}function h(){var D;n||y();const P=o[s];P.enMenu?g():b();const A=N=>n==null?void 0:n.querySelector(N);A("[data-tour-paso]").textContent=`${s+1} de ${o.length}${P.enMenu?" · en el menú":""}`,A("#tour-titulo").textContent=P.titulo,A("#tour-texto").textContent=P.texto,A("[data-tour-anterior]").disabled=s===0,A("[data-tour-siguiente]").textContent=s===o.length-1?"Terminar":"Siguiente →";const F=d(P);F&&((D=F.scrollIntoView)==null||D.call(F,{block:"center",inline:"nearest"})),f(),a.setTimeout(f,320),A("[data-tour-siguiente]").focus()}function S(P){const A=s+P;if(A>=o.length)return I();A<0||(s=A,h())}const C=P=>{n&&(P.key==="Escape"?(P.stopImmediatePropagation(),P.preventDefault(),I()):P.key==="ArrowRight"?S(1):P.key==="ArrowLeft"&&S(-1))},x=()=>f();function E(P){M(e.tours[P]??[],t)}function M(P,A=t){I(),l=A,o=P.filter(v),o.length!==0&&(s=0,h(),a.addEventListener("keydown",C,!0),a.addEventListener("resize",x),t.addEventListener("scroll",x,!0))}function I(){b(),n==null||n.remove(),n=i=r=null,a.removeEventListener("keydown",C,!0),a.removeEventListener("resize",x),t.removeEventListener("scroll",x,!0)}function q(P,A,F){const D=t.createElement("button");return D.type="button",D.className="tour-boton",D.title=P,D.setAttribute("aria-label",A),D.textContent="?",D.addEventListener("click",N=>{N.stopPropagation(),N.preventDefault(),F()}),D}function j(P){const A=(e.formularios??[]).find(D=>P.querySelector(D.si));return A?A.pasos:!!P.querySelector('input:not([type="hidden"]):not([type="file"]), select, textarea')&&e.formularioGenerico?e.formularioGenerico:null}function _(){for(const P of Object.keys(e.tours)){const A=t.getElementById(`view-${P}`),F=A==null?void 0:A.querySelector(".page-title");if(!F||F.querySelector("[data-tour-abrir]"))continue;const D=q("Tour guiado: qué es cada cosa de esta pantalla","Abrir el tour guiado de esta pantalla",()=>E(P));D.dataset.tourAbrir=P,F.appendChild(D)}for(const P of t.querySelectorAll(".modal-title")){if(P.querySelector("[data-ayuda-form]"))continue;const A=P.closest(".modal-box")??P.parentElement;if(!A)continue;const F=j(A);if(!F)continue;const D=q("Ayuda: qué es cada campo de esta ventana","Abrir la ayuda de esta ventana",()=>M(F,A));D.dataset.ayudaForm="",P.appendChild(D)}}_();const w=a.MutationObserver,$=w?new w(()=>_()):null;return $==null||$.observe(t.body,{childList:!0,subtree:!0}),{abrir:E,abrirPasos:M,cerrar:I,detener:()=>{$==null||$.disconnect(),I()}}}const je=e=>`.nav-btn[data-view="${e}"]`,Ic={dashboard:[{sel:"#view-dashboard .page-title",titulo:"Cuadro de mando",texto:"El resumen de tu dinero: cuánto tienes, cuánto entra y sale este mes y cómo va a evolucionar tu saldo según lo que tienes previsto."},{sel:"#period-bar",titulo:"Periodo",texto:"Qué fechas se miran en todas las pantallas. «Hoy ±12M» va de un año atrás a un año adelante y avanza solo con los días; «Intervalo específico» fija unas fechas concretas."},{sel:"[data-mes-card]",titulo:"Este mes",texto:"Lo que ya ha entrado y salido este mes, lo que falta por llegar y con cuánto margen acabarás."},{sel:"[data-dash-tabs]",titulo:"Pestañas",texto:"Resumen es la vista general. Préstamos, Por persona y Análisis por etiquetas desglosan lo mismo desde otros ángulos."},{sel:"#chart-saldo",contenedor:".card",titulo:"Evolución del saldo",texto:"La línea es tu saldo previsto día a día. Con «∥ Líneas» o «Apilado» lo ves por cuenta, «㏒ Log» cambia la escala, y los puntos son los saldos reales que has registrado."},{sel:"[data-crear-informe]",titulo:"Crear informe",texto:"Un documento del periodo con lo que pasó de verdad y lo que se prevé, para guardar o imprimir."},{sel:je("expenses"),enMenu:!0,titulo:"De dónde salen los números",texto:"La previsión se calcula con lo que das de alta en «Gastos e Ingresos», «Nóminas» y «Préstamos». Si algo no cuadra, empieza por ahí."},{sel:je("accounts"),enMenu:!0,titulo:"Saldos reales",texto:"En «Cuentas y contabilidad» registras cuánto tienes de verdad en cada cuenta e importas los movimientos del banco. Eso ancla la previsión a la realidad."},{sel:"#btn-data-mgmt",enMenu:!0,titulo:"Guarda tus datos",texto:"Tus datos viven en este navegador. Desde «Administrar datos» puedes exportarlos o guardarlos en la nube."}],expenses:[{sel:"#view-expenses .page-title",titulo:"Gastos e Ingresos",texto:"Tus gastos e ingresos previstos: el alquiler, las facturas, la compra… Cada uno con su importe y cada cuánto se repite. Con ellos se calcula la previsión."},{sel:"#view-expenses [data-nuevo]",titulo:"Añadir",texto:"Crea un gasto, un ingreso o una transferencia entre tus cuentas. Indica cuánto, desde cuándo y cada cuánto se repite (mensual, anual, una sola vez…)."},{sel:"#view-expenses .filter-bar",titulo:"Buscar y filtrar",texto:"Busca por nombre o filtra por tipo, cuenta y fechas."},{sel:"#view-expenses .tag-filter-bar",titulo:"Etiquetas",texto:"Toca una etiqueta para ver solo lo que la lleva. Las etiquetas también agrupan los gastos en los gráficos del cuadro de mando."},{sel:"#view-expenses .exp-table-head",contenedor:".card",titulo:"La lista",texto:"Con el lápiz de cada fila la editas. Tocando las cabeceras ordenas la lista."},{sel:"#view-expenses [data-expirados]",contenedor:"label",titulo:"Expirados",texto:"Enseña también los que ya terminaron. Por defecto se ocultan para que la lista no crezca sin fin."},{sel:je("nominas"),enMenu:!0,titulo:"Tu sueldo va en Nóminas",texto:"Las nóminas van aparte, porque ahí se calcula el IRPF y el neto que cobras cada mes."},{sel:je("loans"),enMenu:!0,titulo:"Y las cuotas, en Préstamos",texto:"Hipoteca o préstamos: dalos de alta en «Préstamos» y sus cuotas se calculan solas. No hace falta repetirlas aquí."}],loans:[{sel:"#view-loans .page-title",titulo:"Mis préstamos",texto:"Hipotecas y préstamos. Con el capital, el interés y el plazo, la app calcula cada cuota y lo que te queda por pagar."},{sel:"#view-loans [data-nuevo-loan]",titulo:"Nuevo préstamo",texto:"Da de alta un préstamo. Si es de interés variable o ya has hecho amortizaciones, también se pueden indicar."},{sel:"#view-loans [data-persona-tab]",contenedor:"div",titulo:"Por persona",texto:"Si compartes préstamos con otras personas, aquí ves solo los de cada una."},{sel:"#view-loans [data-toggle-loan]",titulo:"Cada préstamo",texto:"Tócalo para desplegarlo: verás el cuadro de amortización y podrás simular amortizaciones anticipadas para ver cuánto ahorras."},{sel:"#view-loans [data-toggle-finalizados]",titulo:"Finalizados",texto:"Los préstamos ya pagados se ocultan; con este botón los vuelves a ver."},{sel:je("dashboard"),enMenu:!0,titulo:"El resumen, en el Dashboard",texto:"En el cuadro de mando, la pestaña «Préstamos» resume lo que pagas al mes y cuándo termina cada uno."},{sel:"#btn-personas",enMenu:!0,titulo:"Personas",texto:"Para repartir un préstamo entre varias personas, créalas primero aquí."}],nominas:[{sel:"#view-nominas .page-title",titulo:"Rendimientos del trabajo",texto:"Tus nóminas. A partir del bruto anual y las pagas, la app calcula el IRPF, la Seguridad Social y el neto que cobras cada mes."},{sel:"#view-nominas [data-nueva-nomina]",titulo:"Nueva nómina",texto:"Añade una nómina: bruto anual, número de pagas, la cuenta donde la cobras y desde cuándo."},{sel:"#view-nominas [data-tramos]",titulo:"Tramos de IRPF",texto:"Los tramos del impuesto que se aplican. Vienen configurados; solo hace falta tocarlos si cambian."},{sel:"#view-nominas [data-persona-tab]",contenedor:"div",titulo:"Por persona",texto:"Si hay varias personas, aquí ves las nóminas de cada una."},{sel:"#view-nominas [data-nueva-pension]",titulo:"Planes de pensiones",texto:"Tus planes de pensiones y lo que aportas. Al rescatarlos tributan como rendimiento del trabajo, y se calcula aquí abajo."},{sel:je("expenses"),enMenu:!0,titulo:"Otros ingresos",texto:"Lo que no sea una nómina (un alquiler que cobras, una ayuda…) se da de alta en «Gastos e Ingresos»."},{sel:je("accounts"),enMenu:!0,titulo:"La cuenta donde cobras",texto:"Las cuentas se crean en «Cuentas y contabilidad». La nómina se ingresa en la que elijas."}],margenes:[{sel:"#view-margenes .page-title",titulo:"Márgenes de seguridad",texto:"El saldo mínimo que no quieres bajar en una cuenta. Si la previsión lo cruza, te avisa."},{sel:"#view-margenes [data-nuevo-margen]",titulo:"Añadir margen",texto:"Elige la cuenta (o varias) y el mínimo: una cantidad fija o unos meses de gastos básicos."},{sel:"#view-margenes [data-toggle-margen]",contenedor:".card",titulo:"Cada margen",texto:"Puedes activarlo o desactivarlo sin borrarlo, y hacer que el mínimo cambie a partir de una fecha."},{sel:je("dashboard"),enMenu:!0,titulo:"Dónde se ven los avisos",texto:"En el cuadro de mando: los márgenes salen como líneas en la gráfica del saldo y los cruces, como puntos críticos."}],accounts:[{sel:"#view-accounts .page-title",titulo:"Cuentas y contabilidad",texto:"Tus cuentas, fondos y planes, y lo que de verdad ha pasado en ellas: saldos reales y movimientos del banco."},{sel:"#view-accounts [data-cuentas-tabs]",titulo:"Pestañas",texto:"Cuentas: tus cuentas y su saldo. Movimientos: lo que entró y salió. Importar CSV: trae el extracto del banco. Cierre y precisión: compara lo previsto con lo real."},{sel:"#view-accounts [data-nueva-acc]",titulo:"Nueva cuenta",texto:"Una cuenta corriente, de ahorro, un fondo de inversión o un plan de pensiones."},{sel:"#view-accounts [data-hist-acc]",titulo:"Histórico de saldos",texto:"Apunta aquí el saldo real que te dice el banco en una fecha. Es lo que ancla la previsión: cuanto más reciente, más fiable."},{sel:"#view-accounts [data-reset-base]",titulo:"Actualizar saldo base",texto:"Toma el saldo de hoy como nuevo punto de partida de todas las cuentas."},{sel:'#view-accounts [data-cuentas-tab="importar"]',titulo:"Importar del banco",texto:"Descarga el extracto de tu banco en CSV y súbelo aquí: los movimientos entran solos y el histórico se rellena."},{sel:je("expenses"),enMenu:!0,titulo:"Lo previsto, en Gastos e Ingresos",texto:"Aquí está lo que pasó; lo que esperas que pase (gastos fijos, ingresos) se da de alta en «Gastos e Ingresos»."},{sel:je("margenes"),enMenu:!0,titulo:"Avísame si baja de…",texto:"Para que te avise si una cuenta va a quedarse por debajo de un mínimo, crea un margen de seguridad."}]},Ut=".form-group, .form-row",ve=(e,t)=>({sel:".modal-title",titulo:e,texto:t}),Y=(e,t,a)=>({sel:`#${e}`,contenedor:Ut,titulo:t,texto:a}),ie=(e,t,a,o)=>({sel:e,titulo:t,texto:a,contenedor:o}),Yt=e=>({sel:".form-advanced-summary",titulo:"Opciones",texto:`${e} Ábrelo si necesitas alguno; si no, los valores por defecto sirven.`}),wc=[{si:"#ef-concepto",pasos:[ve("Gasto, ingreso o transferencia","Algo que entra o sale de tus cuentas y se repite (o pasa una vez). Con esto se calcula la previsión del saldo."),Y("ef-concepto","Concepto","Un nombre para reconocerlo: «Alquiler», «Luz», «Gimnasio»…"),Y("ef-tipo","Tipo","Gasto si sale dinero, ingreso si entra, y transferencia si lo mueves entre dos cuentas tuyas (por ejemplo, al ahorro)."),Y("ef-cuantia","Cuantía","Cuánto, en euros, cada vez que ocurre. Sin signo: el tipo ya dice si entra o sale."),Y("ef-tipo-frec","Cada cuánto","Junto con «Frecuencia»: 1 y mensual es cada mes, 3 y mensual cada trimestre, 12 y mensual una vez al año. Con «Diaria» la frecuencia son días. «Único / Extraordinario» ocurre una sola vez."),Y("ef-fecha-ini","Fecha de inicio","El primer día que ocurre. A partir de ahí se repite según la frecuencia."),Y("ef-cuenta","Cuenta","De qué cuenta sale o a cuál entra."),Y("ef-cuenta-dest","Cuenta destino","En una transferencia, la cuenta que recibe el dinero."),Y("ef-imprevisto","Imprevisto","Márcalo para gastos que no esperabas (una avería, el dentista). Se siguen aparte y sirven para estimar cuánto apartar para imprevistos."),Y("ef-activo","Activo","Desactívalo para que deje de contar en la previsión sin borrarlo."),Yt("Aquí están la fecha de fin, el día exacto de cobro, si es una necesidad o un capricho, las etiquetas, si es un gasto básico y el reparto entre personas."),Y("ef-fecha-fin","Fecha de fin","Si deja de ocurrir en una fecha (un préstamo, una suscripción), ponla aquí."),Y("ef-clasificacion","Necesidad o deseo","Separa lo imprescindible de los caprichos en el análisis del cuadro de mando. «Sin clasificar» lo deja fuera de ese análisis."),Y("ef-factura","¿Factura o recibo?","Decide en qué bloque de «Este mes» aparece en el cuadro de mando."),Y("ef-tags","Etiquetas","Palabras para agrupar, separadas por coma: «casa, suministros». Sirven para filtrar y en los gráficos."),Y("ef-basico","Gasto básico","Lo que pagarías sí o sí cada mes. Con ellos se calcula tu colchón: cuántos meses aguantarías sin ingresos."),Y("ef-sujetoIRPF","Retención de IRPF","Para un ingreso al que le retienen impuestos: calcula y proyecta esa retención."),ie("[data-guardar]","Guardar","Guarda los cambios. «Cancelar» cierra sin guardar.")]},{si:"#f-capital",pasos:[ve("Préstamo","Una hipoteca o préstamo. Con estos datos se calcula cada cuota y el cuadro de amortización."),Y("f-nombre","Nombre","Para reconocerlo: «Hipoteca piso», «Préstamo coche»…"),Y("f-capital","Importe pendiente","Lo que queda por devolver en la fecha de inicio que pongas abajo (no lo que pediste en su día)."),Y("f-tin","Tipo de interés (TIN)","El interés anual nominal que figura en el contrato, en %."),Y("f-meses","Plazo","Cuántos meses quedan desde la fecha de inicio."),Y("f-fecha","Fecha de inicio","La fecha a la que corresponde el importe pendiente. Las cuotas se cuentan desde ahí."),Yt("Aquí están la cuenta de cargo, el día de pago, si es de tipo fijo o variable, las comisiones y las etiquetas."),Y("f-cuenta","Cuenta","La cuenta donde te cargan la cuota."),Y("f-tipo-tasa","Fijo o variable","Con tipo variable la cuota puede cambiar con el mercado."),Y("f-com-ap","Comisión de apertura","El % que cobró el banco al firmar, si lo hubo."),Y("f-com-am","Comisión de amortización","El % que cobra el banco si devuelves dinero antes de tiempo. Se tiene en cuenta al simular amortizaciones."),Y("f-tags","Etiquetas","Para agrupar y filtrar, separadas por coma."),Y("f-sim","Simulación","Márcalo para probar un préstamo que aún no tienes: sale en la previsión como «qué pasaría si»."),Y("f-mostrar-fin","Fin en el cuadro de mando","Marca en la gráfica del saldo el día en que terminas de pagarlo."),ie("[data-guardar-loan]","Guardar","Guarda el préstamo.")]},{si:"#am-cant",pasos:[ve("Amortización anticipada","Dinero que devuelves antes de tiempo para pagar menos intereses."),Y("am-fecha","Fecha","El día en que haces (o harías) la amortización."),Y("am-cant","Cantidad","Cuánto devuelves de golpe."),Y("am-tipo","Efecto","Reducir cuota: pagas menos cada mes, el mismo tiempo. Reducir plazo: pagas lo mismo, pero acabas antes (suele ahorrar más intereses)."),Y("am-sim","Simulación","Márcalo para probarla sin que cuente como hecha: verás cuánto ahorrarías.")]},{si:"#nf-bruto",pasos:[ve("Nómina","Tu sueldo. A partir del bruto anual se calcula el IRPF, la Seguridad Social y el neto que cobras."),Y("nf-nombre","Nombre o empresa","Para reconocerla si tienes varias."),Y("nf-bruto","Bruto anual","Lo que pone tu contrato al año, antes de impuestos."),Y("nf-npagas","Número de pagas","12, o 14 si cobras dos pagas extra. Cambia lo que cobras cada mes, no el total del año."),Y("nf-cuenta","Cuenta","Donde te ingresan la nómina."),ie("#nf-preview","Lo que cobrarás","El cálculo al momento: retención de IRPF, Seguridad Social y neto por paga."),Yt("Aquí están las fechas, el grupo, la subida por IPC, el IRPF manual, cómo se ve en la previsión, la cotización y la retribución flexible."),Y("nf-fecha-ini","Fechas","Desde cuándo cobras esta nómina (y hasta cuándo, si va a acabar)."),Y("nf-grupo","Grupo","Pon el mismo nombre a nóminas del mismo pagador para que el IRPF se calcule sumándolas, como hace Hacienda."),Y("nf-mes-ipc","Actualización por IPC","Si tu sueldo sube con la inflación cada año, el mes en que se actualiza."),Y("nf-irpfmodo","Modo de IRPF","Automático lo calcula con los tramos del impuesto. Manual usa el % que te retienen en la nómina real."),Y("nf-irpfpct","Retención","El % de IRPF que aparece en tu nómina."),Y("nf-representacion","En la previsión","Detallado muestra bruto, IRPF y Seguridad Social por separado; simplificado, solo el neto."),Y("nf-sspct","Seguridad Social","Lo que cotizas tú. El valor por defecto es el general; cámbialo solo si tu nómina dice otro."),ie("#flex-comp-container","Retribución flexible","Tickets de restaurante, transporte… que se pagan del bruto y no tributan. Reducen el IRPF.")]},{si:"#pen-nombre",pasos:[ve("Plan de pensiones","Un plan de pensiones: lo que tiene, lo que aportas y lo que rinde."),Y("pen-nombre","Nombre","Para reconocerlo."),Y("pen-saldo","Saldo actual","Lo que vale hoy, según tu gestora."),Y("pen-saldo-ini","Saldo inicial","Lo que valía en la fecha de abajo: es el punto de partida de la previsión."),Y("pen-fecha-ini","Fecha del saldo inicial","La fecha a la que corresponde el saldo inicial."),Y("pen-interes","Rentabilidad","Lo que esperas que rinda al año, en %. Es una estimación: no está garantizada."),Y("pen-bloqueo","Bloqueo","Meses que tiene que pasar una aportación antes de poder rescatarla."),Y("pen-impuesto","Impuesto al rescatar","El % fijo que pagarías al sacarlo, si no usas el de tus nóminas."),Y("pen-grupo","Grupo de nóminas","Para calcular el impuesto del rescate con tu tipo real de IRPF."),ie("#pen-aport-container","Aportaciones programadas","Lo que metes periódicamente: importe, cada cuánto y desde cuándo."),Y("pen-sim","Simulación","Para probar un plan que aún no tienes.")]},{si:"#ac-modelo",pasos:[ve("Cuenta o fondo","Una cuenta bancaria, un fondo de inversión o una tarjeta de beneficios (restaurante, transporte)."),Y("ac-nombre","Nombre","Para reconocerla: «Cuenta nómina», «Fondo indexado»…"),Y("ac-modelo","Tipo","Cuenta bancaria, fondo de inversión (calcula plusvalías e impuestos) o tarjeta de beneficios."),Y("ac-saldo","Saldo actual","Lo que tienes hoy. Si lo cambias, se guarda como saldo real con la fecha de hoy."),Y("ac-saldo-ini","Saldo inicial","Lo que había en la fecha de abajo: el punto de partida del cuadro de mando."),Y("ac-fecha-ini","Fecha del saldo inicial","La fecha a la que corresponde el saldo inicial."),Y("ac-interes","Rentabilidad","El interés o lo que esperas que rinda al año, en %. 0 si no da nada."),Y("ac-activo","Activa","Desactívala si ya no la usas: deja de contar sin perder su historial."),Yt("Aquí están cada cuánto se cobran los intereses, el grupo de nóminas, las aportaciones y la simulación."),Y("ac-periodo","Capitalización","Cada cuánto te abonan los intereses."),ie("#ac-aport-container","Aportaciones programadas","Dinero que metes periódicamente: importe, cada cuánto y desde cuándo."),Y("ac-sim","Simulación","Para probar una cuenta que aún no tienes.")]},{si:"#mg-nombre",pasos:[ve("Margen de seguridad","Un saldo mínimo que no quieres bajar. Si la previsión lo cruza, el cuadro de mando te avisa."),Y("mg-nombre","Nombre","Por ejemplo «Colchón» o «Mínimo cuenta nómina»."),ie("[data-chip]","Cuentas","Las cuentas que se vigilan, sumadas. Sin ninguna marcada, se vigilan todas las activas.",Ut),Y("mg-p-fecha","Desde cuándo","A partir de qué fecha se aplica este mínimo."),Y("mg-p-tipo","Tipo de mínimo","Una cantidad fija en euros, o unos meses de tus gastos básicos (crece si tus gastos crecen)."),Y("mg-p-importe","Importe","El saldo mínimo, en euros."),Y("mg-p-meses","Meses","Cuántos meses de gastos básicos quieres tener siempre.")]},{si:'input[name="inf-periodo"]',pasos:[ve("Crear informe","Un documento con lo que ha pasado en tus cuentas y lo previsto, para leer con calma o imprimir."),ie(".inf-opciones","Periodo","Qué fechas abarca. Puedes mirar atrás, adelante o las dos cosas."),Y("inf-desde","Fechas","Con «Elegir fechas», el principio y el fin del informe."),ie("[data-inf-ver]","Ver informe","Abre el informe en una pestaña nueva, listo para leer o imprimir. «Descargar» lo guarda como archivo.")]},{si:"#hi-saldo",pasos:[ve("Histórico de saldos","Los saldos reales de esta cuenta. Son lo que ancla la previsión a la realidad: cuanto más reciente, más fiable."),ie("[data-hist-semanal-activo]","Puntos semanales","La app puede calcular un saldo por semana a partir de los movimientos. Aquí lo activas o desactivas.","label"),ie("[data-hist-semanal]","Recalcular","Vuelve a calcular los puntos semanales con los movimientos de ahora."),ie("[data-hist-quitar-calculados]","Quitar calculados","Borra los puntos semanales y deja solo los saldos que has apuntado tú."),ie("[data-hist-inicial]","Usar como inicio","«⟲ Inicio» toma ese saldo como punto de partida del cuadro de mando. La ✕ lo borra."),Y("hi-fecha","Fecha","El día al que corresponde el saldo."),Y("hi-saldo","Saldo real","Lo que dice tu banco que tenías ese día."),Y("hi-nota","Nota","Opcional: de dónde sale el dato («extracto de enero»)."),ie("[data-hist-anadir]","Añadir","Guarda el saldo. Si ya había uno ese día, lo sustituye.")]},{si:"#persona-nuevo-nombre",pasos:[ve("Personas","Las personas con las que compartes gastos, préstamos o nóminas, para repartirlos entre ellas."),ie("[data-persona-fila]","Cada persona","Puedes cambiarle el nombre o el color, marcarla por defecto, desactivarla o eliminarla."),Y("persona-nuevo-nombre","Nueva persona","Escribe su nombre, elige un color y añádela.")]},{si:"#proyecto-nuevo-nombre",pasos:[ve("Proyectos","Conjuntos de datos separados: por ejemplo, tus finanzas y las de un negocio, o un escenario de prueba."),ie("[data-proyecto-fila]","Cada proyecto","Cámbiate a otro, renómbralo, duplícalo para hacer pruebas o elimínalo."),Y("proyecto-nuevo-nombre","Nuevo proyecto","Crea uno vacío con este nombre."),Y("proyecto-import-origen","Traer datos","Copia datos de otro proyecto a este.")]},{si:"[data-feature-toggle]",pasos:[ve("Funcionalidades","Activa solo lo que uses: lo apagado desaparece del menú y de las pantallas, sin borrar datos."),ie("[data-feature-toggle]","Interruptores","Cada uno enciende o apaga una parte de la app. Algunas dependen de otras.",Ut),ie("[data-feature-action]","Configuración","Puedes exportar o importar esta selección, o volver a la de por defecto.")]},{si:"#irpf-new-year",pasos:[ve("Tramos de IRPF por año","Las tablas del impuesto sobre el sueldo, una por ejercicio. Si un año no tiene la suya, se usa la del año anterior más cercano o la de por defecto."),ie("[data-editar-tabla]","Editar una tabla","Abre los tramos de ese año para cambiarlos."),ie("#irpf-new-year","Añadir un año","Crea la tabla de un ejercicio nuevo, por ejemplo cuando Hacienda cambia los tramos.",".flex")]},{si:"#tg-new-year",pasos:[ve("Tramos de ganancias de capital por año","Las tablas del impuesto sobre lo que ganan tus ahorros, una por ejercicio. Si un año no tiene la suya, se usa la más cercana anterior o la de por defecto."),ie("[data-editar-tg]","Editar una tabla","Abre los tramos de ese año para cambiarlos."),ie("#tg-new-year","Añadir un año","Crea la tabla de un ejercicio nuevo.",".flex")]},{si:"#irpf-tramos-rows",pasos:[ve("Tramos de IRPF","Cuánto se paga de impuesto por cada parte del sueldo: hasta tal cantidad un %, de ahí a la siguiente otro…"),ie("#irpf-tramos-rows","Los tramos","Cada fila: desde qué base imponible y qué %. Ordenados de menor a mayor.")]},{si:"#tg-rows",pasos:[ve("Tramos de ganancias de capital","El impuesto sobre lo que ganan tus ahorros: plusvalías de fondos, intereses y dividendos."),ie("#tg-rows","Los tramos","Cada fila: desde qué ganancia y qué %. Ordenados de menor a mayor.")]},{si:"#dm-export",pasos:[ve("Administrar datos","Tus datos se guardan en este navegador. Aquí haces copias y los guardas en la nube."),ie("#dm-export","Exportar","Descarga un archivo con todos tus datos. Guárdalo: es tu copia de seguridad."),ie("#dm-import","Importar","Carga un archivo exportado antes. Sustituye los datos actuales."),ie("#dm-connect-firebase","Guardar en la nube","Conecta Firebase o Dropbox para tener una copia fuera del navegador y usar la app en varios dispositivos."),ie("#dm-fbx-save","Guardar ahora","Sube a la nube el estado actual."),ie("#dm-dbx-save","Guardar ahora","Sube a Dropbox el estado actual."),ie("#dm-autosave","Autoguardado","Sube los cambios solos cada cierto tiempo.",Ut),ie("#dm-autologout","Cierre de sesión","Cierra la sesión sola tras un rato sin usar la app.",Ut)]}],Cc=[ve("Cómo se usa esta ventana","Rellena los campos y guarda. Los que tienen un valor de ejemplo en gris son opcionales o vienen con un valor razonable."),Yt("Las opciones avanzadas están plegadas aquí."),ie(".btn-primary","Guardar","Guarda lo que has puesto. «Cancelar» o la ✕ cierran sin guardar.")],Sc=new Set(["date","month","datetime-local","time","week"]),Mc=/^(\d|Arrow(Up|Down|Left|Right)|Backspace|Delete)$/,ma=Symbol.for("financeapp.camposFecha");function Ec(e){if(e.ownerDocument.activeElement===e)return!0;try{return e.matches(":focus-within")}catch{return!1}}function to(e){return!!e&&e.tagName==="INPUT"&&Sc.has(e.type)}function Ac(e=window){if(e[ma])return e[ma];const t=new WeakSet,a=new WeakSet,o=new WeakSet;function s(l){if(t.delete(l),!!a.has(l)&&(a.delete(l),!!l.isConnected)){o.add(l);try{l.dispatchEvent(new Event("change",{bubbles:!0}))}finally{o.delete(l)}}}const n=l=>{to(l.target)&&(l.key==="Enter"?s(l.target):Mc.test(l.key)&&t.add(l.target))},i=l=>{const u=l.target;!to(u)||o.has(u)||!t.has(u)||Ec(u)&&(l.stopImmediatePropagation(),a.add(u))},r=l=>{to(l.target)&&s(l.target)};e.addEventListener("keydown",n,!0),e.addEventListener("change",i,!0),e.addEventListener("blur",r,!0);const c=()=>{e.removeEventListener("keydown",n,!0),e.removeEventListener("change",i,!0),e.removeEventListener("blur",r,!0),delete e[ma]};return e[ma]=c,c}const ao="aviso-guardado";function Pc(e){const t=e.doc??document,a=e.contenedor??(()=>t.getElementById("toast-container")),o=e.msExito??1800,s=e.cambios.crearMarca("guardado");let n="oculto",i=!1,r=null,c=null;function l(){var g;r&&clearTimeout(r),r=null,(g=t.getElementById(ao))==null||g.remove()}function u(){if(n==="oculto")return l();const g=a();if(!g)return;let b=t.getElementById(ao);b||(b=t.createElement("div"),b.id=ao,g.appendChild(b)),b.className=`toast toast-guardado toast-guardado--${n}`,b.style.display="flex",b.style.alignItems="center",b.style.gap="12px",b.textContent="";const y=t.createElement("span");if(y.style.flex="1",b.appendChild(y),n==="pendiente")y.textContent="Tienes cambios sin guardar.",b.appendChild(d("Guardar ahora","btn-primary btn-sm",()=>void p())),b.appendChild(d("Ocultar","btn-secondary btn-sm",()=>{i=!0,n="oculto",u()}));else if(n==="subiendo"){y.textContent="Subiendo…";const f=t.createElement("span");f.className="guardado-giro",f.setAttribute("aria-hidden","true"),b.appendChild(f)}else n==="guardado"?y.textContent="¡Guardado!":n==="error"&&(y.textContent="No se ha podido guardar.",b.appendChild(d("Reintentar","btn-primary btn-sm",()=>void p())))}function d(g,b,y){const f=t.createElement("button");return f.type="button",f.className=b,f.textContent=g,f.style.flexShrink="0",f.addEventListener("click",y),f}async function p(){if(c)return c;r&&clearTimeout(r);const g=e.cambios.revision();return n="subiendo",u(),c=(async()=>{try{await e.guardar(),s.alDia(g),n="guardado",u(),r=setTimeout(()=>{n=s.pendiente()?"pendiente":"oculto",n==="pendiente"&&(i=!1),u()},o)}catch(b){console.error("[guardado] no se ha podido subir la copia:",b),n=e.hayDestino()?"error":"oculto",u()}finally{c=null}})(),c}const v=e.cambios.suscribir(()=>{e.hayDestino()&&(i=!1,n!=="subiendo"&&(n="pendiente",u()))});return{estado:()=>i&&n==="oculto"?"oculto":n,guardarAhora:p,hayPendiente:()=>s.pendiente(),detener(){v(),l()}}}function qc({document:e=document,isEnabled:t}={}){const a=new Map;let o=null;function s(g){return`view-${g}`}function n(g){const b=e.getElementById(s(g.route));if(b)return b;const y=e.querySelector(".view-container");if(!y)return null;const f=e.createElement("div");return f.id=s(g.route),f.className="view hidden",y.appendChild(f),f}function i(g){if(e.querySelector(`.nav-btn[data-view="${g.route}"]`))return;const b=e.querySelectorAll(".nav-section"),y=b[g.seccion??Math.max(0,b.length-1)];if(!y)return;const f=e.createElement("button");f.className="nav-btn",f.dataset.view=g.route;const h=g.iconoEmoji?`<span class="nav-emoji" aria-hidden="true">${g.iconoEmoji}</span>`:g.iconoPath?`<svg viewBox="0 0 24 24"><path d="${g.iconoPath}"/></svg>`:"";f.innerHTML=`${h}<span>${g.nombre}</span>`,y.appendChild(f),f.addEventListener("click",()=>{const S=globalThis.Router;S==null||S.navigate(g.route)})}function r(g){a.set(g.route,g),n(g),i(g)}function c(){return[...a.keys()].filter(g=>{const b=a.get(g);return!t||t(b.flagId??b.id)})}function l(g){return c().includes(g)}function u(g){const b=a.get(g);if(!b||t&&!t(b.flagId??b.id))return!1;const y=n(b);if(!y)return!1;if(o&&o!==g){const f=a.get(o),h=e.getElementById(s(o));f!=null&&f.unmount&&h&&f.unmount(h)}return b.mount(y),o=g,!0}function d(){o&&u(o)}function p(){const g={};for(const[b,y]of a)g[b]=y.flagId??y.id;return g}function v(){for(const g of a.values())n(g),i(g)}return{register:r,routes:c,has:l,mount:u,rerender:d,flagPorRuta:p,attachToShell:v,get activa(){return o}}}const Fc="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4l5 2.18V11c0 3.5-2.33 6.79-5 7.93-2.67-1.14-5-4.43-5-7.93V7.18L12 5z";function oo(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function _c(e){const{store:t}=e,a=e.hoy??se,o=()=>Q(a()),s=()=>t.get("config").margenesSeguridad??[];function n(v){var g;t.patchConfig({margenesSeguridad:v}),(g=e.onDatosCambiados)==null||g.call(e)}function i(v,g){const b=s().map(f=>({...f,puntos:(f.puntos??[]).map(h=>({...h}))})),y=b.find(f=>f._id===v);y&&(g(y),n(b))}function r(v){const g=t.get("config"),b=za(v,t.get("expenses"),g,t.get("loans"),a(),!1,o());return T(b)}function c(v,g,b){const y=g.tipo==="fijo",f=y?"":`<span class="text-sm" style="color:var(--text3)">${m(T((g.meses??0)*b))}</span>`;return`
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
      </tr>`}function l(v,g,b){const y=v.cuentas&&v.cuentas.length>0?v.cuentas.map(C=>{var x;return((x=g.find(E=>E._id===C))==null?void 0:x.nombre)??C}).join(", "):"Todas las cuentas activas",h=[...v.puntos??[]].sort((C,x)=>C.fecha.localeCompare(x.fecha)).map(C=>c(v,C,b)).join(""),S=v.activo?`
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
        ${S}
      </div>`}function u(v,g){const b=g?s().find(S=>S._id===g):null,y=t.get("accounts").filter(S=>S.activo),f=new Set((b==null?void 0:b.cuentas)??[]),h=y.map(S=>`
        <label class="tag" data-chip="${m(S._id)}" style="cursor:pointer;${f.has(S._id)?"border-color:var(--accent);color:var(--accent)":""}">
          <input type="checkbox" class="mg-acc-chip" value="${m(S._id)}" ${f.has(S._id)?"checked":""} style="display:none"/>
          ${m(S.nombre)}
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
          <div class="form-group"><label class="form-label">Fecha</label><input class="form-input" type="date" id="mg-p-fecha" value="${m(se())}"/></div>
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
      </div>`}function d(v,g){const b=document.getElementById("modal-overlay"),y=Ne();!b||!y||(u(y,v),b.classList.remove("hidden"),ae(y,".mg-acc-chip",f=>{const h=f,S=y.querySelector(`[data-chip="${h.value}"]`);S&&(S.style.cssText=`cursor:pointer;${h.checked?"border-color:var(--accent);color:var(--accent)":""}`)}),ae(y,"#mg-p-tipo",f=>{const h=f.value==="fijo",S=y.querySelector("#mg-p-importe-wrap"),C=y.querySelector("#mg-p-meses-wrap");S&&(S.style.display=h?"":"none"),C&&(C.style.display=h?"none":"")}),B(y,"[data-cerrar-form]",()=>b.classList.add("hidden")),B(y,"[data-guardar-margen]",f=>{var E,M,I,q,j;const h=f.getAttribute("data-guardar-margen")||"",S=((E=y.querySelector("#mg-nombre"))==null?void 0:E.value.trim())??"";if(!S)return U("El nombre es obligatorio","err");const C=[...y.querySelectorAll(".mg-acc-chip:checked")].map(_=>_.value),x=s().map(_=>({..._}));if(h){const _=x.findIndex(w=>w._id===h);if(_===-1)return U("Margen no encontrado","err");x[_]={...x[_],nombre:S,cuentas:C}}else{const _=((M=y.querySelector("#mg-p-tipo"))==null?void 0:M.value)??"fijo",w={_id:oo(),fecha:((I=y.querySelector("#mg-p-fecha"))==null?void 0:I.value)||se(),tipo:_,importe:parseFloat(((q=y.querySelector("#mg-p-importe"))==null?void 0:q.value)??"0")||0,meses:parseFloat(((j=y.querySelector("#mg-p-meses"))==null?void 0:j.value)??"1")||1};x.push({_id:oo(),nombre:S,activo:!0,cuentas:C,puntos:[w]})}n(x),U(h?"Margen actualizado":"Margen creado"),b.classList.add("hidden"),g()}))}function p(v){const g=s(),b=t.get("accounts"),y=Rt(t.get("expenses"),o());v.innerHTML=`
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
             </div>`:g.map(h=>l(h,b,y)).join("")}`;const f=()=>p(v);B(v,"[data-nuevo-margen]",()=>d(null,f)),B(v,"[data-editar-margen]",h=>d(h.getAttribute("data-editar-margen"),f)),B(v,"[data-borrar-margen]",h=>{we("¿Eliminar este margen de seguridad?")&&(n(s().filter(S=>S._id!==h.getAttribute("data-borrar-margen"))),U("Margen eliminado"),f())}),ae(v,"[data-toggle-margen]",h=>{const S=h.getAttribute("data-toggle-margen");i(S,C=>{C.activo=h.checked}),f()}),B(v,"[data-add-punto]",h=>{const S=h.getAttribute("data-add-punto");i(S,C=>{C.puntos=[...C.puntos??[],{_id:oo(),fecha:se(),tipo:"fijo",importe:0,meses:1}]}),f()}),B(v,"[data-borrar-punto]",h=>{const S=h.closest("[data-punto]");if(!S)return;const C=S.dataset.margen,x=S.dataset.punto;i(C,E=>{E.puntos=(E.puntos??[]).filter(M=>M._id!==x)}),f()}),ae(v,"[data-campo]",h=>{const S=h.closest("[data-punto]");if(!S)return;const C=h.getAttribute("data-campo"),x=h.value;i(S.dataset.margen,E=>{const M=(E.puntos??[]).find(I=>I._id===S.dataset.punto);M&&(C==="fecha"?M.fecha=x:C==="tipo"?M.tipo=x:C==="importe"?M.importe=parseFloat(x)||0:M.meses=parseFloat(x)||0)}),f()})}return{id:"margenes",route:"margenes",nombre:"Márgenes de seguridad",flagId:"margenes",seccion:2,iconoPath:Fc,mount:p}}const Dc=[...Array.from({length:31},(e,t)=>String(t+1)),"ultimo"],Tc=[["1","1º"],["2","2º"],["3","3º"],["4","4º"],["5","5º"],["-1","Último"]],zc=[["1","lunes"],["2","martes"],["3","miércoles"],["4","jueves"],["5","viernes"],["6","sábado"],["0","domingo"]];function jc(e){const t=e||"";if(t.startsWith("dia:"))return{modo:"dia",dia:t.slice(4)||"1",nth:"1",wd:"1"};if(t.startsWith("nthweekday:")){const[,a="1",o="1"]=t.split(":");return{modo:"nthweekday",dia:"1",nth:a,wd:o}}return{modo:"none",dia:"1",nth:"1",wd:"1"}}const so=(e,t)=>e.map(([a,o])=>`<option value="${m(a)}"${a===t?" selected":""}>${m(o)}</option>`).join("");function Ws(e,t="dp"){const{modo:a,dia:o,nth:s,wd:n}=jc(e),i=so(Dc.map(r=>[r,r==="ultimo"?"Último día":r]),o);return`<div class="form-group" data-diapago="${m(t)}">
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
        <select class="form-select" data-dp-n style="width:auto;min-width:72px">${so(Tc,s)}</select>
        <select class="form-select" data-dp-wd style="width:auto;min-width:105px">${so(zc,n)}</select>
        del mes
      </span>
    </div>
  </div>`}function Ks(e){var o,s,n;const t=e.querySelector("[data-diapago]");if(!t)return;const a=((o=t.querySelector("[data-dp-modo]"))==null?void 0:o.value)??"none";(s=t.querySelector("[data-dp-dia]"))==null||s.style.setProperty("display",a==="dia"?"":"none"),(n=t.querySelector("[data-dp-nth]"))==null||n.style.setProperty("display",a==="nthweekday"?"":"none")}function Js(e){const t=e.querySelector("[data-diapago]");if(!t)return"";const a=s=>{var n;return((n=t.querySelector(s))==null?void 0:n.value)??""},o=a("[data-dp-modo]");return o==="dia"?`dia:${a("[data-dp-dnum]")}`:o==="nthweekday"?`nthweekday:${a("[data-dp-n]")}:${a("[data-dp-wd]")}`:""}const Rc={partesIguales:"partes iguales",porcentaje:"%",importe:"€ exactos"};function Nc(e,t){const a=new Set(((t==null?void 0:t.participantes)??[]).map(o=>o.personaId));return e.filter(o=>o.activo||a.has(o._id))}function St(e,t,a,o){if(a.filter(c=>c.activo).length<2)return"";const s=(t==null?void 0:t.modo)??"",n=new Map(((t==null?void 0:t.participantes)??[]).map(c=>[c.personaId,c.valor])),i=s==="porcentaje"||s==="importe",r=c=>{const l=n.has(c._id),u=n.get(c._id);return`<label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text2);padding:3px 0">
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
      ${Nc(a,t).map(r).join("")}
    </div>
  </div>`}function Mt(e,t){var i;const a=e.querySelector(`[data-reparto="${t}"]`);if(!a)return;const o=((i=a.querySelector(`[data-reparto-modo="${t}"]`))==null?void 0:i.value)??"",s=a.querySelector(`[data-reparto-participantes="${t}"]`);s&&(s.style.display=o?"":"none");const n=o==="porcentaje"||o==="importe";a.querySelectorAll(`[data-reparto-valor="${t}"]`).forEach(r=>{r.style.display=n?"":"none"})}function Et(e,t){var i;const a=e.querySelector(`[data-reparto="${t}"]`);if(!a)return;const o=((i=a.querySelector(`[data-reparto-modo="${t}"]`))==null?void 0:i.value)??"";if(!o)return;const s=[...a.querySelectorAll(".reparto-persona:checked")];if(s.length===0)return;const n=s.map(r=>{const c=r.value,l=a.querySelector(`[data-reparto-valor="${t}"][data-persona="${c}"]`),u=l?parseFloat(l.value):NaN;return Number.isFinite(u)?{personaId:c,valor:u}:{personaId:c}});return{modo:o,participantes:n}}function Qs(e,t){return!e||e.participantes.length===0?"":`${e.participantes.map(o=>{var s;return((s=t.find(n=>n._id===o.personaId))==null?void 0:s.nombre)??"?"}).join(", ")} (${Rc[e.modo]})`}function no(e,t,a){const o=Qs(e,a),s=Qs(t,a);return!o&&!s?"":o===s?`Reparto: ${o}`:[s&&`Paga: ${s}`,o&&`Consume: ${o}`].filter(Boolean).join(" · ")}const Lc="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z",kc=[["extraordinario","Único / Extraordinario"],["diaria","Diaria"],["mensual","Mensual"]];function Oc(e){const t=e.hoy??se,a={mostrarExpirados:!1,orden:"concepto",sentido:1,tipo:"",cuenta:"",desde:"",hasta:"",busqueda:"",tags:new Set},o=()=>{var f;return(f=e.onDatosCambiados)==null?void 0:f.call(e)},s=()=>e.store.get("accounts"),n=f=>{var h;return((h=s().find(S=>S._id===(f||"default")))==null?void 0:h.nombre)??(f||"default")};function i(){const f=t();let h=[...e.store.get("expenses")];if(a.mostrarExpirados||(h=h.filter(S=>!S.fechaFin||S.fechaFin>=f)),a.tipo&&(h=h.filter(S=>S.tipo===a.tipo)),a.cuenta&&(h=h.filter(S=>(S.cuenta||"default")===a.cuenta)),a.desde&&(h=h.filter(S=>(S.fechaInicio??"")>=a.desde)),a.hasta&&(h=h.filter(S=>(S.fechaInicio??"")<=a.hasta)),a.busqueda){const S=a.busqueda.toLowerCase();h=h.filter(C=>C.concepto.toLowerCase().includes(S))}return a.tags.size>0&&(h=h.filter(S=>(S.tags||[]).some(C=>a.tags.has(C)))),h.sort((S,C)=>{const x=S[a.orden]??"",E=C[a.orden]??"";return typeof x=="number"&&typeof E=="number"?(x-E)*a.sentido:String(x).localeCompare(String(E))*a.sentido})}function r(){return[...new Set(e.store.get("expenses").flatMap(f=>f.tags||[]))].filter(Boolean).sort()}function c(f,h){const S=a.orden===f?a.sentido===1?"↑":"↓":"";return`<span class="exp-col-head" data-orden="${f}">${m(h)} <span class="sort-arrow">${S}</span></span>`}function l(f,h=!1){return(h?'<option value="">Todas las cuentas</option>':"")+s().filter(C=>C.activo!==!1).map(C=>`<option value="${m(C._id)}"${C._id===f?" selected":""}>${m(C.nombre)}</option>`).join("")}function u(f){const h=f.tipo==="transferencia",S=no(f.repartoConsumo,f.repartoPago,e.store.get("personas")),C=Ma(f.diaPago??""),x=f.tipoFrecuencia==="extraordinario"?"Único":`Cada ${f.frecuencia??1} ${f.tipoFrecuencia==="diaria"?"día(s)":"mes(es)"}${C?` · ${C}`:""}`,E=!!f.fechaFin&&f.fechaFin<t(),M=h?'<span class="badge badge-purple">⇄ transf.</span>':f.tipo==="ingreso"?'<span class="badge badge-active">ingreso</span>':'<span class="badge badge-red">gasto</span>',I=h?`${m(n(f.cuenta))} → ${m(n(f.cuentaDestino))}`:m(n(f.cuenta)),q=(f.tags||[]).map(j=>`<span class="tag${a.tags.has(j)?" active":""}" data-tag="${m(j)}" title="Filtrar por ${m(j)}">${m(j)}</span>`).join("");return`<div class="exp-table-row">
      <div>
        <div style="font-weight:500">${m(f.concepto)}</div>
        <div class="tag-list mt-4">${q}</div>
      </div>
      <div>${M}</div>
      <div class="num ${f.tipo==="ingreso"?"pos":h?"":"neg"}">${h?"⇄ ":""}${m(T(f.cuantia))}</div>
      <div class="text-sm">${m(x)}</div>
      <div class="text-sm exp-col-hide">${I}</div>
      <div class="flex gap-8 items-center exp-col-hide">
        <label class="toggle"><input type="checkbox" data-activo="${m(f._id)}"${f.activo?" checked":""}/><span class="toggle-slider"></span></label>
        ${f.tipo==="gasto"&&f.clasificacion==="deseo"?'<span class="badge" style="background:rgba(255,209,102,0.15);color:#ffb020" title="Gasto clasificado como deseo">deseo</span>':""}
        ${f.tipo==="gasto"&&f.clasificacion===null?'<span class="badge badge-inactive" title="Excluido del análisis de distribución">sin clasificar</span>':""}
        ${f.basico?'<span class="badge badge-orange" title="Gasto básico">⚑ básico</span>':""}
        ${f.tipo==="gasto"&&f.imprevisto?'<span class="badge" style="background:rgba(213,81,129,0.14);color:#e87ba4" title="Cuenta como imprevisto en «Este mes»">imprevisto</span>':""}
        ${f.tipo==="gasto"&&!f.imprevisto&&oa(f)?'<span class="badge" style="background:rgba(77,159,255,0.12);color:#4d9fff" title="Cuenta como factura en «Este mes»">factura</span>':""}
        ${f.ajustadaDesdeId?`<span class="badge" style="background:rgba(99,179,237,0.12);color:#63b3ed" title="Creada por un ajuste automático el ${m(f.ajustadaEn??"")}">ajustada</span>`:""}
        ${S?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(S)}">👥 reparto</span>`:""}
        ${E?'<span class="badge badge-inactive">Exp.</span>':""}
      </div>
      <div class="flex gap-8" style="flex-wrap:nowrap;align-items:center">
        <button class="btn-icon" data-duplicar="${m(f._id)}" title="Duplicar"><svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></button>
        <button class="btn-icon" data-editar="${m(f._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger" data-borrar="${m(f._id)}">✕</button>
      </div>
    </div>`}function d(f){const h=i(),S=r();f.innerHTML=`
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
      ${S.length>0?`<div class="tag-filter-bar">
              <span class="text-sm" style="color:var(--text3);white-space:nowrap">Etiquetas:</span>
              ${S.map(C=>`<span class="tag${a.tags.has(C)?" active":""}" data-tag="${m(C)}">${m(C)}</span>`).join("")}
              ${a.tags.size>0?'<button class="btn-secondary btn-sm" data-limpiar-tags style="white-space:nowrap">✕ Limpiar etiquetas</button>':""}
            </div>`:""}
      <div class="card" style="padding:0;overflow:hidden">
        <div class="exp-table-head">
          ${c("concepto","Concepto")} ${c("tipo","Tipo")} ${c("cuantia","Cuantía")} ${c("tipoFrecuencia","Frecuencia")}
          <span class="exp-col-head exp-col-hide">Cuenta</span> <span class="exp-col-head exp-col-hide">Básico/Estado</span> <span></span>
        </div>
        ${h.length===0?'<div class="text-sm" style="text-align:center;padding:30px">Sin resultados.</div>':h.map(u).join("")}
      </div>`}function p(f){const h=(f==null?void 0:f.tipo)==="transferencia",S=e.store.get("personas"),C=(x,E,M,I,q="")=>`<div class="form-group"><label class="form-label">${m(E)}</label>
       <input class="form-input" type="${M}" id="${x}" value="${m(I)}" placeholder="${m(q)}"/></div>`;return`
      <div class="grid-2">
        ${C("ef-concepto","Concepto","text",(f==null?void 0:f.concepto)??"","Ej: Alquiler")}
        <div class="form-group"><label class="form-label">Tipo</label>
          <select class="form-select" id="ef-tipo">
            <option value="gasto"${(f==null?void 0:f.tipo)==="gasto"||!(f!=null&&f.tipo)?" selected":""}>Gasto</option>
            <option value="ingreso"${(f==null?void 0:f.tipo)==="ingreso"?" selected":""}>Ingreso</option>
            <option value="transferencia"${h?" selected":""}>Transferencia entre cuentas</option>
          </select>
        </div>
      </div>
      <div class="grid-3 mt-8">
        ${C("ef-cuantia","Cuantía (€)","number",(f==null?void 0:f.cuantia)??"","500")}
        ${C("ef-frecuencia","Frecuencia","number",(f==null?void 0:f.frecuencia)??1,"1")}
        <div class="form-group"><label class="form-label">Tipo frecuencia</label>
          <select class="form-select" id="ef-tipo-frec">
            ${kc.map(([x,E])=>`<option value="${x}"${((f==null?void 0:f.tipoFrecuencia)??"mensual")===x?" selected":""}>${m(E)}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="grid-2 mt-8">
        ${C("ef-fecha-ini","Fecha inicio","date",(f==null?void 0:f.fechaInicio)??t())}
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
          <div class="mt-8">${C("ef-fecha-fin","Fecha fin (opcional)","date",(f==null?void 0:f.fechaFin)??"")}</div>
          <div class="mt-8">${Ws(f==null?void 0:f.diaPago,"exp")}</div>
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
                  <option value=""${(f==null?void 0:f.esFactura)===void 0?" selected":""}>Automático${f?` (ahora: ${oa({...f,esFactura:void 0})?"sí":"no"})`:""}</option>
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
          ${h?"":`${St("Reparto de consumo",f==null?void 0:f.repartoConsumo,S,"consumo")}
                 ${St("Reparto de pago",f==null?void 0:f.repartoPago,S,"pago")}`}
        </div>
      </details>

      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-cancelar>Cancelar</button>
        <button class="btn-primary" data-guardar="${m((f==null?void 0:f._id)??"")}">Guardar</button>
      </div>`}function v(f){var C;const h=((C=f.querySelector("#ef-tipo"))==null?void 0:C.value)??"gasto",S=(x,E)=>{const M=f.querySelector(x);M&&(M.style.display=E?"":"none")};S("#ef-destino-wrap",h==="transferencia"),S("#ef-basico-wrap",h!=="transferencia"),S("#ef-irpf-wrap",h==="ingreso"),S("#ef-clasificacion-wrap",h==="gasto"),S("#ef-factura-wrap",h==="gasto"),S("#ef-imprevisto-wrap",h==="gasto")}function g(f,h,S){const C=document.getElementById("modal-overlay"),x=Ne();!C||!x||(x.innerHTML=`<div class="modal-title">${m(h)}</div>${p(f)}`,C.classList.remove("hidden"),ae(x,"#ef-tipo",()=>v(x)),ae(x,"[data-dp-modo]",()=>Ks(x)),ae(x,'[data-reparto-modo="consumo"]',()=>Mt(x,"consumo")),ae(x,'[data-reparto-modo="pago"]',()=>Mt(x,"pago")),B(x,"[data-cancelar]",()=>C.classList.add("hidden")),B(x,"[data-guardar]",E=>{b(x,E.getAttribute("data-guardar")||"")&&(C.classList.add("hidden"),S())}))}function b(f,h){const S=F=>{var D;return((D=f.querySelector(F))==null?void 0:D.value)??""},C=F=>{var D;return!!((D=f.querySelector(F))!=null&&D.checked)},x=S("#ef-tipo")||"gasto",E=x==="transferencia",M=S("#ef-concepto").trim(),I=parseFloat(S("#ef-cuantia").replace(",",".")),q=S("#ef-fecha-ini"),j=S("#ef-fecha-fin")||null,_=M?!Number.isFinite(I)||I<=0?"La cuantía debe ser mayor que 0 (el signo lo pone el tipo: gasto o ingreso)":q?j&&j<q?"La fecha de fin no puede ser anterior a la de inicio":E&&S("#ef-cuenta")===(S("#ef-cuenta-dest")||"default")?"En una transferencia, la cuenta de destino tiene que ser distinta de la de origen":"":"Indica la fecha de inicio":"Escribe un concepto";if(_)return U(_,"err"),!1;const w=S("#ef-tags").split(",").map(F=>F.trim()).filter(F=>F&&F!=="transferencia"),$=E?[...new Set([...w,"transferencia"])]:[...new Set(w)],P=S("#ef-clasificacion"),A={concepto:M,tipo:x,cuantia:I,frecuencia:parseInt(S("#ef-frecuencia"),10)||1,tipoFrecuencia:S("#ef-tipo-frec")||"mensual",fechaInicio:q,fechaFin:j,diaPago:Js(f),cuenta:S("#ef-cuenta"),cuentaDestino:E?S("#ef-cuenta-dest")||"default":void 0,activo:C("#ef-activo"),basico:!E&&C("#ef-basico"),sujetoIRPF:!E&&C("#ef-sujetoIRPF"),clasificacion:x==="gasto"?P||null:void 0,esFactura:x==="gasto"?S("#ef-factura")==="si"?!0:S("#ef-factura")==="no"?!1:void 0:void 0,imprevisto:x==="gasto"&&C("#ef-imprevisto")?!0:void 0,tags:$,repartoConsumo:E?void 0:Et(f,"consumo"),repartoPago:E?void 0:Et(f,"pago")};return h?(e.store.updateItem("expenses",h,A),U("Actualizado")):(e.store.addItem("expenses",A),U("Creado")),o(),!0}function y(f,h){const S=f.querySelector("[data-busqueda]");let C;S==null||S.addEventListener("input",()=>{clearTimeout(C),C=setTimeout(()=>{a.busqueda=S.value,h();const x=f.querySelector("[data-busqueda]");x==null||x.focus(),x==null||x.setSelectionRange(x.value.length,x.value.length)},250)}),ae(f,"[data-expirados]",x=>{a.mostrarExpirados=x.checked,h()}),ae(f,"[data-f-tipo]",x=>{a.tipo=x.value,h()}),ae(f,"[data-f-cuenta]",x=>{a.cuenta=x.value,h()}),ae(f,"[data-f-desde]",x=>{a.desde=x.value,h()}),ae(f,"[data-f-hasta]",x=>{a.hasta=x.value,h()}),B(f,"[data-limpiar]",()=>{a.tipo="",a.cuenta="",a.desde="",a.hasta="",a.busqueda="",a.tags=new Set,h()}),B(f,"[data-limpiar-tags]",()=>{a.tags=new Set,h()}),B(f,"[data-tag]",x=>{const E=x.getAttribute("data-tag");a.tags.has(E)?a.tags.delete(E):a.tags.add(E),h()}),B(f,"[data-orden]",x=>{const E=x.getAttribute("data-orden");a.orden===E?a.sentido=a.sentido===1?-1:1:(a.orden=E,a.sentido=1),h()}),B(f,"[data-nuevo]",()=>g(null,"Nuevo gasto/ingreso",h)),B(f,"[data-editar]",x=>{const E=e.store.get("expenses").find(M=>M._id===x.getAttribute("data-editar"));E&&g(E,"Editar",h)}),B(f,"[data-duplicar]",x=>{const E=e.store.get("expenses").find(q=>q._id===x.getAttribute("data-duplicar"));if(!E)return;const{_id:M,...I}=E;g({...I,concepto:`${E.concepto} (copia)`},"Duplicar movimiento",h)}),B(f,"[data-borrar]",x=>{we("¿Eliminar?")&&(e.store.removeItem("expenses",x.getAttribute("data-borrar")),U("Eliminado"),o(),h())}),ae(f,"[data-activo]",x=>{const E=x;e.store.updateItem("expenses",E.getAttribute("data-activo"),{activo:E.checked}),o(),h()})}return{id:"expenses",route:"expenses",nombre:"Gastos e Ingresos",flagId:"expenses",seccion:1,iconoPath:Lc,iconoEmoji:"💸",mount(f){const h=()=>d(f);d(f),f.dataset.wired!=="1"&&(y(f,h),f.dataset.wired="1")}}}function fa(e,t,a){return e.reduce((o,s)=>{if(s.esAmortizacion)return o;const n=Ve(t,a,s.fecha);return o+(n>0?s.interes/n:s.interes)},0)}function Xs(e,t,a,o){return e.reduce((s,n)=>{const i=Ve(t,a,n.fecha),r=n.esAmortizacion?n.amortizacion+n.comisionAmort:n.cuota;return s+(i>0?r/i:r)},0)+o}function Bc(e,t,a){const o=e.amortizaciones||[];return o.map((s,n)=>{const i=ye({...e,amortizaciones:o.slice(0,n)}),r=ye({...e,amortizaciones:o.slice(0,n+1)});return{nominal:i.totalIntereses-r.totalIntereses,real:fa(i.tabla,t,a)-fa(r.tabla,t,a)}})}const io=(e,t,a="",o="")=>`<div class="stat-card">
     <div class="stat-label">${m(e)}</div>
     <div class="stat-value ${o}">${t}</div>
     ${a}
   </div>`;function Hc(e,t){const a=Do(e),o=(e.amortizaciones||[]).length>0,s=t.periodos.length>0,n=t.usarInflacion&&s,i=s?To(t.periodos,e.fechaInicio||t.hoy,a.fechaFin||t.hoy,0):0,r=s?zo(e.tin||0,i):null,c=o&&s?Bc(e,t.periodos,t.hoy):[],l=c.length?fa(a.sinAmort.tabla,t.periodos,t.hoy)-fa(a.tabla,t.periodos,t.hoy):null,u=l===null?null:l-a.costeTotalAmort,d=n?Xs(a.tabla,t.periodos,t.hoy,a.comAp):null,p=n&&o?Xs(a.sinAmort.tabla,t.periodos,t.hoy,a.comAp):null;return`<div class="loan-card" style="${t.completado?"opacity:0.65":""}">
    <div class="loan-card-header" data-toggle-loan="${m(e._id)}">
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        <span class="loan-card-title">${m(e.nombre)}</span>
        ${t.completado?'<span class="badge badge-active" style="background:rgba(46,230,168,0.15);color:var(--accent)">✓ Finalizado</span>':""}
        ${e.simulacion?'<span class="badge badge-sim">SIM</span>':""}
        ${e.activo?"":'<span class="badge badge-inactive">Inactivo</span>'}
        ${e.tipoTasa==="variable"?'<span class="badge badge-orange">Variable</span>':""}
        ${e.basico!==!1?'<span class="badge badge-orange" title="Cuota incluida en el colchón económico">⚑ básico</span>':""}
        ${(()=>{const v=no(e.repartoConsumo,e.repartoPago,t.personas);return v?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(v)}">👥 reparto</span>`:""})()}
        ${(e.tags||[]).map(v=>`<span class="tag">${m(v)}</span>`).join("")}
      </div>
      <div class="loan-card-meta">
        <span class="loan-tin">${m(e.tin)}%</span>
        <span class="text-sm">${m(T(a.cuota))}/mes</span>
        <span class="text-sm">${m(a.fechaFin||"—")}</span>
        <button class="btn-icon" data-amort-loan="${m(e._id)}" title="Añadir amortización"><svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg></button>
        <button class="btn-icon" data-editar-loan="${m(e._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger" data-borrar-loan="${m(e._id)}">✕</button>
      </div>
    </div>
    <div class="loan-card-body" data-body-loan="${m(e._id)}">

      <div class="grid-4 mb-12">
        ${io("Cuota mensual",m(T(a.cuota)),t.cuotaMes>0?`<div class="stat-sub" style="color:var(--accent)">Este mes: ${m(T(t.cuotaMes))}</div>`:"")}
        ${io("Total intereses",m(T(a.totalIntereses)),o?`<div class="stat-sub" style="text-decoration:line-through;color:var(--text3)" title="Sin amortizaciones">${m(T(a.sinAmort.totalIntereses))}</div>`:"","neg")}
        <div class="stat-card">
          <div class="stat-label">Fecha fin</div>
          <div class="stat-value" style="font-size:14px">${m(a.fechaFin||"—")}</div>
          ${o&&a.fechaFin!==a.sinAmort.fechaFin?`<div class="stat-sub" style="text-decoration:line-through;color:var(--text3)" title="Sin amortizaciones">${m(a.sinAmort.fechaFin||"—")}${a.ahorroTiempo>0?` (−${a.ahorroTiempo}m)`:""}</div>`:""}
        </div>
        ${io("Total pagado",m(T(a.totalPagado)),e.capital?`<div class="stat-sub">Capital: ${m(T(e.capital))}</div>`:"","neg")}
      </div>

      <div class="grid-2 mb-12" style="gap:10px">
        <div class="stat-card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
          <div><div class="stat-label">TAE</div><div class="stat-value">${m(Po(a.tae))}</div></div>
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
          <div><div class="stat-label">Capital</div><div class="stat-value">${m(T(e.capital))}</div></div>
          <div><div class="stat-label">Apertura</div><div class="stat-value neg">${m(T(a.comAp))}</div></div>
          <div><div class="stat-label">Inicio</div><div class="stat-value" style="font-size:14px">${m(e.fechaInicio)}</div></div>
          ${e.diaPago?`<div><div class="stat-label">Día de cobro</div><div class="stat-value" style="font-size:14px">${m(Ma(e.diaPago))}</div></div>`:""}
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
                        <div><div class="stat-label">Ahorro intereses <span style="font-size:10px;color:var(--text3)">(nominal)</span></div><div class="num pos">${m(T(a.ahorroIntereses))}</div></div>
                        <div title="Intereses ahorrados en euros de hoy, descontando la inflación proyectada">
                          <div class="stat-label">Ahorro intereses <span style="font-size:10px;color:var(--yellow)">real (€ hoy)</span></div>
                          <div class="num pos" style="color:var(--yellow)">${m(T(l))}</div>
                        </div>
                        <div><div class="stat-label">Coste amortizaciones</div><div class="num neg">${m(T(a.costeTotalAmort))}</div></div>
                        <div><div class="stat-label">Ahorro neto <span style="font-size:10px;color:var(--text3)">(nominal)</span></div><div class="num ${a.ahorroNeto>=0?"pos":"neg"}">${m(T(a.ahorroNeto))}</div></div>
                        <div title="Ahorro neto en euros de hoy">
                          <div class="stat-label">Ahorro neto <span style="font-size:10px;color:var(--yellow)">real (€ hoy)</span></div>
                          <div class="num ${(u??0)>=0?"pos":"neg"}" style="color:var(--yellow)">${m(T(u??0))}</div>
                        </div>
                        <div><div class="stat-label">Plazo acortado</div><div class="num pos">${a.ahorroTiempo>0?`${a.ahorroTiempo} meses`:"—"}</div></div>
                      </div>
                      <div style="font-size:10px;color:var(--text3);margin-top:4px">Real = euros de hoy descontando una inflación media del ${i.toFixed(1)}% anual</div>`:`<div class="grid-4" style="gap:8px">
                        <div><div class="stat-label">Ahorro intereses</div><div class="num pos">${m(T(a.ahorroIntereses))}</div></div>
                        <div><div class="stat-label">Coste amortizaciones</div><div class="num neg">${m(T(a.costeTotalAmort))}</div></div>
                        <div><div class="stat-label">Ahorro neto</div><div class="num ${a.ahorroNeto>=0?"pos":"neg"}">${m(T(a.ahorroNeto))}</div></div>
                        <div><div class="stat-label">Plazo acortado</div><div class="num pos">${a.ahorroTiempo>0?`${a.ahorroTiempo} meses`:"—"}</div></div>
                      </div>`}
             </div>`:""}

      ${d!==null?Gc(e,a.totalPagado,d,p):""}

      <div class="card-title">Cuadro de amortización</div>
      <div class="table-wrap"><table>
        <thead><tr>
          <th>Mes</th><th>Fecha</th><th>Cuota</th><th>Intereses</th><th>Amort.</th><th>Cap. pendiente</th>
          ${n?'<th title="Valor de la cuota en euros de hoy descontando la inflación acumulada">Precio real (€ hoy)</th>':""}
          <th></th>
        </tr></thead>
        <tbody>${a.tabla.map(v=>Vc(v,n,t)).join("")}</tbody>
      </table></div>

      ${o?`<div class="card-title mt-12">Amortizaciones programadas</div>
             ${(e.amortizaciones||[]).map((v,g)=>Uc(e._id,v,c[g]??null)).join("")}`:""}
    </div>
  </div>`}function Gc(e,t,a,o){const s=e.tipoTasa==="variable"?'<div class="text-sm mt-8" style="color:var(--text3)">⚠ Tipo variable: el beneficio real dependerá de cómo evolucione el índice de referencia.</div>':"";if(o!==null){const r=o-a,c=r>=0;return`<div class="card mb-12" style="background:var(--bg3);padding:12px">
      <div class="card-title" style="margin-bottom:8px;color:var(--yellow)">📉 Coste ajustado a inflación</div>
      <div class="grid-3" style="gap:8px">
        <div><div class="stat-label">Real sin amortizar (€ hoy)</div><div class="num neg">${m(T(o))}</div></div>
        <div><div class="stat-label">Real con amortizar (€ hoy)</div><div class="num neg">${m(T(a))}</div></div>
        <div><div class="stat-label">${c?"Ahorro real neto":"Sobrecoste real neto"}</div>
             <div class="num ${c?"pos":"neg"}">${c?"−":"+"}${m(T(Math.abs(r)))}</div></div>
      </div>
      <div class="text-sm mt-4" style="color:var(--text3)">Comparación en euros de hoy: cuánto ahorran las amortizaciones en términos reales.</div>
      ${s}
    </div>`}const n=t-a,i=n>=0;return`<div class="card mb-12" style="background:var(--bg3);padding:12px">
    <div class="card-title" style="margin-bottom:8px;color:var(--yellow)">📉 Coste ajustado a inflación</div>
    <div class="grid-3" style="gap:8px">
      <div><div class="stat-label">Coste total nominal</div><div class="num neg">${m(T(t))}</div></div>
      <div><div class="stat-label">Coste total en € de hoy</div><div class="num ${i?"pos":"neg"}">${m(T(a))}</div></div>
      <div><div class="stat-label">${i?"Ahorro por inflación":"Sobrecoste real"}</div>
           <div class="num ${i?"pos":"neg"}">${i?"−":"+"}${m(T(Math.abs(n)))}</div></div>
    </div>
    ${s}
  </div>`}function Vc(e,t,a){let o="";if(t&&!e.esAmortizacion){const s=Ve(a.periodos,a.hoy,e.fecha);o=m(T(s>0?e.cuota/s:e.cuota))}return`<tr ${e.esAmortizacion?'style="background:var(--yellow-dim)"':""}>
    <td class="num">${e.esAmortizacion?"—":m(e.mes)}</td>
    <td class="num">${m(e.fecha)}</td>
    <td class="num">${e.esAmortizacion?"—":m(T(e.cuota))}</td>
    <td class="num ${e.interes>0?"neg":""}">${m(T(e.interes))}</td>
    <td class="num">${m(T(e.amortizacion))}</td>
    <td class="num">${m(T(e.capitalPendiente))}</td>
    ${t?`<td class="num pos" style="font-size:11px">${o}</td>`:""}
    <td>${e.esAmortizacion?`<span class="badge badge-sim">AMORT${e.simulacion?" SIM":""}</span>`:""}</td>
  </tr>`}function Uc(e,t,a){return`<div class="amort-item" style="flex-wrap:wrap">
    <span class="num">${m(t.fecha)}</span>
    <span class="num">${m(T(t.cantidad))}</span>
    <span class="badge ${t.simulacion?"badge-sim":"badge-active"}">${t.simulacion?"SIM":"REAL"}</span>
    <span class="badge badge-blue">${t.tipo==="plazo"?"↓ plazo":"↓ cuota"}</span>
    ${a?`<span style="font-size:11px;color:var(--text3);margin-left:4px" title="Ahorro de intereses atribuible a esta amortización">
             Ahorro: <span class="pos">${m(T(a.nominal))}</span> nominal
             · <span style="color:var(--yellow)">${m(T(a.real))} real</span>
           </span>`:""}
    <button class="btn-icon" data-duplicar-amort="${m(e)}|${m(t._id)}" title="Duplicar" aria-label="Duplicar amortización"><svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></button>
    <button class="btn-icon" data-editar-amort="${m(e)}|${m(t._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
    <button class="btn-danger btn-sm" data-borrar-amort="${m(e)}|${m(t._id)}">✕</button>
  </div>`}const Ce=(e,t,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <input class="form-input" type="${a}" id="${e}" value="${m(o)}" placeholder="${m(s)}"/></div>`,Wt=(e,t,a,o)=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <select class="form-select" id="${e}">
     ${a.map(([s,n])=>`<option value="${m(s)}"${s===o?" selected":""}>${m(n)}</option>`).join("")}
   </select></div>`,Kt=(e,t,a,o="")=>`<label class="form-label">${m(t)}</label>
   <label class="toggle"><input type="checkbox" id="${e}"${a?" checked":""}/><span class="toggle-slider"></span></label>
   ${o?`<span class="text-sm" style="margin-left:6px">${m(o)}</span>`:""}`,Yc=(e,t)=>e.filter(a=>a.activo!==!1).map(a=>`<option value="${m(a._id)}"${a._id===t?" selected":""}>${m(a.nombre)}</option>`).join("");function Wc(e,t,a,o=se()){return`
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
            <select class="form-select" id="f-cuenta">${Yc(t,(e==null?void 0:e.cuenta)??"default")}</select></div>
          ${Ws(e==null?void 0:e.diaPago,"loan")}
        </div>
        <div class="mt-8">
          ${Wt("f-tipo-tasa","Tipo de interés",[["fijo","Tipo fijo — la cuota no varía"],["variable","Tipo variable — la cuota puede cambiar con el mercado"]],(e==null?void 0:e.tipoTasa)??"fijo")}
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
          ${Kt("f-basico","Gasto básico",(e==null?void 0:e.basico)!==!1,"Incluir la cuota en el cálculo del colchón económico")}
        </div>
        ${St("Reparto de consumo",e==null?void 0:e.repartoConsumo,a,"consumo")}
        ${St("Reparto de pago",e==null?void 0:e.repartoPago,a,"pago")}
        <div class="form-row mt-8" style="flex-wrap:wrap;row-gap:6px">
          ${Kt("f-activo","Activo",(e==null?void 0:e.activo)!==!1)}
          <span style="margin-left:12px"></span>
          ${Kt("f-sim","Simulación",!!(e!=null&&e.simulacion))}
          <span style="margin-left:12px"></span>
          ${Kt("f-mostrar-fin","Mostrar fin en dashboard",(e==null?void 0:e.mostrarFechaFinEnDashboard)!==!1)}
        </div>
      </div>
    </details>

    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-loan="${m((e==null?void 0:e._id)??"")}">Guardar</button>
    </div>`}function Kc(e,t,a=se()){return`
    <div class="grid-2">
      ${Ce("am-fecha","Fecha","date",(t==null?void 0:t.fecha)??a)}
      ${Ce("am-cant","Cantidad (€)","number",(t==null?void 0:t.cantidad)??"","10000")}
    </div>
    <div class="mt-8">
      ${Wt("am-tipo","Efecto",[["cuota","Reducir cuota (mantener plazo)"],["plazo","Reducir plazo (mantener cuota)"]],(t==null?void 0:t.tipo)??"cuota")}
    </div>
    <div class="form-row mt-8">
      ${Kt("am-sim","Simulación",!!(t!=null&&t.simulacion))}
    </div>
    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-amort="${m(e)}|${m((t==null?void 0:t._id)??"")}">${t!=null&&t._id?"Guardar cambios":"Añadir"}</button>
    </div>`}const Jc="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z";function Qc(e){const t=e.hoy??se;let a=!1;const o=new Set;let s=null;const n=()=>{var E;return(E=e.onDatosCambiados)==null?void 0:E.call(e)};function i(E){const M=E.filter(q=>q.activo);if(M.length<2)return"";const I=(q,j)=>`<button class="btn-secondary btn-sm" data-persona-tab="${q===null?"":m(q)}"
               style="${s===q?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">${m(j)}</button>`;return`<div class="flex gap-6 mb-8 flex-wrap">
      ${I(null,"Todas")}
      ${M.map(q=>I(q._id,q.nombre)).join("")}
    </div>`}function r(E){if(!E.activo||E.simulacion)return!1;const M=ye(E).tabla.filter(I=>!I.esAmortizacion);return M.length===0?!0:M[M.length-1].fecha<t()}function c(E,M){const I=t(),q=I.slice(0,7),j=new Map;let _=0;for(const w of E){if(!w.activo||w.simulacion||M.has(w._id)||(w.fechaInicio||"")>I)continue;const $=ye(w).tabla.filter(A=>!A.esAmortizacion&&A.fecha.startsWith(q)),P=$.length>0?$[0].cuota:0;j.set(w._id,P),_+=P}return{porLoan:j,total:_,activos:[...j.values()].filter(w=>w>0).length}}function l(E){const M=t().slice(0,7),I=[];for(const q of E){if(!q.activo||q.simulacion)continue;const j=ye(q).tabla.filter(w=>!w.esAmortizacion),_=j[j.length-1];_&&_.fecha.slice(0,7)===M&&I.push({loan:q,cuota:_.cuota})}return I}function u(E){return E.length<=1?E[0]??"":`${E.slice(0,-1).join(", ")} y ${E[E.length-1]}`}function d(E){const M=e.store.get("config"),I=M.dashboardStart,q=M.dashboardEnd,j=Math.max(1,(Q(q).getTime()-Q(I).getTime())/(30.44*864e5));let _=0;for(const w of E)!w.activo||w.simulacion||(_+=ye(w).tabla.filter($=>!$.esAmortizacion&&$.fecha>=I&&$.fecha<=q).reduce(($,P)=>$+P.cuota,0));return{media:_/j,desde:I,hasta:q}}function p(E){const M=e.store.get("personas"),I=ta(M),q=[...e.store.get("loans")].sort((k,z)=>z.tin-k.tin),j=s?q.filter(k=>Pa(k.repartoConsumo,k.repartoPago,I).has(s)):q,_=new Set(j.filter(r).map(k=>k._id)),w=a?j:j.filter(k=>!_.has(k._id)),$=c(q,new Set(q.filter(r).map(k=>k._id))),P=d(q),A=l(q),F=e.store.get("config"),D=e.store.get("inflacion"),N=new Date(Q(t())).toLocaleDateString("es-ES",{month:"long",year:"numeric"});E.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Mis <span>Préstamos</span></h1>
        <div class="page-actions">
          ${_.size>0?`<button class="btn-secondary btn-sm" data-toggle-finalizados>${a?"Ocultar":"Mostrar"} finalizados (${_.size})</button>`:""}
          <button class="btn-primary" data-nuevo-loan>+ Nuevo préstamo</button>
        </div>
      </div>
      ${i(M)}
      ${A.length>0?`<div class="card mb-14" style="padding:12px 16px;background:rgba(46,230,168,0.07);border:1px solid rgba(46,230,168,0.25)">
               <div style="display:flex;gap:10px;align-items:flex-start">
                 <span style="font-size:16px">🎉</span>
                 <div style="font-size:13px;color:var(--text)">
                   Este mes se ${A.length===1?"acaba":"acaban"} ${m(u(A.map(k=>k.loan.nombre)))}
                   — te liberará <strong style="color:var(--accent)">${m(T(A.reduce((k,z)=>k+z.cuota,0)))}</strong> de cuotas para el mes que viene.
                 </div>
               </div>
             </div>`:""}
      ${$.total>0||P.media>.01?`<div class="card mb-14" style="padding:14px 18px">
               <div class="flex gap-24 items-center flex-wrap">
                 ${$.total>0?`<div>
                          <div class="stat-label">Cuotas este mes (${m(N)})</div>
                          <div style="font-family:var(--font-mono);font-size:24px;font-weight:700;color:var(--text);margin-top:2px">${m(T($.total))}</div>
                          <div class="text-sm" style="color:var(--text3);margin-top:2px">${$.activos} préstamo${$.activos!==1?"s":""} activo${$.activos!==1?"s":""} este mes</div>
                        </div>`:""}
                 ${P.media>.01?`<div>
                          <div class="stat-label">Cuota media del período</div>
                          <div style="font-family:var(--font-mono);font-size:24px;font-weight:700;color:var(--text2);margin-top:2px">${m(T(P.media))}<span style="font-size:13px;font-weight:400;color:var(--text3);margin-left:4px">/mes</span></div>
                          <div class="text-sm" style="color:var(--text3);margin-top:2px">${m(P.desde)} → ${m(P.hasta)}</div>
                        </div>`:""}
               </div>
             </div>`:""}
      <div id="loans-list">
        ${w.length===0?'<div class="text-sm" style="text-align:center;padding:40px 0">Sin préstamos.</div>':w.map(k=>Hc(k,{periodos:D,usarInflacion:!!F.usarInflacion,hoy:t(),cuotaMes:$.porLoan.get(k._id)??0,completado:_.has(k._id),personas:M})).join("")}
      </div>`;for(const k of E.querySelectorAll("[data-body-loan]"))o.has(k.dataset.bodyLoan??"")&&k.classList.add("open")}const v=()=>document.getElementById("modal-overlay"),g=()=>Ne(),b=()=>{var E;return(E=v())==null?void 0:E.classList.add("hidden")};function y(E,M){const I=v(),q=g();return!I||!q?null:(q.innerHTML=`<div class="modal-title">${m(E)}</div>${M}`,I.classList.remove("hidden"),B(q,"[data-cancelar]",b),q)}function f(E,M){const I=E?e.store.get("loans").find(j=>j._id===E)??null:null,q=y(E?"Editar préstamo":"Nuevo préstamo",Wc(I,e.store.get("accounts"),e.store.get("personas"),t()));q&&(q.addEventListener("change",j=>{const _=j.target;_!=null&&_.matches("[data-dp-modo]")&&Ks(q),_!=null&&_.matches('[data-reparto-modo="consumo"]')&&Mt(q,"consumo"),_!=null&&_.matches('[data-reparto-modo="pago"]')&&Mt(q,"pago")}),B(q,"[data-guardar-loan]",j=>{h(q,j.getAttribute("data-guardar-loan")||"")&&(b(),M())}))}function h(E,M){const I=A=>{var F;return((F=E.querySelector(A))==null?void 0:F.value)??""},q=A=>{var F;return!!((F=E.querySelector(A))!=null&&F.checked)},j=I("#f-nombre").trim(),_=parseFloat(I("#f-capital")),w=parseFloat(I("#f-tin")),$=parseInt(I("#f-meses"),10);if(!j||!Number.isFinite(_)||!Number.isFinite(w)||!Number.isFinite($))return U("Completa los campos obligatorios","err"),!1;const P={nombre:j,capital:_,tin:w,meses:$,fechaInicio:I("#f-fecha"),comisionApertura:parseFloat(I("#f-com-ap"))||0,comisionAmort:parseFloat(I("#f-com-am"))||0,diaPago:Js(E),cuenta:I("#f-cuenta"),simulacion:q("#f-sim"),activo:q("#f-activo"),mostrarFechaFinEnDashboard:q("#f-mostrar-fin"),tipoTasa:I("#f-tipo-tasa"),basico:q("#f-basico"),tags:I("#f-tags").split(",").map(A=>A.trim()).filter(Boolean),repartoConsumo:Et(E,"consumo"),repartoPago:Et(E,"pago")};return M?(e.store.updateItem("loans",M,P),U("Préstamo actualizado")):(e.store.addItem("loans",{...P,amortizaciones:[]}),U("Préstamo creado")),n(),!0}function S(E,M,I,{duplicar:q=!1}={}){const j=e.store.get("loans").find(A=>A._id===E);if(!j)return;const _=M?(j.amortizaciones||[]).find(A=>A._id===M)??null:null;if(q&&!_)return;const w=q&&_?{..._,_id:""}:_,P=y(q?"Duplicar amortización":M?"Editar amortización":"Añadir amortización",Kc(E,w,t()));P&&B(P,"[data-guardar-amort]",A=>{const[F,D]=(A.getAttribute("data-guardar-amort")||"").split("|");C(P,F,D)&&(b(),I([F]))})}function C(E,M,I){var F;const q=D=>{var N;return((N=E.querySelector(D))==null?void 0:N.value)??""},j=q("#am-fecha"),_=parseFloat(q("#am-cant"));if(!j||!Number.isFinite(_)||_<=0)return U("Fecha y cantidad requeridas","err"),!1;const w=e.store.get("loans").find(D=>D._id===M);if(!w)return!1;const $={fecha:j,cantidad:_,tipo:q("#am-tipo"),simulacion:!!((F=E.querySelector("#am-sim"))!=null&&F.checked)},P=w.amortizaciones||[],A=I?P.map(D=>D._id===I?{...D,...$}:D):[...P,{_id:Date.now().toString(36),...$}];return e.store.updateItem("loans",M,{amortizaciones:A}),U(I?"Amortización actualizada":"Amortización añadida"),n(),!0}function x(E,M){B(E,"[data-toggle-finalizados]",()=>{a=!a,M()}),B(E,"[data-persona-tab]",I=>{s=I.getAttribute("data-persona-tab")||null,M()}),B(E,"[data-nuevo-loan]",()=>f(null,M)),B(E,"[data-toggle-loan]",(I,q)=>{var $;if(($=q.target)!=null&&$.closest("button"))return;const j=I.getAttribute("data-toggle-loan"),_=[...E.querySelectorAll("[data-body-loan]")].find(P=>P.dataset.bodyLoan===j);(_==null?void 0:_.classList.toggle("open"))?o.add(j):o.delete(j)}),B(E,"[data-editar-loan]",I=>f(I.getAttribute("data-editar-loan"),M)),B(E,"[data-borrar-loan]",I=>{if(!we("¿Eliminar préstamo?"))return;const q=I.getAttribute("data-borrar-loan");e.store.removeItem("loans",q),o.delete(q),U("Eliminado"),n(),M()}),B(E,"[data-amort-loan]",I=>{const q=I.getAttribute("data-amort-loan");o.add(q),S(q,null,M)}),B(E,"[data-duplicar-amort]",I=>{const[q,j]=(I.getAttribute("data-duplicar-amort")||"").split("|");o.add(q),S(q,j,M,{duplicar:!0})}),B(E,"[data-editar-amort]",I=>{const[q,j]=(I.getAttribute("data-editar-amort")||"").split("|");o.add(q),S(q,j,M)}),B(E,"[data-borrar-amort]",I=>{const[q,j]=(I.getAttribute("data-borrar-amort")||"").split("|"),_=e.store.get("loans").find(w=>w._id===q);_&&(e.store.updateItem("loans",q,{amortizaciones:(_.amortizaciones||[]).filter(w=>w._id!==j)}),U("Amortización eliminada"),n(),M([q]))})}return{id:"loans",route:"loans",nombre:"Préstamos",flagId:"loans",seccion:1,iconoPath:Jc,iconoEmoji:"🏦",mount(E){const M=(I=[])=>{for(const q of I)o.add(q);p(E)};p(E),E.dataset.wired!=="1"&&(x(E,M),E.dataset.wired="1")}}}const ro=6.35;function At(e){return(e.retribucionFlexible||[]).reduce((t,a)=>t+(a.importe||0)*12,0)}function Zs(e){return Math.max(0,(e.bruto||0)-At(e))}function Xc(e){return[...e].sort((t,a)=>(a.bruto||0)-(t.bruto||0)||String(t._id).localeCompare(String(a._id)))}function Zc(e){const t=e.reduce((i,r)=>i+(r.bruto||0),0),a=e.reduce((i,r)=>i+At(r),0),o=Math.max(0,t-a),s=We(t,a),n=new Map;for(const i of e)n.set(i._id,o>0?s*(Zs(i)/o):0);return n}function en(e,t,a){if(e.irpfModo==="manual")return Zs(e)*((e.irpfPct||0)/100);if(!t||t.length===0)return _e(We(e.bruto||0,At(e)),a);const o=Xc(t.filter(i=>i.irpfModo!=="manual")),s=Zc(t);let n=0;for(const i of o){const r=s.get(i._id)??0;if(i._id===e._id)return _e(n+r,a)-_e(n,a);n+=r}return _e(We(e.bruto||0,At(e)),a)}function el(e,t){return e.reduce((a,o)=>a+en(o,e,t),0)}function tl(e,t){var s;const a=[...t||[]].sort((n,i)=>n[0]-i[0]);let o=((s=a[0])==null?void 0:s[1])??19;for(const[n,i]of a)if(e>=n)o=i;else break;return o}function al(e,t){if(!e||e.length===0)return 0;const a=e.reduce((s,n)=>s+(n.bruto||0),0),o=e.reduce((s,n)=>s+At(n),0);return tl(We(a,o),t)}function ol(e,t,a){const o=e.bruto||0,s=At(e),n=Math.max(0,o-s),i=e.nPagas||12,r=e.ssPct??ro,c=n*(r/100),l=en(e,t,a);return{brutoAnual:o,flexAnual:s,baseDineraria:n,nPagas:i,ssPct:r,ssAnual:c,irpfAnual:l,irpfPct:n>0?l/n*100:0,netoPorPaga:(n-c-l)/i}}function sl(e){const t=new Map,a=[];for(const o of e){const s=o.grupoNomina||"";if(!s){a.push(o);continue}const n=t.get(s)??[];n.push(o),t.set(s,n)}return{grupos:t,sueltas:a}}const nl={transporte:125,restaurante:220,otros:null},il={transporte:"Transporte",restaurante:"Restaurante",otros:"Otros"},rl=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],Pt=(e,t,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <input class="form-input" type="${a}" id="${e}" value="${m(o)}" placeholder="${m(s)}"/></div>`,cl=(e,t)=>e.filter(a=>a.activo!==!1).map(a=>`<option value="${m(a._id)}"${a._id===t?" selected":""}>${m(a.nombre)}</option>`).join("");function ll(e,t){const a=e.map((n,i)=>{const r=t.find(u=>u._id===n.cuenta),c=nl[n.tipo],l=c!=null&&n.importe>c;return`<div class="flex gap-8 items-center" style="padding:5px 0;border-bottom:1px solid var(--border)">
        <span class="badge badge-blue" style="min-width:88px;text-align:center">${m(il[n.tipo]??n.tipo)}</span>
        <span style="flex:1;font-size:12px">${m(T(n.importe))}/mes${l?` <span style="color:var(--red)" title="Supera el límite orientativo de ${m(T(c))}/mes">⚠</span>`:""}</span>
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
    <button class="btn-secondary btn-sm mt-6" data-flex-anadir>+ Añadir componente</button>`}function dl(e,t){const a=t.hoy??se(),o=(e==null?void 0:e.nPagas)??12,s=[12,14,16].includes(o);return`
    <div class="grid-2">
      ${Pt("nf-nombre","Nombre / Empresa","text",(e==null?void 0:e.nombre)??"","Ej: Empresa S.A.")}
      ${Pt("nf-bruto","Bruto anual (€)","number",(e==null?void 0:e.bruto)??"","30000")}
    </div>
    <div class="grid-2 mt-8">
      <div class="form-group"><label class="form-label">Número de pagas</label>
        <select class="form-select" id="nf-npagas">
          ${[12,14,16].map(n=>`<option value="${n}"${s&&o===n?" selected":""}>${n} pagas</option>`).join("")}
          <option value="custom"${s?"":" selected"}>Personalizado</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Cuenta</label>
        <select class="form-select" id="nf-cuenta">${cl(t.accounts,(e==null?void 0:e.cuenta)??t.cuentaPrincipal)}</select></div>
    </div>
    <div id="nf-preview" class="card mt-12" style="background:var(--surface2);padding:12px;font-size:13px"></div>

    <details class="form-advanced mt-12"${e!=null&&e._id?" open":""}>
      <summary class="form-advanced-summary">Opciones</summary>
      <div class="form-advanced-body">
        <div class="grid-2 mt-8">
          ${Pt("nf-fecha-ini","Fecha inicio","date",(e==null?void 0:e.fechaInicio)??a)}
          ${Pt("nf-fecha-fin","Fecha fin (opcional)","date",(e==null?void 0:e.fechaFin)??"")}
        </div>
        <div class="grid-2 mt-8">
          ${Pt("nf-grupo","Grupo (opcional)","text",(e==null?void 0:e.grupoNomina)??"","Ej: Empresa principal")}
          <div class="form-group"><label class="form-label">Mes actualización IPC (opcional)</label>
            <select class="form-select" id="nf-mes-ipc">
              <option value="">Sin ajuste IPC</option>
              ${rl.map((n,i)=>`<option value="${i+1}"${(e==null?void 0:e.mesActualizacionIPC)===i+1?" selected":""}>${m(n)} (${i+1})</option>`).join("")}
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
          ${Pt("nf-irpfpct","Retención IRPF (%)","number",(e==null?void 0:e.irpfPct)??0,"20")}
        </div>
        <div class="grid-3 mt-8">
          <div class="form-group"><label class="form-label">Representación en predicciones</label>
            <select class="form-select" id="nf-representacion">
              <option value="detallado"${((e==null?void 0:e.representacion)??"detallado")==="detallado"?" selected":""}>Detallado (bruto + gastos SS/IRPF)</option>
              <option value="simplificado"${(e==null?void 0:e.representacion)==="simplificado"?" selected":""}>Simplificado (neto directo)</option>
            </select>
          </div>
          <div class="form-group"><label class="form-label">Cotización SS empleado (%)</label>
            <input class="form-input" type="number" id="nf-sspct" value="${((e==null?void 0:e.ssPct)??ro).toFixed(2)}" min="0" max="50" step="0.01" placeholder="6.35"/>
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
        ${St("Reparto de consumo",e==null?void 0:e.repartoConsumo,t.personas,"consumo")}
        ${St("Reparto de pago",e==null?void 0:e.repartoPago,t.personas,"pago")}
      </div>
    </details>

    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-nomina="${m((e==null?void 0:e._id)??"")}">Guardar</button>
    </div>`}function tn(e,t){const a=i=>{var r;return((r=e.querySelector(i))==null?void 0:r.value)??""},o=(i,r=0)=>{const c=parseFloat(a(i));return Number.isFinite(c)?c:r},s=a("#nf-npagas"),n=s==="custom"?parseInt(a("#nf-npagas-custom"),10)||12:parseInt(s,10)||12;return{nombre:a("#nf-nombre").trim(),bruto:o("#nf-bruto"),nPagas:n,irpfModo:a("#nf-irpfmodo")||"auto",irpfPct:o("#nf-irpfpct"),ssPct:o("#nf-sspct",ro),representacion:a("#nf-representacion")||"detallado",fechaInicio:a("#nf-fecha-ini"),fechaFin:a("#nf-fecha-fin")||null,cuenta:a("#nf-cuenta"),grupoNomina:a("#nf-grupo").trim(),mesActualizacionIPC:parseInt(a("#nf-mes-ipc"),10)||null,retribucionFlexible:t,repartoConsumo:Et(e,"consumo"),repartoPago:Et(e,"pago")}}function ul(e,t,a,o){const s=tn(e,t),n=t.reduce((f,h)=>f+(h.importe||0)*12,0),i=Math.max(0,s.bruto-n),r=i*(s.ssPct/100),c=s.irpfModo==="manual"?i*(s.irpfPct/100):_e(We(s.bruto,n),a.tramos),l=i-r-c,u=i/s.nPagas,d=r/s.nPagas,p=c/s.nPagas,v=u-d-p,g=s.grupoNomina?a.nominas.filter(f=>f.grupoNomina===s.grupoNomina&&f._id!==o):[],b=g.length>0?`<div style="margin-top:6px;color:var(--yellow);font-size:11px">⚡ En el grupo "${m(s.grupoNomina)}" con ${m(g.map(f=>f.nombre).join(", "))} — el IRPF final se calculará al tipo marginal del grupo.</div>`:"",y=n>0?`<span style="color:var(--text2)">Retrib. flexible:</span><span style="color:var(--accent)">-${m(T(n))}/año (exento IRPF y SS)</span>
         <span style="color:var(--text2)">Base dineraria:</span><span>${m(T(i))}</span>`:"";return`<strong>Vista previa</strong>
    <div style="margin-top:8px;display:grid;grid-template-columns:1fr 1fr;gap:4px">
      <span style="color:var(--text2)">Bruto total:</span><span>${m(T(s.bruto))}</span>
      ${y}
      <span style="color:var(--text2)">SS empleado:</span><span class="neg">-${m(T(r))} (${s.ssPct.toFixed(2)}%)</span>
      <span style="color:var(--text2)">IRPF anual:</span><span class="neg">-${m(T(c))} (${i>0?(c/i*100).toFixed(1):"0"}%)</span>
      <span style="color:var(--text2)">Neto dinerario:</span><span class="pos">${m(T(l))}</span>
      ${n>0?`<span style="color:var(--text2)">+ Beneficios especie:</span><span style="color:var(--accent)">${m(T(n))}</span>`:""}
      <span style="color:var(--text2)">Neto/paga:</span><span style="font-weight:600">${m(T(v))}</span>
      <span style="color:var(--text2)">En predicciones:</span><span style="font-size:11px">${s.representacion==="simplificado"?`ingreso ${m(T(v))}/paga`:`ingreso ${m(T(u))} − SS ${m(T(d))} − IRPF ${m(T(p))}`}${n>0?" + recargas flex":""}</span>
    </div>${b}`}function pl(e,t,a,o){const s=()=>{const r=e.querySelector("#flex-comp-container");r&&(r.innerHTML=ll(t,a.accounts))},n=()=>{const r=e.querySelector("#nf-preview");r&&(r.innerHTML=ul(e,t,a,o))},i=()=>{var c,l;const r=(u,d)=>{const p=e.querySelector(u);p&&(p.style.display=d?"":"none")};r("#nf-custom-pagas-wrap",((c=e.querySelector("#nf-npagas"))==null?void 0:c.value)==="custom"),r("#nf-irpfpct-wrap",((l=e.querySelector("#nf-irpfmodo"))==null?void 0:l.value)==="manual"),n()};e.addEventListener("input",r=>{var c;(c=r.target)!=null&&c.closest("#nf-bruto, #nf-irpfpct, #nf-npagas-custom, #nf-grupo, #nf-sspct")&&n()}),ae(e,"#nf-npagas, #nf-irpfmodo, #nf-representacion",i),ae(e,'[data-reparto-modo="consumo"]',()=>Mt(e,"consumo")),ae(e,'[data-reparto-modo="pago"]',()=>Mt(e,"pago")),B(e,"[data-flex-anadir]",()=>{var l,u,d;const r=((l=e.querySelector("#fc-tipo"))==null?void 0:l.value)||"transporte",c=parseFloat(((u=e.querySelector("#fc-importe"))==null?void 0:u.value)??"")||0;if(!c)return U("Importe requerido","err");t.push({_id:Date.now().toString(36),tipo:r,importe:c,cuenta:((d=e.querySelector("#fc-cuenta"))==null?void 0:d.value)||""}),s(),n()}),B(e,"[data-flex-borrar]",r=>{t.splice(Number(r.getAttribute("data-flex-borrar")),1),s(),n()}),s(),n()}const an=e=>e.slice(0,3).map(([,t])=>`${t}%`).join(" · ")+(e.length>3?" …":"");function ml(e){let t=null,a=[];const o=()=>document.getElementById("modal-overlay"),s=()=>Ne(),n=()=>{var p;return(p=o())==null?void 0:p.classList.add("hidden")},i=()=>e.store.get("config").tramos_irpf??Ye;function r(p,v){const g=o(),b=s();return!g||!b?null:(b.innerHTML=`<div class="modal-title">${m(p)}</div>${v}`,g.classList.remove("hidden"),B(b,"[data-cerrar]",n),b)}function c(){t=null;const p=[...e.store.get("tramosIRPFHistorico")].sort((b,y)=>b.año-y.año),v="display:grid;grid-template-columns:90px 1fr auto;gap:0;padding:10px 12px;border-top:1px solid var(--border);align-items:center",g=r("Tramos IRPF por ejercicio",`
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
          <span class="text-sm" style="color:var(--text2)">${m(an(i()))}</span>
          <button class="btn-secondary btn-sm" data-editar-tabla="default">Editar</button>
        </div>
        ${p.map(b=>`<div style="${v}">
              <span style="font-weight:600;font-size:13px">${b.año}</span>
              <span class="text-sm" style="color:var(--text2)">${m(an(b.tramos))}</span>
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
      </div>`);g&&(B(g,"[data-editar-tabla]",b=>{const y=b.getAttribute("data-editar-tabla");d(y==="default"?"default":Number(y))}),B(g,"[data-borrar-tabla]",b=>{const y=Number(b.getAttribute("data-borrar-tabla"));we(`¿Eliminar la tabla del ejercicio ${y}?`)&&(e.store.set("tramosIRPFHistorico",e.store.get("tramosIRPFHistorico").filter(f=>f.año!==y)),U(`Tabla ${y} eliminada`),e.onDatosCambiados(),c())}),B(g,"[data-anadir-anyo]",()=>{var f;const b=parseInt(((f=g.querySelector("#irpf-new-year"))==null?void 0:f.value)??"",10);if(!b||b<2e3||b>2100)return U("Año inválido","err");const y=e.store.get("tramosIRPFHistorico");if(y.some(h=>h.año===b))return U("Ya existe una tabla para ese año","err");e.store.set("tramosIRPFHistorico",[...y,{_id:Date.now().toString(36),año:b,tramos:i().map(h=>[...h])}]),e.onDatosCambiados(),d(b)}))}function l(){return a.map(([p,v],g)=>`<div class="grid-2 mt-8">
          <input class="form-input" type="number" data-tr-min="${g}" value="${p}" placeholder="Desde €" min="0"/>
          <div class="flex gap-8">
            <input class="form-input" type="number" data-tr-pct="${g}" value="${v}" placeholder="%" min="0" max="100" style="flex:1"/>
            <button class="btn-danger" data-tr-borrar="${g}">✕</button>
          </div>
        </div>`).join("")}function u(p){a=[...p.querySelectorAll("[data-tr-min]")].map((g,b)=>{const y=p.querySelector(`[data-tr-pct="${b}"]`);return[parseFloat(g.value)||0,parseFloat((y==null?void 0:y.value)??"")||0]})}function d(p){var h;t=p;const v=e.store.get("tramosIRPFHistorico");a=(p==="default"?i():((h=v.find(S=>S.año===p))==null?void 0:h.tramos)??i()).map(S=>[...S]);const b=p==="default"?"tabla por defecto":`ejercicio ${p}`,y=r(`Tramos IRPF — ${p==="default"?"Por defecto":p}`,`
      <button class="btn-secondary btn-sm mb-12" data-volver>← Volver a la lista</button>
      <div class="text-sm mb-8" style="color:var(--text2)">Tramos marginales IRPF — ${m(b)}. Orden ascendente por base imponible.</div>
      <div id="irpf-tramos-rows">${l()}</div>
      <button class="btn-secondary btn-sm mt-8" data-tr-anadir>+ Añadir tramo</button>
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-volver>Cancelar</button>
        <button class="btn-primary" data-tr-guardar>Guardar</button>
      </div>`);if(!y)return;const f=()=>{const S=y.querySelector("#irpf-tramos-rows");S&&(S.innerHTML=l())};B(y,"[data-volver]",c),B(y,"[data-tr-anadir]",()=>{u(y),a.push([0,0]),f()}),B(y,"[data-tr-borrar]",S=>{u(y),a.splice(Number(S.getAttribute("data-tr-borrar")),1),f()}),B(y,"[data-tr-guardar]",()=>{u(y);const S=[...a].sort((C,x)=>C[0]-x[0]);if(S.length===0)return U("Añade al menos un tramo","err");t==="default"?(e.store.patchConfig({tramos_irpf:S}),U("Tabla por defecto guardada")):(e.store.set("tramosIRPFHistorico",e.store.get("tramosIRPFHistorico").map(C=>C.año===t?{...C,tramos:S}:C)),U(`Tabla ${t} guardada`)),e.onDatosCambiados(),c()})}return{abrir:c}}const on=1500,it=(e,t,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <input class="form-input" type="${a}" id="${e}" value="${m(o)}" placeholder="${m(s)}"/></div>`,fl=(e,t,a,o)=>`<div class="form-group"><label class="form-label">${m(t)}</label>
   <select class="form-select" id="${e}">
     ${a.map(([s,n])=>`<option value="${m(s)}"${s===o?" selected":""}>${m(n)}</option>`).join("")}
   </select></div>`,gl=e=>(e.modeloFondo||"cuenta")==="pension";function vl(e,t,a,o){return e.length===0?`<div class="card text-sm" style="padding:24px;text-align:center;color:var(--text2)">
      Sin planes de pensiones. Crea uno con el botón "+ Nuevo plan de pensiones".
    </div>`:`<div class="grid-3">${e.map(s=>bl(s,t,a,o)).join("")}</div>`}function bl(e,t,a,o){const s=Fa(e);if(!s)return"";const n=_a(e,t,a),i=o.slice(0,4),r=(e.aportaciones||[]).filter(l=>l.fecha>=`${i}-01-01`).reduce((l,u)=>l+u.cantidad,0),c=Math.min(r,on)*(n/100);return`<div class="card">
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
      <div class="stat-card"><div class="stat-label">Valor actual</div><div class="stat-value">${m(T(s.saldo))}</div></div>
      <div class="stat-card"><div class="stat-label">Coste base</div><div class="stat-value">${m(T(s.costBase))}</div></div>
    </div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Revalorización</span><span class="num ${s.beneficio>=0?"pos":"neg"}">${m(T(s.beneficio))}</span></div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">🔓 Disponible</span><span class="num pos">${m(T(s.disponible))}</span></div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">🔒 Bloqueado</span><span class="num" style="color:var(--yellow)">${m(T(s.bloqueado))}</span></div>
    <div style="margin-top:10px;padding:8px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border)">
      <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Año ${m(i)}</div>
      <div class="flex justify-between mb-4"><span class="text-sm" style="color:var(--text2)">Aportado</span><span class="num ${r>on?"neg":""}">${m(T(r))}</span></div>
      <div class="flex justify-between mb-4"><span class="text-sm" style="color:var(--text2)">Ahorro IRPF est.</span><span class="num pos">${m(T(c))}</span></div>
    </div>
    <div style="margin-top:6px;font-size:11px;color:var(--text3)">${e.grupoNomina?`Tipo marginal grupo "${m(e.grupoNomina)}": ${n}%`:`Tipo fijo configurado: ${e.impuestoRetirada||0}%`}</div>
    ${s.proxDesbloqueo?`<div style="font-size:11px;color:var(--text3)">Próx. desbloqueo: ${m(s.proxDesbloqueo)}</div>`:""}
  </div>`}function hl(e){return`<div>${e.map((a,o)=>`<div class="flex gap-8 items-center" style="padding:4px 0;border-bottom:1px solid var(--border)">
        <span style="min-width:70px;font-size:12px">${m(a.fechaInicio||"—")}</span>
        <span style="flex:1;font-size:12px">${m(T(a.importe))} / ${m(a.periodicidad)}</span>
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
    <button class="btn-secondary btn-sm mt-6" data-aport-anadir>+ Añadir aportación</button>`}function yl(e,t){const a=[...(e==null?void 0:e.historicoSaldos)??[]].sort((i,r)=>r.fecha.localeCompare(i.fecha)),o=a[0]?a[0].saldo:(e==null?void 0:e.saldo)??0,s=[...new Set(t.nominas.filter(i=>i.grupoNomina).map(i=>i.grupoNomina))],n=!!(e!=null&&e.grupoNomina);return`
    <div class="grid-2">
      ${it("pen-nombre","Nombre del plan","text",(e==null?void 0:e.nombre)??"","Ej: Plan de Pensiones ING")}
      ${it("pen-saldo","Saldo actual (€)","number",o,"5000")}
    </div>
    <div class="auth-hint mt-8">Cambiar el saldo añade un punto al histórico con la fecha de hoy.</div>
    <div class="grid-2 mt-8">
      ${it("pen-saldo-ini","Saldo inicial (€)","number",(e==null?void 0:e.saldoInicial)??0,"0")}
      ${it("pen-fecha-ini","Fecha saldo inicial","date",(e==null?void 0:e.fechaInicialSaldo)??t.hoy)}
    </div>
    <div class="grid-2 mt-8">
      ${it("pen-interes","Rentabilidad anual (%)","number",(e==null?void 0:e.interes)??0,"4")}
      ${fl("pen-periodo","Capitalización",[["diario","Diario"],["mensual","Mensual"],["anual","Anual"]],(e==null?void 0:e.periodoCobro)??"mensual")}
    </div>
    <div class="grid-2 mt-8">
      ${it("pen-bloqueo","Bloqueo (meses)","number",(e==null?void 0:e.bloqueoMeses)??120,"120")}
      <div id="pen-impuesto-wrap"${n?' style="display:none"':""}>
        ${it("pen-impuesto","% impuesto retirada (fijo)","number",(e==null?void 0:e.impuestoRetirada)??0,"24")}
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
    </div>`}function $l(e,t,a){const o=()=>{const s=e.querySelector("#pen-aport-container");s&&(s.innerHTML=hl(t))};ae(e,"#pen-grupo",s=>{const n=e.querySelector("#pen-impuesto-wrap");n&&(n.style.display=s.value?"none":"")}),B(e,"[data-aport-anadir]",()=>{var n,i,r,c;const s=parseFloat(((n=e.querySelector("#paport-importe"))==null?void 0:n.value)??"")||0;if(!s)return U("Importe requerido","err");t.push({_id:Date.now().toString(36),importe:s,periodicidad:((i=e.querySelector("#paport-periodo"))==null?void 0:i.value)||"mensual",fechaInicio:((r=e.querySelector("#paport-inicio"))==null?void 0:r.value)||a,fechaFin:((c=e.querySelector("#paport-fin"))==null?void 0:c.value)||""}),o()}),B(e,"[data-aport-borrar]",s=>{t.splice(Number(s.getAttribute("data-aport-borrar")),1),o()}),o()}function xl(e,t,a,o){var y;const s=f=>{var h;return((h=e.querySelector(f))==null?void 0:h.value)??""},n=(f,h=0)=>{const S=parseFloat(s(f));return Number.isFinite(S)?S:h},i=f=>{var h;return!!((h=e.querySelector(f))!=null&&h.checked)},r=s("#pen-nombre").trim();if(!r)return{datos:{},error:"Nombre obligatorio"};const c=n("#pen-saldo"),l=s("#pen-grupo"),u={nombre:r,grupoNomina:l,saldo:c,saldoInicial:n("#pen-saldo-ini"),fechaInicialSaldo:s("#pen-fecha-ini")||o,interes:n("#pen-interes"),periodoCobro:s("#pen-periodo")||"mensual",modeloFondo:"pension",bloqueoMeses:parseInt(s("#pen-bloqueo"),10)||120,impuestoRetirada:l?0:n("#pen-impuesto"),planAportaciones:t,descripcion:s("#pen-desc").trim(),activo:i("#pen-activo"),simulacion:i("#pen-sim")},d=[...(a==null?void 0:a.historicoSaldos)??[]],p=[...(a==null?void 0:a.aportaciones)??[]],g=((y=[...d].sort((f,h)=>h.fecha.localeCompare(f.fecha))[0])==null?void 0:y.saldo)??(a==null?void 0:a.saldo)??null,b=Date.now().toString(36);return a?(g===null||Math.abs(c-g)>.005)&&(d.push({_id:b,fecha:o,saldo:c,nota:"Actualización manual"}),c>(g??0)&&p.push({_id:`${b}a`,fecha:o,cantidad:c-(g??0)})):c>0&&(d.push({_id:b,fecha:o,saldo:c,nota:"Saldo inicial"}),p.push({_id:`${b}a`,fecha:u.fechaInicialSaldo??o,cantidad:c})),{datos:{...u,historicoSaldos:d,aportaciones:p}}}const Il="M20 6h-3V4c0-1.11-.89-2-2-2H9c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5 0H9V4h6v2z";function wl(e){const t=e.hoy??se,a=()=>{var h;return(h=e.onDatosCambiados)==null?void 0:h.call(e)};let o=null;function s(h){const S=h.filter(x=>x.activo);if(S.length<2)return"";const C=(x,E)=>`<button class="btn-secondary btn-sm" data-persona-tab="${x===null?"":m(x)}"
               style="${o===x?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">${m(E)}</button>`;return`<div class="flex gap-6 mt-8 flex-wrap">
      ${C(null,"Todas")}
      ${S.map(x=>C(x._id,x.nombre)).join("")}
    </div>`}function n(){const h=e.store.get("config");return vt(e.store.get("tramosIRPFHistorico"),h.tramos_irpf??Ye)(Number(t().slice(0,4)))}function i(h,S,C){const x=ol(h,S,C),E=!!S&&h.irpfModo!=="manual",M=no(h.repartoConsumo,h.repartoPago,e.store.get("personas")),I=[h.mesActualizacionIPC?`<span class="badge badge-blue" title="Actualización IPC en el mes ${h.mesActualizacionIPC}">IPC m${h.mesActualizacionIPC}</span>`:"",x.flexAnual>0?`<span class="badge" style="background:rgba(99,214,160,0.12);color:#63d6a0" title="Retribución flexible exenta de IRPF y SS">RF ${m(T(x.flexAnual))}/año</span>`:"",Math.abs(x.ssPct-6.35)>.01?`<span class="badge" style="background:rgba(255,200,80,0.12);color:var(--yellow)" title="Cotización SS del empleado personalizada">SS ${x.ssPct.toFixed(2)}%</span>`:"",M?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(M)}">👥 reparto</span>`:""].join("");return`<div class="exp-table-row">
      <div>
        <div style="font-weight:500">${m(h.nombre||"—")}</div>
        <div class="flex gap-4 mt-4 flex-wrap">${I}</div>
      </div>
      <div class="num">${m(T(x.brutoAnual))}
        ${x.flexAnual>0?`<div class="text-sm" style="color:var(--accent)">Diner. ${m(T(x.baseDineraria))}</div>`:""}
        <div class="text-sm" style="color:var(--text2)">${m(T(x.netoPorPaga))}</div>
        <div class="text-sm" style="color:var(--text3)">neto/paga</div></div>
      <div class="text-sm">${x.nPagas} pagas</div>
      <div class="text-sm ${E?"neg":""}">${h.irpfModo==="manual"?`${m(h.irpfPct??0)}% (manual)`:`${x.irpfPct.toFixed(1)}% (auto)`}${E?' <span title="Tipo marginal del grupo" style="font-size:10px;color:var(--text3)">marginal</span>':""}</div>
      <div>${h.representacion==="simplificado"?'<span class="badge badge-orange">Simplificado</span>':'<span class="badge badge-purple">Detallado</span>'}</div>
      <div class="text-sm exp-col-hide">${m(r(h.cuenta))}</div>
      <div class="flex gap-8 items-center">
        <label class="toggle"><input type="checkbox" data-activo-nom="${m(h._id)}"${h.activo!==!1?" checked":""}/><span class="toggle-slider"></span></label>
        <button class="btn-icon" data-editar-nom="${m(h._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger" data-borrar-nom="${m(h._id)}">✕</button>
      </div>
    </div>`}const r=h=>{var S;return((S=e.store.get("accounts").find(C=>C._id===(h||"default")))==null?void 0:S.nombre)??(h||"default")};function c(h,S,C){const x=S.reduce((I,q)=>I+(q.bruto||0),0),E=el(S,C),M=x>0?E/x*100:0;return`<div style="margin-bottom:16px">
      <div class="exp-table-head" style="background:var(--surface2);padding:8px 12px;border-radius:var(--radius) var(--radius) 0 0;flex-wrap:wrap;gap:6px">
        <span style="font-weight:600;font-size:13px">Grupo: ${m(h)}</span>
        <span class="text-sm" style="color:var(--text2)">Bruto total: <strong>${m(T(x))}</strong></span>
        <span class="text-sm" style="color:var(--red)">IRPF efectivo: <strong>${M.toFixed(1)}%</strong> (${m(T(E))}/año)</span>
      </div>
      <div class="card" style="padding:0;overflow:hidden;border-radius:0 0 var(--radius) var(--radius)">
        ${S.map(I=>i(I,S,C)).join("")}
      </div>
    </div>`}function l(h){const S=n(),C=e.store.get("personas"),x=ta(C),E=[...e.store.get("nominas")].sort((w,$)=>($.bruto||0)-(w.bruto||0)),M=o?E.filter(w=>Pa(w.repartoConsumo,w.repartoPago,x).has(o)):E,{grupos:I,sueltas:q}=sl(M),j=e.store.get("accounts").filter(gl),_=E.filter(w=>w.activo!==!1);h.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Rendimientos <span>del Trabajo</span></h1>
        <div class="flex gap-8">
          <button class="btn-secondary" data-tramos>⚙ Tramos IRPF</button>
          <button class="btn-secondary" data-nueva-pension>+ Nuevo plan de pensiones</button>
          <button class="btn-primary" data-nueva-nomina>+ Nueva nómina</button>
        </div>
      </div>
      ${s(C)}
      ${e.store.get("inflacion").length>0?'<div class="auth-hint mt-8" style="font-size:12px">📈 Módulo de inflación activo — las nóminas con <em>Mes actualización IPC</em> se actualizarán anualmente según los datos de inflación configurados.</div>':""}
      ${M.length===0?'<div class="card text-sm" style="padding:24px;text-align:center;color:var(--text2)">Sin nóminas configuradas.</div>':""}
      ${[...I.entries()].map(([w,$])=>c(w,$,S)).join("")}
      ${q.length>0?`<div class="card" style="padding:0;overflow:hidden;margin-bottom:16px">
               <div class="exp-table-head">
                 <span class="exp-col-head">Concepto</span><span class="exp-col-head">Bruto anual</span>
                 <span class="exp-col-head">Pagas</span><span class="exp-col-head">IRPF efectivo</span>
                 <span class="exp-col-head">Modo</span><span class="exp-col-head exp-col-hide">Cuenta</span><span></span>
               </div>
               ${q.map(w=>i(w,null,S)).join("")}
             </div>`:""}

      <div class="page-header" style="margin-top:24px">
        <h2 class="page-title" style="font-size:1.1rem">Planes de <span>Pensiones</span></h2>
      </div>
      <div class="auth-hint mb-12" style="border-color:var(--yellow)">
        💼 El rescate tributa como <strong>rendimiento del trabajo</strong> (tramos IRPF generales).
        Asocia un plan a un grupo para que use el tipo marginal real del grupo.
      </div>
      <div>${vl(j,_,S,t())}</div>`}const u=()=>document.getElementById("modal-overlay"),d=()=>Ne(),p=()=>{var h;return(h=u())==null?void 0:h.classList.add("hidden")};function v(h,S){const C=u(),x=d();return!C||!x?null:(x.innerHTML=`<div class="modal-title">${m(h)}</div>${S}`,C.classList.remove("hidden"),B(x,"[data-cancelar]",p),x)}function g(h,S){const C=h?e.store.get("nominas").find(I=>I._id===h)??null:null,x=[...(C==null?void 0:C.retribucionFlexible)??[]].map(I=>({...I})),E={accounts:e.store.get("accounts"),nominas:e.store.get("nominas"),personas:e.store.get("personas"),cuentaPrincipal:e.store.getPrincipalAccountId(),tramos:n(),hoy:t()},M=v(h?"Editar nómina":"Nueva nómina",dl(C,E));M&&(pl(M,x,E,h??""),B(M,"[data-guardar-nomina]",I=>{const q=tn(M,x);if(!q.nombre||q.bruto<=0)return U("Nombre y bruto anual son obligatorios","err");const j=I.getAttribute("data-guardar-nomina")||"",_={...q,activo:!0,tags:["nomina"]};j?(e.store.updateItem("nominas",j,_),U("Nómina actualizada")):(e.store.addItem("nominas",_),U("Nómina creada")),a(),p(),S()}))}function b(h,S){const C=h?e.store.get("accounts").find(M=>M._id===h)??null:null,x=[...(C==null?void 0:C.planAportaciones)??[]].map(M=>({...M})),E=v(h?"Editar plan de pensiones":"Nuevo plan de pensiones",yl(C,{nominas:e.store.get("nominas"),hoy:t()}));E&&($l(E,x,t()),B(E,"[data-guardar-pension]",M=>{const{datos:I,error:q}=xl(E,x,C,t());if(q)return U(q,"err");const j=M.getAttribute("data-guardar-pension")||"";j?(e.store.updateItem("accounts",j,I),U("Plan actualizado")):(e.store.addItem("accounts",I),U("Plan creado")),a(),p(),S()}))}function y(h,S,C){B(h,"[data-persona-tab]",x=>{o=x.getAttribute("data-persona-tab")||null,S()}),B(h,"[data-nueva-nomina]",()=>g(null,S)),B(h,"[data-editar-nom]",x=>g(x.getAttribute("data-editar-nom"),S)),B(h,"[data-borrar-nom]",x=>{we("¿Eliminar esta nómina?")&&(e.store.removeItem("nominas",x.getAttribute("data-borrar-nom")),U("Eliminada"),a(),S())}),ae(h,"[data-activo-nom]",x=>{const E=x;e.store.updateItem("nominas",E.getAttribute("data-activo-nom"),{activo:E.checked}),a(),S()}),B(h,"[data-tramos]",()=>C.abrir()),B(h,"[data-nueva-pension]",()=>b(null,S)),B(h,"[data-editar-pension]",x=>b(x.getAttribute("data-editar-pension"),S)),B(h,"[data-borrar-pension]",x=>{we("¿Eliminar este plan de pensiones?")&&(e.store.removeItem("accounts",x.getAttribute("data-borrar-pension")),U("Plan eliminado"),a(),S())})}let f=null;return{id:"nominas",route:"nominas",nombre:"Nóminas",flagId:"nominas",seccion:1,iconoPath:Il,iconoEmoji:"🤑",mount(h){const S=()=>l(h);f??(f=ml({store:e.store,onDatosCambiados:()=>{a(),S()},año:()=>Number(t().slice(0,4))})),l(h),h.dataset.wired!=="1"&&(y(h,S,f),h.dataset.wired="1")}}}const Cl="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",Sl="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",sn={transporte:{label:"Transporte",limiteAnual:1500},restaurante:{label:"Restaurante",limiteAnual:2640},otros:{label:"Otros",limiteAnual:null}},Ml={entradas:[],salidas:[],totalAportaciones:0,totalReembolsos:0,retencion:0};function El(e,t){const a=e.filter(c=>c.activo&&Pe(c)==="inversion");if(a.length===0)return"";let o=0,s=0,n=0,i=0;for(const c of a){const l=aa(c,t);l&&(o+=l.saldo,s+=l.costBase,n+=l.plusvalia,i+=l.impuesto)}const r=s>0?(n/s*100).toFixed(1):"0";return`
    <div class="card mb-14" style="border-color:rgba(16,185,129,0.3)">
      <div class="card-title" style="color:#10b981">Cartera — Fondos de Inversión</div>
      <div class="grid-4" style="gap:8px;margin-top:10px">
        <div class="stat-card"><div class="stat-label">Valor de mercado</div><div class="stat-value">${m(T(o))}</div></div>
        <div class="stat-card"><div class="stat-label">Coste base total</div><div class="stat-value">${m(T(s))}</div></div>
        <div class="stat-card"><div class="stat-label">Plusvalía latente (${m(r)}%)</div><div class="stat-value ${n>=0?"pos":"neg"}">${m(T(n))}</div></div>
        <div class="stat-card"><div class="stat-label">Impuesto estimado</div><div class="stat-value neg">${m(T(i))}</div><div class="stat-sub">Neto: ${m(T(o-i))}</div></div>
      </div>
      <div class="auth-hint mt-8" style="border-color:rgba(16,185,129,0.3)">
        📈 Los traspasos entre fondos son <strong>neutros fiscalmente</strong> (art. 94 LIRPF). El impuesto solo se devenga al reembolsar (retirar a cuenta bancaria).
      </div>
    </div>`}function Al(e,t){if(!e.activo||!e.interes||e.interes<=0)return"";const{dashboardStart:a,dashboardEnd:o}=t.config,s=Math.max(1,(Q(o).getTime()-Q(a).getTime())/(30.44*864e5)),n=Tt(e,a),i=n*(Math.pow(1+e.interes/100,s/12)-1);let r="";if(t.config.usarInflacion&&t.inflacion.length>0){const c=n*(Ve(t.inflacion,a,o)-1),l=i-c;r=`
      <div class="flex justify-between mt-6">
        <span class="text-sm" style="color:var(--text2)">Pérdida poder adq.</span>
        <span class="num neg">${m(T(c))}</span>
      </div>
      <div class="flex justify-between mt-6">
        <span class="text-sm" style="font-weight:600">Beneficio real</span>
        <span class="num" style="color:${l>=0?"var(--accent)":"var(--red)"};font-weight:600">${m(T(l))}</span>
      </div>`}return`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border2)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Remuneración estimada (${m(a.slice(0,7))} → ${m(o.slice(0,7))})</div>
    <div class="flex justify-between">
      <span class="text-sm" style="color:var(--text2)">Intereses brutos</span>
      <span class="num pos">${m(T(i))}</span>
    </div>${r}
  </div>`}function Pl(e,t){const a=sn[e.tipoBeneficio??""]??{label:"Beneficio",limiteAnual:null},{limiteAnual:o}=a,s=t.nominas.flatMap(v=>(v.retribucionFlexible??[]).filter(g=>g.cuenta===e._id).map(g=>({nomina:v,importe:g.importe}))),n=s.reduce((v,g)=>v+g.importe,0),i=n*12,r=o!==null&&i>o,c=o!==null?Math.min(i,o):i,l=e.grupoNomina?t.nominas.filter(v=>(v.grupoNomina||"")===e.grupoNomina&&v.activo!==!1):s.slice(0,1).map(v=>v.nomina),u=al(l,t.tramosIRPF),d=c*u/100,p=e.grupoNomina?`grupo "${e.grupoNomina}", tipo marginal ${u}%`:`tipo marginal ${u}%`;return`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid rgba(99,214,160,0.35)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Tarjeta beneficio — ${m(a.label)}</div>
    <div class="flex justify-between mb-5">
      <span class="text-sm" style="color:var(--text2)">Recarga mensual</span>
      <span class="num pos">${m(T(n))}/mes</span>
    </div>
    <div class="flex justify-between mb-5">
      <span class="text-sm" style="color:var(--text2)">Recarga anual</span>
      <span class="num ${r?"neg":"pos"}">${m(T(i))}/año${r?` ⚠ excede límite ${m(T(o))}`:""}</span>
    </div>
    ${o!==null?`<div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Límite exención</span><span class="num">${m(T(o))}/año</span></div>`:""}
    ${d>0?`<div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Ahorro IRPF estimado</span>
             <span class="num pos" title="Importe exento × ${m(p)}">≈ ${m(T(d))}/año <span style="font-size:10px;color:var(--text3)">(${m(u)}%)</span></span></div>`:""}
    ${s.length>0?s.map(v=>`<div style="font-size:11px;color:var(--text3)">↩ ${m(v.nomina.nombre)}: ${m(T(v.importe))}/mes</div>`).join(""):'<div style="font-size:11px;color:var(--yellow)">Sin nómina vinculada — configúrala en Nóminas.</div>'}
  </div>`}function ql(e){const t=Fa(e);return t?`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--yellow-dark, #7a6010)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Análisis fiscal — Pensión</div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">🔓 Disponible</span><span class="num pos">${m(T(t.disponible))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">🔒 Bloqueado</span><span class="num" style="color:var(--yellow)">${m(T(t.bloqueado))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">📈 Revalorización</span><span class="num ${t.beneficio>=0?"pos":"neg"}">${m(T(t.beneficio))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">💰 Coste base</span><span class="num">${m(T(t.costBase))}</span></div>
    <div style="font-size:10px;color:var(--text3);margin-top:4px">
      ${t.proxDesbloqueo?`Próx. desbloqueo: ${m(t.proxDesbloqueo)}`:"Todas las aportaciones disponibles"}
      · ${m(e.impuestoRetirada??0)}% sobre beneficio al retirar · ${t.numAportaciones} aportaciones
    </div>
  </div>`:""}function Fl(e,t){const a=aa(e,t.tramosGanancias);if(!a)return"";const o=t.config,s=t.flujos(e._id),n=Q(o.dashboardStart),i=Q(o.dashboardEnd),r=Math.max(0,(i.getTime()-n.getTime())/(30.44*864e5)),c=a.saldo+s.totalAportaciones-s.totalReembolsos,l=e.interes>0?Math.pow(1+e.interes/100,1/12)-1:0,u=c>0&&r>0?Math.max(0,c*Math.pow(1+l,r)):Math.max(0,c),d=a.costBase+s.totalAportaciones,p=Math.max(0,u-d),v=qa(p,t.tramosGanancias),g=p>0?(v/p*100).toFixed(1):"0",b=e.interes>0?`${e.interes}% anual`:"sin rentabilidad",y=a.saldo>0?(a.plusvalia/a.saldo*100).toFixed(1):"0",f=(M,I,q)=>M.map(j=>`<div class="flex justify-between mt-4">
          <span class="text-sm" style="color:var(--text2)">${I} ${m(j.contraparte)}: ${m(j.concepto)}</span>
          <span class="num ${q}">${m(T(j.total))} · ${j.ocurrencias} mov.</span>
        </div>`).join(""),S=s.entradas.length>0||s.salidas.length>0?`<div style="margin-top:8px;padding:8px 10px;background:var(--bg2);border-radius:var(--radius);border:1px solid var(--border)">
         <div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">Flujos en período (${m(o.dashboardStart.slice(0,7))} → ${m(o.dashboardEnd.slice(0,7))})</div>
         ${f(s.entradas,"↓","pos")}
         ${f(s.salidas,"↑","neg")}
         <div style="border-top:1px solid var(--border);margin-top:6px;padding-top:6px">
           ${s.totalAportaciones>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Total aportaciones</span><span class="num pos">${m(T(s.totalAportaciones))}</span></div>`:""}
           ${s.totalReembolsos>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Total reembolsos</span><span class="num neg">${m(T(s.totalReembolsos))}</span></div>`:""}
           ${s.retencion>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Retención estimada (art. 101)</span><span class="num neg">${m(T(s.retencion))}</span></div>`:s.salidas.length>0?'<div style="font-size:10px;color:var(--text3);margin-top:4px">Sin plusvalía latente: los reembolsos no generan retención</div>':""}
         </div>
       </div>`:'<div style="font-size:10px;color:var(--text3);margin-top:6px">Gestiona aportaciones/reembolsos en <em>Gastos e Ingresos</em> → tipo Transferencia</div>',C=t.invModo(e._id),x=M=>`padding:3px 10px;border-radius:20px;border:1px solid ${M?"var(--accent)":"var(--border)"};background:${M?"var(--accent-dim)":"transparent"};color:${M?"var(--accent)":"var(--text3)"};cursor:pointer;font-size:11px`,E=C==="real"?`<div class="grid-3 mb-8" style="gap:8px">
           <div class="stat-card"><div class="stat-label">Coste base</div><div class="stat-value">${m(T(a.costBase))}</div></div>
           <div class="stat-card"><div class="stat-label">Valor actual</div><div class="stat-value pos">${m(T(a.saldo))}</div></div>
           <div class="stat-card"><div class="stat-label">Neto actual</div><div class="stat-value pos">${m(T(a.neto))}</div><div class="stat-sub">${m(y)}% plusvalía</div></div>
         </div>`:`<div class="grid-3 mb-8" style="gap:8px">
           <div class="stat-card"><div class="stat-label">Aportaciones totales</div><div class="stat-value">${m(T(d))}</div><div class="stat-sub">Coste base proyectado</div></div>
           <div class="stat-card"><div class="stat-label">Valor proyectado</div><div class="stat-value pos">${m(T(u))}</div><div class="stat-sub">${m(b)} · ${m(o.dashboardEnd)}</div></div>
           <div class="stat-card"><div class="stat-label">Valor neto proyectado</div><div class="stat-value pos">${m(T(u-v))}</div><div class="stat-sub">${m(g)}% imp. efectivo</div></div>
         </div>`;return`
    <div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid rgba(16,185,129,0.3)">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px">Fondo de inversión</div>
        <div style="display:flex;gap:4px">
          <button data-inv-modo="${m(e._id)}|real" style="${x(C==="real")}">Real</button>
          <button data-inv-modo="${m(e._id)}|proyeccion" style="${x(C==="proyeccion")}">Proyección</button>
        </div>
      </div>
      ${E}
      ${S}
    </div>`}function _l(e,t){const a=[...e.historicoSaldos||[]].sort((c,l)=>l.fecha.localeCompare(c.fecha)),o=a[0],s=Ue(e),n=Pe(e),i=e.esCuentaPrincipal,r=[i?'<span class="badge badge-blue" title="Cuenta seleccionada por defecto en nuevos gastos">Principal</span>':"",n==="pension"?'<span class="badge" style="background:rgba(255,209,102,0.15);color:var(--yellow)">🔒 Pensión</span>':"",n==="inversion"?'<span class="badge" style="background:rgba(16,185,129,0.12);color:#10b981">📈 Inversión</span>':"",n==="beneficio"?`<span class="badge" style="background:rgba(99,214,160,0.12);color:#63d6a0">🎫 ${m((sn[e.tipoBeneficio??""]??{label:"Beneficio"}).label)}</span>`:"",e.simulacion?'<span class="badge badge-sim">SIM</span>':""].join("");return`<div class="card" style="${i?"border-color:var(--accent2)":""}">
    <div class="flex justify-between items-center mb-12">
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        <span class="card-title" style="margin:0">${m(e.nombre)}</span>
        ${r}
      </div>
      <div class="flex gap-8">
        ${i?"":`<button class="btn-icon" data-principal-acc="${m(e._id)}" title="Marcar como cuenta principal" style="font-size:14px">★</button>`}
        <button class="btn-icon" data-hist-acc="${m(e._id)}" title="Histórico de saldos"><svg viewBox="0 0 24 24"><path d="${Sl}"/></svg></button>
        <button class="btn-icon" data-editar-acc="${m(e._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="${Cl}"/></svg></button>
        <button class="btn-danger" data-borrar-acc="${m(e._id)}">✕</button>
      </div>
    </div>
    <div class="grid-2 mb-8" style="gap:8px">
      <div class="stat-card"><div class="stat-label">Saldo inicial</div><div class="stat-value">${m(T(e.saldoInicial||0))}</div><div class="stat-sub">${m(e.fechaInicialSaldo||"—")}</div></div>
      <div class="stat-card"><div class="stat-label">Saldo actual</div><div class="stat-value">${m(T(s))}</div>${o?`<div class="stat-sub">Registro: ${m(o.fecha)}</div>`:'<div class="stat-sub" style="color:var(--text3)">Sin histórico</div>'}</div>
    </div>
    ${e.interes>0?`<div class="flex gap-8 flex-wrap mb-8"><span class="badge badge-active">${m(e.interes)}% rentabilidad</span><span class="badge badge-blue">Cap. ${m(e.periodoCobro??"mensual")}</span></div>`:'<div class="mb-8"><span class="badge badge-inactive">Sin remuneración</span></div>'}
    ${Al(e,t)}
    ${n==="beneficio"?Pl(e,t):""}
    ${n==="pension"?ql(e):""}
    ${n==="inversion"?Fl(e,t):""}
    ${a.length>0?`<div class="text-sm mt-8">${a.length} punto${a.length>1?"s":""} en histórico · último ${m(o.fecha)}</div>`:'<div class="text-sm" style="color:var(--text3)">Sin histórico</div>'}
    ${e.descripcion?`<div class="mt-8 text-sm">${m(e.descripcion)}</div>`:""}
  </div>`}const Dl=[["cuenta","Cuenta bancaria"],["inversion","Fondo de inversión"],["beneficio","Tarjeta beneficio"]];function Tl(e){return`<div>${e.map((a,o)=>`<div class="flex gap-8 items-center" style="padding:4px 0;border-bottom:1px solid var(--border)">
        <span style="min-width:70px;font-size:12px">${m(a.fechaInicio||"—")}</span>
        <span style="flex:1;font-size:12px">${m(T(a.importe))} / ${m(a.periodicidad)}</span>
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
    <button class="btn-secondary btn-sm mt-6" data-aport-anadir>+ Añadir aportación</button>`}function zl(e,t){const a=e?Pe(e):"cuenta",o=[...new Set(t.nominas.filter(n=>n.grupoNomina).map(n=>n.grupoNomina))],s=n=>n?"":' style="display:none"';return`
    <div class="grid-2">
      ${Ce("ac-nombre","Nombre","text",(e==null?void 0:e.nombre)??"","Ej: Cuenta ING, Fondo Vanguard")}
      ${Wt("ac-modelo","Tipo",Dl,a)}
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
          ${Wt("ac-periodo","Capitalización",[["diario","Diario"],["semanal","Semanal"],["mensual","Mensual"]],(e==null?void 0:e.periodoCobro)??"mensual")}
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
            ${Wt("ac-tipo-beneficio","Tipo de beneficio",[["transporte","Transporte (límite 1.500 €/año)"],["restaurante","Restaurante (límite 2.640 €/año)"],["otros","Otros beneficios"]],(e==null?void 0:e.tipoBeneficio)??"transporte")}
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
    </div>`}function jl(e,t,a){const o=()=>{const s=e.querySelector("#ac-aport-container");s&&(s.innerHTML=Tl(t))};ae(e,"#ac-modelo",s=>{const n=s.value,i=(r,c)=>{const l=e.querySelector(r);l&&(l.style.display=c?"":"none")};i("#ac-inversion-hint",n==="inversion"),i("#ac-beneficio-fields",n==="beneficio")}),B(e,"[data-aport-anadir]",()=>{var n,i,r,c;const s=parseFloat(((n=e.querySelector("#aport-importe"))==null?void 0:n.value)??"")||0;if(!s)return U("Importe requerido","err");t.push({_id:Date.now().toString(36),importe:s,periodicidad:((i=e.querySelector("#aport-periodo"))==null?void 0:i.value)||"mensual",fechaInicio:((r=e.querySelector("#aport-inicio"))==null?void 0:r.value)||a,fechaFin:((c=e.querySelector("#aport-fin"))==null?void 0:c.value)||""}),o()}),B(e,"[data-aport-borrar]",s=>{t.splice(Number(s.getAttribute("data-aport-borrar")),1),o()}),o()}function Rl(e,t,a,o,s){const n=g=>{var b;return((b=e.querySelector(g))==null?void 0:b.value)??""},i=(g,b=0)=>{const y=parseFloat(n(g));return Number.isFinite(y)?y:b},r=g=>{var b;return!!((b=e.querySelector(g))!=null&&b.checked)},c=n("#ac-nombre").trim();if(!c)return{datos:{},error:"Nombre obligatorio"};const l=n("#ac-modelo")||"cuenta",u=l==="beneficio",d=i("#ac-saldo"),p={nombre:c,saldo:d,saldoInicial:i("#ac-saldo-ini"),fechaInicialSaldo:n("#ac-fecha-ini")||s,interes:i("#ac-interes"),periodoCobro:n("#ac-periodo")||"mensual",descripcion:n("#ac-desc").trim(),activo:r("#ac-activo"),simulacion:r("#ac-sim"),modeloFondo:l,planAportaciones:t,tipoBeneficio:u?n("#ac-tipo-beneficio")||"transporte":void 0,grupoNomina:u?n("#ac-beneficio-grupo"):(a==null?void 0:a.grupoNomina)??"",...a?{}:{historicoSaldos:[],aportaciones:[],esCuentaPrincipal:!1}};if(!a&&d<=0)return{datos:p};if(!(o===null||Math.abs(d-o)>.005))return{datos:p};if(l==="inversion"&&d>(o??0)){const g=Date.now().toString(36);p.aportaciones=[...(a==null?void 0:a.aportaciones)??[],{_id:`${g}a`,fecha:a?s:p.fechaInicialSaldo??s,cantidad:d-(o??0)}]}return{datos:p,punto:{fecha:s,saldo:d,nota:a?"Actualización manual":"Saldo inicial"}}}function co(e){return[...e].sort((t,a)=>a.fecha.localeCompare(t.fecha)).map(t=>({_id:t._id,fecha:t.fecha,saldo:re(t.saldoCts),nota:t.nota,derivado:t.origen==="derivado"}))}function Nl(e,t,a,o,s,{semanalActivo:n=!0}={}){const i=a.map(u=>`<div class="flex gap-8 items-center" style="padding:8px 0;border-bottom:1px solid var(--border)${u.derivado?";opacity:0.75":""}">
        <span class="num" style="min-width:110px">${m(u.fecha)}</span>
        <span class="num" style="flex:1;color:${u.saldo>=o?"var(--accent)":"var(--red)"}">${m(T(u.saldo))}</span>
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
    </div>`}const nn=e=>e.slice(0,3).map(([,t])=>`${t}%`).join(" · ")+(e.length>3?" …":"");function Ll(e){let t=null,a=[];const o=()=>document.getElementById("modal-overlay"),s=()=>Ne(),n=()=>{var p;return(p=o())==null?void 0:p.classList.add("hidden")},i=()=>e.store.get("config").tramosGananciasCapital??zt;function r(p,v){const g=o(),b=s();return!g||!b?null:(b.innerHTML=`<div class="modal-title">${m(p)}</div>${v}`,g.classList.remove("hidden"),B(b,"[data-cerrar]",n),b)}function c(){t=null;const p=[...e.store.get("tramosGananciasCapitalHistorico")].sort((b,y)=>b.año-y.año),v="display:grid;grid-template-columns:90px 1fr auto;gap:0;padding:10px 12px;border-top:1px solid var(--border);align-items:center",g=r("Tramos — Ganancias de capital",`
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
          <span class="text-sm" style="color:var(--text2)">${m(nn(i()))}</span>
          <button class="btn-secondary btn-sm" data-editar-tg="default">Editar</button>
        </div>
        ${p.map(b=>`<div style="${v}">
              <span style="font-weight:600;font-size:13px">${b.año}</span>
              <span class="text-sm" style="color:var(--text2)">${m(nn(b.tramos))}</span>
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
      </div>`);g&&(B(g,"[data-editar-tg]",b=>{const y=b.getAttribute("data-editar-tg");d(y==="default"?"default":Number(y))}),B(g,"[data-borrar-tg]",b=>{const y=Number(b.getAttribute("data-borrar-tg"));we(`¿Eliminar la tabla del ejercicio ${y}?`)&&(e.store.set("tramosGananciasCapitalHistorico",e.store.get("tramosGananciasCapitalHistorico").filter(f=>f.año!==y)),U(`Tabla ${y} eliminada`),e.onDatosCambiados(),c())}),B(g,"[data-anadir-anyo-tg]",()=>{var f;const b=parseInt(((f=g.querySelector("#tg-new-year"))==null?void 0:f.value)??"",10);if(!b||b<2e3||b>2100)return U("Año inválido","err");const y=e.store.get("tramosGananciasCapitalHistorico");if(y.some(h=>h.año===b))return U("Ya existe una tabla para ese año","err");e.store.set("tramosGananciasCapitalHistorico",[...y,{_id:Date.now().toString(36),año:b,tramos:i().map(h=>[...h])}]),e.onDatosCambiados(),d(b)}))}function l(){return a.map(([p,v],g)=>`<div class="grid-2 mt-8">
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
      </div>`);if(!b)return;const y=()=>{const h=b.querySelector("#tg-rows");h&&(h.innerHTML=l())};B(b,"[data-volver-tg]",c),B(b,"[data-tg-anadir]",()=>{u(b),a.push([0,0]),y()}),B(b,"[data-tg-borrar]",h=>{u(b),a.splice(Number(h.getAttribute("data-tg-borrar")),1),y()}),B(b,"[data-tg-guardar]",()=>{u(b);const h=[...a].sort((S,C)=>S[0]-C[0]);if(h.length===0)return U("Añade al menos un tramo","err");t==="default"?(e.store.patchConfig({tramosGananciasCapital:h}),U("Tabla por defecto guardada")):(e.store.set("tramosGananciasCapitalHistorico",e.store.get("tramosGananciasCapitalHistorico").map(S=>S.año===t?{...S,tramos:h}:S)),U(`Tabla ${t} guardada`)),e.onDatosCambiados(),c()})}return{abrir:c}}const kl=[{id:"cuentas",etiqueta:"Cuentas"},{id:"movimientos",etiqueta:"Movimientos"},{id:"importar",etiqueta:"Importar CSV"},{id:"cierre",etiqueta:"Cierre y precisión"}];function Ol(e){return`<div class="flex gap-6 mb-14 flex-wrap" data-cuentas-tabs>
    ${kl.map(t=>`<button class="btn-secondary btn-sm" data-cuentas-tab="${t.id}" style="${t.id===e?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">${t.etiqueta}</button>`).join("")}
  </div>`}function Bl(e,t){if(e===0)return t===0?100:0;const a=Math.abs(t-e)/Math.abs(e);return Math.max(0,Math.min(100,(1-a)*100))}function rn(e,t){const a=Q(e),o=[];for(let s=1;s<=t;s++){const n=new Date(a.getFullYear(),a.getMonth()-s,1);o.push(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`)}return o.reverse()}function Hl(e,t,a){const o=rn(a,1)[0],s=t.slice(0,7)<o?t.slice(0,7):o,n=[];let[i,r]=e.slice(0,7).split("-").map(Number);for(;`${i}-${String(r).padStart(2,"0")}`<=s;)n.push(`${i}-${String(r).padStart(2,"0")}`),++r>12&&(r=1,i++);return n}function lo(e){const[t,a]=e.split("-").map(Number),o=new Date(t,a,0);return{inicio:`${e}-01`,fin:`${e}-${String(o.getDate()).padStart(2,"0")}`}}function Gl(e,t){const{inicio:a,fin:o}=lo(t);return uo(e,a,o)}function uo(e,t,a){return jt([e],{start:t,end:a}).reduce((s,n)=>s+Math.abs(n.cuantia),0)}function Vl(e,t){const{inicio:a,fin:o}=lo(t);return ea(e.fechaInicio,e.fechaFin,a,o)}function Ul(e){function t(s,n={}){var _;const{mesesHistorial:i=12,mesesMedia:r=3,hoy:c=se(),desde:l,hasta:u}=n,d=e.transacciones({estimacionId:s._id}),v=d.length===0&&(((_=s.tags)==null?void 0:_.length)??0)>0?e.transacciones({tags:s.tags}):d,g=l&&u?Hl(l,u,c):rn(c,i),b=new Map(g.map(w=>{const{inicio:$,fin:P}=lo(w);return[w,{inicio:l&&l>$?l:$,fin:u&&u<P?u:P}]})),y=new Map;for(const w of v){const $=b.get(w.fecha.slice(0,7));if(!$||w.fecha<$.inicio||w.fecha>$.fin)continue;const P=w.fecha.slice(0,7);y.set(P,(y.get(P)??0)+Math.abs(w.importeCts)/100)}const f=[];for(const w of g){const $=y.get(w);if($===void 0||!Vl(s,w))continue;const P=b.get(w),A=ee(uo(s,P.inicio,P.fin));f.push({mes:w,estimado:A,real:ee($),desviacion:ee($-A),precision:Bl(A,$)})}const h=ee(f.reduce((w,$)=>w+$.estimado,0)),S=ee(f.reduce((w,$)=>w+$.real,0)),C=f.reduce((w,$)=>w+Math.abs($.estimado),0),x=f.length===0?null:C>0?f.reduce((w,$)=>w+$.precision*Math.abs($.estimado),0)/C:f.reduce((w,$)=>w+$.precision,0)/f.length,E=f.slice(-r),M=E.length>0?ee(E.reduce((w,$)=>w+$.real,0)/E.length):null,I=E.reduce((w,$)=>w+$.estimado,0),q=E.reduce((w,$)=>w+$.real,0),j=I>0?q/I:null;return{estimacionId:s._id,concepto:s.concepto,tags:s.tags??[],meses:f,estimadoTotal:h,realTotal:S,desviacionTotal:ee(S-h),precision:x,mediaRealReciente:M,factorReciente:j,infraestimada:S>h}}function a(s,n={}){return s.filter(i=>i.tipo!=="transferencia").map(i=>t(i,n)).sort((i,r)=>i.precision===null&&r.precision===null?i.concepto.localeCompare(r.concepto):i.precision===null?1:r.precision===null?-1:i.precision-r.precision)}function o(s){const n=new Map;for(const i of s)if(i.precision!==null)for(const r of i.tags.length>0?i.tags:["sin_tag"]){const c=n.get(r)??{estimado:0,real:0,pesoPrecision:0,peso:0,n:0};c.estimado+=i.estimadoTotal,c.real+=i.realTotal,c.pesoPrecision+=i.precision*Math.abs(i.estimadoTotal),c.peso+=Math.abs(i.estimadoTotal),c.n+=1,n.set(r,c)}return[...n.entries()].map(([i,r])=>({tag:i,estimadoTotal:ee(r.estimado),realTotal:ee(r.real),desviacionTotal:ee(r.real-r.estimado),precision:r.peso>0?r.pesoPrecision/r.peso:null,estimaciones:r.n})).sort((i,r)=>(i.precision??101)-(r.precision??101))}return{analizarEstimacion:t,analizarTodas:a,analizarPorTag:o}}function Yl(e){const[t,a]=e.split("-").map(Number);return`${e}-${String(new Date(t,a,0).getDate()).padStart(2,"0")}`}function Wl(e,t){const a=[];let[o,s]=e.slice(0,7).split("-").map(Number);const[n,i]=t.slice(0,7).split("-").map(Number);for(;o<n||o===n&&s<=i;)a.push(`${o}-${String(s).padStart(2,"0")}`),s+=1,s>12&&(s=1,o+=1);return a}function Kl(e,t,a,o){const s=r=>t.filter(c=>c.tipo===r&&c.activo!==!1),n=s("gasto"),i=s("ingreso");return Wl(a,o).map(r=>{const c={desde:`${r}-01`,hasta:Yl(r)},l=b=>ee(e.transacciones({...c,tipo:b}).reduce((y,f)=>y+Math.abs(f.importeCts)/100,0)),u=b=>ee(b.reduce((y,f)=>y+Gl(f,r),0)),d=u(n),p=l("gasto"),v=u(i),g=l("ingreso");return{mes:r,estimado:d,real:p,ingresosEstimados:v,ingresosReales:g,netoEstimado:ee(v-d),netoReal:ee(g-p)}})}const ga=640,qt=200,he={top:14,right:16,bottom:26,left:54};function Jl(e){return $e(e).slice(0,3)}const Ql={gasto:e=>({estimado:e.estimado,real:e.real}),ingreso:e=>({estimado:e.ingresosEstimados,real:e.ingresosReales}),neto:e=>({estimado:e.netoEstimado,real:e.netoReal})};function Xl(e,t="gasto"){if(e.length===0)return'<div class="text-sm" style="color:var(--text3)">Sin meses que mostrar en este intervalo.</div>';const a=Ql[t],o=e.flatMap(y=>[a(y).estimado,a(y).real]),s=ga-he.left-he.right,n=qt-he.top-he.bottom,i=Math.max(1,...o),r=Math.min(0,...o),c=i-r||1,l=y=>he.left+(e.length===1?s/2:y/(e.length-1)*s),u=y=>he.top+n-(y-r)/c*n,d=e.map((y,f)=>`${l(f)},${u(a(y).estimado)}`).join(" "),p=e.map((y,f)=>`${l(f)},${u(a(y).real)}`).join(" "),v=r<0?`<line x1="${he.left}" y1="${u(0).toFixed(1)}" x2="${ga-he.right}" y2="${u(0).toFixed(1)}" stroke="var(--border)" stroke-width="1" stroke-dasharray="2,3"/>`:"",g=e.map((y,f)=>`<circle cx="${l(f).toFixed(1)}" cy="${u(a(y).real).toFixed(1)}" r="3" fill="var(--accent)"><title>${m($e(y.mes))}: ${m(T(a(y).real))}</title></circle>`).join(""),b=e.map((y,f)=>`<text x="${l(f).toFixed(1)}" y="${qt-8}" font-size="9" text-anchor="middle" fill="var(--text3)" font-family="var(--font-mono)">${m(Jl(y.mes))}</text>`).join("");return`
    <svg viewBox="0 0 ${ga} ${qt}" style="width:100%;height:auto;max-height:220px" role="img" aria-label="Real frente a estimado por mes">
      <line x1="${he.left}" y1="${he.top}" x2="${he.left}" y2="${qt-he.bottom}" stroke="var(--border)" stroke-width="1"/>
      <line x1="${he.left}" y1="${qt-he.bottom}" x2="${ga-he.right}" y2="${qt-he.bottom}" stroke="var(--border)" stroke-width="1"/>
      <text x="4" y="${he.top+8}" font-size="9" fill="var(--text3)" font-family="var(--font-mono)">${m(T(i))}</text>
      ${v}
      <polyline points="${d}" fill="none" stroke="var(--text3)" stroke-width="1.5" stroke-dasharray="4,3"/>
      <polyline points="${p}" fill="none" stroke="var(--accent)" stroke-width="2"/>
      ${g}
      ${b}
    </svg>
    <div class="flex gap-14" style="font-size:11px;color:var(--text2);margin-top:4px">
      <span><span style="display:inline-block;width:10px;height:2px;background:var(--accent);vertical-align:middle;margin-right:4px"></span>Real</span>
      <span><span style="display:inline-block;width:10px;border-top:1.5px dashed var(--text3);vertical-align:middle;margin-right:4px"></span>Estimado</span>
    </div>`}const cn={gasto:"Gasto",ingreso:"Ingreso",ajuste:"Ajuste",transferencia:"Transferencia propia"},Zl=[25,50,100,250,0];function ed(e){return{cuentaId:"",mes:e,filtroTexto:"",vista:"mensual",periodoDesde:dn(e,5),periodoHasta:e,detalleAbierto:new Set,intervaloDesde:Jt(dn(e,5)).desde,intervaloHasta:Jt(e).hasta,comparativa:"neto",pagina:1,porPagina:50}}function ln(e,t,a){const o=e.length;if(a<=0)return{pagina:e,actual:1,paginas:1,total:o,desde:o>0?1:0,hasta:o};const s=Math.max(1,Math.ceil(o/a)),n=Math.min(Math.max(1,t),s),i=(n-1)*a;return{pagina:e.slice(i,i+a),actual:n,paginas:s,total:o,desde:o>0?i+1:0,hasta:Math.min(i+a,o)}}function va(e,t,a){if(e.total===0)return"";const o=(n,i,r,c)=>`<button class="btn-secondary btn-sm" data-acc-pagina="${n}" ${r?"":"disabled"} title="${m(c)}"
             style="padding:2px 9px;font-size:11px${r?"":";opacity:0.4;cursor:default"}">${i}</button>`,s=Zl.map(n=>`<option value="${n}"${n===t?" selected":""}>${n===0?"todos":`${n} por página`}</option>`).join("");return`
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
    </div>`}function po(e,t,a,o){const s=e===t?"background:var(--accent);color:#04120c;border-color:var(--accent)":"";return`<button class="btn-secondary btn-sm" data-acc-comparativa="${e}" title="${m(o)}" style="${s}">${m(a)}</button>`}function Jt(e){const[t,a]=e.split("-").map(Number),o=new Date(t,a,0).getDate();return{desde:`${e}-01`,hasta:`${e}-${String(o).padStart(2,"0")}`}}function dn(e,t){const[a,o]=e.split("-").map(Number),s=new Date(a,o-1-t,1);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}`}function mo(e,t){const[a,o]=e<=t?[e,t]:[t,e];return{desde:Jt(a).desde,hasta:Jt(o).hasta}}function td(e,t){return e<=t?{desde:e,hasta:t}:{desde:t,hasta:e}}function fo(e){const t=new Map;for(const a of e){const o=a.concepto.trim(),s=t.get(o);s?s.push(a):t.set(o,[a])}return[...t.entries()].filter(([,a])=>a.length>1).map(([a,o])=>{const s=new Set(o.map(n=>n.estimacionId??null));return{concepto:a,movimientos:o.slice().sort((n,i)=>n.fecha.localeCompare(i.fecha)),total:o.reduce((n,i)=>n+i.importeCts,0),estimacionComun:s.size===1?s.values().next().value??null:null,tagsComunes:[...new Set(o.flatMap(n=>n.tags))].sort()}}).sort((a,o)=>o.movimientos.length-a.movimientos.length||a.concepto.localeCompare(o.concepto))}function ad(e,t){if(e.tagsComunes.length===0)return null;const a=new Set(e.movimientos.map(n=>n._id)),o=t.filter(n=>!a.has(n._id)&&n.tipo==="gasto"&&n.tags.some(i=>e.tagsComunes.includes(i))).reduce((n,i)=>n+Math.abs(i.importeCts),0),s=Math.abs(e.total);return{tags:e.tagsComunes,transferidoCts:s,gastadoCts:o,diferenciaCts:o-s}}function od(e){if(!e)return'<div class="text-sm" style="color:var(--text3)">Añade etiquetas para comparar lo traspasado con el gasto real que cubre.</div>';const t=e.diferenciaCts===0?"var(--text2)":e.diferenciaCts>0?"var(--red)":"var(--accent)",a=e.diferenciaCts>0?"+":"";return`
    <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:12px">
      <span>Traspasado: <strong style="font-family:var(--font-mono)">${m(T(re(e.transferidoCts)))}</strong></span>
      <span>Gastado en esas etiquetas: <strong style="font-family:var(--font-mono)">${m(T(re(e.gastadoCts)))}</strong></span>
      <span style="color:${t}">Diferencia: <strong style="font-family:var(--font-mono)">${a}${m(T(re(e.diferenciaCts)))}</strong></span>
    </div>`}function sd(e,t){const{ledger:a}=e,o=(e.hoy??se)(),s=e.accounts().filter($=>$.activo),n=t.vista==="agrupado",i=t.vista==="intervalo",{desde:r,hasta:c}=n?mo(t.periodoDesde,t.periodoHasta):i?td(t.intervaloDesde,t.intervaloHasta):Jt(t.mes),l={cuentaId:t.cuentaId||void 0,desde:r,hasta:c,texto:t.filtroTexto||void 0},u=a.transacciones(l),d=e.estimaciones().filter($=>$.tipo!=="transferencia"),p=[...d.map($=>({_id:$._id,etiqueta:`${m($.concepto)} (${m(T($.cuantia))})`})),...e.loans().filter($=>$.activo).map($=>({_id:$._id,etiqueta:`Préstamo: ${m($.nombre)}`})),...e.nominas().filter($=>$.activo).map($=>({_id:$._id,etiqueta:`Nómina: ${m($.nombre)}`}))],v=u.filter($=>$.tipo!=="transferencia"&&$.importeCts<0).reduce(($,P)=>$+P.importeCts,0),g=u.filter($=>$.tipo!=="transferencia"&&$.importeCts>0).reduce(($,P)=>$+P.importeCts,0),b=t.cuentaId?a.saldoCuenta(t.cuentaId,c):a.saldoTotal(c),y=t.cuentaId?a.puntosControl(t.cuentaId):a.puntosControl(),f=s.map($=>`<option value="${m($._id)}"${$._id===t.cuentaId?" selected":""}>${m($.nombre)}</option>`).join(""),h=$=>'<option value="">— sin asignar —</option>'+p.map(P=>`<option value="${m(P._id)}"${P._id===$?" selected":""}>${P.etiqueta}</option>`).join(""),S=$=>Object.keys(cn).map(P=>`<option value="${P}"${P===$?" selected":""}>${cn[P]}</option>`).join(""),C=ln(u,t.pagina,t.porPagina),x=new Map(e.accounts().map($=>[$._id,$.nombre])),E=C.pagina.map($=>`
      <tr data-tx="${m($._id)}" style="border-bottom:1px solid var(--border)${$.tipo==="transferencia"?";opacity:0.7":""}">
        <td style="padding:7px 8px;font-family:var(--font-mono);font-size:12px;color:var(--text2);white-space:nowrap">${m($.fecha)}</td>
        <td style="padding:7px 8px;font-size:13px">${m($.concepto)}</td>
        <td style="padding:7px 8px">${gs($.tags)}</td>
        <td style="padding:7px 8px;font-size:12px;color:var(--text2)">${m(x.get($.cuentaId)??$.cuentaId)}</td>
        <td style="padding:7px 8px">
          <select class="form-input" data-tx-tipo="${m($._id)}" style="font-size:11px;padding:3px 6px" title="Una transferencia entre tus cuentas no cuenta como gasto ni ingreso">${S($.tipo)}</select>
        </td>
        <td style="padding:7px 8px">
          <select class="form-input" data-tx-estimacion="${m($._id)}" style="font-size:11px;padding:3px 6px;max-width:190px">${h($.estimacionId)}</select>
        </td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:13px;white-space:nowrap">${Qe(re($.importeCts))}</td>
        <td style="padding:7px 8px;text-align:right;white-space:nowrap">
          ${$.importeCts<0&&$.tipo!=="transferencia"?`<button type="button" class="btn-secondary tx-imprevisto${$.imprevisto?" activo":""}" data-tx-imprevisto="${m($._id)}" aria-pressed="${$.imprevisto?"true":"false"}"
                  title="${$.imprevisto?$.estimacionId?"Marcado como imprevisto, pero cuenta a través de su estimación":"Marcado como imprevisto. Pulsa para quitar la marca":"Marcar como imprevisto"}">⚡${$.imprevisto?" Imprevisto":""}</button>`:""}
          <button class="btn-secondary" data-tx-editar="${m($._id)}" style="padding:3px 7px;font-size:11px">Editar</button>
          <button class="btn-secondary" data-tx-borrar="${m($._id)}" style="padding:3px 7px;font-size:11px;color:var(--red)">×</button>
        </td>
      </tr>`).join(""),M=i?Kl(a,d,r,c):[],I=n?a.transacciones({desde:r,hasta:c}):[],q=n?fo(u):[],j=ln(q,t.pagina,t.porPagina),_=j.pagina.map($=>{const P=t.detalleAbierto.has($.concepto),A=P?`<tr style="background:var(--bg2);border-bottom:1px solid var(--border)">
             <td colspan="5" style="padding:9px 8px 9px 26px">
               <div class="text-sm mb-6" style="color:var(--text2)">
                 Etiquetas del grupo — para conciliar un traspaso con el gasto real que cubre (p. ej. «gasolina, super, personal»)
               </div>
               <div class="flex gap-8 items-center flex-wrap mb-8">
                 ${gs($.tagsComunes)}
                 <input class="form-input" type="text" data-grp-tags="${m($.concepto)}" list="acc-tags-list" placeholder="añadir etiquetas…" style="flex:1;min-width:160px;font-size:12px;padding:3px 6px"/>
                 <button class="btn-secondary btn-sm" data-grp-tags-asignar="${m($.concepto)}">Asignar</button>
               </div>
               ${od(ad($,I))}
             </td>
           </tr>`:"",F=P?$.movimientos.map(D=>{var N;return`
            <tr style="border-bottom:1px solid var(--border);background:var(--bg2)">
              <td style="padding:5px 8px 5px 26px;font-size:12px;color:var(--text2)">
                <span style="font-family:var(--font-mono)">${m(D.fecha)}</span> · ${m(((N=e.accounts().find(k=>k._id===D.cuentaId))==null?void 0:N.nombre)??D.cuentaId)}
              </td>
              <td></td>
              <td style="padding:5px 8px">
                <select class="form-input" data-tx-estimacion="${m(D._id)}" style="font-size:11px;padding:2px 5px;max-width:190px">${h(D.estimacionId)}</select>
              </td>
              <td style="padding:5px 8px;text-align:right;font-family:var(--font-mono);font-size:12px;white-space:nowrap">${Qe(re(D.importeCts))}</td>
              <td></td>
            </tr>`}).join(""):"";return`
      <tr data-grp="${m($.concepto)}" style="border-bottom:1px solid var(--border)">
        <td style="padding:7px 8px">
          <button class="btn-secondary" data-grp-detalle="${m($.concepto)}" style="padding:2px 7px;font-size:11px;margin-right:6px">${P?"▾":"▸"}</button>
          <span style="font-size:13px">${m($.concepto)}</span>
        </td>
        <td style="padding:7px 8px;font-size:12px;color:var(--text2);white-space:nowrap">${$.movimientos.length} movimientos</td>
        <td style="padding:7px 8px">
          <select class="form-input" data-grp-estimacion="${m($.concepto)}" style="font-size:11px;padding:3px 6px;max-width:190px" title="Asigna la estimación a los ${$.movimientos.length} movimientos del grupo de golpe">${h($.estimacionComun)}</select>
        </td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:13px;white-space:nowrap">${Qe(re($.total))}</td>
        <td></td>
      </tr>${A}${F}`}).join(""),w=y.slice().reverse().slice(0,8).map($=>{var P;return`
      <div style="display:flex;align-items:center;gap:10px;padding:5px 0;border-bottom:1px solid var(--border);font-size:12px">
        <span style="font-family:var(--font-mono);color:var(--text2)">${m($.fecha)}</span>
        <span style="color:var(--text3)">${m(((P=e.accounts().find(A=>A._id===$.cuentaId))==null?void 0:P.nombre)??$.cuentaId)}</span>
        <span style="margin-left:auto;font-family:var(--font-mono)">${m(T(re($.saldoCts)))}</span>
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
          <span>Gastos: ${Qe(re(v))}</span>
          <span>Ingresos: ${Qe(re(g))}</span>
          <span>Neto: ${Qe(re(g+v))}</span>
          <span style="margin-left:auto">Saldo a ${m(c)}: <strong>${m(T(b))}</strong></span>
        </div>

        ${n?`<div class="text-sm mb-8" style="color:var(--text3)">Conceptos idénticos repetidos entre ${m(t.periodoDesde)} y ${m(t.periodoHasta)}. Cambia la estimación de la fila para asignarla a todos los movimientos del grupo a la vez.</div>
               ${va(j,t.porPagina,"conceptos")}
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
               ${va(j,t.porPagina,"conceptos")}`:`${va(C,t.porPagina,"movimientos")}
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
                     ${E||'<tr><td colspan="8" style="padding:18px;text-align:center;color:var(--text2);font-size:13px">Sin movimientos en este periodo.</td></tr>'}
                   </tbody>
                 </table>
               </div>
               ${va(C,t.porPagina,"movimientos")}
               ${i?`<div class="divider"></div>
                      <div class="flex justify-between items-center flex-wrap mb-8" style="gap:8px">
                        <div class="card-title" style="margin:0">Real frente a estimado — ${m(r)} → ${m(c)}</div>
                        <div class="flex gap-6">
                          ${po("neto",t.comparativa,"Neto","Ingresos menos gastos: no se descuadra por un traspaso entre tus cuentas")}
                          ${po("gasto",t.comparativa,"Gasto","Solo el gasto")}
                          ${po("ingreso",t.comparativa,"Ingresos","Solo lo que entra")}
                        </div>
                      </div>
                      ${Xl(M,t.comparativa)}`:""}`}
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
          ${w?`<div class="mt-12">${w}</div>`:""}
        </div>
      </div>
    </div>`}function nd(e,t,a,o){const{ledger:s}=t,n=()=>{a.pagina=1,o()};ae(e,"#acc-cuenta",r=>{a.cuentaId=r.value,n()}),ae(e,"#acc-mes",r=>{a.mes=r.value||a.mes,n()}),B(e,"[data-acc-vista]",r=>{a.vista=r.getAttribute("data-acc-vista")||"mensual",n()}),ae(e,"#acc-periodo-desde",r=>{a.periodoDesde=r.value||a.periodoDesde,n()}),ae(e,"#acc-periodo-hasta",r=>{a.periodoHasta=r.value||a.periodoHasta,n()}),B(e,"[data-acc-pagina]",r=>{var c;r.disabled||(a.pagina=Number(r.getAttribute("data-acc-pagina"))||1,o(),(c=e.querySelector("[data-acc-tabla]"))==null||c.scrollIntoView({block:"start"}))}),ae(e,"[data-acc-por-pagina]",r=>{const c=Number(r.value);a.porPagina=Number.isFinite(c)&&c>=0?c:50,a.pagina=1,o()}),B(e,"[data-acc-comparativa]",r=>{a.comparativa=r.getAttribute("data-acc-comparativa")||"neto",o()}),ae(e,"#acc-intervalo-desde",r=>{a.intervaloDesde=r.value||a.intervaloDesde,n()}),ae(e,"#acc-intervalo-hasta",r=>{a.intervaloHasta=r.value||a.intervaloHasta,n()}),B(e,"[data-grp-detalle]",r=>{const c=r.getAttribute("data-grp-detalle");a.detalleAbierto.has(c)?a.detalleAbierto.delete(c):a.detalleAbierto.add(c),o()}),ae(e,"[data-grp-estimacion]",r=>{const c=r.getAttribute("data-grp-estimacion"),l=r.value||null,{desde:u,hasta:d}=mo(a.periodoDesde,a.periodoHasta),p=s.transacciones({cuentaId:a.cuentaId||void 0,desde:u,hasta:d,texto:a.filtroTexto||void 0}),v=fo(p).find(g=>g.concepto===c);if(v){for(const g of v.movimientos)s.asignarEstimacion(g._id,l);U(`Estimación asignada a ${v.movimientos.length} movimientos`),t.onDatosCambiados(),o()}}),B(e,"[data-grp-tags-asignar]",r=>{var b;const c=r.getAttribute("data-grp-tags-asignar"),l=((b=r.closest("tr"))==null?void 0:b.querySelector("[data-grp-tags]"))??null,u=((l==null?void 0:l.value)??"").split(",").map(y=>y.trim().toLowerCase()).filter(Boolean);if(u.length===0)return U("Escribe al menos una etiqueta","err");const{desde:d,hasta:p}=mo(a.periodoDesde,a.periodoHasta),v=s.transacciones({cuentaId:a.cuentaId||void 0,desde:d,hasta:p,texto:a.filtroTexto||void 0}),g=fo(v).find(y=>y.concepto===c);if(g){for(const y of g.movimientos)s.actualizar(y._id,{tags:[...new Set([...y.tags,...u])]});U(`Etiquetas añadidas a ${g.movimientos.length} movimientos`),t.onDatosCambiados(),o()}});const i=e.querySelector("#acc-buscar");i==null||i.addEventListener("input",()=>{a.filtroTexto=i.value,clearTimeout(i._t),i._t=window.setTimeout(()=>{n();const r=document.getElementById("acc-buscar");r&&(r.focus(),r.setSelectionRange(r.value.length,r.value.length))},200)}),B(e,"#nt-guardar",()=>{var u;const r=qe(e,"#nt-concepto").trim(),c=vs(e,"#nt-importe");if(!r)return U("Indica un concepto","err");if(!(c>0))return U("Indica un importe mayor que cero","err");const l=qe(e,"#nt-tags").split(",").map(d=>d.trim().toLowerCase()).filter(Boolean);s.registrar({fecha:qe(e,"#nt-fecha")||(t.hoy??se)(),cuentaId:qe(e,"#nt-cuenta"),importe:c,concepto:r,tags:l,tipo:qe(e,"#nt-tipo"),estimacionId:qe(e,"#nt-estimacion")||null,imprevisto:((u=e.querySelector("#nt-imprevisto"))==null?void 0:u.checked)||void 0}),U("Movimiento registrado"),t.onDatosCambiados(),o()}),B(e,"[data-tx-borrar]",r=>{const c=r.dataset.txBorrar;we("¿Eliminar este movimiento?")&&(s.eliminar(c),U("Movimiento eliminado"),t.onDatosCambiados(),o())}),B(e,"[data-tx-editar]",r=>{const c=r.dataset.txEditar,l=s.transacciones().find(p=>p._id===c);if(!l)return;const u=window.prompt(`Importe de "${l.concepto}" (€)`,String(Math.abs(re(l.importeCts))));if(u===null)return;const d=parseFloat(u.replace(",","."));if(!Number.isFinite(d)||d<=0)return U("Importe no válido","err");s.actualizar(c,{importe:d}),U("Movimiento actualizado"),t.onDatosCambiados(),o()}),B(e,"[data-tx-imprevisto]",r=>{const c=r.getAttribute("data-tx-imprevisto"),l=s.transacciones().find(d=>d._id===c);if(!l)return;const u=!l.imprevisto;s.actualizar(c,{imprevisto:u||void 0}),U(u?l.estimacionId?"Marcado como imprevisto. Ojo: está asignado a una estimación y cuenta a través de ella":"Marcado como imprevisto":"Ya no es un imprevisto"),t.onDatosCambiados(),o()}),ae(e,"[data-tx-estimacion]",r=>{const c=r.getAttribute("data-tx-estimacion");s.asignarEstimacion(c,r.value||null),U("Asignación actualizada"),t.onDatosCambiados()}),ae(e,"[data-tx-tipo]",r=>{const c=r.getAttribute("data-tx-tipo");s.actualizar(c,{tipo:r.value}),U("Tipo actualizado"),t.onDatosCambiados(),o()}),B(e,"#pc-guardar",()=>{if(qe(e,"#pc-saldo").trim()==="")return U("Indica el saldo","err");const c=vs(e,"#pc-saldo");s.registrarPuntoControl(qe(e,"#pc-cuenta"),qe(e,"#pc-fecha")||(t.hoy??se)(),c,qe(e,"#pc-nota").trim()||void 0),U("Saldo real registrado"),t.onDatosCambiados(),o()}),B(e,"[data-pc-borrar]",r=>{we("¿Eliminar este punto de control?")&&(s.eliminarPuntoControl(r.dataset.pcBorrar),U("Punto de control eliminado"),t.onDatosCambiados(),o())})}function go(e,t,a={}){const{umbralPrecision:o=90,variacionMinimaPct:s=5}=a;if(e.precision===null||e.factorReciente===null||e.meses.length===0||e.precision>=o)return null;const n=ee(t*e.factorReciente),i=ee(n-t),r=t!==0?i/Math.abs(t)*100:n!==0?100:0;if(Math.abs(r)<s)return null;const c=e.meses.slice(-3).length;return{estimacionId:e.estimacionId,concepto:e.concepto,cuantiaActual:ee(t),cuantiaSugerida:n,diferencia:i,variacionPct:r,precision:e.precision,mesesConsiderados:c,motivo:i>0?`El gasto real de los últimos ${c} meses supera lo previsto en un ${Math.round((e.factorReciente-1)*100)} %`:`El gasto real de los últimos ${c} meses se queda un ${Math.round((1-e.factorReciente)*100)} % por debajo de lo previsto`}}function id(e){function t(){return`exp_${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`}function a(n,i,r={}){const c=r.hoy??se(),l=e.get("expenses"),u=l.find(g=>g._id===n);if(!u)throw new Error(`La estimación ${n} no existe`);const d={...u,fechaFin:c},p={...u,_id:t(),cuantia:ee(i),fechaInicio:c,fechaFin:u.fechaFin??null,ajustadaDesdeId:u._id,ajustadaEn:c},v=l.map(g=>g._id===n?d:g);return v.push(p),e.set("expenses",v),{estimacionCerrada:d,estimacionNueva:p}}function o(n,i={}){const r=[],c=[];for(const l of n)try{r.push(a(l.estimacionId,l.cuantiaSugerida,i))}catch(u){c.push({estimacionId:l.estimacionId,error:u.message})}return{aplicadas:r,errores:c}}function s(n){const i=e.get("expenses"),r=new Map(i.map(b=>[b._id,b])),c=r.get(n);if(!c)return[];const l=[];let u=c;const d=new Set;for(;u!=null&&u.ajustadaDesdeId&&!d.has(u._id);){d.add(u._id);const b=r.get(u.ajustadaDesdeId);if(!b)break;l.unshift(b),u=b}const p=[];let v=c;const g=new Set([c._id]);for(;;){const b=i.find(y=>y.ajustadaDesdeId===v._id&&!g.has(y._id));if(!b)break;g.add(b._id),p.push(b),v=b}return[...l,c,...p]}return{aplicar:a,aplicarTodas:o,cadena:s}}function un(e){var s;const t=e.estimaciones(),a=((s=e.rango)==null?void 0:s.call(e))??null,o=new Map(t.map(n=>[n._id,n]));return e.precision.analizarTodas(t,a?{desde:a.desde,hasta:a.hasta}:{}).map(n=>{const i=o.get(n.estimacionId);return{analisis:n,estimacion:i,sugerencia:go(n,i.cuantia)}}).filter(n=>!!n.estimacion)}function rd(e){var a;const t=((a=e.rango)==null?void 0:a.call(e))??null;return t?m(`Limitado al periodo de la cabecera (${t.desde} → ${t.hasta}): se comparan los meses ya cerrados que caen dentro, recortados al intervalo. El mes en curso nunca entra.`):"Se comparan solo los meses ya cerrados que tengan movimientos reales."}function cd(e){var r;const t=un(e),a=t.filter(c=>c.analisis.precision!==null),o=t.filter(c=>c.sugerencia!==null),s=e.precision.analizarPorTag(t.map(c=>c.analisis));if(a.length===0)return`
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
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${m(T(c.estimadoTotal))}</td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${m(T(c.realTotal))}</td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${Qe(c.desviacionTotal)}</td>
        <td style="padding:7px 8px;text-align:right">${Ni(c.precision)}</td>
      </tr>`).join(""),i=(c,l="left")=>`<th style="padding:7px 8px;text-align:${l};font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">${c}</th>`;return`
    <div class="card mb-14">
      <div class="flex justify-between items-center mb-12" style="flex-wrap:wrap;gap:8px">
        <span class="card-title" style="margin:0">Ajuste de las estimaciones</span>
        ${o.length>0?`<button class="btn-primary" id="ajustar-todas" style="padding:6px 12px;font-size:12px">Ajustar automáticamente todas (${o.length})</button>`:""}
      </div>
      <div class="text-sm" style="color:var(--text2);line-height:1.6">
        ${rd(e)}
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
    </div>`}function ld(e,t,a){B(e,"#ajustar-todas",()=>{const o=un(t).map(r=>r.sugerencia).filter(r=>r!==null);if(o.length===0)return;const s=o.map(r=>`• ${r.concepto}: ${T(r.cuantiaActual)} → ${T(r.cuantiaSugerida)}`).join(`
`);if(!we(`Se van a ajustar ${o.length} estimaciones:

${s}

¿Continuar?`))return;const{aplicadas:n,errores:i}=t.adjuster.aplicarTodas(o,{hoy:t.hoy()});U(i.length>0?`${n.length} ajustadas, ${i.length} con error`:`${n.length} estimaciones ajustadas`,i.length>0?"warn":"ok"),t.onDatosCambiados(),a()})}const dd=[";",",","	","|"],ud={fecha:["fecha","f. valor","fecha valor","fecha operacion","date","f.operacion","f. operacion"],concepto:["concepto","descripcion","detalle","movimiento","referencia","description","observaciones"],importe:["importe","cantidad","amount","euros","import"],debe:["debe","cargo","salida","pago","debito"],haber:["haber","abono","entrada","ingreso","credito"]};function ba(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim()}function ha(e,t){const a=[];let o="",s=!1;for(let n=0;n<e.length;n++){const i=e[n];s?i==='"'?e[n+1]==='"'?(o+='"',n++):s=!1:o+=i:i==='"'?s=!0:i===t?(a.push(o.trim()),o=""):o+=i}return a.push(o.trim()),a}function pd(e){let t=";",a=-1;for(const o of dd){const s=e.slice(0,20).map(c=>ha(c,o).length),n=Math.max(...s);if(n<2)continue;const r=s.filter(c=>c===n).length*10+n;r>a&&(a=r,t=o)}return t}function Qt(e){let t=(e??"").trim();if(!t)return null;let a=!1;if(/^\(.*\)$/.test(t)&&(a=!0,t=t.slice(1,-1).trim()),t.endsWith("-")&&(a=!0,t=t.slice(0,-1).trim()),t.startsWith("-")&&(a=!0,t=t.slice(1).trim()),t.startsWith("+")&&(t=t.slice(1).trim()),t=t.replace(/[€$£\s  ]/g,""),!t)return null;const o=t.lastIndexOf(","),s=t.lastIndexOf(".");let n="";o>=0&&s>=0?n=o>s?",":".":o>=0?n=/,\d{3}$/.test(t)&&t.replace(/,/g,"").length>3?"":",":s>=0&&(n=/\.\d{3}$/.test(t)&&t.replace(/\./g,"").length>3?"":".");let i,r="0";if(n){const u=n===","?o:s;i=t.slice(0,u).replace(/[.,]/g,""),r=t.slice(u+1).replace(/[.,]/g,"")}else i=t.replace(/[.,]/g,"");if(!/^\d*$/.test(i)||!/^\d*$/.test(r)||i===""&&r==="")return null;const c=(r+"00").slice(0,2),l=Number(i||"0")*100+Number(c);return Number.isFinite(l)?a?-l:l:null}function vo(e){const t=(e??"").trim();if(!t)return null;let a=t.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);if(a)return pn(Number(a[1]),Number(a[2]),Number(a[3]));if(a=t.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/),a){let o=Number(a[3]);return o<100&&(o+=o<70?2e3:1900),pn(o,Number(a[2]),Number(a[1]))}return null}function pn(e,t,a){if(t<1||t>12||a<1||a>31)return null;const o=new Date(e,t-1,a);return o.getFullYear()!==e||o.getMonth()!==t-1||o.getDate()!==a?null:`${e}-${String(t).padStart(2,"0")}-${String(a).padStart(2,"0")}`}function mn(e){const t=e.filter(a=>a.trim());return t.length===0?0:t.filter(a=>vo(a)!==null).length/t.length}function fn(e){const t=e.filter(a=>a.trim());return t.length===0?0:t.filter(a=>Qt(a)!==null).length/t.length}function md(e,t){const a={fecha:-1,concepto:-1,importe:-1,debe:-1,haber:-1},o=new Set,s=n=>t.map(i=>i[n]??"");for(const n of["fecha","importe","debe","haber","concepto"])for(let i=0;i<e.length;i++){if(o.has(i))continue;const r=ba(e[i]);if(r&&ud[n].some(c=>r===c||r.startsWith(c)||r.includes(c))){if(n==="importe"&&ba(e[i]).includes("saldo"))continue;a[n]=i,o.add(i);break}}if(a.fecha<0){let n=-1,i=.6;for(let r=0;r<e.length;r++){if(o.has(r))continue;const c=mn(s(r));c>i&&(i=c,n=r)}n>=0&&(a.fecha=n,o.add(n))}if(a.importe<0&&a.debe<0&&a.haber<0){let n=-1,i=.6;for(let r=0;r<e.length;r++){if(o.has(r)||ba(e[r]).includes("saldo"))continue;const c=fn(s(r));c>i&&(i=c,n=r)}n>=0&&(a.importe=n,o.add(n))}if(a.concepto<0){let n=-1,i=0;for(let r=0;r<e.length;r++){if(o.has(r))continue;const c=s(r);if(fn(c)>.5||mn(c)>.5)continue;const l=c.reduce((u,d)=>u+d.length,0)/Math.max(1,c.length);l>i&&(i=l,n=r)}n>=0&&(a.concepto=n)}return a}function fd(e){const t=e.replace(/^﻿/,"").split(/\r\n|\n|\r/).filter(u=>u.trim()!=="");if(t.length===0)return{separador:";",cabeceras:[],filas:[],lineaCabecera:0,mapeo:{fecha:-1,concepto:-1,importe:-1,debe:-1,haber:-1}};const a=pd(t),o=t.map(u=>ha(u,a).length),s=Math.max(...o);let n=o.findIndex(u=>u===s);n<0&&(n=0);const i=ha(t[n],a);let r=t.slice(n+1).map(u=>ha(u,a));const c=vo(i[0]??"")!==null||i.some(u=>Qt(u)!==null&&/\d/.test(u));c&&(r=[i,...r]);const l=md(c?i.map(()=>""):i,r.slice(0,40));return{separador:a,cabeceras:c?i.map((u,d)=>`Columna ${d+1}`):i,filas:r,lineaCabecera:n+1,mapeo:l}}function gn(e,t,a){return`${e}|${t}|${ba(a).replace(/\s+/g," ")}`}function gd(e,t,a=[]){const o=new Map;for(const n of a){const i=gn(n.fecha,n.importeCts,n.concepto);o.set(i,(o.get(i)??0)+1)}const s=new Map;return e.filas.map((n,i)=>{const r=[],c=t.fecha>=0?vo(n[t.fecha]??""):null;t.fecha<0?r.push("sin columna de fecha"):c||r.push(`fecha ilegible: «${n[t.fecha]??""}»`);let l=null;if(t.importe>=0)l=Qt(n[t.importe]??""),l===null&&r.push(`importe ilegible: «${n[t.importe]??""}»`);else if(t.debe>=0||t.haber>=0){const p=t.debe>=0?Qt(n[t.debe]??""):null,v=t.haber>=0?Qt(n[t.haber]??""):null;p===null&&v===null?r.push("sin importe en Debe ni en Haber"):p!==null&&p!==0?l=-Math.abs(p):v!==null&&v!==0?l=Math.abs(v):l=0}else r.push("sin columna de importe");l===0&&r.push("importe cero");const u=(t.concepto>=0?n[t.concepto]??"":"").trim()||"Movimiento importado";let d=!1;if(c&&l!==null){const p=gn(c,l,u),v=(s.get(p)??0)+1;s.set(p,v),d=v<=(o.get(p)??0)}return{linea:e.lineaCabecera+1+i,fecha:c,concepto:u,importeCts:l,errores:r,duplicada:d}})}function vd(e,t){const a=e.filter(s=>s.errores.length===0&&(t||!s.duplicada)),o=a.map(s=>s.fecha).filter(s=>!!s).sort();return{total:e.length,importables:a.length,conError:e.filter(s=>s.errores.length>0).length,duplicadas:e.filter(s=>s.duplicada).length,sumaCts:a.reduce((s,n)=>s+(n.importeCts??0),0),desde:o[0]??null,hasta:o[o.length-1]??null}}function ya(){return{abierto:!1,nombreFichero:"",analisis:null,mapeo:null,filas:[],cuentaId:"",incluirDuplicadas:!1,error:""}}const bd=[{clave:"fecha",etiqueta:"Fecha"},{clave:"concepto",etiqueta:"Concepto"},{clave:"importe",etiqueta:"Importe (con signo)"},{clave:"debe",etiqueta:"Debe (salidas)"},{clave:"haber",etiqueta:"Haber (entradas)"}];function bo(e,t){if(!t.analisis||!t.mapeo){t.filas=[];return}const a=e.ledger.transacciones(t.cuentaId?{cuentaId:t.cuentaId}:{}).map(o=>({fecha:o.fecha,importeCts:o.importeCts,concepto:o.concepto}));t.filas=gd(t.analisis,t.mapeo,a)}function hd(e,t){const a=e.accounts().filter(s=>s.activo);if(!t.abierto)return`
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

      ${t.analisis&&t.mapeo?$d(t,t.analisis,t.mapeo):yd()}
    </div>`}function yd(){return`
    <div class="text-sm" style="color:var(--text3);line-height:1.7">
      Se reconocen los formatos habituales de los bancos españoles: separador <code>;</code>,
      importes como <code>1.234,56</code>, fechas <code>dd/mm/aaaa</code> y columnas
      <em>Debe</em>/<em>Haber</em> separadas. Si algo se detecta mal, se puede corregir a mano
      antes de importar.
    </div>`}function $d(e,t,a){const o=vd(e.filas,e.incluirDuplicadas),s=r=>`<option value="-1"${r<0?" selected":""}>— ninguna —</option>`+t.cabeceras.map((c,l)=>`<option value="${l}"${l===r?" selected":""}>${m(c||`Columna ${l+1}`)}</option>`).join(""),n=e.filas.filter(r=>r.errores.length>0),i=e.filas.slice(0,12);return`
    <div class="divider"></div>

    <div class="text-sm mb-12" style="color:var(--text2)">
      <strong>${m(e.nombreFichero)}</strong> · ${t.filas.length} línea${t.filas.length!==1?"s":""}
      · separador <code>${m(t.separador==="	"?"tabulador":t.separador)}</code>
    </div>

    <div class="card-title mb-8">Qué es cada columna</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:14px">
      ${bd.map(r=>`<div class="form-group">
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
        <div class="stat-value" style="font-size:1.15rem">${Qe(re(o.sumaCts))}</div>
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
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${r.importeCts===null?"—":m(T(re(r.importeCts)))}</td>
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
    ${e.cuentaId?"":'<div class="text-sm mt-8" style="color:var(--yellow);text-align:right">Elige antes la cuenta de destino.</div>'}`}function xd(e,t,a,o){B(e,"[data-imp-sincronizar]",()=>{const n=t.ledger.sincronizarHistoricoImportado();if(n.length===0)return U("Nada que sincronizar: no hay movimientos importados todavía");const i=u=>{var d;return((d=t.accounts().find(p=>p._id===u))==null?void 0:d.nombre)??u},r=n.reduce((u,d)=>u+d.eliminados,0),c=n.reduce((u,d)=>u+d.semanales,0),l=n.map(u=>`${i(u.cuentaId)} (${u.semanales})`).join(", ");U(`Histórico al día: ${c} punto${c!==1?"s":""} semanal${c!==1?"es":""} · ${l}`+(r>0?` · ${r} manual${r!==1?"es":""} sustituido${r!==1?"s":""}`:"")),t.onDatosCambiados(),o()}),B(e,"[data-imp-abrir]",()=>{const n=t.accounts().filter(i=>i.activo);Object.assign(a,ya(),{abierto:!0,cuentaId:n.length===1?n[0]._id:""}),o()}),B(e,"[data-imp-cerrar]",()=>{Object.assign(a,ya()),o()}),ae(e,"#imp-cuenta",n=>{a.cuentaId=n.value,bo(t,a),o()}),ae(e,"#imp-duplicadas",n=>{a.incluirDuplicadas=n.checked,o()}),ae(e,"[data-imp-col]",n=>{const i=n,r=i.dataset.impCol;a.mapeo&&(a.mapeo[r]=Number(i.value),bo(t,a),o())});const s=e.querySelector("#imp-fichero");s==null||s.addEventListener("change",()=>{var i;const n=(i=s.files)==null?void 0:i[0];n&&Id(n).then(r=>{const c=fd(r);a.nombreFichero=n.name,a.error=c.filas.length===0?"El fichero no tiene ninguna línea de datos reconocible.":"",a.analisis=c,a.mapeo={...c.mapeo},bo(t,a),o()}).catch(r=>{a.error=`No se ha podido leer el fichero: ${r.message}`,o()})}),B(e,"[data-imp-confirmar]",()=>{if(!a.cuentaId)return;const n=a.filas.filter(l=>l.errores.length===0&&(a.incluirDuplicadas||!l.duplicada));if(n.length===0)return;for(const l of n)t.ledger.registrar({fecha:l.fecha,cuentaId:a.cuentaId,importe:Math.abs(re(l.importeCts)),tipo:l.importeCts<0?"gasto":"ingreso",concepto:l.concepto,origen:"importado"});const i=n.map(l=>l.fecha).sort(),r=t.ledger.eliminarPuntosControlEnRango(a.cuentaId,i[0],i[i.length-1]),c=t.ledger.generarPuntosSemanales(a.cuentaId);U(`${n.length} movimiento${n.length!==1?"s":""} importado${n.length!==1?"s":""} · histórico con ${c} punto${c!==1?"s":""} semanal${c!==1?"es":""}`+(r>0?` · ${r} punto${r!==1?"s":""} de control manual sustituido${r!==1?"s":""}`:"")),Object.assign(a,ya()),t.onDatosCambiados(),o()})}function Id(e){return e.arrayBuffer().then(t=>{const a=new TextDecoder("utf-8").decode(t);if(!a.includes("�"))return a;try{return new TextDecoder("iso-8859-1").decode(t)}catch{return a}})}function wd(e,t){if(t<e)return 0;let a=0,[o,s]=e.slice(0,7).split("-").map(Number);for(;`${o}-${String(s).padStart(2,"0")}`<=t.slice(0,7);){const n=new Date(o,s,0).getDate(),i=`${o}-${String(s).padStart(2,"0")}-01`,r=`${o}-${String(s).padStart(2,"0")}-${String(n).padStart(2,"0")}`,c=e>i?e:i,l=t<r?t:r,u=(Q(l).getTime()-Q(c).getTime())/864e5+1;a+=u/n,++s>12&&(s=1,o++)}return a}function Cd(e){const[t,a]=e.split("-").map(Number),o=new Date(t,a,0).getDate();return{desde:`${e}-01`,hasta:`${e}-${String(o).padStart(2,"0")}`}}function Sd(e){const[t,a]=e.slice(0,7).split("-").map(Number),o=new Date(t,a-2,1);return`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}`}function ho(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\d+/g,"").replace(/\s+/g," ").trim()}function vn(e,t,a){const o=new Map(t.map(n=>[n._id,[]])),s=t.filter(n=>{var i;return!a(n._id)&&(((i=n.tags)==null?void 0:i.length)??0)>0});for(const n of e){if(n.estimacionId&&o.has(n.estimacionId)){o.get(n.estimacionId).push(n);continue}if(n.estimacionId)continue;let i=null,r=0;for(const c of s){const l=(c.tags??[]).filter(u=>n.tags.includes(u)).length;l!==0&&(l>r||l===r&&i&&c._id<i._id)&&(i=c,r=l)}i&&o.get(i._id).push(n)}return o}function bn(e,t,a,o={}){const n=e.filter(c=>c.tipo!=="transferencia"&&c.activo!==!1&&ea(c.fechaInicio,c.fechaFin,t,a)).map(c=>({_id:c._id,concepto:c.concepto,tipo:c.tipo==="ingreso"?"ingreso":"gasto",tags:c.tags??[],estimado:ee(uo(c,t,a)),origen:"estimacion",periodicidad:Ao(c.tipoFrecuencia,c.frecuencia),cuantia:c.cuantia})),i=(o.nominas??[]).filter(c=>c.activo!==!1&&ea(c.fechaInicio,c.fechaFin,t,a));if(i.length>0){const c=Ta(i,{start:t,end:a},null,[],o.resolverTramosIRPF);for(const l of i){const d=c.filter(p=>p.sourceId===l._id||p.sourceId.startsWith(`${l._id}_`)).reduce((p,v)=>p+(v.tipo==="ingreso"?Math.abs(v.cuantia):-Math.abs(v.cuantia)),0);n.push({_id:l._id,concepto:l.nombre,tipo:"ingreso",tags:l.tags??[],estimado:ee(d),origen:"nomina",periodicidad:`${l.nPagas} pagas al año`})}}const r=(o.loans??[]).filter(c=>c.activo!==!1);if(r.length>0){const c=Da(r,{start:t,end:a});for(const l of r){const u=c.filter(d=>d.sourceId===l._id);u.length!==0&&n.push({_id:l._id,concepto:`Cuota ${l.nombre}`,tipo:"gasto",tags:l.tags??[],estimado:ee(u.reduce((d,p)=>d+Math.abs(p.cuantia),0)),origen:"prestamo",periodicidad:"cuota mensual"})}}return n}function Md(e,t,a,o={}){const{desde:s,hasta:n}=Cd(a);return{...hn(e,t,s,n,o),mes:a}}function hn(e,t,a,o,s={}){const n=e.transacciones({desde:a,hasta:o}),i=new Set(s.omitidos??[]),r=A=>A.tipo!=="transferencia"&&!i.has(ho(A.concepto)),c=n.filter(A=>r(A)&&A.importeCts<0),l=n.filter(A=>r(A)&&A.importeCts>0),u=n.filter(A=>A.tipo!=="transferencia"&&i.has(ho(A.concepto))),d=new Map((s.analisis??[]).map(A=>[A.estimacionId,A])),p=bn(t,a,o,s),v=A=>new Set(A.filter(F=>e.transacciones({estimacionId:F._id}).length>0).map(F=>F._id)),g=p.filter(A=>A.tipo==="gasto"),b=p.filter(A=>A.tipo==="ingreso"),y=vn(c,g,A=>v(g).has(A)),f=vn(l,b,A=>v(b).has(A)),h=new Set,S=new Set,C=(A,F,D)=>{for(const z of F)D.add(z._id);const N=ee(F.reduce((z,L)=>z+Math.abs(L.importeCts)/100,0)),k=A.origen==="estimacion"?d.get(A._id):void 0;return{estimacionId:A._id,concepto:A.concepto,tipo:A.tipo,origen:A.origen,periodicidad:A.periodicidad,tags:A.tags,estimado:A.estimado,real:N,desviacion:ee(N-A.estimado),sinMovimiento:F.length===0,sugerencia:k?go(k,A.cuantia??0,{hoy:s.hoy}):null}},x=g.map(A=>C(A,y.get(A._id)??[],h)),E=b.map(A=>C(A,f.get(A._id)??[],S)),M=(A,F)=>{const D=new Map;for(const N of A){if(F.has(N._id))continue;const k=ho(N.concepto),z=D.get(k)??{concepto:N.concepto,clave:k,total:0,movimientos:0,ids:[]};z.total=ee(z.total+Math.abs(N.importeCts)/100),z.movimientos+=1,z.ids.push(N._id),D.set(k,z)}return[...D.values()].sort((N,k)=>k.total-N.total)},I=M(c,h),q=M(l,S),j=M(u,new Set),_=ee(x.reduce((A,F)=>A+F.estimado,0)),w=ee(c.reduce((A,F)=>A+Math.abs(F.importeCts)/100,0)),$=ee(E.reduce((A,F)=>A+F.estimado,0)),P=ee(l.reduce((A,F)=>A+F.importeCts/100,0));return{mes:a.slice(0,7),desde:a,hasta:o,estimado:_,real:w,desviacion:ee(w-_),ingresosEstimados:$,ingresosReales:P,desviacionIngresos:ee(P-$),netoEstimado:ee($-_),netoReal:ee(P-w),desviacionNeta:ee(P-w-($-_)),filas:[...x,...E].sort((A,F)=>Math.abs(F.desviacion)-Math.abs(A.desviacion)),sinEstimacion:I,totalSinEstimacion:ee(I.reduce((A,F)=>A+F.total,0)),ingresosSinPrever:q,totalIngresosSinPrever:ee(q.reduce((A,F)=>A+F.total,0)),porTag:Ed(g,c),meses:wd(a,o),omitidos:j,totalOmitido:ee(j.reduce((A,F)=>A+F.total,0)),vacio:n.length===0}}function Ed(e,t){const a=new Map,o=(s,n,i)=>{for(const r of s.length>0?s:["sin etiqueta"]){const c=a.get(r)??{estimado:0,real:0};c[n]+=i,a.set(r,c)}};for(const s of e)o(s.tags,"estimado",s.estimado);for(const s of t)o(s.tags,"real",Math.abs(s.importeCts)/100);return[...a.entries()].map(([s,n])=>({tag:s,estimado:ee(n.estimado),real:ee(n.real),desviacion:ee(n.real-n.estimado)})).filter(s=>s.estimado>0||s.real>0).sort((s,n)=>n.real-s.real||n.estimado-s.estimado)}function yn(e){const t=new Set;for(const a of e.transacciones())t.add(a.fecha.slice(0,7));return[...t].sort().reverse()}const $a=26,yo=7,$o=($a+yo)*2,$n=2*Math.PI*$a,xn=12;function Ad(e){if(e.estimado<=0)return e.real>0?{color:"var(--yellow)",fraccion:1,etiqueta:["sin","prever"]}:{color:"var(--text3)",fraccion:0,etiqueta:["—"]};const t=e.real/e.estimado*100;return{color:t>110?"var(--red)":t>100?"var(--yellow)":"var(--accent)",fraccion:Math.min(1,e.real/e.estimado),etiqueta:[`${Math.round(t)}%`]}}function Pd(e){const{color:t,fraccion:a,etiqueta:o}=Ad(e),s=$o/2,n=`${e.tag}: real ${T(e.real)} de ${T(e.estimado)} previsto (${e.desviacion>=0?"+":""}${T(e.desviacion)})`;return`
    <div style="text-align:center;min-width:96px">
      <svg viewBox="0 0 ${$o} ${$o}" style="width:78px;height:78px" role="img" aria-label="${m(n)}">
        <title>${m(n)}</title>
        <circle cx="${s}" cy="${s}" r="${$a}" fill="none" stroke="var(--bg3)" stroke-width="${yo}"/>
        <circle cx="${s}" cy="${s}" r="${$a}" fill="none" stroke="${t}" stroke-width="${yo}"
                stroke-linecap="round" stroke-dasharray="${($n*a).toFixed(2)} ${$n.toFixed(2)}"
                transform="rotate(-90 ${s} ${s})"/>
        ${o.map((i,r)=>{const c=o.length>1?9:12,l=s+(o.length>1?r*10-1:4);return`<text x="${s}" y="${l}" text-anchor="middle" font-size="${c}" font-family="var(--font-mono)" fill="var(--text2)">${m(i)}</text>`}).join("")}
      </svg>
      <div style="font-size:11px;color:var(--text);margin-top:2px;word-break:break-word">${m(e.tag)}</div>
      <div style="font-size:10px;color:var(--text2);font-family:var(--font-mono)">${m(T(e.real))}</div>
      <div style="font-size:10px;color:var(--text3);font-family:var(--font-mono)">de ${m(T(e.estimado))}</div>
    </div>`}function qd(e){if(e.length===0)return'<div class="text-sm" style="color:var(--text3)">Sin gasto etiquetado en este periodo.</div>';const t=e.slice(0,xn),a=e.slice(xn),o=a.reduce((s,n)=>s+n.real,0);return`
    <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start">
      ${t.map(Pd).join("")}
    </div>
    <div class="flex flex-wrap" style="gap:6px 18px;font-size:11px;color:var(--text2);margin-top:10px">
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--accent);margin-right:4px"></span>dentro de lo previsto</span>
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--yellow);margin-right:4px"></span>pasado o sin prever</span>
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--red);margin-right:4px"></span>más de un 10 % por encima</span>
      ${a.length>0?`<span style="color:var(--text3)">y ${a.length} etiqueta(s) más, ${m(T(o))}</span>`:""}
    </div>`}function Fd(){return{mes:"",modo:"mes"}}function In(e,t){if(t.mes)return t.mes;const a=yn(e.ledger),o=Sd((e.hoy??se)());return a.includes(o)?o:a[0]??o}function Xt(e,t){var i;const a=(e.hoy??se)(),o=e.estimaciones(),s={hoy:a,nominas:e.nominas(),loans:e.loans(),resolverTramosIRPF:(i=e.resolverTramosIRPF)==null?void 0:i.call(e),omitidos:e.omitidos()};if(t.modo==="periodo"){const{desde:r,hasta:c}=e.periodo(),l=e.precision.analizarTodas(o,{hoy:a,desde:r,hasta:c});return hn(e.ledger,o,r,c,{...s,analisis:l})}const n=e.precision.analizarTodas(o,{hoy:a});return Md(e.ledger,o,In(e,t),{...s,analisis:n})}function wn(e){var s;const t=(e.hoy??se)(),a=bn(e.estimaciones(),t,t,{nominas:e.nominas(),loans:e.loans(),resolverTramosIRPF:(s=e.resolverTramosIRPF)==null?void 0:s.call(e)}),o=n=>a.filter(i=>i.tipo===n).map(i=>`<option value="${m(i._id)}">${m(i.concepto)}</option>`).join("");return{gasto:o("gasto"),ingreso:o("ingreso")}}function Be(e,t){return t<=0?"—":`${m(T(e/t))}/mes`}function Cn(e,t,a,o){const s=t?"background:var(--accent);color:#04120c;border-color:var(--accent)":"";return`<button class="btn-secondary btn-sm" data-cie-modo="${e}" title="${m(o)}" style="${s}">${m(a)}</button>`}function _d(e,t){const a=t.modo==="periodo",o=In(e,t),s=yn(e.ledger);s.includes(o)||s.unshift(o);const n=Xt(e,t),i=a?"Cierre del periodo":"Cierre de mes",r=a?`del ${m(n.desde)} al ${m(n.hasta)}`:m($e(o)),c=`
    <div class="flex gap-6 items-center flex-wrap">
      ${Cn("mes",!a,"Mes","Cierra un mes natural completo")}
      ${Cn("periodo",a,"Periodo del header","Cierra el intervalo configurado arriba, aunque cruce varios meses o corte uno por la mitad")}
      ${a?`<span class="text-sm" style="color:var(--text2);font-family:var(--font-mono);margin-left:4px">${m(n.desde)} → ${m(n.hasta)}</span>`:`<select class="form-select" id="cie-mes" style="width:auto;min-width:150px">
               ${s.map(d=>`<option value="${m(d)}"${d===o?" selected":""}>${m($e(d))}</option>`).join("")}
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
          <div class="stat-value" style="font-size:1.15rem">${m(T(n.real))}</div>
          <div class="stat-sub">${Be(n.real,n.meses)} · previsto ${m(T(n.estimado))} (${Be(n.estimado,n.meses)})</div>
          <div class="stat-sub">${l(n.desviacion)}${m(T(n.desviacion))} · ${l(n.desviacion)}${Be(n.desviacion,n.meses)}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Ingresos</div>
          <div class="stat-value" style="font-size:1.15rem">${m(T(n.ingresosReales))}</div>
          <div class="stat-sub">${Be(n.ingresosReales,n.meses)} · previsto ${m(T(n.ingresosEstimados))} (${Be(n.ingresosEstimados,n.meses)})</div>
          <div class="stat-sub">${l(n.desviacionIngresos)}${m(T(n.desviacionIngresos))} · ${l(n.desviacionIngresos)}${Be(n.desviacionIngresos,n.meses)}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Desviación neta</div>
          <div class="stat-value" style="font-size:1.15rem;color:${u}">${l(n.desviacionNeta)}${m(T(n.desviacionNeta))}</div>
          <div class="stat-sub">${l(n.desviacionNeta)}${Be(n.desviacionNeta,n.meses)}</div>
          <div class="stat-sub">neto real ${m(T(n.netoReal))} · previsto ${m(T(n.netoEstimado))}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Sin prever</div>
          <div class="stat-value" style="font-size:1.15rem;color:${n.totalSinEstimacion>0?"var(--yellow)":"var(--text)"}">${m(T(n.totalSinEstimacion))}</div>
          <div class="stat-sub">${Be(n.totalSinEstimacion,n.meses)} · ${n.sinEstimacion.length} concepto${n.sinEstimacion.length!==1?"s":""} de gasto</div>
          <div class="stat-sub">${n.totalIngresosSinPrever>0?`${m(T(n.totalIngresosSinPrever))} de ingreso`:"sin ingresos sueltos"}</div>
        </div>
      </div>
      <div class="text-sm mb-12" style="color:var(--text3)">
        El periodo son ${m(n.meses.toFixed(1).replace(".",","))} meses; «/mes» es el total repartido entre ellos.
      </div>

      ${Dd(n)}
      ${Td(n,wn(e))}
      ${jd(n,wn(e))}
      ${zd(n)}
    </div>

    <div class="card mb-14">
      <div class="card-title mb-8">Real frente a previsto por etiqueta</div>
      <div class="text-sm mb-12" style="color:var(--text3)">
        Cada anillo es una etiqueta: cuánto llevas gastado de lo que tenías previsto en el periodo.
        Un movimiento con varias etiquetas cuenta en todas, así que los anillos no reparten el total.
      </div>
      ${qd(n.porTag)}
    </div>`}function Dd(e){const t=e.filas.filter(o=>o.estimado>0||o.real>0);if(t.length===0)return'<div class="text-sm" style="color:var(--text3)">No tienes estimaciones de gasto activas en este periodo.</div>';const a=t.filter(o=>o.sugerencia);return`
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
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${m(T(o.estimado))}</td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${m(T(o.real))}</td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px;color:${n}">
                  ${o.desviacion>0?"+":""}${m(T(o.desviacion))}
                </td>
                <td style="text-align:right">
                  ${i?`<button class="btn-secondary btn-sm" data-cie-ajustar="${m(o.estimacionId)}"
                           title="Pasar el importe de cada pago (${m(o.periodicidad)}) de ${m(T(i.cuantiaActual))} a ${m(T(i.cuantiaSugerida))} · ${m(i.motivo)}"
                           style="font-size:11px;padding:2px 9px">→ ${m(T(i.cuantiaSugerida))}/pago</button>`:""}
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
           </div>`:""}`}function Sn(e,t,a,o){return`<tr>
    <td style="font-size:12px">${m(e.concepto)}</td>
    <td style="text-align:right;font-size:12px;color:var(--text3)">${e.movimientos}</td>
    <td style="text-align:right;font-family:var(--font-mono);font-size:12px;color:${o}">${m(T(e.total))}</td>
    <td style="text-align:right;font-family:var(--font-mono);font-size:11px;color:var(--text3)">${Be(e.total,t)}</td>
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
  </tr>`}const Mn=`<thead><tr>
  <th style="cursor:default">Concepto</th>
  <th style="cursor:default;text-align:right">Movimientos</th>
  <th style="cursor:default;text-align:right">Total</th>
  <th style="cursor:default;text-align:right">Al mes</th>
  <th style="cursor:default"></th>
</tr></thead>`;function Td(e,t){return e.sinEstimacion.length===0?`<div class="alert-card alert-info">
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
        ${Mn}
        <tbody>
          ${e.sinEstimacion.slice(0,10).map(a=>Sn(a,e.meses,t.gasto,"var(--yellow)")).join("")}
        </tbody>
      </table>
    </div>
    ${e.sinEstimacion.length>10?`<div class="text-sm mt-8" style="color:var(--text3)">…y ${e.sinEstimacion.length-10} concepto(s) más.</div>`:""}`}function zd(e){return e.omitidos.length===0?"":`
    <div class="card-title mb-8 mt-14">No se cuentan</div>
    <div class="text-sm mb-8" style="color:var(--text3)">
      ${e.omitidos.length} concepto(s) omitido(s), ${m(T(e.totalOmitido))} en el periodo. No suman ni en gasto ni en ingresos.
    </div>
    <div class="flex gap-6 flex-wrap">
      ${e.omitidos.map(t=>`<button class="btn-secondary btn-sm" data-cie-restaurar="${m(t.clave)}" title="Volver a contarlo"
                    style="font-size:11px;padding:2px 9px">${m(t.concepto)} · ${m(T(t.total))} ✕</button>`).join("")}
    </div>`}function jd(e,t){return e.ingresosSinPrever.length===0?"":`
    <div class="card-title mb-8 mt-14">Ingresos que no tenías previstos</div>
    <div class="text-sm mb-8" style="color:var(--text3)">
      Si alguno es el otro lado de un traspaso entre tus cuentas, márcalo como transferencia en Movimientos
      y dejará de contar en los dos sitios.
    </div>
    <div class="table-wrap">
      <table style="min-width:520px">
        ${Mn}
        <tbody>
          ${e.ingresosSinPrever.slice(0,10).map(a=>Sn(a,e.meses,t.ingreso,"var(--accent)")).join("")}
        </tbody>
      </table>
    </div>
    ${e.ingresosSinPrever.length>10?`<div class="text-sm mt-8" style="color:var(--text3)">…y ${e.ingresosSinPrever.length-10} concepto(s) más.</div>`:""}`}function Rd(e,t,a,o){ae(e,"#cie-mes",s=>{a.mes=s.value,o()}),B(e,"[data-cie-modo]",s=>{a.modo=s.getAttribute("data-cie-modo")||"mes",o()}),B(e,"[data-cie-omitir]",s=>{const n=s.getAttribute("data-cie-omitir"),i=t.omitidos();i.includes(n)||(t.setOmitidos([...i,n]),U("Concepto omitido: deja de contar en el cierre"),o())}),B(e,"[data-cie-imprevisto]",s=>{var c;const n=s.getAttribute("data-cie-imprevisto"),r=Xt(t,a).sinEstimacion.find(l=>l.clave===n);if(r){for(const l of r.ids)t.ledger.actualizar(l,{imprevisto:!0});U(`${r.ids.length} movimiento${r.ids.length===1?"":"s"} marcado${r.ids.length===1?"":"s"} como imprevisto`),(c=t.onDatosCambiados)==null||c.call(t),o()}}),B(e,"[data-cie-restaurar]",s=>{const n=s.getAttribute("data-cie-restaurar");t.setOmitidos(t.omitidos().filter(i=>i!==n)),o()}),ae(e,"[data-cie-asignar]",s=>{const n=s,i=n.getAttribute("data-cie-asignar"),r=n.value;if(!r)return;const c=Xt(t,a),l=[...c.sinEstimacion,...c.ingresosSinPrever].find(u=>u.clave===i);if(l){if(!we(`Se van a asignar ${l.movimientos} movimiento(s) de «${l.concepto}». ¿Continuar?`)){n.value="";return}for(const u of l.ids)t.ledger.asignarEstimacion(u,r);U(`${l.movimientos} movimiento(s) asignados`),t.onDatosCambiados(),o()}}),B(e,"[data-cie-ajustar]",s=>{const n=s.dataset.cieAjustar,r=Xt(t,a).filas.find(c=>c.estimacionId===n);r!=null&&r.sugerencia&&(t.adjuster.aplicar(r.sugerencia.estimacionId,r.sugerencia.cuantiaSugerida,{hoy:(t.hoy??se)()}),U(`«${r.concepto}» ajustada a ${T(r.sugerencia.cuantiaSugerida)}`),t.onDatosCambiados(),o())}),B(e,"[data-cie-ajustar-todas]",()=>{const n=Xt(t,a).filas.map(c=>c.sugerencia).filter(c=>c!==null);if(n.length===0)return;const{aplicadas:i,errores:r}=t.adjuster.aplicarTodas(n,{hoy:(t.hoy??se)()});U((i.length===1?"1 estimación ajustada":`${i.length} estimaciones ajustadas`)+(r.length>0?` · ${r.length} con error`:"")),t.onDatosCambiados(),o()})}const Nd="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z";function Ld(e){const t=e.hoy??se,a=()=>{var F;return(F=e.onDatosCambiados)==null?void 0:F.call(e)},o=new Map;let s="cuentas";const n=ed(t().slice(0,7)),i=ya(),r=Fd(),c=()=>e.store.get("expenses"),l=()=>e.store.get("accounts"),u={ledger:e.ledger,accounts:l,estimaciones:c,loans:()=>e.store.get("loans"),nominas:()=>e.store.get("nominas"),tagsConocidas:()=>e.tags.todas(),onDatosCambiados:a,hoy:t},d={ledger:e.ledger,accounts:l,onDatosCambiados:a},p=()=>e.store.get("config"),v=()=>({desde:p().dashboardStart,hasta:p().dashboardEnd}),g={ledger:e.ledger,precision:e.precision,adjuster:e.adjuster,estimaciones:c,nominas:()=>e.store.get("nominas"),loans:()=>e.store.get("loans"),resolverTramosIRPF:()=>vt(e.store.get("tramosIRPFHistorico"),p().tramos_irpf??Ye),omitidos:()=>p().cierreOmitidos??[],setOmitidos:F=>e.store.patchConfig({cierreOmitidos:F}),onDatosCambiados:a,periodo:v,hoy:t},b={precision:e.precision,adjuster:e.adjuster,estimaciones:c,onDatosCambiados:a,rango:()=>r.modo==="periodo"?v():null,hoy:t},y=F=>{var D;return((D=e.store.get("accounts").find(N=>N._id===F))==null?void 0:D.nombre)??F},f=()=>vt(e.store.get("tramosIRPFHistorico"),p().tramos_irpf??Ye)(Number(t().slice(0,4))),h=()=>vt(e.store.get("tramosGananciasCapitalHistorico"),p().tramosGananciasCapital??zt),S=()=>h()(Number(t().slice(0,4)));function C(){const F=p(),D=e.store.get("accounts"),N=Wo({loans:[],expenses:e.store.get("expenses").filter(R=>R.tipo==="transferencia"),accounts:D,config:{dashboardStart:F.dashboardStart,dashboardEnd:F.dashboardEnd,fechaReferencia:F.dashboardStart},nominas:[],resolverTramosGanancias:h()}),k=new Map,z=R=>{let G=k.get(R);return G||(G={entradas:[],salidas:[],totalAportaciones:0,totalReembolsos:0,retencion:0},k.set(R,G)),G},L=(R,G)=>{const V=`${G.sourceId}`,J=R.find(K=>K.concepto===V),X=J??{concepto:V,contraparte:"",total:0,ocurrencias:0};X.total+=Math.abs(G.cuantia),X.ocurrencias+=1,J||R.push(X)};for(const R of N){if(!R.cuenta)continue;const G=z(R.cuenta);R.sourceType==="transfer-in"||R.sourceType==="traspaso-in"?(G.totalAportaciones+=Math.abs(R.cuantia),L(G.entradas,R)):R.sourceType==="transfer-out"||R.sourceType==="traspaso-out"?(G.totalReembolsos+=Math.abs(R.cuantia),L(G.salidas,R)):R.sourceType==="investment-tax"&&(G.retencion+=Math.abs(R.cuantia))}const O=e.store.get("expenses");for(const R of k.values())for(const[G,V]of[[R.entradas,"cuenta"],[R.salidas,"cuentaDestino"]])for(const J of G){const X=O.find(K=>K._id===J.concepto);J.contraparte=y((X==null?void 0:X[V])??"default"),J.concepto=(X==null?void 0:X.concepto)||(V==="cuenta"?"Aportación":"Reembolso")}return k}function x(F){const D=s==="cuentas"?`<div class="page-actions">
          <button class="btn-secondary" data-tramos-ganancias title="Configurar los tramos del impuesto sobre ganancias de capital">⚙ Tramos ganancias capital</button>
          <button class="btn-secondary" data-reset-base>↻ Actualizar saldo base</button>
          <button class="btn-primary" data-nueva-acc>+ Nueva cuenta / fondo</button>
        </div>`:"";let N;if(s==="cuentas"){const L=e.store.get("accounts").filter(G=>Pe(G)!=="pension"),O=C(),R={config:p(),inflacion:e.store.get("inflacion"),nominas:e.store.get("nominas"),tramosIRPF:f(),tramosGanancias:S(),flujos:G=>O.get(G)??Ml,invModo:G=>o.get(G)??"proyeccion"};N=`${El(L,R.tramosGanancias)}<div class="grid-3">${L.map(G=>_l(G,R)).join("")}</div>`}else s==="movimientos"?N='<div id="acc-tx"></div>':s==="importar"?N='<div id="acc-import"></div>':N='<div id="acc-cierre"></div><div id="acc-precision" data-feature="precision-estimaciones"></div>';F.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Cuentas y <span>Contabilidad</span></h1>
        ${D}
      </div>
      ${Ol(s)}
      ${N}`;const k=()=>x(F);if(s==="movimientos"){const z=F.querySelector("#acc-tx");z.innerHTML=sd(u,n),nd(z,u,n,k)}else if(s==="importar"){const z=F.querySelector("#acc-import");z.innerHTML=hd(d,i),xd(z,d,i,k)}else if(s==="cierre"){const z=F.querySelector("#acc-cierre"),L=F.querySelector("#acc-precision");z.innerHTML=_d(g,r),L.innerHTML=cd(b),Rd(z,g,r,k),ld(L,b,k)}}const E=()=>document.getElementById("modal-overlay"),M=()=>Ne(),I=()=>{var F;return(F=E())==null?void 0:F.classList.add("hidden")};function q(F,D){const N=E(),k=M();return!N||!k?null:(k.innerHTML=F?`<div class="modal-title">${m(F)}</div>${D}`:D,N.classList.remove("hidden"),B(k,"[data-cancelar]",I),k)}function j(F,D){const N=F?e.store.get("accounts").find(O=>O._id===F)??null:null,k=[...(N==null?void 0:N.planAportaciones)??[]].map(O=>({...O})),z=N?_(N):null,L=q(F?"Editar cuenta / fondo":"Nueva cuenta / fondo",zl(N,{nominas:e.store.get("nominas"),hoy:t(),saldoActual:z??0}));L&&(jl(L,k,t()),B(L,"[data-guardar-acc]",O=>{const R=O.getAttribute("data-guardar-acc")||"",{datos:G,punto:V,error:J}=Rl(L,k,N,z,t());if(J)return U(J,"err");let X=R;R?e.store.updateItem("accounts",R,G):X=e.store.addItem("accounts",G)._id,V&&e.ledger.registrarPuntoControl(X,V.fecha,V.saldo,V.nota),U(R?"Actualizada":"Cuenta / fondo creado"),a(),I(),D()}))}function _(F){const D=e.ledger.puntosControl(F._id);return D.length>0?co(D)[0].saldo:F.saldo??null}function w(F,D){var L;const N=e.store.get("accounts").find(O=>O._id===F);if(!N)return;const k=q("Histórico de saldos",Nl(N.nombre,F,co(e.ledger.puntosControl(F)),N.saldoInicial||0,t(),{semanalActivo:e.ledger.historicoSemanalActivo(F)}));if(!k)return;const z=()=>{D(),w(F,D)};B(k,"[data-hist-anadir]",()=>{var V,J,X;const O=((V=k.querySelector("#hi-fecha"))==null?void 0:V.value)??"",R=parseFloat(((J=k.querySelector("#hi-saldo"))==null?void 0:J.value)??""),G=((X=k.querySelector("#hi-nota"))==null?void 0:X.value.trim())??"";if(!O||!Number.isFinite(R))return U("Fecha y saldo requeridos","err");e.ledger.registrarPuntoControl(F,O,R,G||void 0),U("Punto añadido"),a(),z()}),B(k,"[data-hist-borrar]",O=>{const[,R]=(O.getAttribute("data-hist-borrar")||"").split("|");e.ledger.eliminarPuntoControl(R),U("Eliminado"),a(),z()}),B(k,"[data-hist-semanal]",O=>{const R=O.getAttribute("data-hist-semanal"),G=e.ledger.generarPuntosSemanales(R);U(G>0?`Histórico con ${G} punto${G!==1?"s":""} semanal${G!==1?"es":""}`:"Sin movimientos con los que calcular el histórico"),a(),z()}),B(k,"[data-hist-quitar-calculados]",O=>{const R=O.getAttribute("data-hist-quitar-calculados"),G=e.ledger.eliminarPuntosDerivados(R);U(`${G} punto${G!==1?"s":""} calculado${G!==1?"s":""} quitado${G!==1?"s":""}`),a(),z()}),(L=k.querySelector("[data-hist-semanal-activo]"))==null||L.addEventListener("change",O=>{const R=O.currentTarget,G=R.getAttribute("data-hist-semanal-activo"),V=e.ledger.setHistoricoSemanal(G,R.checked);U(R.checked?`Cálculo semanal activado (${V} punto${V!==1?"s":""})`:"Cálculo semanal desactivado"),a(),z()}),B(k,"[data-hist-inicial]",O=>{const[R,G]=(O.getAttribute("data-hist-inicial")||"").split("|"),V=e.ledger.puntosControl(R).find(X=>X._id===G);if(!V)return;const J=co([V])[0].saldo;e.store.updateItem("accounts",R,{saldoInicial:J,fechaInicialSaldo:V.fecha}),U(`Punto inicial → ${V.fecha} (${T(J)})`),a(),z()})}function $(F){const D=e.store.get("accounts").filter(z=>z.activo);if(D.length===0)return U("No hay cuentas activas","err");const N=t(),k=D.map(z=>`• ${z.nombre}: ${T(_(z)??z.saldoInicial??0)}`).join(`
`);if(we(`¿Actualizar el saldo inicial de estas cuentas a su saldo actual (${N})?

${k}

Esto recalibra el punto de arranque del dashboard.`)){for(const z of D)e.store.updateItem("accounts",z._id,{saldoInicial:_(z)??z.saldoInicial??0,fechaInicialSaldo:N});U("Saldo base actualizado"),a(),F()}}function P(F,D,N){B(F,"[data-cuentas-tab]",k=>{s=k.getAttribute("data-cuentas-tab")||"cuentas",D()}),B(F,"[data-nueva-acc]",()=>j(null,D)),B(F,"[data-editar-acc]",k=>j(k.getAttribute("data-editar-acc"),D)),B(F,"[data-tramos-ganancias]",()=>N.abrir()),B(F,"[data-reset-base]",()=>$(D)),B(F,"[data-hist-acc]",k=>w(k.getAttribute("data-hist-acc"),D)),B(F,"[data-principal-acc]",k=>{const z=k.getAttribute("data-principal-acc");e.store.set("accounts",e.store.get("accounts").map(L=>({...L,esCuentaPrincipal:L._id===z}))),U("Cuenta marcada como principal"),a(),D()}),B(F,"[data-borrar-acc]",k=>{var J,X;const z=k.getAttribute("data-borrar-acc"),L=e.store.get("accounts");if(L.length<=1)return U("Debe existir al menos una cuenta","err");const O=L.find(K=>K._id===z);if(!O)return;const G=[[((J=e.ledger)==null?void 0:J.transacciones({cuentaId:z}).length)??0,"movimiento","movimientos"],[((X=e.ledger)==null?void 0:X.puntosControl(z).filter(K=>K.origen!=="derivado").length)??0,"saldo anotado","saldos anotados"],[e.store.get("expenses").filter(K=>(K.cuenta||"default")===z||K.cuentaDestino===z).length,"gasto o ingreso","gastos o ingresos"],[e.store.get("nominas").filter(K=>K.cuenta===z).length,"nómina","nóminas"],[e.store.get("loans").filter(K=>(K.cuenta||"default")===z).length,"préstamo","préstamos"]].filter(([K])=>K>0).map(([K,Z,pe])=>`${K} ${K===1?Z:pe}`);if(G.length>0){if(O.activo===!1)return U("Esta cuenta ya está desactivada y tiene datos: no se puede eliminar","warn");if(!we(`«${O.nombre}» tiene ${G.join(", ")}.

No se puede eliminar sin dejar esos datos sueltos. ¿Desactivarla? Dejará de contar en la proyección y conservará su historial; puedes reactivarla al editarla.`))return;let K=e.store.get("accounts").map(Z=>Z._id===z?{...Z,activo:!1,esCuentaPrincipal:!1}:Z);if(!K.some(Z=>Z.esCuentaPrincipal)){const Z=K.find(pe=>pe.activo!==!1)??K[0];K=K.map(pe=>pe._id===Z._id?{...pe,esCuentaPrincipal:!0}:pe)}e.store.set("accounts",K),U("Cuenta desactivada"),a(),D();return}if(!we(`¿Eliminar la cuenta «${O.nombre}»? No tiene movimientos ni nada asociado.`))return;e.store.removeItem("accounts",z);const V=e.store.get("accounts");V.length>0&&!V.some(K=>K.esCuentaPrincipal)&&e.store.set("accounts",V.map((K,Z)=>Z===0?{...K,esCuentaPrincipal:!0}:K)),U("Cuenta eliminada"),a(),D()}),B(F,"[data-inv-modo]",k=>{const[z,L]=(k.getAttribute("data-inv-modo")||"").split("|");o.set(z,L==="real"?"real":"proyeccion"),D()})}let A=null;return{id:"accounts",route:"accounts",nombre:"Cuentas y contabilidad",flagId:"accounts",seccion:1,iconoPath:Nd,mount(F){const D=()=>x(F);A??(A=Ll({store:e.store,onDatosCambiados:()=>{a(),D()},año:()=>Number(t().slice(0,4))})),x(F),F.dataset.wired!=="1"&&(P(F,D,A),F.dataset.wired="1")}}}function En(e,t,a=!1){const o=Math.abs(Ae(t));return e==="ingreso"?o:e==="gasto"||a?-o:o}function kd(e){function t(w){return`${w}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`}function a(w={}){var P;const $=(P=w.texto)==null?void 0:P.trim().toLowerCase();return e.get("transacciones").filter(A=>!(w.cuentaId&&A.cuentaId!==w.cuentaId||w.desde&&A.fecha<w.desde||w.hasta&&A.fecha>w.hasta||w.tipo&&A.tipo!==w.tipo||w.estimacionId&&A.estimacionId!==w.estimacionId||w.tags&&w.tags.length>0&&!w.tags.some(F=>A.tags.includes(F))||$&&!A.concepto.toLowerCase().includes($))).sort((A,F)=>A.fecha.localeCompare(F.fecha)||A._id.localeCompare(F._id))}function o(w){const $={_id:t("tx"),fecha:w.fecha,cuentaId:w.cuentaId,importeCts:En(w.tipo,w.importe,w.negativo),concepto:w.concepto,tags:w.tags??[],estimacionId:w.estimacionId??null,tipo:w.tipo,origen:w.origen??"manual",...w.nota?{nota:w.nota}:{},...w.imprevisto?{imprevisto:!0}:{}};return e.set("transacciones",[...e.get("transacciones"),$]),$}function s(w,$){e.set("transacciones",e.get("transacciones").map(P=>{if(P._id!==w)return P;const{importe:A,...F}=$,D={...P,...F};return A!==void 0&&(D.importeCts=En(D.tipo,A,D.importeCts<0)),D}))}function n(w){e.set("transacciones",e.get("transacciones").filter($=>$._id!==w))}function i(w,$){s(w,{estimacionId:$})}function r(w){return e.get("puntosControl").filter($=>!w||$.cuentaId===w).sort(($,P)=>$.fecha.localeCompare(P.fecha))}function c(w){return r(w).filter($=>$.origen!=="derivado")}function l(w,$,P,A){const F={_id:t("pc"),fecha:$,cuentaId:w,saldoCts:Ae(P),...A?{nota:A}:{}},D=e.get("puntosControl").filter(N=>!(N.cuentaId===w&&N.fecha===$));return e.set("puntosControl",[...D,F].sort((N,k)=>N.fecha.localeCompare(k.fecha))),p(w),F}function u(w){const $=e.get("puntosControl").find(P=>P._id===w);e.set("puntosControl",e.get("puntosControl").filter(P=>P._id!==w)),$&&($.origen==="derivado"?S($.cuentaId):p($.cuentaId))}function d(w,$,P){const A=D=>D.cuentaId===w&&D.origen!=="derivado"&&D.fecha>=$&&D.fecha<=P,F=e.get("puntosControl").filter(A).length;return F===0?0:(e.set("puntosControl",e.get("puntosControl").filter(D=>!A(D))),S(w),F)}function p(w){var R,G;if(!g(w))return b(w),0;const $=c(w),P=e.get("transacciones").filter(V=>V.cuentaId===w).sort((V,J)=>V.fecha.localeCompare(J.fecha)),A=(R=P[0])==null?void 0:R.fecha,F=(G=P[P.length-1])==null?void 0:G.fecha,D=e.get("puntosControl").filter(V=>!(V.cuentaId===w&&V.origen==="derivado"));if(!A)return e.set("puntosControl",D),S(w),0;const N=[];for(let V=Dt(A);V<=F;V=Dt(Ge(V,1)))N.push(V);N[N.length-1]!==F&&N.push(F);const k=new Set($.map(V=>Dt(V.fecha))),z=$[0],L=V=>{const J=$.filter(X=>X.fecha<=V).pop();return!J&&z?P.filter(X=>X.fecha>V&&X.fecha<=z.fecha).reduce((X,K)=>X-K.importeCts,z.saldoCts):P.filter(X=>X.fecha<=V&&(!J||X.fecha>J.fecha)).reduce((X,K)=>X+K.importeCts,(J==null?void 0:J.saldoCts)??0)},O=N.filter(V=>!k.has(Dt(V))).map(V=>({_id:t("pcd"),fecha:V,cuentaId:w,saldoCts:L(V),origen:"derivado"}));return e.set("puntosControl",[...D,...O].sort((V,J)=>V.fecha.localeCompare(J.fecha))),v(w,A,L(A)),S(w),O.length}function v(w,$,P){const A=e.get("accounts"),F=A.find(D=>D._id===w);!F||F.fechaInicialSaldo&&F.fechaInicialSaldo<=$||e.set("accounts",A.map(D=>D._id===w?{...D,saldoInicial:re(P),fechaInicialSaldo:$}:D))}function g(w){var $;return(($=e.get("accounts").find(P=>P._id===w))==null?void 0:$.historicoSemanal)!==!1}function b(w){const $=e.get("puntosControl"),P=$.filter(F=>!(F.cuentaId===w&&F.origen==="derivado")),A=$.length-P.length;return A>0&&e.set("puntosControl",P),S(w),A}function y(w,$){const P=e.get("accounts");return P.some(A=>A._id===w)?(e.set("accounts",P.map(A=>A._id===w?{...A,historicoSemanal:$}:A)),p(w)):0}function f(w){return(w??[...new Set(e.get("transacciones").map(P=>P.cuentaId))]).reduce((P,A)=>P+p(A),0)}function h(w){const $=e.get("transacciones").filter(F=>F.origen==="importado"&&(!w||F.cuentaId===w)),P=new Map;for(const F of $){const D=P.get(F.cuentaId);D?D.push(F.fecha):P.set(F.cuentaId,[F.fecha])}const A=[];for(const[F,D]of P){D.sort();const N=d(F,D[0],D[D.length-1]);A.push({cuentaId:F,eliminados:N,semanales:p(F)})}return A}function S(w){const $=r(w),P=e.get("accounts");P.some(A=>A._id===w)&&e.set("accounts",P.map(A=>A._id===w?{...A,historicoSaldos:$.map(F=>({_id:F._id,fecha:F.fecha,saldo:re(F.saldoCts),...F.nota?{nota:F.nota}:{}}))}:A))}function C(w,$=se()){const P=c(w).filter(N=>N.fecha<=$).pop(),A=P==null?void 0:P.fecha,F=(P==null?void 0:P.saldoCts)??0;return e.get("transacciones").filter(N=>N.cuentaId===w&&N.fecha<=$&&(A===void 0||N.fecha>A)).reduce((N,k)=>N+k.importeCts,F)}function x(w,$){return re(C(w,$))}function E(w=se(),$){const P=$??e.get("accounts").filter(A=>A.activo).map(A=>A._id);return re(P.reduce((A,F)=>A+C(F,w),0))}function M(){return e.get("transacciones").length>0||e.get("puntosControl").length>0}function I(){const w=[...e.get("transacciones").map($=>$.fecha),...e.get("puntosControl").map($=>$.fecha)];return w.length>0?w.sort().pop()??null:null}function q(w={}){return re(a(w).reduce(($,P)=>$+P.importeCts,0))}function j(w={}){const $=new Map;for(const P of a(w)){const A=P.fecha.slice(0,7);$.set(A,($.get(A)??0)+P.importeCts)}return new Map([...$.entries()].sort(([P],[A])=>P.localeCompare(A)).map(([P,A])=>[P,re(A)]))}function _(w={}){const $=new Map;for(const P of a(w))for(const A of P.tags.length>0?P.tags:["sin_tag"])$.set(A,($.get(A)??0)+P.importeCts);return new Map([...$.entries()].map(([P,A])=>[P,re(A)]))}return{transacciones:a,registrar:o,actualizar:s,eliminar:n,asignarEstimacion:i,puntosControl:r,registrarPuntoControl:l,eliminarPuntoControl:u,eliminarPuntosControlEnRango:d,sincronizarHistoricoImportado:h,generarPuntosSemanales:p,generarPuntosSemanalesTodas:f,historicoSemanalActivo:g,eliminarPuntosDerivados:b,setHistoricoSemanal:y,saldoCuenta:x,saldoCuentaCts:C,saldoTotal:E,tieneDatos:M,ultimaFecha:I,total:q,totalPorMes:j,totalPorTag:_}}function Re(e){return e.trim().toLowerCase()}function Od(e){function t(){const l=new Map,u=(d,p)=>{const v=Re(d);if(!v)return;const g=l.get(v)??{tag:v,estimaciones:0,reales:0,total:0};g[p]+=1,g.total+=1,l.set(v,g)};for(const d of e.get("expenses"))for(const p of d.tags??[])u(p,"estimaciones");for(const d of e.get("transacciones"))for(const p of d.tags??[])u(p,"reales");return[...l.values()].sort((d,p)=>p.total-d.total||d.tag.localeCompare(p.tag))}function a(){return t().map(l=>l.tag)}function o(l){return t().filter(u=>l==="estimaciones"?u.reales===0:u.estimaciones===0).map(u=>u.tag)}function s(l,u,d){const p=Re(u),v=(l??[]).map(Re);if(!v.includes(p))return l??[];const g=v.filter(b=>b!==p);return d===null?[...new Set(g)]:[...new Set([...g,Re(d)])]}function n(l,u){const d=Re(u);if(!d)throw new Error("El nuevo nombre de la etiqueta no puede estar vacío");return c(l,d)}function i(l,u){let d=0;for(const p of l)Re(p)!==Re(u)&&(d+=c(p,Re(u)).cambiados);return{cambiados:d}}function r(l){return c(l,null)}function c(l,u){let d=0;const p=e.get("expenses").map(M=>{const I=s(M.tags,l,u);return I!==M.tags&&(d+=1),I===M.tags?M:{...M,tags:I}});e.set("expenses",p);const v=e.get("transacciones").map(M=>{const I=s(M.tags,l,u);return I!==M.tags&&(d+=1),I===M.tags?M:{...M,tags:I}});e.set("transacciones",v);const g=e.get("loans").map(M=>{const I=s(M.tags,l,u);return I!==M.tags&&(d+=1),I===M.tags?M:{...M,tags:I}});e.set("loans",g);const b=e.get("nominas").map(M=>{const I=s(M.tags,l,u);return I!==M.tags&&(d+=1),I===M.tags?M:{...M,tags:I}});e.set("nominas",b);const y=e.get("config"),f=Re(l),h=M=>{const I=(M??[]).map(Re);if(!I.includes(f))return M??[];const q=I.filter(j=>j!==f);return u===null?[...new Set(q)]:[...new Set([...q,u])]},S={},C=h(y.activeTagsFilter),x=h(y.tagCategorias),E=h(y.tagGrupos);return C!==y.activeTagsFilter&&(S.activeTagsFilter=C),x!==y.tagCategorias&&(S.tagCategorias=x),E!==y.tagGrupos&&(S.tagGrupos=E),Object.keys(S).length>0&&e.patchConfig(S),{cambiados:d}}return{uso:t,todas:a,soloEn:o,renombrar:n,fusionar:i,eliminar:r}}const Bd=3;function An(e){return e<.005?0:e}function Hd(e){if(e.length<2)return null;const t=e.reduce((o,s)=>o+s,0)/e.length,a=e.reduce((o,s)=>o+(s-t)**2,0)/(e.length-1);return Math.sqrt(a)}function Gd(e){const t=[],a=[],o=[];for(const i of e){if(i.meses.length<Bd)continue;const r=Hd(i.meses.map(c=>c.desviacion));r!==null&&(t.push(r),a.push(r/Math.sqrt(i.meses.length)),o.push(i.meses.length))}if(t.length===0)return{sigmaMensual:0,sigmaDeriva:0,estimaciones:0,mesesMinimos:0,mesesMaximos:0,fiable:!1};const s=Math.sqrt(t.reduce((i,r)=>i+r*r,0)),n=Math.sqrt(a.reduce((i,r)=>i+r*r,0));return{sigmaMensual:An(s),sigmaDeriva:An(n),estimaciones:t.length,mesesMinimos:Math.min(...o),mesesMaximos:Math.max(...o),fiable:!0}}function Pn(e,t,a=1,o=0){if(t<=0)return 0;const s=Math.max(0,e)*Math.sqrt(t),n=Math.max(0,o)*t;return s===0&&n===0?0:ee(a*Math.hypot(s,n))}function Vd(e,t,a={}){if(!t.fiable||e.length===0)return[];const{z:o=1}=a,s=a.desde??e[0].fecha,[n,i]=s.slice(0,7).split("-").map(Number);return e.map(r=>{const[c,l]=r.fecha.slice(0,7).split("-").map(Number),u=Math.max(0,(c-n)*12+(l-i)),d=Pn(t.sigmaMensual,u,o,t.sigmaDeriva);return{fecha:r.fecha,saldo:r.saldoAcum,arriba:ee(r.saldoAcum+d),abajo:ee(r.saldoAcum-d)}})}function Ud(e,t=1){if(!e.fiable)return"Necesita al menos 3 meses de contabilidad real para medir cuánto se desvían tus estimaciones.";if(e.sigmaMensual===0)return"Sin margen de error: tus estimaciones se desvían siempre lo mismo, así que no hay incertidumbre que dibujar. Si se desvían de forma sistemática, ajústalas desde el cierre de mes.";const a=t>=2?"95 %":"68 %",o=e.mesesMinimos===e.mesesMaximos?`${e.mesesMinimos}`:`${e.mesesMinimos}–${e.mesesMaximos}`;return`Banda de ±${t} desviación${t!==1?"es":""} típica${t!==1?"s":""} (${a} de los casos), medida sobre ${e.estimaciones} estimación${e.estimaciones!==1?"es":""} con ${o} mes${e.mesesMaximos!==1?"es":""} de datos reales. Se ensancha con el tiempo, y tanto más deprisa cuanto menos historial haya: tu gasto medio también es una estimación.`}const xo="financeapp_session",Yd=["local","dropbox","firebase"];function Wd(e){if(!e)return null;try{const t=JSON.parse(e);if(!t||!Yd.includes(t.modo))return null;const a=Number(t.creadaEn),o=Number(t.ultimoUso);return!Number.isFinite(a)||!Number.isFinite(o)?null:{modo:t.modo,...typeof t.email=="string"?{email:t.email}:{},...typeof t.passphrase=="string"?{passphrase:t.passphrase}:{},creadaEn:a,ultimoUso:o}}catch{return null}}function Kd({storage:e,autoLogoutMinutos:t=()=>0,ahora:a=()=>Date.now(),graciaActiva:o=()=>!1}={}){const s=()=>e??(typeof localStorage<"u"?localStorage:null);function n(v){const g=s();if(g)try{v?g.setItem(xo,JSON.stringify(v)):g.removeItem(xo)}catch{}}function i(){const v=s();if(!v)return null;try{return Wd(v.getItem(xo))}catch{return null}}function r(){const v=i();return v?(a()-v.ultimoUso)/6e4:null}function c(){const v=t();if(!Number.isFinite(v)||v<=0||o())return!1;const g=r();return g!==null&&g>=v}function l(){const v=i();return v?c()?(n(null),null):v:null}function u(v){const g=a(),b={modo:v.modo,...v.email?{email:v.email}:{},...v.passphrase?{passphrase:v.passphrase}:{},creadaEn:g,ultimoUso:g};return n(b),b}function d(){const v=i();v&&n({...v,ultimoUso:a()})}function p(){n(null)}return{abrir:u,leer:l,tocar:d,cerrar:p,caducada:c,inactividadMinutos:r,get activa(){return l()!==null}}}const qn=["pointerdown","keydown","visibilitychange"];function Jd({sesion:e,onCaducada:t,intervaloMs:a=3e4,setIntervalImpl:o=setInterval,clearIntervalImpl:s=clearInterval,target:n=typeof document<"u"?document:void 0}){let i=!0;const r=()=>{i&&e.tocar()};for(const u of qn)n==null||n.addEventListener(u,r);const c=o(()=>{i&&e.caducada()&&(l(),e.cerrar(),t())},a);function l(){if(i){i=!1,s(c);for(const u of qn)n==null||n.removeEventListener(u,r)}}return l}const Qd=[{minutos:0,etiqueta:"Nunca (solo manualmente)"},{minutos:15,etiqueta:"Tras 15 minutos de inactividad"},{minutos:60,etiqueta:"Tras 1 hora de inactividad"},{minutos:480,etiqueta:"Tras 8 horas de inactividad"},{minutos:10080,etiqueta:"Tras 7 días de inactividad"}],Xd="FinanceApp",Zd=new TextEncoder().encode("financeapp-bio-passphrase-v1");function Fn(e){return new Uint8Array(new ArrayBuffer(e))}const Io="financeapp_bio_credencial",wo="financeapp_bio_secreto",Co="financeapp_bio_ultimo_desbloqueo",_n="financeapp_bio_gracia_min",eu=5;function tu(){return{create:e=>navigator.credentials.create(e),get:e=>navigator.credentials.get(e),async disponiblePlataforma(){if(typeof window>"u"||!window.PublicKeyCredential)return!1;try{return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch{return!1}}}}function xa(e){const t=e instanceof Uint8Array?e:new Uint8Array(e);let a="";for(const o of t)a+=String.fromCharCode(o);return btoa(a)}function Ia(e){const t=atob(e),a=Fn(t.length);for(let o=0;o<t.length;o++)a[o]=t.charCodeAt(o);return a}function au(e){return xa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function ou(e){const t=e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4);return Ia(t)}function Dn(e){return e.getClientExtensionResults()}function su(e={}){const t=e.webauthn??tu(),a=e.subtle??(typeof crypto<"u"?crypto.subtle:void 0),o=e.storage??(typeof localStorage<"u"?localStorage:void 0),s=e.ahora??(()=>Date.now()),n=e.randomBytes??(x=>crypto.getRandomValues(Fn(x)));function i(){if(!o)throw new Error("No hay almacenamiento local disponible.");return o}function r(){return t.disponiblePlataforma()}function c(){const x=o==null?void 0:o.getItem(Io);if(!x)return null;try{const E=JSON.parse(x);return typeof E.credencialId!="string"||typeof E.salt!="string"?null:E}catch{return null}}function l(){return c()!==null}async function u(x){const E=await a.importKey("raw",x,"HKDF",!1,["deriveKey"]);return a.deriveKey({name:"HKDF",hash:"SHA-256",salt:new Uint8Array(0),info:Zd},E,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function d(x,E){const M=n(12),I=await a.encrypt({name:"AES-GCM",iv:M},x,new TextEncoder().encode(E));return`${xa(M)}:${xa(I)}`}async function p(x,E){const[M,I]=E.split(":"),q=Ia(M),j=Ia(I),_=await a.decrypt({name:"AES-GCM",iv:q},x,j);return new TextDecoder().decode(_)}async function v(x,E){var D,N;if(!x)throw new Error("No hay clave de cifrado que envolver.");const M=n(32),I=n(32),q=n(16),j=await t.create({publicKey:{challenge:I,rp:{name:Xd},user:{id:q,name:"financeapp-local",displayName:"FinanceApp en este dispositivo"},pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"required"},extensions:{prf:{eval:{first:M}}},timeout:6e4}});if(!j)throw new Error("No se ha podido crear la credencial biométrica.");const _=Dn(j);if(!((D=_.prf)!=null&&D.enabled))throw new Error("Este dispositivo o navegador no admite desbloqueo con huella (falta soporte de la extensión PRF).");let w=((N=_.prf.results)==null?void 0:N.first)??null;if(w||(w=await g(j.rawId,M)),!w)throw new Error("El sensor no ha devuelto material de cifrado.");const $=await u(w),P=await d($,x),A={credencialId:au(j.rawId),salt:xa(M),modo:E,creadaEn:s()},F=i();F.setItem(Io,JSON.stringify(A)),F.setItem(wo,P)}async function g(x,E){var I,q;const M=await t.get({publicKey:{challenge:n(32),allowCredentials:[{id:x,type:"public-key"}],userVerification:"required",extensions:{prf:{eval:{first:E}}},timeout:6e4}});return M?((q=(I=Dn(M).prf)==null?void 0:I.results)==null?void 0:q.first)??null:null}async function b(){const x=c();if(!x)throw new Error("No hay huella configurada en este dispositivo.");const E=o==null?void 0:o.getItem(wo);if(!E)throw new Error("No hay clave guardada. Vuelve a activar el desbloqueo con huella.");const M=await g(ou(x.credencialId).buffer,Ia(x.salt));if(!M)throw new Error("No se ha podido leer la huella. Inténtalo de nuevo o usa la clave.");const I=await u(M),q=await p(I,E);return f(),q}function y(){o==null||o.removeItem(Io),o==null||o.removeItem(wo),o==null||o.removeItem(Co)}function f(){o==null||o.setItem(Co,String(s()))}function h(){const x=o==null?void 0:o.getItem(_n);if(x==null)return eu;const E=Number(x);return Number.isFinite(E)&&E>0?E:0}function S(x){o==null||o.setItem(_n,String(Math.max(0,Math.floor(x)||0)))}function C(){if(!l())return!1;const x=h();if(x<=0)return!1;const E=o==null?void 0:o.getItem(Co),M=E?Number(E):NaN;return Number.isFinite(M)?s()-M<x*6e4:!1}return{disponible:r,registrada:l,leerCredencial:c,registrar:v,desbloquear:b,olvidar:y,marcarDesbloqueo:f,dentroDeGracia:C,graciaMinutos:h,configurarGracia:S}}function Tn(){if(typeof localStorage<"u"){const M=Dr();M.length>0&&console.info(`[FinanceApp] Recuperadas claves escritas fuera del espacio de nombres: ${M.join(", ")}`)}const e=Vr(),t=e.activo(),a=xt(t),o=Ts(localStorage,a),s=Nr({adapter:o}),n=Lr(),{applied:i}=s.load();i.length>0&&console.info(`[FinanceApp] Migraciones aplicadas: ${i.join(", ")} (esquema v${at})`),s.subscribe(M=>n.marcar(M));function r(){var I,q,j,_,w;const M=globalThis;(q=(I=M.FirebaseService)==null?void 0:I.isConnected)!=null&&q.call(I)&&((w=(_=(j=M.FirebaseService).uploadRegistroProyectos)==null?void 0:_.call(j))==null||w.catch($=>console.warn("[FinanceApp] No se ha podido subir la lista de proyectos:",$ instanceof Error?$.message:$)))}const c={listar:()=>e.listar(),activo:()=>e.listar().find(M=>M._id===t)??e.listar()[0],colecciones:ot.filter(M=>M!=="config"),crear:M=>{const I=e.crear(M);return r(),I},renombrar:(M,I)=>{e.renombrar(M,I),r()},duplicar:(M,I)=>{const q=e.duplicar(M,I);return r(),q},eliminar:M=>{e.eliminar(M),r()},cambiarA:M=>e.establecerActivo(M),fusionarRemotos:M=>e.fusionarRemotos(M),importarDesde:(M,I)=>{const q=Ur(localStorage,M,I),j=Yr(q),_=[];for(const w of I){const $=j[w];if(!Array.isArray($)||$.length===0)continue;const P=s.get(w);s.set(w,[...P,...$]),_.push(w)}return _.length>0&&n.marcar("importado-de-otro-proyecto"),{importadas:_}}},l=Kr(s);typeof window<"u"&&Ac(window);const u=su(),d=Kd({autoLogoutMinutos:()=>{var I,q;const M=(q=(I=globalThis.State)==null?void 0:I.get)==null?void 0:q.call(I,"config");return Number((M==null?void 0:M.autoLogoutMinutos)??s.get("config").autoLogoutMinutos??0)},graciaActiva:()=>u.dentroDeGracia()}),p=kd(s),v=Od(s),g=Ul(p),b=id(s),y=qc({isEnabled:M=>l.isEnabled(M)}),f=mc({flags:l,rutasExtra:()=>y.flagPorRuta()}),h=Zr({flags:l,onChange:()=>{var M,I;y.attachToShell(),f.apply(),(I=(M=globalThis.Router)==null?void 0:M.rerender)==null||I.call(M)}}),S=rc({proyectos:c}),C=()=>{var I,q,j,_,w,$;const M=globalThis;if((q=(I=M.State)==null?void 0:I.load)==null||q.call(I),((_=(j=M.Router)==null?void 0:j.current)==null?void 0:_.call(j))==="dashboard")try{($=(w=M.DashboardModule)==null?void 0:w.render)==null||$.call(w)}catch(P){console.error("[FinanceApp] No se ha podido repintar el cuadro de mando tras el cambio:",P)}};function x(){const I=globalThis.FinanceMath;if(!I){console.error("[informe] FinanceMath no está cargado");return}const q=se(),j=s.get("config"),_=s.get("accounts").filter(R=>R.activo),w=s.get("expenses"),$=s.get("loans"),P=s.get("nominas"),A=j.contarImprevistos!==!1;let F=null;const D=(R,G=!1)=>(V,J,X=q)=>I.generarExtracto($,w,s.get("accounts"),{...j,dashboardStart:V,dashboardEnd:J,fechaReferencia:X,corregirConSaldoReal:G,...R?{reservaImprevistos:R}:{}},null,P,s.get("inflacion")),N=D(null),k={generarExtracto:N,gastos:w,prestamos:$,movimientos:s.get("transacciones"),hoy:q};let z=null;try{const R=q.slice(0,7),G=N(`${R}-01`,Je(R));z=Na(k,G).estimacion,A&&(F=ps(k,G))}catch(R){console.error("[informe] Sin estimación de imprevistos:",R)}const L=D(F),O=c.activo().nombre;Ji({hoy:q,proyecto:O,construir:(R,G)=>rr(Zi({desde:R,hasta:G,hoy:q,proyecto:O,cuentas:_,gastos:w,prestamos:$,generarExtracto:L,saldoEnFecha:(V,J)=>I.saldoEnFecha(V,J),ultimoSaldoConocido:(V,J)=>I.fechaUltimoSaldoConocido([V],J)??"",imprevistos:z,contarImprevistos:A,cuadroDeMando:(()=>{var V;try{const J=D(F,j.corregirConSaldoReal===!0)(R,G,q);if(J.length===0)return null;const X=Number(((V=J[J.length-1])==null?void 0:V.saldoAcum)??NaN);return Number.isFinite(X)?{saldoFinal:X}:null}catch{return null}})()}))})}const E=pc({store:s,onDatosCambiados:C});return y.register(Oc({store:s,onDatosCambiados:C})),y.register(Qc({store:s,onDatosCambiados:C})),y.register(wl({store:s,onDatosCambiados:C})),y.register(Ld({store:s,ledger:p,tags:v,precision:g,adjuster:b,onDatosCambiados:C})),y.register(_c({store:s,onDatosCambiados:C})),{version:at,core:Gn,engine:{generarExtracto:Wo,recomputarSaldoAcum:Yn,saldoHoy:Wn,sumarPorTags:Ko,providers:{proyectarGastos:jt,proyectarPrestamos:Da,proyectarTransferencias:ko,proyectarNominas:Ta,proyectarInteresesCuentas:Bo,proyectarAportaciones:Oo,proyectarRetencionesFiscales:Ho,proyectarInflacionGastos:Go,proyectarPerdidaAhorro:Vo},analysis:Xn,margins:ni,avisos:li,dashboard:wi,mes:Pi,precisionSaldo:Ri},store:s,flags:l,featureRegistry:{all:et,porGrupo:Os},ui:{tarjetaMes:Hi,abrirHistoricoMeses:Wi,abrirCrearInforme:()=>x(),openFeatures:h.open,openProyectos:S.open,openPersonas:E.open,applyGating:f.apply,watchGating:()=>f.observar(),instalarDeshacer:()=>gc({store:s,rerender:()=>{var I,q,j,_;const M=globalThis;(q=(I=M.State)==null?void 0:I.load)==null||q.call(I),(_=(j=M.Router)==null?void 0:j.rerender)==null||_.call(j)}}),avisoGuardado:null,instalarTours:()=>xc({tours:Ic,formularios:wc,formularioGenerico:Cc}).detener,instalarBuscador:()=>yc({estado:()=>({accounts:s.get("accounts"),expenses:s.get("expenses"),loans:s.get("loans"),nominas:s.get("nominas"),transacciones:s.get("transacciones")}),rutasDisponibles:()=>y.routes(),navegar:M=>{var I,q;return(q=(I=globalThis.Router)==null?void 0:I.navigate)==null?void 0:q.call(I,M)}})},app:y,session:Object.assign(d,{vigilar:M=>Jd({sesion:d,onCaducada:M}),opciones:Qd}),biometria:u,cambios:n,datos:{colecciones:ot,snapshot:()=>({...zs(o),[js]:at}),aplicar:(M,{sellar:I=!0}={})=>{const q=I?(_,w)=>o.set(_,w):(_,w)=>{const $=globalThis.StorageAdapter;$!=null&&$.setRestaurando?$.setRestaurando(_,w):o.set(_,w)},j=kr(q,M);for(const _ of Fs)M[_]!==void 0&&M[_]!==null&&q(`${Fe}${_}`,M[_]);return j.length>0&&q(Bt,Hr(M,at)),s.load(),n.marcar("copia-restaurada"),j},faltantes:M=>Or(M),esVacioOPorDefecto:()=>Br(zs(o)),recargar:()=>{s.load(),n.marcar("recarga-externa")}},proyectos:c,accounting:{ledger:p,tags:v,precision:g,adjuster:b,sugerirAjuste:go,medirVariabilidad:Gd,bandaDeConfianza:Vd,bandaAcumulada:Pn,describirBanda:Ud}}}function nu(){try{const e=Tn();return window.FinanceApp=e,e}catch(e){const t=e;return window.FinanceAppError={mensaje:(t==null?void 0:t.message)??String(e),stack:t==null?void 0:t.stack},console.error("[FinanceApp] El paquete nuevo no pudo arrancar:",e),null}}const be=typeof window<"u"?nu():null;if(be){let e=!1;const t=()=>{var s,n,i;if(be.app.attachToShell(),be.ui.applyGating(),!e){e=!0,be.ui.watchGating(),be.ui.instalarDeshacer(),be.ui.instalarBuscador(),be.ui.instalarTours();const r=globalThis,c=()=>{var p,v,g,b;return(v=(p=r.FirebaseService)==null?void 0:p.isConnected)!=null&&v.call(p)?r.FirebaseService:(b=(g=r.DropboxService)==null?void 0:g.isConnected)!=null&&b.call(g)?r.DropboxService:null};be.ui.avisoGuardado=Pc({cambios:be.cambios,hayDestino:()=>c()!==null,guardar:async()=>{const p=c();if(!(p!=null&&p.uploadBackup))throw new Error("No hay ningún destino de copia conectado.");const v=globalThis.AuthModule;v!=null&&v.guardarEnNube?await v.guardarEnNube():await p.uploadBackup()}});const l=document.getElementById("sidebar-proyecto-activo"),u=document.getElementById("sidebar-proyecto-activo-nombre");l&&u&&(u.textContent=be.proyectos.activo().nombre,l.classList.remove("hidden"),l.addEventListener("click",()=>be.ui.openProyectos())),(s=document.getElementById("btn-proyectos"))==null||s.addEventListener("click",()=>be.ui.openProyectos());const d=be.store.get("config").archivoMigracion011;if(d&&!d.avisado&&d.desactivados+d.amortizaciones.length>0){const p=d.desactivados+d.amortizaciones.length,v=globalThis.UI;setTimeout(()=>{var g;return(g=v==null?void 0:v.toast)==null?void 0:g.call(v,`Se han desactivado ${p} elemento${p===1?"":"s"} que venía${p===1?"":"n"} de un supuesto. Búscalos con la etiqueta «supuesto-archivado».`,"warn")},1500),be.store.patchConfig({archivoMigracion011:{...d,avisado:!0}})}(n=document.getElementById("btn-personas"))==null||n.addEventListener("click",()=>be.ui.openPersonas()),(i=document.getElementById("btn-informe"))==null||i.addEventListener("click",()=>be.ui.abrirCrearInforme())}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t(),document.addEventListener("click",s=>{const n=s.target;n!=null&&n.closest(".nav-btn[data-view]")&&setTimeout(t,0)}),window.addEventListener(Ds,()=>{if(document.getElementById("aviso-sin-espacio"))return;const s=document.querySelector(".view-container");if(!(s!=null&&s.parentElement))return;const n=document.createElement("div");n.id="aviso-sin-espacio",n.setAttribute("role","alert"),n.className="card",n.style.cssText="border:1px solid var(--red);background:rgba(255,77,109,0.09);padding:10px 16px;margin:10px 20px 0;font-size:13px;display:flex;gap:12px;align-items:center;flex-wrap:wrap";const i=document.createElement("span");i.style.flex="1",i.textContent="No se ha podido guardar: el almacenamiento de este navegador está lleno o bloqueado. Los últimos cambios pueden perderse al recargar. Exporta una copia ahora.";const r=document.createElement("button");r.className="btn-primary btn-sm",r.textContent="Exportar copia",r.addEventListener("click",()=>{var c,l;return(l=(c=globalThis.DataIO)==null?void 0:c.exportJSON)==null?void 0:l.call(c)}),n.append(i,r),s.parentElement.insertBefore(n,s)});let a=null;const o=`${xt(be.proyectos.activo()._id)}${Fe}`;window.addEventListener("storage",s=>{!s.key||!s.key.startsWith(o)||s.key.endsWith("_modificadoEn")||s.key.endsWith("_schemaVersion")||(a&&clearTimeout(a),a=setTimeout(()=>{var i,r,c;a=null,be.store.load(),((i=document.getElementById("modal-overlay"))==null?void 0:i.classList.contains("hidden"))===!1||(c=(r=globalThis.Router)==null?void 0:r.rerender)==null||c.call(r)},150))})}return Ca.bootstrap=Tn,Object.defineProperty(Ca,Symbol.toStringTag,{value:"Module"}),Ca}({});
//# sourceMappingURL=financeapp-core.js.map
