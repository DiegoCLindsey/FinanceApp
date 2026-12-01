var FinanceAppBundle=function(ba){"use strict";function st(t){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${o}`}function J(t){const[e,a,o]=t.split("-").map(Number);return new Date(e,a-1,o)}function ot(){return st(new Date)}function ha(t,e){return new Date(t,e+1,0).getDate()}function yo(t,e,a){return st(new Date(t,e,Math.min(a,ha(t,e))))}function Ue(t,e,a){if(!a)return null;if(a.startsWith("dia:")){const o=a.slice(4);if(o==="ultimo")return st(new Date(t,e+1,0));const s=parseInt(o);if(!isNaN(s))return yo(t,e,s)}if(a.startsWith("nthweekday:")){const o=a.split(":"),s=parseInt(o[1]),n=parseInt(o[2]);if(s===-1){const r=new Date(t,e+1,0);for(;r.getDay()!==n;)r.setDate(r.getDate()-1);return st(r)}const i=new Date(t,e,1);for(;i.getDay()!==n;)i.setDate(i.getDate()+1);return i.setDate(i.getDate()+(s-1)*7),i.getMonth()!==e&&i.setDate(i.getDate()-7),st(i)}return null}function $o(t,e){if(!e)return t;const a=J(t);return Ue(a.getFullYear(),a.getMonth(),e)??t}const An=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],Pn={"-1":"último",1:"1º",2:"2º",3:"3º",4:"4º",5:"5º"};function ya(t){if(!t)return"";if(t.startsWith("dia:")){const e=t.slice(4);return e==="ultimo"?"Último día del mes":`Día ${e} del mes`}if(t.startsWith("nthweekday:")){const e=t.split(":"),a=e[1],o=parseInt(e[2]);return`${Pn[a]||a+"º"} ${An[o]} del mes`}return t}function Ee(t,e){const a=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()),o=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((o-a)/864e5)}function Ae(t){const e=J(t),a=e.getDay()===0?0:7-e.getDay();return e.setDate(e.getDate()+a),st(e)}function Lt(t,e){const a=J(t);return a.setDate(a.getDate()+e),st(a)}function ie(t,e,a){const o=Math.max(1,a),s=t.getFullYear(),n=t.getMonth(),i=(e.getFullYear()-s)*12+(e.getMonth()-n);if(i<=0)return{year:s,month:n};const r=n+Math.floor(i/o)*o;return{year:s+Math.floor(r/12),month:r%12}}function Ye(t,e,a,o){return!(t&&t>o||e&&e<a)}function xo(t,e){const a=Math.max(1,Math.round(e??1));return t==="extraordinario"?"una vez":t==="diaria"?a===1?"cada día":a===7?"cada semana":a===14?"cada 2 semanas":`cada ${a} días`:a===1?"cada mes":a===3?"cada trimestre":a===6?"cada semestre":a===12?"cada año":`cada ${a} meses`}function Ct(t){return Math.sign(t)*Math.round(Math.abs(t)*100)}function nt(t){return t/100}function Z(t){return nt(Ct(t))}function _(t){return new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(t||0)}function Io(t){return(t||0).toFixed(2)+"%"}function Qt(t,e,a){const o=e/100/12;return o===0?t/a:t*o*Math.pow(1+o,a)/(Math.pow(1+o,a)-1)}function wo(t,e,a,o=0){const s=Qt(t,e,a),n=t*(1-o/100);let i=e/100/12;for(let r=0;r<200;r++){const l=s*(1-Math.pow(1+i,-a))/i-n,u=s*(a*Math.pow(1+i,-(a+1))/i-(1-Math.pow(1+i,-a))/(i*i)),d=i-l/u;if(Math.abs(d-i)<1e-10){i=d;break}i=d}return(Math.pow(1+i,12)-1)*100}function So(t,e,a,o,s=0,n=[],i={}){const r=[];let c=t;const l=J(o),u=e/100/12;let d=a,p=Qt(c,e,d);const v=[...n].sort((b,y)=>b.fecha.localeCompare(y.fecha));let g=0;for(let b=1;b<=a*2&&c>.01;b++){const y=new Date(l);l.setMonth(l.getMonth()+1);const f=$o(st(y),i.diaPago||"");for(;g<v.length&&v[g].fecha<=f;){const S=v[g],x=S.cantidad*(s/100);if(c-=S.cantidad,c=Math.max(0,c),S.tipo==="plazo"?d=Math.ceil(-Math.log(1-c*u/p)/Math.log(1+u)):(d=a-b+1,p=Qt(c,e,d)),r.push({mes:"AMORT",fecha:S.fecha,cuota:0,interes:0,amortizacion:S.cantidad,comisionAmort:x,capitalPendiente:c,esAmortizacion:!0,simulacion:S.simulacion||!1}),g++,c<.01)break}if(c<.01)break;const h=c*u,C=Math.min(p-h,c);if(c-=C,c<.01&&(c=0),r.push({mes:b,fecha:f,cuota:p,interes:h,amortizacion:C,comisionAmort:0,capitalPendiente:c,esAmortizacion:!1,simulacion:!1}),d--,d<=0||c<.01)break}return r}const Co=new Map;function vt(t){var y;const e=t.amortizaciones||[],a=`${t.capital}|${t.tin}|${t.meses}|${t.fechaInicio}|${t.comisionAmort||0}|${t.comisionApertura||0}|${t.diaPago||""}|${e.slice().sort((f,h)=>`${f.fecha}|${f.cantidad}|${f.tipo||""}`.localeCompare(`${h.fecha}|${h.cantidad}|${h.tipo||""}`)).map(f=>`${f.fecha}:${f.cantidad}:${f.tipo||""}`).join(";")}`,o=Co.get(a);if(o)return o;const{capital:s,tin:n,meses:i,fechaInicio:r,comisionAmort:c,comisionApertura:l}=t,u=So(s,n,i,r,c||0,e,t),d=u.reduce((f,h)=>f+h.interes,0),p=u.reduce((f,h)=>f+h.comisionAmort,0),v=s*((l||0)/100),g=u.filter(f=>!f.esAmortizacion),b={cuota:Qt(s,n,i),totalIntereses:d,tae:wo(s,n,i,l||0),costoTotal:d+p+v,comAp:v,totalComAm:p,fechaFin:((y=g.slice(-1)[0])==null?void 0:y.fecha)||"",mesesReales:g.length,tabla:u};return Co.set(a,b),b}function Mo(t){const e=vt(t),a=vt({...t,amortizaciones:[]}),o=a.totalIntereses-e.totalIntereses,s=a.mesesReales-e.mesesReales,n=e.totalComAm;return{...e,sinAmort:a,ahorroIntereses:o,ahorroTiempo:s,costeTotalAmort:n,ahorroNeto:o-n,totalPagado:t.capital+e.totalIntereses+e.comAp+e.totalComAm}}function Ot(t,e,a){if(!t||t.length===0)return 1;const o=J(e),s=J(a);if(s<=o)return 1;const n=[...t].sort((c,l)=>c.year-l.year);let i=1,r=new Date(o);for(;r<s;){const c=r.getFullYear(),l=n.filter(b=>b.year<=c),u=l.length>0?l[l.length-1]:n[0],d=(u?u.tasa:0)/100,p=new Date(c+1,0,1),v=p<s?p:s,g=Ee(r,v);i*=Math.pow(1+d,g/365.25),r=v}return i}function Eo(t,e,a,o=0){const s=J(e),n=J(a);if(n<=s)return o;const i=Ee(s,n),r=t?[...t].sort((u,d)=>u.year-d.year):[];let c=0,l=new Date(s);for(;l<n;){const u=l.getFullYear(),d=new Date(u+1,0,1),p=d<n?d:n,v=Ee(l,p),g=r.filter(f=>f.year<=u),b=g.length>0?g[g.length-1]:null,y=b!==null?b.tasa:o;c+=y*v,l=p}return i>0?c/i:o}function Ao(t,e){return((1+t/100)/(1+e/100)-1)*100}function _n(t,e,a,o){const s=Ot(e,a,o);return s>0?t/s:t}function Fn(t,e){const a=e.saludUmbralAhorroVerde??20,o=e.saludUmbralAhorroAmarillo??10,s=e.saludUmbralDTIVerde??30,n=e.saludUmbralDTIAmarillo??40,i=e.saludRegla||[50,30,20],r=e.saludExcluirHipoteca||!1,{ingresos:c=0,cuotas:l=0,cuotasHipoteca:u=0,gastosBasicos:d=0,gastosOtros:p=0,amortizaciones:v=0}=t,g=c-l-v-d-p,b=g,y=c>0?b/c*100:null,f=r?l-u:l,h=c>0?f/c*100:null,C=c>0?l/c*100:null,S=c>0?(d+l+v)/c*100:null,x=c>0?p/c*100:null,E=(I,A,q)=>I===null?"neutral":I>=A?"verde":I>=q?"amarillo":"rojo",M=(I,A,q)=>I===null?"neutral":I<=A?"verde":I<=q?"amarillo":"rojo";return{ingresos:c,cuotas:l,cuotasHipoteca:u,gastosBasicos:d,gastosOtros:p,amortizaciones:v,ahorroBruto:g,ahorroReal:b,tasaAhorro:y,dti:h,dtiTotal:C,excluyeHipoteca:r,pctNecesidades:S,pctDeseos:x,semAhorro:E(y,a,o),semDTI:M(h,s,n),semNecesidades:M(S,i[0],i[0]+15),semDeseos:M(x,i[1],i[1]+10),semAhorroRegla:E(y,i[2],i[2]*.5),umbralAhorroVerde:a,umbralAhorroAmarillo:o,umbralDTIVerde:s,umbralDTIAmarillo:n,regla:i}}function Mt(t){return(t==null?void 0:t.modeloFondo)||(t!=null&&t.esFondoPension?"pension":"cuenta")}function Bt(t){const e=[...t.historicoSaldos||[]].sort((a,o)=>o.fecha.localeCompare(a.fecha));return e.length>0?e[0].saldo:t.saldoInicial||0}function Pe(t,e){const a=$a(t,e);return a?a.saldo:e>=(t.fechaInicialSaldo||"")&&t.saldoInicial||0}function $a(t,e){const a=t.fechaInicialSaldo||"";if(!a||e>=a){const o=[];return a&&o.push({fecha:a,saldo:t.saldoInicial||0,prioridad:-1}),(t.historicoSaldos||[]).forEach((s,n)=>{s.fecha>=a&&o.push({...s,prioridad:n})}),o.sort((s,n)=>n.fecha.localeCompare(s.fecha)||n.prioridad-s.prioridad),o.find(s=>s.fecha<=e)??null}else return[...t.historicoSaldos||[]].sort((s,n)=>n.fecha.localeCompare(s.fecha)).find(s=>s.fecha<=e)??null}function Po(t,e){let a="";for(const o of t){const s=$a(o,e);s&&s.fecha>a&&(a=s.fecha)}return a}function Dn(t){const e=a=>!a.simulacion;return{loans:t.loans.filter(e).map(a=>({...a,amortizaciones:(a.amortizaciones||[]).filter(e)})),expenses:t.expenses.filter(e),nominas:t.nominas.filter(e),accounts:t.accounts.filter(e)}}function Tn(t){const e=a=>!!a.simulacion;return t.loans.some(a=>e(a)||(a.amortizaciones||[]).some(e))||t.expenses.some(e)||t.nominas.some(e)||t.accounts.some(e)}function We(t){var e,a;return((e=t.find(o=>o.esPorDefecto))==null?void 0:e._id)??((a=t[0])==null?void 0:a._id)??"default"}function zn(t,e){if(e<=0)return[];const a=t<0?-1:1,o=Math.abs(t),s=Math.floor(o/e),n=o-s*e;return Array.from({length:e},(i,r)=>a*(s+(r<n?1:0)))}function qn(t,e,a,o){if(a===0)return{ids:t,cts:e};const s=t.indexOf(o);if(s>=0){const n=[...e];return n[s]+=a,{ids:t,cts:n}}return{ids:[...t,o],cts:[...e,a]}}function re(t,e,a){const o=Ct(t);if(!e||e.participantes.length===0)return[{personaId:a,importe:nt(o)}];const s=e.participantes.map(d=>d.personaId);if(e.modo==="partesIguales"){const d=zn(o,s.length);return s.map((p,v)=>({personaId:p,importe:nt(d[v])}))}const n=e.participantes.map(d=>{const p=Math.max(0,d.valor??0);return e.modo==="porcentaje"?Math.round(o*p/100):Ct(p)}),i=n.reduce((d,p)=>d+p,0);if(Math.abs(i)>Math.abs(o)&&i!==0){const d=o/i,p=n.map(g=>Math.round(g*d)),v=p.reduce((g,b)=>g+b,0);return p.length>0&&(p[0]+=o-v),s.map((g,b)=>({personaId:g,importe:nt(p[b])}))}const c=o-i,{ids:l,cts:u}=qn(s,n,c,a);return l.map((d,p)=>({personaId:d,importe:nt(u[p])}))}function xa(t,e){return t.find(a=>a._id===e||e.startsWith(`${a._id}_`))}function jn(t,e,a){const o=We(a),s=new Map,n=i=>{let r=s.get(i);return r||(r={personaId:i,pago:0,consumo:0,ingresos:0},s.set(i,r)),r};for(const i of a)n(i._id);for(const i of t){const r=Math.abs(i.cuantia);if(r!==0){if(i.sourceType==="expense"&&i.tipo==="gasto"){const c=xa(e.expenses,i.sourceId);for(const l of re(r,c==null?void 0:c.repartoPago,o))n(l.personaId).pago+=l.importe;for(const l of re(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).consumo+=l.importe}else if(i.sourceType==="loan"){const c=xa(e.loans,i.sourceId);for(const l of re(r,c==null?void 0:c.repartoPago,o))n(l.personaId).pago+=l.importe;for(const l of re(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).consumo+=l.importe}else if(i.sourceType==="nomina"&&i.tipo==="ingreso"){const c=xa(e.nominas,i.sourceId);for(const l of re(r,c==null?void 0:c.repartoConsumo,o))n(l.personaId).ingresos+=l.importe}}}return[...s.values()]}function Ia(t,e,a){const o=s=>!s||s.participantes.length===0?[a]:s.participantes.map(n=>n.personaId);return new Set([...o(t),...o(e)])}const Ht=[[0,19],[12450,24],[20200,30],[35200,37],[6e4,45],[3e5,47]];function Pt(t,e){const a=[...e].sort((n,i)=>n[0]-i[0]);let o=0,s=t;for(let n=a.length-1;n>=0;n--){const[i,r]=a[n];s<=i||(o+=(s-i)*(r/100),s=i)}return o}function _o(t,e){const a=Math.max(0,t-(e||0)),o=t*.0635,s=Math.min(2e3,a),n=Math.max(0,a-o-s),i=n<=15876?7302:n<=21622?Math.max(0,7302-1.75*(n-15876)):0;return{baseIRPF:a,cotizSS:o,gastosArt19:s,RNT:n,reducArt20:i,baseImponible:Math.max(0,n-i)}}function Gt(t,e){return _o(t,e).baseImponible}function Fo(t,e){return Pt(t,e)/12}const _e=[[0,19],[6e3,21],[5e4,23],[2e5,27],[3e5,28]];function wa(t,e){if(!t||t<=0)return 0;const a=e||_e;let o=0,s=t;for(let n=0;n<a.length;n++){const[i,r]=a[n],c=n<a.length-1?a[n+1][0]:1/0,l=Math.min(s,c-i);if(!(l<=0)&&(o+=l*(r/100),s-=l,s<=0))break}return o}function Ke(t,e){if(Mt(t)!=="inversion")return null;const a=Bt(t),o=(t.aportaciones||[]).reduce((i,r)=>i+r.cantidad,0)||t.saldoInicial||0,s=Math.max(0,a-o),n=wa(s,e);return{saldo:a,costBase:o,plusvalia:s,impuesto:n,neto:a-n}}function Sa(t,e=new Date){var p;if(Mt(t)!=="pension")return null;const a=t.bloqueoMeses||120,o=Bt(t),s=st(new Date(e.getFullYear(),e.getMonth()-a,e.getDate())),n=[...t.aportaciones||[]].sort((v,g)=>v.fecha.localeCompare(g.fecha));let i=0;const r=n.reduce((v,g)=>v+g.cantidad,0);for(const v of n)v.fecha<=s&&(i+=v.cantidad);const c=Math.max(0,o-r),l=r>0?i/r:0,u=Math.min(o,i+c*l),d=Math.max(0,o-u);return{saldo:o,disponible:u,bloqueado:d,costBase:r,beneficio:c,numAportaciones:n.length,proxDesbloqueo:((p=n.find(v=>v.fecha>s))==null?void 0:p.fecha)||null}}function Do(t,e,a){const o=a!==void 0?a:t.impuestoRetirada;if(Mt(t)!=="pension"||!o)return 0;const s=Bt(t);if(s<=0)return 0;const n=(t.aportaciones||[]).reduce((l,u)=>l+u.cantidad,0),i=Math.max(0,s-n);if(i<=0)return 0;const r=i/s;return+(e*r*o/100).toFixed(2)}function Ca(t,e,a){var c;const o=t.grupoNomina;if(!o)return t.impuestoRetirada||0;const n=(e||[]).filter(l=>(l.grupoNomina||"")===o&&l.activo!==!1).reduce((l,u)=>l+(u.bruto||0)*(u.nPagas||12),0),i=[...a||[]].sort((l,u)=>l[0]-u[0]);let r=((c=i[0])==null?void 0:c[1])||19;for(const[l,u]of i)if(n>=l)r=u;else break;return r}const Nn=Object.freeze(Object.defineProperty({__proto__:null,TRAMOS_AHORRO_DEFAULT:_e,TRAMOS_IRPF_DEFAULT:Ht,agregarPorPersona:jn,ajustarFechaPago:$o,ajustarPrecioReal:_n,arranqueMensual:ie,calcBaseImponibleTrabajo:Gt,calcFactorInflacion:Ot,calcFondoInversion:Ke,calcFondosPension:Sa,calcGananciasCapital:wa,calcIRPF:Pt,calcImpuestoPension:Do,calcInflacionMediaAnual:Eo,calcSaludFinanciera:Fn,calcTAE:wo,calcTipoMarginalPension:Ca,calcTipoRealFisher:Ao,calcularReparto:re,clampedDate:yo,cuotaMensual:Qt,desgloseBaseTrabajo:_o,diasEntre:Ee,entradaSaldo:$a,etiquetaPeriodicidad:xo,fechaUltimoSaldoConocido:Po,finDeSemana:Ae,formatEUR:_,formatLocalDate:st,formatPct:Io,fromCents:nt,haySimulaciones:Tn,idPersonaPorDefecto:We,labelDiaPago:ya,lastDayOfMonth:ha,modeloFondoDe:Mt,parseLocalDate:J,personasImplicadas:Ia,resolverDiaEfectivo:Ue,resumenPrestamo:vt,resumenPrestamoConAhorro:Mo,retencionMensual:Fo,roundMoney:Z,saldoEnFecha:Pe,saldoRealCuenta:Bt,sinSimulaciones:Dn,sumarDias:Lt,tablaAmortizacion:So,toCents:Ct,todayISO:ot,vigenteEnRango:Ye},Symbol.toStringTag,{value:"Module"}));function Fe(t,e,a=null){const o=[],s=J(e.start),n=J(e.end);for(const i of t){if(!i.activo||a&&a.length>0&&!a.includes(i.cuenta||"default"))continue;const r=J(i.fechaInicio||e.start),c=i.fechaFin?J(i.fechaFin):n,l=i.cuantia,u=d=>o.push({fecha:d,concepto:i.concepto,cuantia:l,tipo:i.tipo,tags:i.tags||[],cuenta:i.cuenta||"default",sourceId:i._id,sourceType:"expense"});if(i.tipoFrecuencia==="extraordinario")r>=s&&r<=n&&r<=c&&u(i.fechaInicio);else if(i.tipoFrecuencia==="mensual"){const d=Math.max(1,i.frecuencia||1);let{year:p,month:v}=ie(r,s,d);const g=Math.ceil(240/d)+2;for(let b=0;b<g;b++){const y=Ue(p,v,i.diaPago||"")||(()=>{const h=r.getDate(),C=new Date(p,v+1,0).getDate();return st(new Date(p,v,Math.min(h,C)))})(),f=J(y);if(f>n||f>c)break;f>=s&&f>=r&&u(y),v+=d,v>=12&&(p+=Math.floor(v/12),v=v%12)}}else if(i.tipoFrecuencia==="diaria"){const d=Math.max(1,i.frecuencia||1)*864e5;let p=new Date(Math.max(r.getTime(),s.getTime()));if(r<s){const v=Math.ceil((s.getTime()-r.getTime())/d);p=new Date(r.getTime()+v*d)}for(;p<=n&&p<=c;)u(st(p)),p=new Date(p.getTime()+d)}}return o}function Ma(t,e,a=null){const o=[];for(const s of t){if(!s.activo||a&&a.length>0&&!a.includes(s.cuenta||"default"))continue;const{tabla:n}=vt(s);for(const i of n)i.fecha>=e.start&&i.fecha<=e.end&&(i.esAmortizacion?o.push({fecha:i.fecha,concepto:`Amort. ${s.nombre}`,cuantia:-(i.amortizacion+i.comisionAmort),tipo:"gasto",tags:["amortizacion",...s.tags||[]],cuenta:s.cuenta||"default",sourceId:s._id,sourceType:"loan-amort",simulacion:i.simulacion||!1}):o.push({fecha:i.fecha,concepto:`Cuota ${s.nombre}`,cuantia:-i.cuota,tipo:"gasto",tags:["prestamo",...s.tags||[]],cuenta:s.cuenta||"default",sourceId:s._id,sourceType:"loan",simulacion:s.simulacion||!1}))}return o}function To(t,e,a=null,o={accounts:[]}){const s=[],n=J(e.start),i=J(e.end),r=o.accounts||[],c=o.nominas||[],l=o.resolverTramosIRPF||(()=>Ht),u=o.resolverTramosGanancias||(()=>_e),d=p=>{var v;return((v=r.find(g=>g._id===p))==null?void 0:v.nombre)??p};for(const p of t){if(!p.activo||p.tipo!=="transferencia"||a&&a.length>0&&!(a.includes(p.cuenta||"default")||a.includes(p.cuentaDestino||"default")))continue;const v=J(p.fechaInicio||e.start),g=p.fechaFin?J(p.fechaFin):i,b=y=>{const f=r.find(P=>P._id===(p.cuenta||"default")),h=r.find(P=>P._id===(p.cuentaDestino||"default")),C=Mt(f),S=Mt(h),x=C==="inversion"&&S==="inversion"||C==="pension"&&S==="pension",E=["transferencia",...x?["traspaso"]:[],...p.tags||[]],M=x?"traspaso-out":"transfer-out",I=x?"traspaso-in":"transfer-in",A=!a||a.length===0||a.includes(p.cuenta||"default"),q=!a||a.length===0||a.includes(p.cuentaDestino||"default");if(A&&s.push({fecha:y,concepto:`Transf. → ${d(p.cuentaDestino||"default")}: ${p.concepto}`,cuantia:p.cuantia,tipo:"gasto",tags:E,cuenta:p.cuenta||"default",sourceId:p._id,sourceType:M}),q&&s.push({fecha:y,concepto:`Transf. ← ${d(p.cuenta||"default")}: ${p.concepto}`,cuantia:p.cuantia,tipo:"ingreso",tags:E,cuenta:p.cuentaDestino||"default",sourceId:p._id,sourceType:I}),A&&!x&&f){if(C==="inversion"){const P=parseInt(y.slice(0,4)),w=Ke(f,u(P));if(w&&w.saldo>0&&w.plusvalia>0){const $=Math.min(1,p.cuantia/w.saldo),F=w.plusvalia*$*.19;F>.01&&s.push({fecha:y,concepto:`Retención IRPF reembolso ${f.nombre} (19% s/plusvalía)`,cuantia:F,tipo:"gasto",tags:["impuesto","capital-mobiliario","retencion"],cuenta:p.cuenta||"default",sourceId:p._id,sourceType:"investment-tax"})}}else if(C==="pension"){const P=l(parseInt(y.slice(0,4))),w=Ca(f,c,P),$=Do(f,p.cuantia,w||void 0);if($>0){const j=f.grupoNomina?`IRPF rescate ${f.nombre} (tipo marginal grupo "${f.grupoNomina}": ${w}%)`:`Retención rescate ${f.nombre} (${f.impuestoRetirada}% s/beneficio)`;s.push({fecha:y,concepto:j,cuantia:$,tipo:"gasto",tags:["impuesto","rendimientos-trabajo","pension"],cuenta:p.cuenta||"default",sourceId:p._id,sourceType:"pension-tax"})}}}};if(p.tipoFrecuencia==="extraordinario")v>=n&&v<=i&&v<=g&&b(p.fechaInicio);else if(p.tipoFrecuencia==="mensual"){const y=Math.max(1,p.frecuencia||1);let{year:f,month:h}=ie(v,n,y);const C=Math.ceil(240/y)+2;for(let S=0;S<C;S++){const x=Ue(f,h,p.diaPago||"")||(()=>{const M=v.getDate(),I=new Date(f,h+1,0).getDate();return st(new Date(f,h,Math.min(M,I)))})(),E=J(x);if(E>i||E>g)break;E>=n&&E>=v&&b(x),h+=y,h>=12&&(f+=Math.floor(h/12),h=h%12)}}else if(p.tipoFrecuencia==="diaria"){const y=Math.max(1,p.frecuencia||1)*864e5;let f=new Date(Math.max(v.getTime(),n.getTime()));if(v<n){const h=Math.ceil((n.getTime()-v.getTime())/y);f=new Date(v.getTime()+h*y)}for(;f<=i&&f<=g;)b(st(f)),f=new Date(f.getTime()+y)}}return s}function zo(t,e,a=null){const o=[],s=J(e.start),n=J(e.end);for(const i of t){const r=Mt(i);if(r==="cuenta"||!i.activo)continue;const c=i.planAportaciones||[];for(const l of c){if(!l.importe||l.importe<=0)continue;const u=J(l.fechaInicio||e.start),d=l.fechaFin?J(l.fechaFin):n,p=l.cuentaOrigen||"default",v=!a||!a.length||a.includes(p),g=!a||!a.length||a.includes(i._id),b=r==="pension"?"pension":"capital-mobiliario",y=x=>{v&&o.push({fecha:x,concepto:`Aportación → ${i.nombre}`,cuantia:l.importe,tipo:"gasto",tags:["aportacion","transferencia",b],cuenta:p,sourceId:l._id,sourceType:"aportacion-out"}),g&&o.push({fecha:x,concepto:`Aportación ${i.nombre} (${l.periodicidad||"mensual"})`,cuantia:l.importe,tipo:"ingreso",tags:["aportacion","transferencia",b],cuenta:i._id,sourceId:l._id,sourceType:"aportacion-in"})},f={mensual:1,trimestral:3,semestral:6,anual:12}[l.periodicidad||"mensual"]||1;let{year:h,month:C}=ie(u,s,f);const S=Math.ceil(240/f)+2;for(let x=0;x<S;x++){const E=new Date(h,C+1,0).getDate(),M=st(new Date(h,C,Math.min(u.getDate(),E))),I=J(M);if(I>n||I>d)break;I>=s&&I>=u&&y(M),C+=f,C>=12&&(h+=Math.floor(C/12),C=C%12)}}}return o}function qo(t,e,a=null,o=[]){const s=[];for(const n of t){if(!n.activo||!n.interes||n.interes<=0||a&&a.length>0&&!a.includes(n._id))continue;const i=J(e.start),r=J(e.end),c=n.periodoCobro||"mensual",l=c==="mensual",u=l?null:{diario:864e5,semanal:7*864e5}[c]||864e5,d=l?1/12:u/(365.25*864e5);let p=Pe(n,e.start);const v=o.filter(y=>y.cuenta===n._id).map(y=>({fecha:y.fecha,delta:y.tipo==="ingreso"?Math.abs(y.cuantia):-Math.abs(y.cuantia)})).sort((y,f)=>y.fecha.localeCompare(f.fecha));let g=0,b=new Date(i);for(;b<=r;){const y=l?new Date(b.getFullYear(),b.getMonth()+1,b.getDate()):new Date(b.getTime()+u),f=new Date(Math.min(y.getTime(),r.getTime()+1)),h=st(f);let C=0;for(;g<v.length&&v[g].fecha<h;)C+=v[g].delta,g++;const S=p,x=p+C,E=Math.max(0,(S+x)/2);p=x;const M=l?d:(f.getTime()-b.getTime())/(365.25*864e5),I=E*(Math.pow(1+n.interes/100,M)-1);I>.001&&s.push({fecha:st(b),concepto:`Interés ${n.nombre}`,cuantia:I,tipo:"ingreso",tags:["interes","cuenta"],cuenta:n._id,sourceId:n._id,sourceType:"account-interest"}),b=y}}return s}function jo(t,e,a,o=null){const s=[],n=e||Ht;for(const i of t){if(!i.activo||i.tipo!=="ingreso"||!i.sujetoIRPF)continue;const r=i.cuantia*(i.tipoFrecuencia==="mensual"?12:1),c=Fo(r,n),l={...i,_id:i._id+"_irpf",concepto:`IRPF salario ${i.concepto}`,tipo:"gasto",cuantia:c,tags:["irpf","fiscal"]};s.push(...Fe([l],a,o))}return s}const Rn=[5,11,2,8],kn={transporte:"Transporte",restaurante:"Restaurante",otros:"Beneficio"};function Ea(t,e,a=null,o=[],s=()=>Ht){const n=[],i=J(e.start),r=J(e.end),c=o.length>0,l={};for(const p of t){const v=p.grupoNomina||"";l[v]||(l[v]=[]),l[v].push(p)}for(const p of Object.keys(l))l[p].sort((v,g)=>(g.bruto||0)-(v.bruto||0));function u(p,v){if(!c||!p.mesActualizacionIPC)return p.bruto||0;const g=p.fechaInicio||e.start,b=J(g),y=J(v);let f=0;for(let C=b.getFullYear();C<=y.getFullYear();C++){const S=new Date(C,p.mesActualizacionIPC-1,1);S>b&&S<=y&&f++}if(f===0)return p.bruto||0;const h=st(new Date(b.getFullYear()+f,0,1));return(p.bruto||0)*Ot(o,g,h)}function d(p,v){const g=u(p,v),b=(p.retribucionFlexible||[]).reduce((P,w)=>P+(w.importe||0)*12,0),y=Math.max(0,g-b);if(p.irpfModo==="manual")return y*((p.irpfPct||0)/100);const f=s(parseInt(v.slice(0,4))),h=p.grupoNomina||"";if(!h)return Pt(Gt(g,b),f);const C=l[h].filter(P=>P.activo),S=C.reduce((P,w)=>P+u(w,v),0),x=C.reduce((P,w)=>P+(w.retribucionFlexible||[]).reduce(($,j)=>$+(j.importe||0)*12,0),0),E=Math.max(0,S-x),M=Gt(S,x),I=Math.max(0,g-b),A=E>0?M*(I/E):0,q=C.filter(P=>P._id!==p._id&&(P.bruto||0)>(p.bruto||0)).reduce((P,w)=>{const $=(w.retribucionFlexible||[]).reduce((F,D)=>F+(D.importe||0)*12,0),j=Math.max(0,u(w,v)-$);return P+(E>0?M*(j/E):0)},0);return Pt(q+A,f)-Pt(q,f)}for(const p of t){if(!p.activo)continue;const v=p.cuenta||"default";if(a&&a.length>0&&!a.includes(v))continue;const g=Math.max(1,p.nPagas||12),b=J(p.fechaInicio||e.start),y=p.fechaFin?J(p.fechaFin):r,f=h=>{const C=u(p,h),S=d(p,h),x=(p.retribucionFlexible||[]).reduce(($,j)=>$+(j.importe||0)*12,0),E=Math.max(0,C-x),M=(p.ssPct??6.35)/100,I=E*M,A=E/g,q=S/g,P=I/g,w=p.representacion==="simplificado"?A-P-q:A;n.push({fecha:h,concepto:p.nombre,cuantia:w,tipo:"ingreso",cuenta:v,tags:p.tags||[],sourceId:p._id,sourceType:"nomina"}),p.representacion==="detallado"&&(P>0&&n.push({fecha:h,concepto:`SS ${p.nombre}`,cuantia:P,tipo:"gasto",cuenta:v,tags:["seguridad-social","fiscal"],sourceId:p._id+"_ss",sourceType:"nomina"}),q>0&&n.push({fecha:h,concepto:`IRPF ${p.nombre}`,cuantia:q,tipo:"gasto",cuenta:v,tags:["irpf","fiscal"],sourceId:p._id+"_irpf",sourceType:"nomina"}));for(const $ of p.retribucionFlexible||[])!$.cuenta||!($.importe>0)||a&&a.length>0&&!a.includes($.cuenta)||n.push({fecha:h,concepto:`${p.nombre} — ${kn[$.tipo]||$.tipo}`,cuantia:$.importe,tipo:"ingreso",cuenta:$.cuenta,tags:["retribucion-flexible",$.tipo],sourceId:`${p._id}_flex_${$._id||$.tipo}`,sourceType:"nomina"})};if(g<=12){const h=g===12?1:Math.round(12/g),C=b.getDate();let{year:S,month:x}=ie(b,i,h);for(let E=0;E<300;E++){const M=new Date(S,x+1,0).getDate(),I=new Date(S,x,Math.min(C,M));if(I>r||I>y)break;I>=i&&I>=b&&f(st(I)),x+=h,x>=12&&(S+=Math.floor(x/12),x=x%12)}}else{const h=g-12,C=b.getDate();let{year:S,month:x}=ie(b,i,1);for(let I=0;I<300;I++){const A=new Date(S,x+1,0).getDate(),q=new Date(S,x,Math.min(C,A));if(q>r||q>y)break;q>=i&&q>=b&&f(st(q)),x++,x>=12&&(S++,x=0)}const E=Math.max(b.getFullYear(),i.getFullYear()),M=Math.min((p.fechaFin?y:r).getFullYear(),r.getFullYear());for(let I=E;I<=M;I++)for(const A of Rn.slice(0,h)){const q=new Date(I,A,15);q>=i&&q<=r&&q>=b&&q<=y&&f(st(q))}}}return n}function No(t,e,a,o=null,s="default"){const n=[];if(!e||e.length===0)return n;const i=J(a.start),r=J(a.end),c=ot(),l=t.filter(d=>d.activo&&d.tipo==="gasto"&&d.tipoFrecuencia==="mensual");let u=new Date(i.getFullYear(),i.getMonth(),1);for(;u<=r;){const d=u.getFullYear(),p=u.getMonth(),v=d+"-"+String(p+1).padStart(2,"0"),g=v+"-01",b=st(new Date(d,p+1,0)),y=st(new Date(d,p,15));let f=0;for(const h of l){if(o&&o.length>0&&!o.includes(h.cuenta||"default")||h.fechaInicio&&h.fechaInicio>b||h.fechaFin&&h.fechaFin<g)continue;const C=h.fechaInicio||c,S=Ot(e,C,y);if(S<=1)continue;const x=Math.max(1,h.frecuencia||1);f+=h.cuantia*(S-1)/x}f>.01&&n.push({fecha:y,concepto:"Incremento coste de vida",cuantia:f,tipo:"gasto",tags:["inflacion"],cuenta:s,sourceId:"inflacion_vida_"+v,sourceType:"inflacion"}),u=new Date(d,p+1,1)}return n}function Ro(t,e,a,o="default"){const s=[];if(!e||e.length===0||t<=0)return s;const n=J(a.start),i=J(a.end),r=[...e].sort((l,u)=>l.year-u.year);let c=new Date(n.getFullYear(),n.getMonth(),1);for(;c<=i;){const l=c.getFullYear(),u=c.getMonth(),d=l+"-"+String(u+1).padStart(2,"0"),p=st(new Date(l,u,15)),v=r.filter(h=>h.year<=l),g=v.length>0?v[v.length-1]:r[0],b=g?g.tasa/100:0,y=Math.pow(1+b,1/12)-1,f=t*y;f>.01&&s.push({fecha:p,concepto:"Pérdida ahorro por inflación",cuantia:f,tipo:"gasto",tags:["inflacion"],cuenta:o,sourceId:"inflacion_ahorro_"+d,sourceType:"inflacion"}),c=new Date(l,u+1,1)}return s}function ko(t,e){const a=e.fechaReferencia||e.dashboardStart,o=a<e.dashboardStart?e.dashboardStart:a>e.dashboardEnd?e.dashboardEnd:a,s=t.reduce((i,r)=>i+Pe(r,o),0),n=Po(t,o);return{fecha:n&&n<o?n:o,saldo:s,pedida:o}}function Lo(t,e,a){const{fecha:o,saldo:s}=ko(e,a),n=t.filter(u=>u.fecha<o),i=t.filter(u=>u.fecha>=o),r=[];let c=s;for(const u of[...n].reverse()){const d=u.tipo==="ingreso"?Math.abs(u.cuantia):-Math.abs(u.cuantia);r.unshift({...u,delta:d,saldoAcum:c}),c-=d}const l=[];c=s;for(const u of i){const d=u.tipo==="ingreso"?Math.abs(u.cuantia):-Math.abs(u.cuantia);c+=d,l.push({...u,delta:d,saldoAcum:c})}return[...r,...l]}function Ln(t,e,a,o=null){const s=e.filter(n=>n.activo&&(!o||o.length===0||o.includes(n._id)));return Lo([...t].sort((n,i)=>n.fecha.localeCompare(i.fecha)),s,a)}function Oo(t){const{loans:e,expenses:a,accounts:o,config:s}=t,n=t.filtroAccounts??null,i=t.nominas??[],r=t.inflacionPeriodos??[],c=o.filter(y=>y.activo&&(!n||n.length===0||n.includes(y._id))),l=ko(c,s),u={start:l.fecha<s.dashboardStart?l.fecha:s.dashboardStart,end:s.dashboardEnd},d=a.filter(y=>y.tipo!=="transferencia"),p=a.filter(y=>y.tipo==="transferencia"),v={accounts:o,nominas:i,resolverTramosIRPF:t.resolverTramosIRPF,resolverTramosGanancias:t.resolverTramosGanancias};let g=[];g=g.concat(Fe(d,u,n)),g=g.concat(Ma(e,u,n)),g=g.concat(To(p,u,n,v)),g=g.concat(zo(o,u,n));const b=qo(o,u,n,g);if(g=g.concat(b),g=g.concat(jo(a,s.tramos_irpf,u,n)),g=g.concat(Ea(i,u,n,r,t.resolverTramosIRPF)),s.usarInflacion&&r.length>0){const y=(o.find(C=>C.activo&&C.esCuentaPrincipal)||o.find(C=>C.activo)||{_id:"default"})._id;g=g.concat(No(d,r,u,n,y));const h=o.filter(C=>C.activo&&(!n||n.length===0||n.includes(C._id))).reduce((C,S)=>C+Pe(S,s.dashboardStart),0);g=g.concat(Ro(h,r,u,y))}return g.sort((y,f)=>y.fecha.localeCompare(f.fecha)),Lo(g,c,s).filter(y=>y.fecha>=s.dashboardStart)}function On(t,e,a=null){const o=ot(),n=e.filter(r=>r.activo&&(!a||a.length===0||a.includes(r._id))).reduce((r,c)=>r+Bt(c),0),i=t.filter(r=>r.fecha<=o);return i.length===0?n:i[i.length-1].saldoAcum}function Bo(t,e){const a=new Map;for(const o of t)if(o.tipo===e&&!(o.sourceType==="transfer-out"||o.sourceType==="transfer-in"||o.sourceType==="loan-amort"))for(const s of o.tags||["sin_tag"])a.set(s,(a.get(s)||0)+Math.abs(o.cuantia));return a}function Bn(t,e){const a=[];let o=!1;for(let s=0;s<t.length;s++){const n=t[s],i=n.saldoAcum;i<0&&(s===0||t[s-1].saldoAcum>=0)&&a.push({tipo:"saldo_negativo",fecha:n.fecha,saldo:i,mensaje:`Saldo negativo (${_(i)}) a partir del ${n.fecha}`}),e>0&&(i<e&&!o?(o=!0,a.push({tipo:"bajo_colchon",fecha:n.fecha,saldo:i,mensaje:`Saldo por debajo del colchón (${_(i)} < ${_(e)}) desde ${n.fecha}`})):i>=e&&o&&(o=!1,a.push({tipo:"recuperacion_colchon",fecha:n.fecha,saldo:i,mensaje:`Recuperación del colchón el ${n.fecha} (${_(i)})`})))}return a}function Hn(t,e){const a=t.filter(i=>i.tipo==="gasto"&&i.sourceType!=="loan-amort").reduce((i,r)=>i+Math.abs(r.cuantia),0),o=J(e.dashboardStart),s=J(e.dashboardEnd),n=Math.max(1,(s.getTime()-o.getTime())/(30.44*864e5));return a/n}function Gn(t,e,a=ot()){const o=new Set,s=e.map(r=>{const c=r.fechaInicialSaldo||"",l={};c&&c<=a&&(l[c]=r.saldoInicial||0);for(const u of r.historicoSaldos||[])u.fecha<=a&&(!c||u.fecha>=c)&&(l[u.fecha]=u.saldo);return Object.keys(l).forEach(u=>o.add(u)),l}),n={};for(const r of[...o].sort()){let c=0;for(let l=0;l<e.length;l++){const u=Object.entries(s[l]).filter(([d])=>d<=r);u.length>0?(u.sort(([d],[p])=>p.localeCompare(d)),c+=u[0][1]):c+=e[l].saldoInicial||0}n[r]=c}const i=[];for(const[r,c]of Object.entries(n).sort(([l],[u])=>l.localeCompare(u))){const l=t.filter(v=>v.fecha<=r),u=l.length>0?l[l.length-1].saldoAcum:null;if(u===null)continue;const d=c-u,p=u!==0?d/Math.abs(u)*100:0;i.push({cuenta:"Total",fecha:r,estimado:u,real:c,desv:d,pct:p})}return i}const Vn=Object.freeze(Object.defineProperty({__proto__:null,calcDesviacion:Gn,detectarPuntosCriticos:Bn,mediaMensualGastos:Hn},Symbol.toStringTag,{value:"Module"}));function De(t,e=new Date){const a=st(e),o=new Date(e);o.setMonth(o.getMonth()+1);const s=st(o),n=t.filter(r=>r.basico&&r.activo&&r.tipo==="gasto");return Fe(n,{start:a,end:s}).reduce((r,c)=>r+Math.abs(c.cuantia),0)}function Un(t){return(t||[]).filter(e=>e.basico&&e.activo&&!e.simulacion).reduce((e,a)=>e+Qt(a.capital,a.tin,a.meses),0)}function Yn(t,e){return vt(t).tabla.filter(a=>!a.esAmortizacion&&a.fecha>=e).length}function Ho(t,e,a){return(t||[]).filter(o=>o.basico&&o.activo&&!o.simulacion).reduce((o,s)=>o+Qt(s.capital,s.tin,s.meses)*Math.min(e,Yn(s,a)),0)}function Go(t,e,a,o=new Date){if(e.colchonTipo==="fijo"&&(e.colchonFijo||0)>0)return e.colchonFijo;const s=De(t,o),n=e.colchonMeses||6;return s*n+Ho(a,n,st(o))}function Wn(t,e,a,o,s){const i=[...e.colchonPuntos||[]].sort((l,u)=>l.fecha.localeCompare(u.fecha)).filter(l=>l.fecha<=o).pop();if(!i)return Go(t,e,a,s);if(i.tipo==="fijo")return i.importe||0;const r=De(t,s),c=i.meses||6;return r*c+Ho(a,c,o)}function Aa(t,e,a,o,s,n=!1,i){const r=[...t.puntos||[]].sort((u,d)=>u.fecha.localeCompare(d.fecha)),c=r.filter(u=>u.fecha<=s).pop()||(n?r[0]:null);return c?c.tipo==="fijo"?c.importe||0:(De(e,i)+Un(o))*(c.meses||1):0}function Kn(t){return typeof t.delta=="number"?t.delta:t.tipo==="ingreso"?Math.abs(t.cuantia):-Math.abs(t.cuantia)}function Jn(t,e){const a={};for(const o of e)a[o._id]=Bt(o);return t.map(o=>(o.cuenta&&a[o.cuenta]!==void 0&&(a[o.cuenta]+=Kn(o)),{fecha:o.fecha,saldos:{...a}}))}function Qn(t,e,a,o,s,n,i){const r=[];for(const c of(t||[]).filter(l=>l.activo!==!1)){let l=!1;for(let u=0;u<e.length;u++){const d=e[u],p=Aa(c,o,s,n,d.fecha,!1,i);if(p<=0){l=!1;continue}const v=!c.cuentas||c.cuentas.length===0?d.saldoAcum:c.cuentas.reduce((g,b)=>{var y,f;return g+(((f=(y=a[u])==null?void 0:y.saldos)==null?void 0:f[b])||0)},0);v<p&&!l?(l=!0,r.push({tipo:"bajo_margen",fecha:d.fecha,saldo:v,target:p,nombre:c.nombre,mensaje:`⚠ ${c.nombre}: ${_(v)} < ${_(p)} desde ${d.fecha}`})):v>=p&&l&&(l=!1,r.push({tipo:"recuperacion_margen",fecha:d.fecha,saldo:v,target:p,nombre:c.nombre,mensaje:`✓ ${c.nombre}: recuperado el ${d.fecha}`}))}}return r}const Xn=Object.freeze(Object.defineProperty({__proto__:null,calcColchon:Go,calcColchonEnFecha:Wn,calcGastoBasicoMensual:De,calcMargenEnFecha:Aa,detectarCrucesMargenes:Qn,saldosPorCuentaEnExtracto:Jn},Symbol.toStringTag,{value:"Module"}));function Zn(t){if(!t||t.showColchon===!1)return null;const e=t.colchonPuntos??[];return e.length>0?{nombre:"Colchón",puntos:[...e]}:t.colchonTipo==="fijo"&&(t.colchonFijo||0)>0?{nombre:"Colchón",puntos:[{fecha:"1970-01-01",tipo:"fijo",importe:t.colchonFijo}]}:{nombre:"Colchón",puntos:[{fecha:"1970-01-01",tipo:"meses",meses:t.colchonMeses||6}]}}function Vo(t,e){return Ee(J(t),J(e))}const ti=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];function Uo(t,e){const[a,o,s]=t.split("-").map(Number),n=t.slice(0,4)===e.slice(0,4);return`${s} de ${ti[o-1]}${n?"":` de ${a}`}`}function Yo(t){return t<=0?"hoy":t===1?"mañana":t<7?`en ${t} días`:t<14?"en una semana":t<31?`en ${Math.round(t/7)} semanas`:t<45?"en un mes":`en ${Math.round(t/30)} meses`}function ei(t,e={}){const{hoy:a=ot(),horizonteCritico:o=365,horizonteAviso:s=120,maximo:n=4,incertidumbre:i}=e,r=[];for(const d of t.puntosCriticos??[])d.tipo==="saldo_negativo"?r.push({id:"saldo-negativo",gravedad:"critico",fecha:d.fecha,distancia:Math.abs(d.saldo),titulo:p=>p?"Podrías quedarte en números rojos":"Te quedas en números rojos",detalle:p=>`El ${p} el saldo proyectado baja a ${_(d.saldo)}.`}):d.tipo==="bajo_colchon"&&r.push({id:"bajo-colchon",gravedad:"aviso",fecha:d.fecha,distancia:Math.abs(d.saldo),titulo:p=>p?"Podrías bajar de tu colchón":"Bajas de tu colchón",detalle:p=>`El ${p} el saldo queda en ${_(d.saldo)}, por debajo del colchón.`});for(const d of t.crucesMargenes??[])d.tipo==="bajo_margen"&&r.push({id:`margen:${d.nombre}`,gravedad:"aviso",fecha:d.fecha,distancia:Math.max(0,d.target-d.saldo),titulo:p=>p?`Podrías bajar de «${d.nombre}»`:`Bajas de «${d.nombre}»`,detalle:p=>`El ${p} tendrías ${_(d.saldo)}, y el margen pide ${_(d.target)}.`});const c=new Map;for(const d of r){const p=c.get(d.id);(!p||d.fecha<p.fecha)&&c.set(d.id,d)}const l=[];for(const d of c.values()){const p=Vo(a,d.fecha);if(p<0||p>(d.gravedad==="critico"?o:s))continue;const v=i?i(p):0,g=v>0&&d.distancia<v;l.push({id:d.id,gravedad:d.gravedad,fecha:d.fecha,dias:p,plazo:Yo(p),titulo:d.titulo(g),detalle:d.detalle(Uo(d.fecha,a)),incierto:g})}const u={critico:0,aviso:1};return l.sort((d,p)=>d.fecha.localeCompare(p.fecha)||u[d.gravedad]-u[p.gravedad]),l.slice(0,n)}const ai=Object.freeze(Object.defineProperty({__proto__:null,colchonComoMargen:Zn,construirAvisos:ei,describirPlazo:Yo,diasEntreISO:Vo,fechaEnPalabras:Uo},Symbol.toStringTag,{value:"Module"})),oi=30.44*864e5;function Wo(t){const e=t.getFullYear(),a=t.getMonth();return{desde:st(new Date(e,a,1)),hasta:st(new Date(e,a,ha(e,a)))}}function Ko(t){const[e,a]=t.split("-").map(Number);return Wo(new Date(e,a-1,1))}function si(t,e){return Math.max(1,(J(e).getTime()-J(t).getTime())/oi)}const ni=t=>t.filter(e=>e.sourceType!=="transfer-out"&&e.sourceType!=="transfer-in"),Vt=t=>t.reduce((e,a)=>e+Math.abs(a.cuantia),0);function ii(t,e){const a=new Map(e.map(n=>[n._id,n.clasificacion]));let o=0,s=0;for(const n of t){if(n.tipo!=="gasto"||n.sourceType!=="expense")continue;const i=a.get(n.sourceId??"");i!==null&&(i==="deseo"?s+=Math.abs(n.cuantia):o+=Math.abs(n.cuantia))}return{basicos:o,deseo:s}}function ri(t,e){const a=e.entreMeses&&e.entreMeses>0?e.entreMeses:1,o=p=>p.sourceType==="loan"&&p.tipo==="gasto",s=e.loanIdsIniciados,n=Vt(t.filter(p=>p.tipo==="ingreso")),i=Vt(t.filter(p=>o(p)&&(!s||s.has(p.sourceId??"")))),r=Vt(t.filter(p=>o(p)&&e.hipotecaIds.has(p.sourceId??""))),c=Vt(t.filter(p=>p.sourceType==="loan-amort")),l=Vt(t.filter(p=>p.sourceType==="account-interest")),{basicos:u,deseo:d}=ii(t,e.expenses);return{ingresos:n/a,cuotas:i/a,cuotasHipoteca:r/a,amortizaciones:c/a,gastosBasicos:u/a,gastosDeseo:d/a,gastosTotales:(i+u+d)/a,intereses:l/a}}function Jo(t,e){return t.reduce((a,o)=>{const s=vt(o).tabla.filter(n=>!n.esAmortizacion&&n.fecha<=e);return a+(s.length>0?s[s.length-1].capitalPendiente:o.capital||0)},0)}function ci(t,e,a,o){const s=t.filter(l=>l.activo&&!l.simulacion&&(l.fechaInicio||"")<=a),n=s.reduce((l,u)=>{if((u.amortizaciones||[]).filter(g=>g.fecha>=e&&g.fecha<=a).length===0)return l;const p=vt(u).totalIntereses,v=vt({...u,amortizaciones:(u.amortizaciones||[]).filter(g=>g.fecha<e||g.fecha>a)}).totalIntereses;return l+Math.max(0,v-p)},0),i=s.filter(l=>l.mostrarFechaFinEnDashboard!==!1).map(l=>({loan:l,fechaFin:vt(l).fechaFin})).filter(l=>!!l.fechaFin&&l.fechaFin>=e&&l.fechaFin<=a),r=s.map(l=>vt(l).tabla),c=l=>{const{desde:u,hasta:d}=Ko(l);return r.reduce((p,v)=>{const g=v.find(b=>!b.esAmortizacion&&b.fecha>=u&&b.fecha<=d);return p+(g?g.cuota:0)},0)};return{deudaInicio:Jo(s,e),deudaFin:Jo(s,a),ahorroIntereses:n,ahorroInteresesMes:o>0?n/o:0,cuotasInicio:c(e.slice(0,7)),cuotasFin:c(a.slice(0,7)),finEnPeriodo:i}}function li(t,e){return e.filter(a=>a.activo&&(a.interes??0)>0).map(a=>({nombre:a.nombre,interes:a.interes,total:Vt(t.filter(o=>o.sourceType==="account-interest"&&o.sourceId===a._id))})).filter(a=>a.total>0).sort((a,o)=>o.total-a.total)}function Qo(t,e=new Set,a="desglosado"){if(e.size===0)return Bo(t,"gasto");const o=new Map;for(const s of t){if(s.tipo!=="gasto")continue;const n=s.tags||[],i=n.filter(l=>e.has(l)),r=n.filter(l=>!e.has(l)),c=a==="porgrupos"&&i.length>0?i:r;for(const l of c)o.set(l,(o.get(l)||0)+Math.abs(s.cuantia))}return o}function di(t,e={}){const a=e.activos,o=e.entreMeses&&e.entreMeses>0?e.entreMeses:1;return[...Qo(t,e.grupoTags,e.modo).entries()].filter(([s])=>!a||a.size===0||a.has(s)).map(([s,n])=>({tag:s,total:n/o})).sort((s,n)=>n.total-s.total)}function ui(t,e){const a=e.reduce((o,s)=>o+Bt(s),0);return{saldoBase:a,saldoFinal:t.length>0?t[t.length-1].saldoAcum??a:a,totalGastos:Vt(t.filter(o=>o.tipo==="gasto")),totalIngresos:Vt(t.filter(o=>o.tipo==="ingreso")),tags:[...new Set(t.flatMap(o=>o.tags||[]))]}}function pi(t,e){return t.filter(a=>a.activo&&(!e||e.length===0||e.includes(a._id)))}function mi(t,e="hipoteca"){return new Set(t.filter(a=>(a.tags||[]).includes(e)).map(a=>a._id))}function fi(t,e){return new Set(t.filter(a=>(a.fechaInicio||"")<=e).map(a=>a._id))}function gi(t,e){if(t.length===0)return[];const a=l=>e==="mes"?l.slice(0,7):l.slice(0,4),o=l=>e==="mes"?`${l}-01`:`${l}-01-01`,s=t[0],n=s.delta??(s.tipo==="ingreso"?Math.abs(s.cuantia):-Math.abs(s.cuantia));let i=(s.saldoAcum??0)-n;const r=[];let c=null;for(const l of t){const u=a(l.fecha),d=l.saldoAcum??i;(!c||c.periodo!==u)&&(c&&(i=c.cierre),c={periodo:u,inicio:o(u),apertura:i,cierre:d,maximo:Math.max(i,d),minimo:Math.min(i,d),eventos:0},r.push(c)),c.cierre=d,d>c.maximo&&(c.maximo=d),d<c.minimo&&(c.minimo=d),c.eventos+=1}return r}const vi=Object.freeze(Object.defineProperty({__proto__:null,agruparOHLC:gi,cuentasVisibles:pi,gastoPorTagOrdenado:di,idsHipoteca:mi,idsPrestamosIniciados:fi,interesesPorCuenta:li,mesesDelPeriodo:si,metricasFlujo:ri,rangoMes:Ko,rangoMesDe:Wo,resumenPrestamosPeriodo:ci,sinTransferencias:ni,sumarGastosPorTag:Qo,totalesPeriodo:ui},Symbol.toStringTag,{value:"Module"}));function Xo(t){return t.imprevisto===!0&&t.importeCts<0&&t.tipo!=="transferencia"&&!t.estimacionId}const bi=["luz","electricidad","gas","agua","internet","fibra","movil","telefono","telefonia","seguro","seguros","comunidad","alquiler","ibi","basura","basuras","suscripcion","suscripciones","recibo","recibos","factura","facturas","suministro","suministros","colegio","guarderia","academia","gimnasio","cuota","mutua","hipoteca","netflix","spotify","hbo","disney","prime","icloud","youtube","iberdrola","endesa","naturgy","repsol","movistar","vodafone","orange","digi","yoigo","masmovil","pepephone","calefaccion","alarma","parking","garaje"],Zo=t=>t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),hi=new Set(bi);function yi(t){return Zo([t.concepto??"",...t.tags??[]].join(" ")).split(/[^a-z0-9]+/).some(a=>hi.has(a))}function Je(t){return t?t.esFactura===!0?!0:t.esFactura===!1||(t.tipoFrecuencia??"mensual")!=="mensual"?!1:yi(t)?!0:!!t.diaPago&&t.diaPago!==""&&(t.basico===!0||t.clasificacion==="necesidad"):!1}const $i=new Set(["transfer-out","transfer-in","aportacion-out","aportacion-in"]),ts=new Set(["account-interest"]),ce="imprevisto-estimado",es=t=>t.sourceType==="nomina"&&t.tipo==="gasto",ct=t=>Math.round(Math.abs(t)*100);function Qe(t,e,a){const o=new Map;for(const r of t){const c=r.sourceId??r.concepto,l=o.get(c)??{concepto:a(r),total:0,vencido:0,fechas:[]},u=ct(r.cuantia);l.total+=u,r.fecha<=e&&(l.vencido+=u),l.fechas.push(r.fecha),o.set(c,l)}const s=[...o.entries()].map(([r,c])=>({id:r,concepto:c.concepto,total:c.total/100,vencido:c.vencido/100,fechas:c.fechas.sort()})).sort((r,c)=>c.total-r.total||r.concepto.localeCompare(c.concepto)),n=[...o.values()].reduce((r,c)=>r+c.total,0),i=[...o.values()].reduce((r,c)=>r+c.vencido,0);return{total:n/100,vencido:i/100,pendiente:(n-i)/100,partidas:s}}function Xe(t,e,a,o,s={}){const n=new Map(e.map(P=>[P._id,P])),i=new Map(a.map(P=>[P._id,P])),r=t.filter(P=>!$i.has(P.sourceType??"")&&!ts.has(P.sourceType??"")&&P.sourceType!==ce),c=t.filter(P=>ts.has(P.sourceType??"")).reduce((P,w)=>P+(w.tipo==="ingreso"?ct(w.cuantia):-ct(w.cuantia)),0),l=t.filter(P=>P.sourceType===ce),u=r.filter(P=>P.tipo==="ingreso").reduce((P,w)=>P+ct(w.cuantia),0),d=r.filter(es).reduce((P,w)=>P+ct(w.cuantia),0),p=[],v=[],g=[],b=[];for(const P of r){if(P.tipo!=="gasto"||es(P))continue;const w=P.sourceType==="expense"?n.get(P.sourceId??""):void 0;P.sourceType==="loan"||P.sourceType==="loan-amort"?p.push(P):w!=null&&w.imprevisto?g.push(P):w&&Je(w)?v.push(P):b.push(P)}for(const P of s.movimientos??[]){if(!Xo(P))continue;const w=Zo(P.concepto).replace(/\s+/g," ").trim();g.push({fecha:P.fecha,concepto:P.concepto,cuantia:P.importeCts/100,tipo:"gasto",tags:[],cuenta:"",sourceId:`mov:${w}`,sourceType:"movimiento"})}const y=P=>{var w;return((w=n.get(P.sourceId??""))==null?void 0:w.concepto)??P.concepto},f=Qe(p,o,P=>{var w;return((w=i.get(P.sourceId??""))==null?void 0:w.nombre)??P.concepto}),h=Qe(v,o,y),C=Qe(b,o,y),S=Qe(g,o,y),x=u-d,E=ct(f.total)+ct(h.total)+ct(C.total)+ct(S.total),M=s.estimacionImprevistos??null,I=l.length>0?l.reduce((P,w)=>P+ct(w.cuantia),0):M!==null?Math.max(0,ct(M)-ct(S.total)):0,A=x/100,q=(x-E-I)/100;return{ingresosNetos:A,prestamos:f,facturas:h,otros:C,imprevistos:S,gastosTotales:E/100,estimacionImprevistos:M,reservaImprevistos:I/100,margen:q,margenPct:A>0?q/A*100:null,rendimientos:c/100}}function xi(t,e){const[a,o,s]=t.split("-").map(Number),[n,i,r]=e.split("-").map(Number);if(![a,o,s,n,i,r].every(Number.isFinite)||e<t)return 1;const c=new Date(n,i-1,r+1);let l=(c.getFullYear()-a)*12+(c.getMonth()+1-o);const u=g=>{const b=new Date(a,o-1+g,1),y=new Date(b.getFullYear(),b.getMonth()+1,0).getDate();return new Date(b.getFullYear(),b.getMonth(),Math.min(s,y))};u(l).getTime()>c.getTime()&&(l-=1);const d=u(l),p=Math.round((c.getTime()-d.getTime())/864e5),v=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return Math.max(.03225806451612903,l+p/v)}function _t(t,e){const[a,o]=t.split("-").map(Number),[s,n]=e.split("-").map(Number);if(![a,o,s,n].every(Number.isFinite))return[];const i=[];for(let r=a,c=o;(r<s||r===s&&c<=n)&&(i.push(`${r}-${String(c).padStart(2,"0")}`),!(i.length>240));c===12?(c=1,r++):c++);return i}function pt(t,e){const[a,o]=t.split("-").map(Number),s=new Date(a,o-1+e,1);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}`}function Pa(t,e,a,o,s,n={}){var c,l;const i=new Map(o.map(u=>[u,[]]));for(const u of t)(c=i.get(u.fecha.slice(0,7)))==null||c.push(u);const r=new Map(o.map(u=>[u,[]]));for(const u of n.movimientos??[])(l=r.get(u.fecha.slice(0,7)))==null||l.push(u);return o.map(u=>{var d;return{mes:u,desglose:Xe(i.get(u)??[],e,a,s,{movimientos:r.get(u),estimacionImprevistos:n.estimacionPorMes?n.estimacionPorMes(u):((d=n.estimacion)==null?void 0:d.mes)===u?n.estimacion.importe:null})}})}function Ze(t){const e=new Map;for(const n of t)for(const i of n.partidas){const r=e.get(i.id)??{concepto:i.concepto,total:0,vencido:0,fechas:[]};r.total+=ct(i.total),r.vencido+=ct(i.vencido),r.fechas.push(...i.fechas),e.set(i.id,r)}const a=[...e.entries()].map(([n,i])=>({id:n,concepto:i.concepto,total:i.total/100,vencido:i.vencido/100,fechas:i.fechas.sort()})).sort((n,i)=>i.total-n.total||n.concepto.localeCompare(i.concepto)),o=[...e.values()].reduce((n,i)=>n+i.total,0),s=[...e.values()].reduce((n,i)=>n+i.vencido,0);return{total:o/100,vencido:s/100,pendiente:(o-s)/100,partidas:a}}function le(t){const e=Ze(t.map(d=>d.prestamos)),a=Ze(t.map(d=>d.facturas)),o=Ze(t.map(d=>d.otros)),s=Ze(t.map(d=>d.imprevistos)),n=t.reduce((d,p)=>d+Math.round(p.ingresosNetos*100),0),i=ct(e.total)+ct(a.total)+ct(o.total)+ct(s.total),r=t.reduce((d,p)=>d+ct(p.reservaImprevistos),0),c=t.reduce((d,p)=>d+Math.round((p.rendimientos??0)*100),0),l=n/100,u=(n-i-r)/100;return{ingresosNetos:l,prestamos:e,facturas:a,otros:o,imprevistos:s,gastosTotales:i/100,estimacionImprevistos:null,reservaImprevistos:r/100,margen:u,margenPct:l>0?u/l*100:null,rendimientos:c/100}}function as(t){const e=le(t),a=t.length;if(a<=1)return e;const o=g=>Math.round(g*100/a)/100,s=g=>{const b=o(g.total),y=o(g.vencido);return{total:b,vencido:y,pendiente:Math.round((b-y)*100)/100,partidas:g.partidas.map(f=>({...f,total:o(f.total),vencido:o(f.vencido)}))}},n=s(e.prestamos),i=s(e.facturas),r=s(e.otros),c=s(e.imprevistos),l=ct(o(e.ingresosNetos)),u=ct(n.total)+ct(i.total)+ct(r.total)+ct(c.total),d=ct(o(e.reservaImprevistos)),p=l/100,v=(l-u-d)/100;return{ingresosNetos:p,prestamos:n,facturas:i,otros:r,imprevistos:c,gastosTotales:u/100,estimacionImprevistos:null,reservaImprevistos:d/100,margen:v,margenPct:p>0?v/p*100:null,rendimientos:Math.round(e.rendimientos*100/a)/100}}function os(t,e,a){const o={mediaMensual:0,total:0,meses:0,desde:null,hasta:null};if(!a)return o;const s=pt(e,-12),n=pt(e,-1),i=a.slice(0,7)>s?a.slice(0,7):s;if(i>n)return o;const r=_t(i,n),c=t.filter(l=>l.mes>=i&&l.mes<=n).reduce((l,u)=>l+ct(u.desglose.imprevistos.total),0);return{mediaMensual:Math.round(c/r.length)/100,total:c/100,meses:r.length,desde:i,hasta:n}}function Ut(t){const[e,a]=t.split("-").map(Number);return`${t}-${String(new Date(e,a,0).getDate()).padStart(2,"0")}`}function ss(t){let e=null;for(const a of t.movimientos)(!e||a.fecha<e)&&(e=a.fecha);for(const a of t.gastos)a.imprevisto&&a.fechaInicio&&(!e||a.fechaInicio<e)&&(e=a.fechaInicio);return e}function _a(t,e){const a=_t(pt(t,-12),pt(t,-1)),o=e.generarExtracto(`${a[0]}-01`,Ut(a[a.length-1])),s=Pa(o,e.gastos,e.prestamos,a,e.hoy,{movimientos:e.movimientos});return os(s,t,ss(e))}function Fa(t,e,a=!0){const o=t.hoy.slice(0,7),s=_a(o,t),n=t.movimientos.filter(r=>r.fecha.startsWith(o));return{desglose:Xe(a?e:e.filter(r=>r.sourceType!==ce),t.gastos,t.prestamos,t.hoy,{movimientos:n,estimacionImprevistos:a&&s.meses>0?s.mediaMensual:null}),estimacion:s}}function ns(t,e){const a=e.filter(n=>n.sourceType!==ce),{desglose:o,estimacion:s}=Fa(t,a);return s.meses<=0||s.mediaMensual<=0?null:{mediaMensual:s.mediaMensual,hoy:t.hoy,pendienteMesActual:o.reservaImprevistos}}const Ii=Object.freeze(Object.defineProperty({__proto__:null,RESERVA_IMPREVISTOS:ce,desgloseDelMes:Xe,desglosePorMeses:Pa,esFactura:Je,esMovimientoImprevisto:Xo,estimacionImprevistosPara:_a,estimarImprevistos:os,finDeMes:Ut,mediaDeDesgloses:as,mesEnCurso:Fa,mesesDeCalendario:xi,mesesEntre:_t,primerDatoDeSeguimiento:ss,reservaParaProyeccion:ns,sumarDesgloses:le,sumarMesesA:pt},Symbol.toStringTag,{value:"Module"})),Da=3,wi=20,Si=45,Ci=3.5,Mi=.3,Ei=100,is=new Set(["transfer-out","transfer-in","aportacion-out","aportacion-in","ajuste-saldo-real"]),de=t=>Date.UTC(Number(t.slice(0,4)),Number(t.slice(5,7))-1,Number(t.slice(8,10)))/864e5,rs=t=>{const e=[...t].sort((o,s)=>o-s),a=e.length>>1;return e.length%2?e[a]:(e[a-1]+e[a])/2},Te=t=>Math.round(t*100)/100;function Ai(t,e){const a=[];for(const l of t){if(l.sourceType!=="ajuste-saldo-real"||!l.desdeSaldoReal||l.fecha>e)continue;const u=de(l.fecha)-de(l.desdeSaldoReal);u<wi||u>Si||a.push({fecha:l.fecha,desde:l.desdeSaldoReal,dias:u,previsto:Te(l.saldoPrevisto??0),real:Te(l.saldoReal??0),error:Te(l.delta??0)})}const o=[];let s=a;if(a.length>=4){const l=rs(a.map(b=>b.error)),u=1.4826*rs(a.map(b=>Math.abs(b.error-l))),d=t.map(b=>b.fecha).sort(),p=d.length?Math.max(1,(de(d[d.length-1])-de(d[0]))/30.44):1,v=t.filter(b=>b.tipo==="ingreso"&&!is.has(b.sourceType??"")&&b.sourceType!=="account-interest").reduce((b,y)=>b+Math.abs(y.cuantia??0),0),g=Math.max(Ci*u,Mi*(v/p),Ei);s=[];for(const b of a){if(Math.abs(b.error-l)<=g){s.push(b);continue}const y=t.filter(f=>!is.has(f.sourceType??"")&&(f.tipo==="ingreso"||f.tipo==="gasto")&&Math.abs(de(f.fecha)-de(b.fecha))<=3&&Math.abs(f.cuantia??0)>=Math.abs(b.error-l)*.5).sort((f,h)=>Math.abs(h.cuantia??0)-Math.abs(f.cuantia??0))[0];o.push({...b,descartado:y?`posible desfase de fechas con «${y.concepto??"un movimiento"}» (previsto el ${y.fecha})`:"mes atípico"})}}const n=s.length,i=n?s.reduce((l,u)=>l+u.error,0)/n:0,r=n>=2?Math.sqrt(s.reduce((l,u)=>l+(u.error-i)**2,0)/(n-1)):0,c=n>=Da;return{errores:s,atipicos:o,sesgo:Te(i),dispersion:Te(r),variabilidad:{sigmaMensual:c?r:0,sigmaDeriva:c?Math.sqrt(i**2+r**2/n):0,estimaciones:n,mesesMinimos:n,mesesMaximos:n,fiable:c}}}const Ta=t=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(Math.abs(t));function Pi(t){const e=t.errores.length;if(!t.variabilidad.fiable)return`Para medir cuánto se desvía la previsión hacen falta al menos ${Da} meses seguidos con saldo real anotado${e?` (hay ${e})`:""}: se compara lo que se preveía a un mes con el saldo que hubo.`;const a=Math.abs(t.sesgo)<.5?"de media, acabas el mes justo en lo previsto":`de media, acabas el mes ${Ta(t.sesgo)} ${t.sesgo>0?"mejor":"peor"} de lo previsto`,o=t.atipicos.length?` Se apartan ${t.atipicos.length} ${t.atipicos.length===1?"mes atípico":"meses atípicos"}: ${t.atipicos.map(r=>`${r.fecha} (${r.error>0?"+":"−"}${Ta(r.error)}, ${r.descartado})`).join("; ")}.`:"",s=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],n=r=>`${s[Number(r.slice(5,7))-1]} ${r.slice(0,4)}`,i=`${n(t.errores[0].fecha)} – ${n(t.errores[e-1].fecha)}`;return`Margen de error medido con tu saldo real en ${e} meses (${i}): ${a}, con una dispersión de ±${Ta(t.dispersion)} al mes. La banda (±1 desviación típica, el 68 % de los casos) se ensancha con el tiempo, y más deprisa si hay sesgo: un error que se repite se acumula cada mes.`+o}const _i=Object.freeze(Object.defineProperty({__proto__:null,MESES_MINIMOS_SALDO:Da,describirPrecisionSaldo:Pi,medirPrecisionConSaldo:Ai},Symbol.toStringTag,{value:"Module"}));function m(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Yt(t){return`<span style="color:${t<0?"var(--red)":t>0?"var(--accent)":"var(--text2)"}">${m(_(t))}</span>`}function Fi(t){return t===null?'<span style="color:var(--text3);font-size:12px">sin datos</span>':`<span style="color:${t>=90?"var(--accent)":t>=70?"var(--yellow)":"var(--red)"};font-weight:600">${t.toFixed(1)}%</span>`}function cs(t){return t.length===0?'<span style="color:var(--text3);font-size:11px">—</span>':t.map(e=>`<span class="tag">${m(e)}</span>`).join(" ")}const Di=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];function bt(t){const[e,a]=t.split("-").map(Number);return`${Di[a-1]} ${e}`}function U(t,e="ok"){const a=globalThis.UI;if(a!=null&&a.toast)return a.toast(t,e);console.info("[FinanceApp]",t)}function $t(t){const e=globalThis.UI;return e!=null&&e.confirm?e.confirm(t):typeof confirm=="function"?confirm(t):!0}function zt(t=document){var o;const e=t.getElementById("modal-content");if(!e)return null;const a=e.cloneNode(!1);return e.replaceWith(a),(o=t.getElementById("modal-box"))==null||o.classList.remove("modal-box--ancho"),a}function B(t,e,a){t.addEventListener("click",o=>{var n;const s=(n=o.target)==null?void 0:n.closest(e);s&&t.contains(s)&&a(s,o)})}function et(t,e,a){t.addEventListener("change",o=>{var n;const s=(n=o.target)==null?void 0:n.closest(e);s&&t.contains(s)&&a(s,o)})}function Et(t,e){var a;return((a=t.querySelector(e))==null?void 0:a.value)??""}function ls(t,e){const a=parseFloat(Et(t,e));return Number.isFinite(a)?a:0}const ht={prestamos:"#9085e9",facturas:"#d95926",otros:"#3987e5",imprevistos:"#d55181"},Ti=t=>String(Number(t.slice(8,10))),zi=t=>`${t>=0?"+":"−"}${_(Math.abs(t))}`;function ds(t){return`<label class="mes-toggle-imp" title="Si está activo, la previsión aparta cada mes, desde hoy, la media de lo que has marcado como imprevisto en los últimos 12 meses: baja el margen y también la línea de saldo del cuadro de mando.">
    <span class="toggle"><input type="checkbox" data-contar-imprevistos${t?" checked":""} aria-label="Contar con la estimación de imprevistos"/><span class="toggle-slider"></span></span>
    <span>Contar imprevistos</span>
  </label>`}function us(t,e){if(t.partidas.length===0)return"";const a=t.partidas.map(o=>{const s=e.meses!==void 0||e.media?`${o.fechas.length} ${o.fechas.length===1?"cargo":"cargos"}`:o.fechas.length>4?`${o.fechas.length} cargos`:`día ${o.fechas.map(Ti).join(", ")}`;return`<div class="mes-fila${e.meses===void 0&&!e.media&&o.fechas.every(i=>i<=e.hoy)?" mes-fila--hecha":""}">
        <span class="mes-fila-nombre" title="${m(o.concepto)}">${m(o.concepto)}</span>
        <span class="mes-fila-dia">${m(s)}</span>
        <span class="mes-fila-importe">${m(_(o.total))}</span>
      </div>`}).join("");return`<details class="mes-detalle"${e.abierto?" open":""}><summary>${t.partidas.length} ${t.partidas.length===1?"concepto":"conceptos"}</summary>${a}</details>`}function ta(t,e,a,o,s,n,i=""){const r=a.total>0?Math.min(100,a.vencido/a.total*100):0;let c;a.total<=0?c="<span>Nada previsto</span>":o.media&&n?c=`<span>Al mes · <strong>${m(_(o.media.acumulado[n].total))}</strong> en ${o.media.meses} meses</span>`:o.meses!==void 0?c=`<span>Media <strong>${m(_(a.total/Math.max(1,o.meses)))}</strong>/mes</span>`:a.pendiente<=.004?c="<span>Ya cargado todo</span>":c=`<span>Quedan <strong>${m(_(a.pendiente))}</strong></span><span>cargado ${m(_(a.vencido))}</span>`;const l=o.meses!==void 0||o.media?"":`<div class="mes-barra" role="img" aria-label="${Math.round(r)} % ya cargado"><span style="width:${r.toFixed(1)}%"></span></div>`;return`<section class="mes-bloque ${s}" aria-label="${m(t)}">
    <div class="mes-bloque-titulo" title="${m(e)}"><span class="mes-punto" aria-hidden="true"></span>${m(t)}</div>
    <div class="mes-bloque-total">${m(_(a.total))}</div>
    ${l}
    <div class="mes-bloque-pie">${c}</div>
    ${i}
    ${us(a,o)}
  </section>`}function qi(t,e){const a=t.imprevistos,o=e.estimacion;if(!(e.meses===void 0&&!e.media&&o&&o.meses>0)){const u=t.reservaImprevistos>0?`<div class="mes-bloque-pie mes-bloque-nota"><span>+ ${m(_(t.reservaImprevistos))}${e.media?"/mes":""} reservados para los que aún no han llegado</span></div>`:"",d=a.partidas.filter(v=>v.id.startsWith("mov:")).reduce((v,g)=>v+g.total,0),p=d>.004&&e.meses===void 0&&!e.media?`<div class="mes-bloque-pie mes-bloque-nota" title="Son movimientos registrados en Cuentas y marcados como imprevisto. La previsión del cuadro de mando sale de tus gastos configurados, así que no los incluye."><span>${m(_(d))} son movimientos reales: no están en la previsión del cuadro de mando</span></div>`:"";return ta("Imprevistos","Gastos marcados como imprevisto: en el gasto o en el movimiento real",a,e,"mes-bloque--imprevistos","imprevistos",u+p)}const n=o.mediaMensual,i=n>0?Math.min(100,a.total/n*100):a.total>0?100:0,r=a.total>n+.004,c=r?`<span>Te has pasado <strong>${m(_(a.total-n))}</strong></span>`:e.contarImprevistos===!1?"<span>No se aparta nada: «Contar imprevistos» está apagado</span>":t.reservaImprevistos>0?`<span>Reservado <strong>${m(_(t.reservaImprevistos))}</strong></span>`:"<span>Sin imprevistos previstos</span>",l=`Estimación ${_(n)}/mes · media de ${o.meses} ${o.meses===1?"mes":"meses"}`;return`<section class="mes-bloque mes-bloque--imprevistos${r?" es-excedido":""}" aria-label="Imprevistos">
    <div class="mes-bloque-titulo" title="Gastos marcados como imprevisto: en el gasto o en el movimiento real. La estimación es la media de lo marcado en los últimos 12 meses."><span class="mes-punto" aria-hidden="true"></span>Imprevistos</div>
    <div class="mes-bloque-total">${m(_(a.total))}<span class="mes-bloque-de"> de ${m(_(n))}</span></div>
    <div class="mes-barra" role="img" aria-label="${Math.round(i)} % de la estimación"><span style="width:${i.toFixed(1)}%"></span></div>
    <div class="mes-bloque-pie">${c}</div>
    <div class="mes-bloque-pie mes-bloque-nota"><span>${m(l)}</span></div>
    ${us(a,e)}
  </section>`}function ea(t,e){const a=t.margen>=0,o=t.margenPct===null?"":` · ${Math.abs(t.margenPct).toFixed(0)} % de lo que entra`,s=e.meses!==void 0&&e.meses>1?`<div class="mes-bloque-pie"><span>Media ${a?"+":"−"}${m(_(Math.abs(t.margen)/e.meses))}/mes</span></div>`:"",n=t.reservaImprevistos>0?`<div class="mes-bloque-pie"><span>${e.media?"Incluye":"Ya descontados"} ${m(_(t.reservaImprevistos))}${e.media?"/mes":""} para imprevistos</span></div>`:"",i=e.media?`<div class="mes-bloque-pie"><span>En ${e.media.meses} meses: <strong>${e.media.acumulado.margen>=0?"+":"−"}${m(_(Math.abs(e.media.acumulado.margen)))}</strong></span></div>`:"",r=Math.abs(t.rendimientos??0)>=.005?t.rendimientos:0,c=t.margen+r,l=r?`<div class="mes-bloque-pie mes-bloque-nota" title="Intereses de cuentas y rentabilidad de fondos: no cuentan en el margen (no es dinero para gastar), pero sí mueven el saldo. Es la cifra que verás en la gráfica de saldo."><span>Con ${m(zi(r))}${e.media?"/mes":""} de intereses y rentabilidad, el saldo ${c>=0?"sube":"baja"} <strong>${m(_(Math.abs(c)))}</strong>${e.media?"/mes":""}</span></div>`:"";return`<div class="mes-rejilla">
      ${ta("Préstamos","Cuotas y amortizaciones previstas",t.prestamos,e,"mes-bloque--prestamos","prestamos")}
      ${ta("Facturas","Gastos fijos y recurrentes: recibos, alquiler, seguros, suscripciones. Se puede marcar a mano en cada gasto.",t.facturas,e,"mes-bloque--facturas","facturas")}
      ${ta("Otros gastos","El resto de gastos previstos: compra, ocio, puntuales",t.otros,e,"mes-bloque--otros","otros")}
      ${qi(t,e)}
      <section class="mes-bloque mes-bloque--margen ${a?"es-positivo":"es-negativo"}" aria-label="Margen de ahorro esperado">
        <div class="mes-bloque-titulo" title="Ingresos netos menos préstamos, facturas, otros gastos e imprevistos, y menos lo que queda por reservar para imprevistos">Margen de ahorro</div>
        <div class="mes-bloque-total">${a?"+":"−"}${m(_(Math.abs(t.margen)))}</div>
        <div class="mes-bloque-pie"><span>${a?"Te sobra":"Te falta"}${m(o)}</span></div>
        ${s}
        ${i}
        ${n}
        <div class="mes-bloque-pie"><span>Gastos previstos: ${m(_(t.gastosTotales))}${e.media?"/mes":""}</span></div>
        ${l}
      </section>
    </div>`}function ji(t,e,a,o=null,s=!0){return`<div class="card mes-card" data-mes-card>
    <div class="mes-cabecera">
      <div class="card-title" style="margin:0">Este mes · ${m(bt(e))}</div>
      <div class="mes-cabecera-der">
        <span class="mes-ingresos">Entran <strong>${m(_(t.ingresosNetos))}</strong> netos</span>
        ${ds(s)}
        <button type="button" class="btn-secondary btn-sm" data-mes-historico title="Meses anteriores y previsión de los próximos">Otros meses</button>
      </div>
    </div>
    ${ea(t,{hoy:a,estimacion:o,contarImprevistos:s})}
  </div>`}const it={preset:"6",vista:"mes"},ps=36,Ni=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],za=t=>`${Ni[Number(t.slice(5,7))-1]} ${t.slice(2,4)}`,Ri=new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",notation:"compact",maximumFractionDigits:1}),ue=t=>`${t>=0?"+":"−"}${_(Math.abs(t))}`;let ze=[];function ki(){for(const t of ze)try{t.destroy()}catch{}ze=[]}function Li(t,e,a,o){const s=e.slice(0,4);switch(t){case"anio":return _t(`${s}-01`,e);case"aniocompleto":return _t(`${s}-01`,`${s}-12`);case"f3":case"f6":case"f12":return _t(pt(e,1),pt(e,Number(t.slice(1))));case"personalizado":if(a&&o){const[n,i]=a<=o?[a,o]:[o,a],r=_t(n,i);return n>e?r.slice(0,ps):r.slice(-ps)}return _t(pt(e,-5),e);default:{const n=Number(t)||6;return _t(pt(e,-(n-1)),e)}}}function Oi(t){var R;let e=t;const a=()=>e.contarImprevistos!==!1,o=e.doc??document,s=o.getElementById("modal-overlay"),n=zt(o);if(!s||!n)return null;const i=n;(R=o.getElementById("modal-box"))==null||R.classList.add("modal-box--ancho");const r=e.hoy.slice(0,7);let c=[],l=pt(r,-1),u=e.movimientos??[],d=null;try{d=_a(r,{...e,movimientos:u})}catch(z){console.error("[Otros meses] No se ha podido estimar los imprevistos:",z)}function p(){const z=Li(it.preset,r,it.desde,it.hasta);if(z.length===0){c=[];return}const L=z[z.length-1],[O,N]=L.split("-").map(Number),G=`${L}-${String(new Date(O,N,0).getDate()).padStart(2,"0")}`,V=e.generarExtracto(`${z[0]}-01`,G);if(c=Pa(V,e.gastos,e.prestamos,z,e.hoy,{movimientos:u,estimacionPorMes:K=>a()&&d&&d.meses>0&&K>=r?d.mediaMensual:null}),!z.includes(l)){const K=z.filter(Q=>Q<r);l=K.length?K[K.length-1]:z[0]}}function v(){const z=(O,N)=>`<button type="button" class="period-btn${it.preset===O?" active":""}" data-hist-preset="${O}" aria-pressed="${it.preset===O}">${N}</button>`,L=it.preset==="personalizado"?`<div class="hist-rango">
            <label>Desde <input class="form-input" type="month" data-hist-desde value="${m(it.desde??"")}"/></label>
            <label>Hasta <input class="form-input" type="month" data-hist-hasta value="${m(it.hasta??r)}"/></label>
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
      </div>${L}`}function g(){return c.map(({mes:z,desglose:L})=>{const O=it.vista==="mes"&&z===l,N=z===r,G=z>r;return`<button type="button" class="hist-ficha${O?" activa":""}${G?" es-futuro":""}" data-hist-mes="${z}" aria-pressed="${O}"
            title="${m(bt(z))}${N?" (en curso)":G?" (previsión)":""}: gastos ${m(_(L.gastosTotales))}, margen ${m(ue(L.margen))}">
          <span class="hist-ficha-mes">${m(za(z))}${N?"*":""}</span>
          <span class="hist-ficha-margen ${L.margen>=0?"es-positivo":"es-negativo"}">${m(ue(L.margen))}</span>
        </button>`}).join("")}function b(){if(c.length===0)return"";if(it.vista==="media"){const N=c.map(Q=>Q.desglose),G=as(N),V=le(N),K=`${bt(c[0].mes)} – ${bt(c[c.length-1].mes)}`;return`<div class="hist-detalle-cab">
          <div><div class="card-title" style="margin:0">Media mensual · ${c.length} ${c.length===1?"mes":"meses"}</div>
          <div class="text-sm" style="color:var(--text3)">${m(K)}${y()}</div></div>
          <span class="mes-ingresos">Entran <strong>${m(_(G.ingresosNetos))}</strong> netos al mes</span>
        </div>
        ${ea(G,{hoy:e.hoy,media:{meses:c.length,acumulado:V},contarImprevistos:a()})}`}if(it.vista==="acumulado"){const N=le(c.map(V=>V.desglose)),G=`${bt(c[0].mes)} – ${bt(c[c.length-1].mes)}`;return`<div class="hist-detalle-cab">
          <div><div class="card-title" style="margin:0">Acumulado · ${c.length} ${c.length===1?"mes":"meses"}</div>
          <div class="text-sm" style="color:var(--text3)">${m(G)}${y()}</div></div>
          <span class="mes-ingresos">${c.every(V=>V.mes>r)?"Entrarán":"Entran"} <strong>${m(_(N.ingresosNetos))}</strong> netos</span>
        </div>
        ${ea(N,{hoy:e.hoy,meses:c.length,contarImprevistos:a()})}`}const z=c.find(N=>N.mes===l)??c[c.length-1],L=z.mes===r,O=z.mes>r;return`<div class="hist-detalle-cab">
        <div class="card-title" style="margin:0">${m(bt(z.mes))}${L?" · en curso":O?" · previsión":""}</div>
        <span class="mes-ingresos">${O?"Entrarán":L?"Entran":"Entraron"} <strong>${m(_(z.desglose.ingresosNetos))}</strong> netos</span>
      </div>
      ${ea(z.desglose,{hoy:e.hoy,abierto:!0,estimacion:L||O?d:null,contarImprevistos:a()})}`}function y(){const z=c.filter(N=>N.mes>r).length,L=c.some(N=>N.mes===r);if(z===c.length)return" · todo previsión";const O=[L?"incluye el mes en curso":"",z?`${z} ${z===1?"mes":"meses"} de previsión`:""].filter(Boolean);return O.length?` · ${O.join(" y ")}`:""}function f(){if(c.length===0)return{gastos:"",ahorro:""};const z=le(c.map(N=>N.desglose)),L=c.reduce((N,G)=>G.desglose.margen<N.desglose.margen?G:N),O=c.reduce((N,G)=>G.desglose.gastosTotales>N.desglose.gastosTotales?G:N);return{gastos:`Gastos por mes, de ${bt(c[0].mes)} a ${bt(c[c.length-1].mes)}. El mes de más gasto es ${bt(O.mes)}, con ${_(O.desglose.gastosTotales)}.`,ahorro:`Margen de ahorro de cada mes y acumulado. En el periodo: ${ue(z.margen)}. El peor mes es ${bt(L.mes)}, con ${ue(L.desglose.margen)}.`}}function h(){ki(),p();const z=f(),L=c.length?le(c.map(N=>N.desglose)):null,O=typeof globalThis.Chart=="function";i.innerHTML=`
      <div class="modal-title">Otros meses</div>
      ${v()}
      ${c.length===0?'<p class="text-sm" style="margin-top:14px">Elige un mes de inicio anterior o igual al de fin.</p>':`
      <section class="hist-grafica">
        <div class="hist-grafica-cab">
          <h3 class="hist-titulo">Gastos por mes</h3>
          <span class="text-sm" style="color:var(--text3)">Toca un mes para ver su desglose</span>
        </div>
        <div class="hist-estimacion">${d&&d.meses>0?`<span><span class="mes-punto" style="--grupo:${ht.imprevistos}" aria-hidden="true"></span>Imprevistos estimados: <strong>${m(_(d.mediaMensual))}/mes</strong> · media de lo marcado en ${d.meses} ${d.meses===1?"mes":"meses"} (${m(_(d.total))} en total)</span>${ds(a())}`:"Marca gastos o movimientos como «Imprevisto» y aquí aparecerá cuánto suelen costarte al mes."}
        </div>
        ${O?`<div class="hist-lienzo"><canvas data-hist-gastos role="img" aria-label="${m(z.gastos)}"></canvas></div>`:""}
      </section>
      <section class="hist-grafica">
        <div class="hist-grafica-cab">
          <h3 class="hist-titulo">Impacto en el ahorro</h3>
          <span class="hist-total ${L&&L.margen>=0?"es-positivo":"es-negativo"}">Acumulado ${m(ue((L==null?void 0:L.margen)??0))}</span>
        </div>
        ${O?`<div class="hist-lienzo hist-lienzo--bajo"><canvas data-hist-ahorro role="img" aria-label="${m(z.ahorro)}"></canvas></div>`:""}
      </section>
      <div class="hist-fichas" role="group" aria-label="Meses del periodo">${g()}</div>
      ${c.some(N=>N.mes===r)?'<div class="text-sm" style="color:var(--text3);margin-top:4px">* Mes en curso: incluye lo que queda por cargar.</div>':""}
      ${c.some(N=>N.mes>r)?`<div class="text-sm" style="color:var(--text3);margin-top:4px">Los meses de la zona «Previsión» salen de lo que tienes configurado (gastos, nóminas y préstamos)${a()&&d&&d.meses>0?`, y cada uno reserva ${m(_(d.mediaMensual))} para imprevistos`:""}.</div>`:""}
      <div class="hist-filtros hist-vista" role="group" aria-label="Qué desglose ver">
        <button type="button" class="period-btn${it.vista==="mes"?" active":""}" data-hist-vista="mes" aria-pressed="${it.vista==="mes"}">Mes seleccionado</button>
        <button type="button" class="period-btn${it.vista==="media"?" active":""}" data-hist-vista="media" aria-pressed="${it.vista==="media"}">Media del periodo</button>
        <button type="button" class="period-btn${it.vista==="acumulado"?" active":""}" data-hist-vista="acumulado" aria-pressed="${it.vista==="acumulado"}">Acumulado del periodo</button>
      </div>
      <div data-hist-detalle>${b()}</div>`}`,O&&c.length>0&&k()}function C(z){l=z,it.vista="mes";const L=i.querySelector(".hist-fichas");L&&(L.innerHTML=g()),i.querySelectorAll("[data-hist-vista]").forEach(N=>{const G=N.dataset.histVista==="mes";N.classList.toggle("active",G),N.setAttribute("aria-pressed",String(G))});const O=i.querySelector("[data-hist-detalle]");O&&(O.innerHTML=b()),F()}const S="#8b98ad",x="rgba(255,255,255,0.06)",E="#141b27",M="#2ee6a8",I="#ff6b6b",A="#c9d3e3",q="#e5b73b",P=(z,L)=>{const O=parseInt(z.slice(1),16);return`rgba(${O>>16&255}, ${O>>8&255}, ${O&255}, ${L})`},w=(z,L,O=1)=>{var N;return it.vista!=="mes"||((N=c[L])==null?void 0:N.mes)===l?P(z,O):P(z,O*.4)},$=.38,j=()=>c.some(z=>z.desglose.reservaImprevistos>0);function F(){const[z,L]=ze;if(z){const O=[ht.prestamos,ht.facturas,ht.otros,ht.imprevistos,ht.imprevistos],N=[1,1,1,1,$];z.data.datasets.forEach((G,V)=>G.backgroundColor=c.map((K,Q)=>w(O[V],Q,N[V]))),z.update("none")}if(L){const O=L.data.datasets[0];O.backgroundColor=c.map((N,G)=>w(N.desglose.margen>=0?M:I,G)),L.update("none")}}const D=z=>({position:"top",align:"start",labels:{color:"#c9d3e3",boxWidth:10,boxHeight:10,usePointStyle:!0,font:{size:12},generateLabels:L=>L.data.datasets.map((O,N)=>({text:O.label??"",fillStyle:z[N],strokeStyle:z[N],lineWidth:0,pointStyle:"rectRounded",fontColor:"#c9d3e3",hidden:!L.isDatasetVisible(N),datasetIndex:N}))}}),T={id:"zonaPrevision",beforeDatasetsDraw(z){const L=c.findIndex(K=>K.mes>r);if(L<0)return;const{ctx:O,chartArea:N,scales:G}=z,V=L===0?N.left:(G.x.getPixelForValue(L-1)+G.x.getPixelForValue(L))/2;O.save(),O.fillStyle="rgba(255,255,255,0.035)",O.fillRect(V,N.top,N.right-V,N.bottom-N.top),O.strokeStyle="rgba(255,255,255,0.18)",O.setLineDash([3,3]),O.beginPath(),O.moveTo(V,N.top),O.lineTo(V,N.bottom),O.stroke(),O.setLineDash([]),O.fillStyle=S,O.font="11px system-ui, sans-serif",O.textBaseline="bottom",O.fillText("Previsión",V+6,N.bottom-4),O.restore()}};function k(){const z=globalThis.Chart,L=c.map(W=>W.mes===r?`${za(W.mes)}*`:za(W.mes)),O=W=>({x:{stacked:W,grid:{display:!1},ticks:{color:S,font:{size:11}},border:{color:x}},y:{stacked:W,grid:{color:x},border:{display:!1},ticks:{color:S,font:{size:11},maxTicksLimit:5,callback:X=>Ri.format(X)}}}),G={responsive:!0,maintainAspectRatio:!1,animation:{duration:250},interaction:{mode:"index",intersect:!1},onClick:(W,X,dt)=>{const wt=dt.getElementsAtEventForMode(W,"index",{intersect:!1},!0);wt.length>0&&c[wt[0].index]&&C(c[wt[0].index].mes)},onHover:(W,X)=>{var wt;const dt=(wt=W.native)==null?void 0:wt.target;dt&&(dt.style.cursor=X.length?"pointer":"default")}},V=W=>({backgroundColor:"#0d131d",borderColor:"rgba(255,255,255,0.12)",borderWidth:1,titleColor:"#eef3fb",bodyColor:"#c9d3e3",footerColor:"#8b98ad",padding:10,callbacks:{title:X=>bt(c[X[0].dataIndex].mes),label:X=>` ${X.dataset.label}: ${_(X.raw)}`,...W?{footer:X=>W(X[0].dataIndex)}:{}}}),K=i.querySelector("[data-hist-gastos]");if(K){const W=(X,dt,wt,oe,H=1)=>({label:X,data:wt,backgroundColor:c.map((Y,tt)=>w(dt,tt,H)),borderColor:E,borderWidth:{top:2},borderSkipped:"bottom",borderRadius:oe?{topLeft:4,topRight:4}:0,maxBarThickness:38});ze.push(new z(K,{type:"bar",data:{labels:L,datasets:[W("Préstamos",ht.prestamos,c.map(X=>X.desglose.prestamos.total),!1),W("Facturas",ht.facturas,c.map(X=>X.desglose.facturas.total),!1),W("Otros gastos",ht.otros,c.map(X=>X.desglose.otros.total),!1),W("Imprevistos",ht.imprevistos,c.map(X=>X.desglose.imprevistos.total),!j()),...j()?[W("Imprevistos estimados",ht.imprevistos,c.map(X=>X.desglose.reservaImprevistos),!0,$)]:[]]},plugins:[T],options:{...G,scales:O(!0),plugins:{legend:D([ht.prestamos,ht.facturas,ht.otros,ht.imprevistos,P(ht.imprevistos,$)]),tooltip:V(X=>`Total: ${_(c[X].desglose.gastosTotales+c[X].desglose.reservaImprevistos)}`)}}}))}const Q=i.querySelector("[data-hist-ahorro]");if(Q){let W=0;const X=c.map(H=>W=Math.round((W+H.desglose.margen)*100)/100),dt=c.some(H=>Math.abs(H.desglose.rendimientos??0)>=.005);let wt=0;const oe=c.map(H=>wt=Math.round((wt+H.desglose.margen+(H.desglose.rendimientos??0))*100)/100);ze.push(new z(Q,{type:"bar",data:{labels:L,datasets:[{type:"bar",label:"Margen del mes",data:c.map(H=>H.desglose.margen),backgroundColor:c.map((H,Y)=>w(H.desglose.margen>=0?M:I,Y)),borderRadius:4,borderSkipped:!1,maxBarThickness:38,order:2},{type:"line",label:"Ahorro acumulado",data:X,borderColor:A,backgroundColor:A,borderWidth:2,pointRadius:4,pointHoverRadius:6,pointBorderColor:E,pointBorderWidth:2,tension:0,order:1},...dt?[{type:"line",label:"Saldo (con intereses)",data:oe,borderColor:q,backgroundColor:q,borderWidth:2,borderDash:[6,4],pointRadius:3,pointHoverRadius:5,pointBorderColor:E,pointBorderWidth:2,tension:0,order:0}]:[]]},plugins:[T],options:{...G,scales:O(!1),plugins:{legend:D([M,A,q]),tooltip:V(H=>{const Y=c[H].desglose,ut=[Y.margenPct===null?"":`${Y.margenPct.toFixed(0)} % de lo que ${c[H].mes>r?"entrará":"entra"}`];return Y.reservaImprevistos>0&&ut.push(`Descontados ${_(Y.reservaImprevistos)} para imprevistos`),Math.abs(Y.rendimientos??0)>=.005&&ut.push(`Intereses y rentabilidad: ${ue(Y.rendimientos)} (fuera del margen)`),ut.filter(Boolean).join(`
`)})}}}))}}return B(i,"[data-hist-preset]",z=>{const L=z.getAttribute("data-hist-preset");if(it.preset=L,L==="personalizado"){const O=c.map(N=>N.mes);it.desde=it.desde??O[0]??pt(r,-5),it.hasta=it.hasta??O[O.length-1]??pt(r,6)}h()}),et(i,"[data-hist-desde], [data-hist-hasta]",()=>{var O,N;const z=(O=i.querySelector("[data-hist-desde]"))==null?void 0:O.value,L=(N=i.querySelector("[data-hist-hasta]"))==null?void 0:N.value;z&&(it.desde=z),L&&(it.hasta=L),h()}),et(i,"[data-contar-imprevistos]",z=>{var N;const L=z.checked;let O=null;try{O=(N=e.onContarImprevistos)==null?void 0:N.call(e,L)}catch(G){console.error("[Otros meses] No se ha podido cambiar «Contar imprevistos»:",G)}e=O?{...O,doc:e.doc}:{...e,contarImprevistos:L},u=e.movimientos??[],h()}),B(i,"[data-hist-mes]",z=>C(z.getAttribute("data-hist-mes"))),B(i,"[data-hist-vista]",z=>{it.vista=z.getAttribute("data-hist-vista"),i.querySelectorAll("[data-hist-vista]").forEach(N=>{const G=N.dataset.histVista===it.vista;N.classList.toggle("active",G),N.setAttribute("aria-pressed",String(G))});const L=i.querySelector(".hist-fichas");L&&(L.innerHTML=g());const O=i.querySelector("[data-hist-detalle]");O&&(O.innerHTML=b()),F()}),h(),s.classList.remove("hidden"),i}const mt={preset:"alrededor"};function qa(t,e,a,o){const s=e.slice(0,7);switch(t){case"ultimos12":return{desde:`${pt(s,-11)}-01`,hasta:e};case"anio":return{desde:`${e.slice(0,4)}-01-01`,hasta:`${e.slice(0,4)}-12-31`};case"proximos12":return{desde:Lt(e,1),hasta:Ut(pt(s,12))};case"personalizado":return a&&o?a<=o?{desde:a,hasta:o}:{desde:o,hasta:a}:{desde:`${pt(s,-6)}-01`,hasta:Ut(pt(s,6))};default:return{desde:`${pt(s,-6)}-01`,hasta:Ut(pt(s,6))}}}const Bi=(t,e,a)=>`informe-${t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"financeapp"}-${e}-a-${a}.html`;function Hi(t){const e=t.doc??document,a=t.win??window,o=e.getElementById("modal-overlay"),s=zt(e);if(!o||!s)return null;const n=s;function i(){const l=qa(mt.preset,t.hoy,mt.desde,mt.hasta),u=(d,p,v)=>`<label class="inf-opcion${mt.preset===d?" activa":""}">
        <input type="radio" name="inf-periodo" value="${d}"${mt.preset===d?" checked":""}/>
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
        ${u("anio",`Todo ${t.hoy.slice(0,4)}`,"Del 1 de enero al 31 de diciembre")}
        ${u("proximos12","Los próximos 12 meses","Solo previsión, desde mañana")}
        ${u("personalizado","Elegir fechas","Cualquier periodo, antes o después de hoy")}
      </fieldset>
      ${mt.preset==="personalizado"?`<div class="grid-2 mt-8">
              <div class="form-group"><label class="form-label" for="inf-desde">Desde</label><input class="form-input" type="date" id="inf-desde" value="${m(l.desde)}"/></div>
              <div class="form-group"><label class="form-label" for="inf-hasta">Hasta</label><input class="form-input" type="date" id="inf-hasta" value="${m(l.hasta)}"/></div>
            </div>`:`<p class="text-sm mt-8" style="color:var(--text3)">Del ${m(l.desde)} al ${m(l.hasta)}</p>`}
      <div class="flex gap-8 mt-16" style="justify-content:flex-end;flex-wrap:wrap">
        <button type="button" class="btn-secondary" data-inf-descargar>Descargar</button>
        <button type="button" class="btn-primary" data-inf-ver>Ver informe</button>
      </div>`}function r(){const l=qa(mt.preset,t.hoy,mt.desde,mt.hasta);try{return{html:t.construir(l.desde,l.hasta),...l}}catch(u){return console.error("[informe] No se ha podido generar:",u),U("No se ha podido generar el informe","err"),null}}function c(l){const u=URL.createObjectURL(new Blob([l.html],{type:"text/html;charset=utf-8"})),d=e.createElement("a");d.href=u,d.download=Bi(t.proyecto,l.desde,l.hasta),e.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(u),6e4)}return et(n,'input[name="inf-periodo"]',l=>{if(mt.preset=l.value,mt.preset==="personalizado"&&!mt.desde){const u=qa("alrededor",t.hoy);mt.desde=u.desde,mt.hasta=u.hasta}i()}),et(n,"#inf-desde, #inf-hasta",()=>{var l,u;mt.desde=((l=n.querySelector("#inf-desde"))==null?void 0:l.value)||mt.desde,mt.hasta=((u=n.querySelector("#inf-hasta"))==null?void 0:u.value)||mt.hasta}),B(n,"[data-inf-ver]",()=>{const l=r();if(!l)return;const u=URL.createObjectURL(new Blob([l.html],{type:"text/html;charset=utf-8"}));a.open(u,"_blank")||(c(l),U("El navegador no ha dejado abrir una pestaña: el informe se ha descargado")),setTimeout(()=>URL.revokeObjectURL(u),6e4)}),B(n,"[data-inf-descargar]",()=>{const l=r();l&&(c(l),U("Informe descargado"))}),i(),o.classList.remove("hidden"),n}const St=t=>Math.round(t*100),at=t=>t/100,ja=t=>t.tipo==="ingreso"?Math.abs(t.cuantia):-Math.abs(t.cuantia),aa=(t,e)=>t<e?t:e,Gi=(t,e)=>t>e?t:e,Vi=t=>`${t<0?"−":"+"}${_(Math.abs(t))}`;function Ui(t){const e=t.hoy??ot(),a=t.desde,o=t.hasta<t.desde?t.desde:t.hasta,s=Lt(o,1),n=(H,Y)=>St(t.saldoEnFecha(H,Y)),i=H=>t.cuentas.reduce((Y,tt)=>Y+n(tt,H),0),r=(H,Y)=>t.ultimoSaldoConocido(H,Y)||null,c=t.cuentas.map(H=>r(H,e)??"").reduce((H,Y)=>Y>H?Y:H,""),l=!c||c<a?a:aa(c,s),u=l>a,d=l<=o,p=t.generarExtracto(a,o,e).filter(H=>H.fecha>=a&&H.fecha<=o).sort((H,Y)=>H.fecha.localeCompare(Y.fecha)),v=H=>H.reduce((Y,tt)=>Y+St(ja(tt)),0),g=(H,Y)=>p.filter(tt=>tt.fecha>=H&&tt.fecha<Y),b=H=>{const Y=Xe(H,t.gastos,t.prestamos,e),tt=v(H),ut=St(Y.ingresosNetos),se=St(Y.gastosTotales),kt=H.filter(ne=>ne.sourceType===ce).reduce((ne,Me)=>ne+St(Math.abs(Me.cuantia)),0);return{d:Y,total:tt,ingresos:ut,gastos:se,reserva:kt,otros:tt-(ut-se-kt)}},y=i(a),f=b(g(a,l)),h=b(g(l,s)),C=y+f.total,S=u?i(l):y,x=u?S-C:0,E=S+h.total,M=h.reserva,I=[{concepto:`Saldo real al empezar (${a})`,importe:at(y),saldo:!0}],A=(H,Y)=>{const tt=Y?` ${Y}`:"";I.push({concepto:`Ingresos previstos${tt}`,nota:"netos de retenciones de nómina",importe:at(H.ingresos)},{concepto:`Gastos previstos${tt}`,importe:-at(H.gastos)}),H.otros&&I.push({concepto:`Intereses y traspasos previstos${tt}`,importe:at(H.otros)}),H.reserva&&I.push({concepto:"Reserva para imprevistos",nota:t.imprevistos&&t.imprevistos.meses>0?`media de ${t.imprevistos.meses} ${t.imprevistos.meses===1?"mes":"meses"}`:void 0,importe:-at(H.reserva)})};let q=0;u&&(A(f,"hasta el corte"),I.push({concepto:`Saldo previsto al ${l}`,importe:at(C),saldo:!0}),I.push({concepto:"Diferencia con el saldo real",nota:x>=0?"tienes más de lo que preveías":"tienes menos de lo que preveías",importe:at(x)}),q=I.length,I.push({concepto:`Saldo real al ${l}`,nota:"último saldo real conocido",importe:at(S),saldo:!0}));let P=I.length;d&&(A(h,u?"desde el corte":""),P=I.length,I.push({concepto:`Saldo previsto al final (${o})`,importe:at(E),saldo:!0}));const w=u?[{nombre:"Ingresos netos",importe:at(f.ingresos)},{nombre:"Préstamos",importe:-f.d.prestamos.total},{nombre:"Facturas",importe:-f.d.facturas.total},{nombre:"Otros gastos",importe:-f.d.otros.total},{nombre:"Imprevistos",importe:-f.d.imprevistos.total},{nombre:"Intereses y traspasos",importe:at(f.otros)}].filter(H=>St(H.importe)!==0):[],$=[];let j=y,F=y;for(const H of _t(a.slice(0,7),o.slice(0,7))){const Y=Gi(`${H}-01`,a),tt=aa(Lt(Ut(H),1),s),ut=b(g(Y,tt)),se=j;let kt,ne=0,Me;if(tt<=l)Me="real",kt=i(tt),ne=kt-se-ut.total;else if(Y>=l)Me="previsto",kt=se+ut.total;else{Me="en-curso";const va=v(g(Y,l));ne=S-(se+va),kt=S+(ut.total-va)}F+=ut.total;const Wd=Lt(tt,-1);$.push({mes:H,tipo:Me,saldoInicial:at(se),ingresos:at(ut.ingresos),gastos:at(ut.gastos+ut.reserva),reserva:at(ut.reserva),otros:at(ut.otros),desviacion:at(ne),saldoFinal:at(kt),saldoPrevistoDesdeInicio:at(F),conSaldoReal:t.cuentas.some(va=>{const ho=r(va,aa(tt,l));return!!ho&&ho>Y&&ho<=Lt(Wd,1)})}),j=kt}const D=H=>{const Y=new Map;for(const tt of H)Y.set(tt.cuenta||"",(Y.get(tt.cuenta||"")??0)+St(ja(tt)));return Y},T=D(g(a,l)),k=D(g(l,s)),R=new Set(t.cuentas.map(H=>H._id)),z=H=>[...H].filter(([Y])=>!R.has(Y)).reduce((Y,[,tt])=>Y+tt,0),L=t.cuentas.map(H=>{const Y=n(H,a),tt=u?n(H,l):Y,ut=Y+(T.get(H._id)??0);return{_id:H._id,nombre:H.nombre,saldoInicio:at(Y),saldoReal:at(tt),saldoPrevisto:at(u?ut:Y),diferencia:u?at(tt-ut):0,saldoFinal:at(tt+(k.get(H._id)??0)),ultimoDato:r(H,e)}});let O=null;if(d){let H=S,Y={saldo:H,fecha:l};for(const tt of g(l,s))H+=St(ja(tt)),H<Y.saldo&&(Y={saldo:H,fecha:tt.fecha});O={saldo:at(Y.saldo),fecha:Y.fecha}}const N=[{fecha:a,real:at(y),previstoInicio:at(y)}];u||(N[0]={fecha:a,prevision:at(y)});for(const H of $){const Y=aa(Ut(H.mes),o);H.tipo==="real"?N.push({fecha:Y,real:H.saldoFinal,previstoInicio:H.saldoPrevistoDesdeInicio}):H.tipo==="en-curso"?(N.push({fecha:l,real:at(S),previstoInicio:at(C),prevision:at(S)}),N.push({fecha:Y,previstoInicio:H.saldoPrevistoDesdeInicio,prevision:H.saldoFinal})):N.push({fecha:Y,prevision:H.saldoFinal})}const G=[...N].reverse().find(H=>H.real!==void 0);G&&d&&G.prevision===void 0&&(G.prevision=G.real);const V=(H,Y)=>Math.abs(H-Y)<=1,K=H=>H.reduce((Y,tt)=>Y+(tt.saldo?0:St(tt.importe)),0),Q=[];u&&Q.push({ok:V(y+K(I.slice(1,q)),S),texto:"El saldo real al empezar más lo previsto y la diferencia da el saldo real del corte."}),d&&Q.push({ok:V(S+K(I.slice(q+1,P)),E),texto:`El saldo ${u?"real del corte":"real al empezar"} más lo previsto da el saldo final.`});const W=$[$.length-1];Q.push({ok:!W||V(St(W.saldoFinal),E),texto:"La tabla mes a mes acaba en el mismo saldo que el puente."});const X=H=>L.reduce((Y,tt)=>Y+St(tt[H]),0);if(Q.push({ok:V(X("saldoReal"),S)&&V(X("saldoPrevisto")+(u?z(T):0),C)&&V(X("saldoFinal")+z(k),E),texto:"La suma de las cuentas da el saldo total: el real, el previsto y el final."}),t.cuadroDeMando&&d){const H=t.cuadroDeMando,Y=V(St(H.saldoFinal),E);Q.push({ok:Y,texto:Y?"El saldo final coincide con el del cuadro de mando.":`El cuadro de mando prevé ${_(H.saldoFinal)} al final (${Vi(H.saldoFinal-at(E))} respecto al informe).`})}const dt=[],wt=Lt(e,-30);for(const H of L)H.ultimoDato?H.ultimoDato<wt&&dt.push(`«${H.nombre}»: el último saldo real es del ${H.ultimoDato}. Actualízalo en Cuentas para que la comparación llegue hasta hoy.`):dt.push(`«${H.nombre}» no tiene ningún saldo real: cuenta como 0 €.`);const oe=$.filter(H=>H.tipo==="real"&&!H.conSaldoReal).map(H=>H.mes);return oe.length&&u&&dt.push(`Sin ningún saldo real anotado en ${oe.join(", ")}: la diferencia de ${oe.length===1?"ese mes":"esos meses"} aparece en el siguiente que sí lo tiene.`),u&&l<e&&l<=o&&dt.push(`El último saldo real es del ${l}: desde ese día hasta hoy el informe ya es previsión.`),{proyecto:t.proyecto,generadoEl:ot(),desde:a,hasta:o,hoy:e,corte:l,tienePasado:u,tieneFuturo:d,saldoInicio:at(y),saldoPrevistoCorte:at(C),saldoCorte:at(S),diferencia:at(x),saldoFinal:at(E),reservaImprevistos:at(M),puente:I,previstoPasado:w,meses:$,cuentas:L,minimo:O,serie:N,comprobaciones:Q,avisos:dt,imprevistos:t.imprevistos??null,contarImprevistos:t.contarImprevistos!==!1}}const rt=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Yi=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],ms=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],yt=t=>{const[e,a,o]=t.split("-").map(Number);return`${o} ${ms[a-1]} ${e}`},Wi=t=>{const[e,a]=t.split("-").map(Number);return`${Yi[a-1]} ${e}`},lt=t=>rt(_(t)),qt=t=>`${t>.004?"+":t<-.004?"−":""}${rt(_(Math.abs(t)))}`,Wt=t=>t>.004?"pos":t<-.004?"neg":"",jt={real:"#1f6fd1",previstoInicio:"#8a94a6",prevision:"#0f9d6b",hoy:"#b4232c"};function Ki(t){const e=t.serie;if(e.length<2)return"";const a=760,o=260,s={izq:70,der:16,arr:14,aba:30},n=I=>new Date(`${I}T00:00:00`).getTime(),i=n(e[0].fecha),r=n(e[e.length-1].fecha),c=e.flatMap(I=>[I.real,I.previstoInicio,I.prevision].filter(A=>A!==void 0));t.minimo&&c.push(t.minimo.saldo);let l=Math.min(...c),u=Math.max(...c);const d=(u-l)*.08||Math.abs(u)*.05||1;l-=d,u+=d;const p=I=>s.izq+(n(I)-i)/Math.max(1,r-i)*(a-s.izq-s.der),v=I=>s.arr+(1-(I-l)/(u-l))*(o-s.arr-s.aba),g=(I,A)=>{const q=e.filter($=>$[I]!==void 0);if(q.length<2)return"";const P=q.map(($,j)=>`${j?"L":"M"}${p($.fecha).toFixed(1)},${v($[I]).toFixed(1)}`).join(" "),w=q.map($=>`<circle cx="${p($.fecha).toFixed(1)}" cy="${v($[I]).toFixed(1)}" r="3" fill="${jt[I]}"/>`).join("");return`<path d="${P}" fill="none" stroke="${jt[I]}" stroke-width="2" ${A}/>${w}`},b=new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",notation:"compact",maximumFractionDigits:1}),f=Array.from({length:5},(I,A)=>l+(u-l)*A/4).map(I=>`<line x1="${s.izq}" x2="${a-s.der}" y1="${v(I).toFixed(1)}" y2="${v(I).toFixed(1)}" stroke="#e6e9ef"/><text x="${s.izq-8}" y="${(v(I)+4).toFixed(1)}" text-anchor="end" class="eje">${rt(b.format(I))}</text>`).join(""),h=e.map(I=>I.fecha),C=Math.max(1,Math.ceil(h.length/8)),S=h.filter((I,A)=>A%C===0||A===h.length-1).map(I=>{const[A,q]=I.split("-").map(Number);return`<text x="${p(I).toFixed(1)}" y="${o-8}" text-anchor="middle" class="eje">${ms[q-1]} ${String(A).slice(2)}</text>`}).join(""),x=t.tienePasado&&t.tieneFuturo?`<line x1="${p(t.corte).toFixed(1)}" x2="${p(t.corte).toFixed(1)}" y1="${s.arr}" y2="${o-s.aba}" stroke="${jt.hoy}" stroke-dasharray="3 3"/><text x="${(p(t.corte)+4).toFixed(1)}" y="${s.arr+10}" class="eje" fill="${jt.hoy}">último saldo real</text>`:"",E=t.minimo?`<circle cx="${p(t.minimo.fecha).toFixed(1)}" cy="${v(t.minimo.saldo).toFixed(1)}" r="5" fill="none" stroke="${jt.hoy}" stroke-width="2"/>`:"",M=`Saldo real de ${lt(t.saldoInicio)} al empezar${t.tienePasado?` y ${lt(t.saldoCorte)} el ${rt(yt(t.corte))}`:""}; previsto ${lt(t.saldoFinal)} al final.`;return`<figure class="grafica">
    <svg viewBox="0 0 ${a} ${o}" role="img" aria-label="${M}">
      ${f}${S}${x}
      ${g("previstoInicio",'stroke-dasharray="2 4"')}
      ${g("real","")}
      ${g("prevision",'stroke-dasharray="7 4"')}
      ${E}
    </svg>
    <figcaption>
      <span><i style="background:${jt.real}"></i>Saldo real</span>
      ${t.tienePasado?`<span><i class="punteada" style="border-color:${jt.previstoInicio}"></i>Lo previsto al empezar el periodo</span>`:""}
      ${t.tieneFuturo?`<span><i class="discontinua" style="border-color:${jt.prevision}"></i>Previsión desde el último saldo real</span>`:""}
      ${t.minimo?'<span><i class="anillo"></i>Saldo mínimo previsto</span>':""}
    </figcaption>
  </figure>`}function Ji(t){return`<div class="tabla-ancha"><table class="puente"><tbody>${t.map(a=>a.saldo?`<tr class="saldo"><th scope="row">${rt(a.concepto)}</th><td class="num">${lt(a.importe)}</td></tr>`:`<tr><th scope="row">${rt(a.concepto)}${a.nota?`<span class="nota">${rt(a.nota)}</span>`:""}</th><td class="num ${Wt(a.importe)}">${qt(a.importe)}</td></tr>`).join("")}</tbody></table></div>`}function Qi(t){const e={real:"Real","en-curso":"Real + previsto",previsto:"Previsto"},a=t.some(s=>s.tipo!=="previsto"),o=t.map(s=>`<tr class="${s.tipo}">
      <th scope="row">${rt(Wi(s.mes))}<span class="nota">${e[s.tipo]}${s.tipo!=="previsto"&&!s.conSaldoReal?" · sin saldo anotado":""}${s.reserva>0?` · gastos con ${lt(s.reserva)} de reserva para imprevistos`:""}</span></th>
      <td class="num">${lt(s.saldoInicial)}</td>
      <td class="num pos">${lt(s.ingresos)}</td>
      <td class="num neg">${lt(s.gastos)}</td>
      <td class="num tenue">${qt(s.otros)}</td>
      ${a?`<td class="num ${Wt(s.desviacion)}">${s.tipo==="previsto"?"—":qt(s.desviacion)}</td>`:""}
      <td class="num fuerte">${lt(s.saldoFinal)}</td>
    </tr>`).join("");return`<div class="tabla-ancha"><table class="datos meses">
    <thead><tr>
      <th>Mes</th><th class="num">Saldo inicial</th><th class="num" title="Ingresos previstos, netos">Ingresos</th><th class="num" title="Gastos previstos">Gastos</th>
      <th class="num" title="Intereses y traspasos previstos: lo que mueve el saldo sin ser ingreso ni gasto">Otros</th>
      ${a?'<th class="num" title="Saldo real menos el saldo que daban las previsiones">Diferencia</th>':""}
      <th class="num">Saldo final</th>
    </tr></thead>
    <tbody>${o}</tbody>
  </table></div>
  <p class="pie-tabla">Ingresos y gastos son siempre los previstos. En cada fila, saldo inicial + ingresos − gastos + otros${a?" + diferencia":""} = saldo final. ${a?"En los meses pasados el saldo final es el real de tus cuentas, y la diferencia es lo que no explican las previsiones.":""} En los meses de previsión, el saldo final es el previsto.</p>`}function Xi(t){if(!t.tienePasado)return"";const e=t.previstoPasado.map(o=>`<tr><th scope="row">${rt(o.nombre)}</th><td class="num ${Wt(o.importe)}">${qt(o.importe)}</td></tr>`).join(""),a=t.saldoPrevistoCorte-t.saldoInicio;return`<section>
    <h2>2 · El pasado: saldo previsto frente a saldo real</h2>
    <p class="intro">Del ${rt(yt(t.desde))} al ${rt(yt(t.corte))}, el último saldo real que tienes anotado. Lo real es el saldo de tus cuentas; lo previsto, lo que tus estimaciones, nóminas y préstamos decían que pasaría con él. No se mira movimiento a movimiento: solo si el saldo cuadra.</p>
    <div class="cifras">
      <div><span>Debías tener</span><strong>${lt(t.saldoPrevistoCorte)}</strong><em>saldo al empezar + lo previsto</em></div>
      <div><span>Tienes</span><strong>${lt(t.saldoCorte)}</strong><em>saldo real · ${rt(yt(t.corte))}</em></div>
      <div class="${Wt(t.diferencia)}"><span>Diferencia</span><strong>${qt(t.diferencia)}</strong><em>${t.diferencia>=0?"mejor de lo previsto":"peor de lo previsto"}</em></div>
    </div>
    ${e?`<h3>Lo que estaba previsto en ese tramo</h3>
    <div class="tabla-ancha"><table class="datos"><thead><tr><th>Grupo</th><th class="num">Previsto</th></tr></thead>
      <tbody>${e}</tbody>
      <tfoot><tr><th scope="row">Total previsto</th><td class="num ${Wt(a)}">${qt(a)}</td></tr></tfoot>
    </table></div>
    <p class="pie-tabla">Solo previsto: el informe no reparte la diferencia entre grupos, porque se hace contra el saldo de las cuentas. Mira en la tabla mes a mes en qué meses aparece.</p>`:""}
  </section>`}function Zi(t){const e=t.tienePasado,a=t.cuentas.map(i=>`<tr><th scope="row">${rt(i.nombre)}</th>
      <td class="num">${lt(i.saldoInicio)}</td>
      ${e?`<td class="num">${lt(i.saldoPrevisto)}</td><td class="num">${lt(i.saldoReal)}</td><td class="num ${Wt(i.diferencia)}">${qt(i.diferencia)}</td>`:""}
      <td class="num">${t.tieneFuturo?lt(i.saldoFinal):"—"}</td>
      <td>${i.ultimoDato?rt(yt(i.ultimoDato)):"ninguno"}</td></tr>`).join(""),o=t.cuentas.reduce((i,r)=>i+r.saldoPrevisto,0),s=t.cuentas.reduce((i,r)=>i+r.saldoFinal,0),n=e&&Math.abs(o-t.saldoPrevistoCorte)>=.01||Math.abs(s-t.saldoFinal)>=.01;return`<section>
    <h2>4 · Cuentas</h2>
    <div class="tabla-ancha"><table class="datos"><thead><tr><th>Cuenta</th><th class="num">Al empezar</th>
      ${e?`<th class="num">Previsto al ${rt(yt(t.corte))}</th><th class="num">Real al ${rt(yt(t.corte))}</th><th class="num">Diferencia</th>`:""}
      <th class="num">Al final (previsto)</th><th>Último saldo anotado</th></tr></thead>
      <tbody>${a}</tbody>
      <tfoot><tr><th scope="row">Total</th><td class="num">${lt(t.saldoInicio)}</td>
      ${e?`<td class="num">${lt(t.saldoPrevistoCorte)}</td><td class="num">${lt(t.saldoCorte)}</td><td class="num ${Wt(t.diferencia)}">${qt(t.diferencia)}</td>`:""}
      <td class="num">${t.tieneFuturo?lt(t.saldoFinal):"—"}</td><td></td></tr></tfoot>
    </table></div>
    ${n?'<p class="pie-tabla">El total no es la suma de las filas porque hay previsiones sin cuenta asignada o de cuentas archivadas: cuentan en el total, no en ninguna fila.</p>':""}
  </section>`}function tr(t){const e=`Informe · ${t.proyecto} · ${yt(t.desde)} – ${yt(t.hasta)}`,a=t.comprobaciones.map(n=>`<li class="${n.ok?"ok":"mal"}"><span aria-hidden="true">${n.ok?"✓":"✗"}</span> ${rt(n.texto)}${n.ok?"":" <strong>No cuadra.</strong>"}</li>`).join(""),o=t.avisos.map(n=>`<li>${rt(n)}</li>`).join(""),s=t.tieneFuturo?`<div><span>Previsto al final</span><strong>${lt(t.saldoFinal)}</strong><em>${rt(yt(t.hasta))}${t.reservaImprevistos>0?` · apartados ${lt(t.reservaImprevistos)} para imprevistos`:""}</em></div>

       ${t.minimo?`<div class="${t.minimo.saldo<0?"neg":""}"><span>Saldo mínimo previsto</span><strong>${lt(t.minimo.saldo)}</strong><em>${rt(yt(t.minimo.fecha))}</em></div>`:""}`:"";return`<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${rt(e)}</title>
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
  figcaption i.anillo { width: 10px; height: 10px; border: 2px solid ${jt.hoy}; border-radius: 50%; }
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
    <h1>Informe financiero · ${rt(t.proyecto)}</h1>
    <p>Del ${rt(yt(t.desde))} al ${rt(yt(t.hasta))} · ${t.tienePasado&&t.tieneFuturo?`saldo real hasta el ${rt(yt(t.corte))}, previsión desde entonces`:t.tieneFuturo?"todo el periodo es previsión":"todo el periodo tiene saldo real"} · generado el ${rt(yt(t.generadoEl))}</p>
  </header>

  <section>
    <h2 style="border-top:0;margin-top:0">1 · Resumen: del saldo inicial al final</h2>
    <div class="cifras">
      <div><span>Saldo al empezar</span><strong>${lt(t.saldoInicio)}</strong><em>real</em></div>
      ${t.tienePasado?`<div><span>Último saldo real</span><strong>${lt(t.saldoCorte)}</strong><em>${rt(yt(t.corte))}</em></div><div class="${Wt(t.diferencia)}"><span>Frente a lo previsto</span><strong>${qt(t.diferencia)}</strong><em>${t.diferencia>=0?"mejor":"peor"} de lo previsto</em></div>`:""}
      ${s}
    </div>
    ${Ki(t)}
    <h3>El puente de saldo</h3>
    <p class="intro">Cada línea suma a la anterior. Lo real es el saldo de tus cuentas; lo previsto, tus estimaciones, nóminas y préstamos. El último saldo real anotado cierra el pasado y abre la previsión.</p>
    ${Ji(t.puente)}
  </section>

  ${Xi(t)}

  <section>
    <h2>3 · Mes a mes</h2>
    ${Qi(t.meses)}
  </section>

  ${Zi(t)}

  <section>
    <h2>5 · Comprobaciones</h2>
    <ul class="comprobaciones">${a}</ul>
    ${o?`<h3>A tener en cuenta</h3><ul class="avisos">${o}</ul>`:""}
  </section>

  <footer>Generado con FinanceApp. Las cifras previstas son estimaciones: dependen de los gastos, nóminas y préstamos que tengas dados de alta.${t.imprevistos&&t.imprevistos.meses>0&&t.tieneFuturo?` ${t.contarImprevistos?`La previsión aparta para imprevistos la media de lo marcado como imprevisto en ${t.imprevistos.meses} meses (${lt(t.imprevistos.mediaMensual)}/mes).`:`«Contar imprevistos» está apagado: la previsión no aparta nada para imprevistos (la media de lo marcado es ${lt(t.imprevistos.mediaMensual)}/mes).`}`:""}</footer>
</main>
</body>
</html>`}const er=[6,12,24],Na=12;function fs(t,e){const a=J(t),o=new Date(a.getFullYear(),a.getMonth()+e,1),s=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();return o.setDate(Math.min(a.getDate(),s)),st(o)}function ar(t){return er.includes(Number(t))?Number(t):Na}function gs(t,e){const a=ar(e);return{desde:fs(t,-a),hasta:fs(t,a)}}function or(t,e){if(t.periodoModo==="especifico")return t;const{desde:a,hasta:o}=gs(e,t.periodoMeses??Na);return t.dashboardStart===a&&t.dashboardEnd===o?t:{...t,dashboardStart:a,dashboardEnd:o}}function sr(t,e,a){if(e.periodoModo!==t.periodoModo||e.periodoModo==="especifico"||!(e.dashboardStart!==t.dashboardStart||e.dashboardEnd!==t.dashboardEnd))return e;const{desde:s,hasta:n}=gs(a,e.periodoMeses??Na);return e.dashboardStart===s&&e.dashboardEnd===n?e:{...e,periodoModo:"especifico"}}function nr(t,e,a){const o=t||[];if(!o.length)return e;const s=o.find(i=>i.año===a);if(s)return s.tramos;const n=o.filter(i=>i.año<a).sort((i,r)=>r.año-i.año);return n.length?n[0].tramos:e}function pe(t,e){return a=>nr(t,e,a)}const Xt=11,vs=[[0,19],[12450,24],[20200,30],[35200,37],[6e4,45],[3e5,47]],bs=[[0,19],[6e3,21],[5e4,23],[2e5,27],[3e5,28]];function Ra(t){return{_id:"default",nombre:"Default",descripcion:"Cuenta principal",saldo:0,saldoInicial:0,fechaInicialSaldo:t,historicoSaldos:[],interes:0,periodoCobro:"mensual",activo:!0,simulacion:!1,esCuentaPrincipal:!0,modeloFondo:"cuenta",aportaciones:[],planAportaciones:[]}}const hs="default";function ys(){return{_id:hs,nombre:"Yo",esPorDefecto:!0,activo:!0}}function ka(t,e){return{dashboardStart:t,dashboardEnd:e,fechaReferencia:t,colchonMeses:6,colchonTipo:"meses",colchonFijo:0,colchonPuntos:[],showColchon:!0,margenesSeguridad:[],usarInflacion:!1,tramos_irpf:vs,tramosGananciasCapital:bs,showExecSummary:!0,showCriticos:!0,showHistorico:!0,histCuenta:"",analisisCollapsed:!1,activeTagsFilter:[],cierreOmitidos:[],tagCategorias:[],tagGrupos:[],saludUmbralAhorroVerde:20,saludUmbralAhorroAmarillo:10,saludUmbralDTIVerde:30,saludUmbralDTIAmarillo:40,saludRegla:[50,30,20],saludExcluirHipoteca:!1,saludTagHipoteca:"hipoteca",storageMode:"local",autoSave:!1,autoSaveInterval:15,autoLogoutMinutos:0,onboardingDone:!1,features:{}}}function La(t,e){return{loans:[],expenses:[],accounts:[Ra(t)],nominas:[],transacciones:[],puntosControl:[],inflacion:[],tramosIRPFHistorico:[],tramosGananciasCapitalHistorico:[],personas:[ys()],config:ka(t,e)}}const Ft=t=>Array.isArray(t)?t:[],ir=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:{};function qe(t){if(Array.isArray(t.escenarioIds))return t;const e=t.escenarioId?[t.escenarioId]:[],{escenarioId:a,...o}=t;return{...o,escenarioIds:e}}function $s(t){if(!t||typeof t!="string")return"";if(t.startsWith("dia:")||t.startsWith("nthweekday:"))return t;if(t==="ultimo")return"dia:ultimo";if(t==="primer-lunes")return"nthweekday:1:1";const e=parseInt(t);return isNaN(e)?"":`dia:${e}`}function Oa(t){const{varianza:e,inflacion:a,...o}=t;return o}function rr(t,e){const{hoyISO:a,finISO:o}=e,s={...t},n=ir(t.config),r={...ka(a,o)};for(const[u,d]of Object.entries(n))d!=null&&(r[u]=d);delete r.saldoInicial,delete r.saldoInicialFecha,delete r.inflacionGlobal,delete r.showMC,delete r.mcIteraciones,(!Array.isArray(r.tramos_irpf)||r.tramos_irpf.length===0)&&(r.tramos_irpf=vs),(!Array.isArray(r.tramosGananciasCapital)||r.tramosGananciasCapital.length===0)&&(r.tramosGananciasCapital=bs),(!Array.isArray(r.saludRegla)||r.saludRegla.length!==3)&&(r.saludRegla=[50,30,20]),(typeof r.features!="object"||r.features===null||Array.isArray(r.features))&&(r.features={}),s.config=r;let c=Ft(t.accounts).map(u=>{const d={saldoInicial:0,fechaInicialSaldo:a,historicoSaldos:[],interes:0,periodoCobro:"mensual",activo:!0,simulacion:!1,esCuentaPrincipal:!1,aportaciones:[],planAportaciones:[],bloqueoMeses:120,impuestoRetirada:0,grupoNomina:"",...u};return d.modeloFondo||(d.modeloFondo=d.esFondoPension?"pension":"cuenta"),delete d.esFondoPension,Array.isArray(d.historicoSaldos)||(d.historicoSaldos=[]),qe(d)});c.length===0&&(c=[Ra(a)]);const l=c.filter(u=>u.esCuentaPrincipal);if(l.length===0){const u=c.find(d=>d._id==="default")||c[0];c=c.map(d=>({...d,esCuentaPrincipal:d._id===u._id}))}else if(l.length>1){let u=!1;c=c.map(d=>d.esCuentaPrincipal?u?{...d,esCuentaPrincipal:!1}:(u=!0,d):d)}return s.accounts=c,s.expenses=Ft(t.expenses).map(u=>{const d={basico:!1,activo:!0,tags:[],historialPrecios:[],...u};return Array.isArray(d.tags)||(d.tags=[]),Array.isArray(d.historialPrecios)||(d.historialPrecios=[]),d.diaPago=$s(d.diaPago),Oa(qe(d))}),s.loans=Ft(t.loans).map(u=>{const d={tipoTasa:"fijo",mostrarFechaFinEnDashboard:!0,basico:!0,tags:[],activo:!0,amortizaciones:[],...u};return Array.isArray(d.tags)||(d.tags=[]),d.diaPago=$s(d.diaPago),d.amortizaciones=Ft(d.amortizaciones).map(p=>qe(p)),Oa(qe(d))}),s.nominas=Ft(t.nominas).map(u=>{const d={activo:!0,nPagas:12,irpfModo:"auto",irpfPct:0,bruto:0,representacion:"detallado",tags:[],fechaFin:null,cuenta:"default",grupoNomina:"",mesActualizacionIPC:null,retribucionFlexible:[],...u};return Array.isArray(d.tags)||(d.tags=[]),Array.isArray(d.retribucionFlexible)||(d.retribucionFlexible=[]),Oa(qe(d))}),s.goals=Ft(t.goals).map((u,d)=>{const p=Array.isArray(u.cuentaIds)?u.cuentaIds:u.cuentaId?[u.cuentaId]:[],{cuentaId:v,...g}=u;return{prioridad:d+1,completado:!1,usarColchon:!0,targetAmount:0,...g,cuentaIds:p}}),s.inflacion=Ft(t.inflacion),s.tramosIRPFHistorico=Ft(t.tramosIRPFHistorico),s.tramosGananciasCapitalHistorico=Ft(t.tramosGananciasCapitalHistorico),s.escenarios=Ft(t.escenarios).map(({inversiones:u,...d})=>d),s}const me=t=>Array.isArray(t)?t:[];let Ba=0;function cr(t){return Ba+=1,`${t}_${Ba.toString(36)}`}const lr=t=>typeof t=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(t),dr=t=>typeof t=="number"&&Number.isFinite(t);function ur(t,e){const a={...t};Ba=0;const o=me(t.transacciones),s=me(t.puntosControl),n=[...s],i=new Set(s.map(l=>`${l.cuentaId}|${l.fecha}`)),r=(l,u,d,p)=>{if(!lr(u)||!dr(d))return;const v=`${l}|${u}`;i.has(v)||(i.add(v),n.push({_id:cr("pc"),fecha:u,cuentaId:l,saldoCts:Ct(d),...typeof p=="string"&&p?{nota:p}:{}}))};for(const l of me(t.accounts)){const u=typeof l._id=="string"?l._id:null;if(u)for(const d of me(l.historicoSaldos))r(u,d.fecha,d.saldo,d.nota)}const c=me(t.history);if(c.length>0){const l=me(t.accounts),u=l.find(p=>p.esCuentaPrincipal)||l.find(p=>p.activo)||l[0],d=typeof(u==null?void 0:u._id)=="string"?u._id:"default";for(const p of c){const v=typeof p.cuenta=="string"?p.cuenta:typeof p.cuentaId=="string"?p.cuentaId:d;r(v,p.fecha,p.saldo,p.nota)}}return delete a.history,a.transacciones=o,a.puntosControl=n.sort((l,u)=>String(l.fecha).localeCompare(String(u.fecha))),a}const Ha=t=>Array.isArray(t)?t:[],pr=t=>typeof t=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(t),mr=t=>typeof t=="number"&&Number.isFinite(t)&&t>0;let Ga=0;function fr(){return Ga+=1,`tx_hp_${Ga.toString(36)}`}function gr(t,e){const a={...t};Ga=0;const o=[...Ha(t.transacciones)],s=new Set(o.map(i=>`${i.estimacionId}|${i.fecha}|${i.importeCts}`)),n=Ha(t.expenses).map(i=>{const r=Ha(i.historialPrecios),c=typeof i._id=="string"?i._id:null,l=typeof i.cuenta=="string"&&i.cuenta?i.cuenta:"default",u=i.tipo==="ingreso"?"ingreso":"gasto",d=Array.isArray(i.tags)?i.tags.filter(g=>typeof g=="string"):[];if(c)for(const g of r){if(!g||!pr(g.fecha)||!mr(g.cuantia))continue;const b=u==="ingreso"?Ct(g.cuantia):-Ct(g.cuantia),y=`${c}|${g.fecha}|${b}`;s.has(y)||(s.add(y),o.push({_id:fr(),fecha:g.fecha,cuentaId:l,importeCts:b,concepto:typeof i.concepto=="string"?i.concepto:"Movimiento",tags:d,estimacionId:c,tipo:u,origen:"importado",nota:typeof g.nota=="string"&&g.nota?g.nota:"Importado del historial de precios"}))}const{historialPrecios:p,...v}=i;return v});return a.expenses=n,a.transacciones=o.sort((i,r)=>String(i.fecha).localeCompare(String(r.fecha))),a}const xs=t=>Array.isArray(t)?t:[],Kt=(t,e="")=>typeof t=="string"&&t.trim()?t:e,fe=(t,e=0)=>typeof t=="number"&&Number.isFinite(t)?t:e,vr=t=>typeof t=="string"&&/^\d{4}-\d{2}/.test(t)?t.slice(0,7):null;function br(t,e){var u;const a={...t};if(Array.isArray(a.planes))return a;const o=xs(a.goals),s=xs(a.accounts),n=s.map(d=>{const p=fe(d.bloqueoMeses,0);return{_id:`veh_${Kt(d._id,"x")}`,nombre:Kt(d.nombre,"Cuenta"),rentabilidadRealAnual:fe(d.interes,0)/100,liquidez:d.modeloFondo==="pension"?"BLOQUEADA_HASTA_JUBILACION":p>0?"MEDIA":"INMEDIATA",fiscalidadRetirada:fe(d.impuestoRetirada,0)/100,topeAportacionAnual:d.modeloFondo==="pension"?Ct(1500):null,riesgo:d.modeloFondo==="pension"?"MEDIO":"NULO",cuentaId:Kt(d._id,""),prestamoId:null,esDeuda:!1,revisarRentabilidad:fe(d.interes,0)>0}}),i=new Map(s.map((d,p)=>[Kt(d._id,""),n[p]._id])),r=((u=n[0])==null?void 0:u._id)??"",c=o.map((d,p)=>{const v=Array.isArray(d.cuentaIds)?d.cuentaIds.map(b=>Kt(b,"")):[],g=vr(d.targetDate);return{_id:Kt(d._id,`obj_mig_${p}`),nombre:Kt(d.nombre,`Objetivo ${p+1}`),tipo:"AHORRO_OBJETIVO",importeObjetivo:Ct(fe(d.targetAmount,0)),fechaLimite:g,prioridad:fe(d.prioridad,p+1),modoAsignacion:g?"CUOTA_POR_FECHA":"ABSORBE_TODO",vehiculoId:i.get(v[0])??r,saldoActual:0,estado:d.completado===!0?"COMPLETADO":"PENDIENTE",notas:Kt(d.notas,"")}}),l={_id:"plan_base",nombre:"Plan base",fechaInicio:e.hoyISO.slice(0,7),horizonteMeses:480,pctDisfrute:0,notas:o.length>0?"Creado al migrar los objetivos de ahorro anteriores. Revisa los saldos de partida y las rentabilidades reales.":"",activo:!0,perfil:{netoMensual:0,gastosFijosMensuales:0,manual:!1},vehiculos:n,objetivos:c,eventos:[],creadoEn:e.hoyISO};return a.planes=[l],a}function hr(t,e){const a={...t},o=Array.isArray(a.personas)?a.personas:[];return o.some(s=>(s==null?void 0:s._id)===hs)||(a.personas=[ys(),...o]),a}const je=t=>Array.isArray(t)?t:[];function oa(t){const{escenarioIds:e,...a}=t;return Array.isArray(a.amortizaciones)&&(a.amortizaciones=a.amortizaciones.map(o=>{const{escenarioIds:s,...n}=o;return n})),a}function yr(t){return t._id!=="plan_base"?!0:Array.isArray(t.objetivos)&&t.objetivos.length>0}function $r(t,e){const a={...t};if(a.escenarios===void 0&&a.planes===void 0&&a.goals===void 0)return a;if(a.loans=je(a.loans).map(oa),a.expenses=je(a.expenses).map(oa),a.nominas=je(a.nominas).map(oa),a.accounts=je(a.accounts).map(oa),delete a.escenarios,a.config&&typeof a.config=="object"){const{escenarioActivo:s,...n}=a.config;a.config=n}delete a.goals;const o=je(a.planes).filter(yr);return o.length>0&&(console.warn(`[migración 010] Se archivan ${o.length} plan(es) del planificador retirado en _migracion010_planesArchivados.`),a._migracion010_planesArchivados=o),delete a.planes,a}const Is="supuesto-archivado",ge=t=>Array.isArray(t)?t:[],ws=t=>Array.isArray(t.escenarioIds)&&t.escenarioIds.length>0;function xr(t){return t._id!=="plan_base"?!0:Array.isArray(t.objetivos)&&t.objetivos.length>0}function Ir(t,e){const a={...t};let o=0;const s=[],n=c=>{const{escenarioIds:l,...u}=c;if(!ws(c))return u;o+=1;const d=Array.isArray(u.tags)?u.tags:[];return{...u,activo:!1,tags:d.includes(Is)?d:[...d,Is]}};a.expenses=ge(a.expenses).map(n),a.nominas=ge(a.nominas).map(n),a.accounts=ge(a.accounts).map(c=>{if(c._id==="default"||c.esCuentaPrincipal){const{escenarioIds:l,...u}=c;return u}return n(c)}),a.loans=ge(a.loans).map(c=>{const l=n(c);if(Array.isArray(l.amortizaciones)){const u=[];for(const d of l.amortizaciones){const{escenarioIds:p,...v}=d;ws(d)?s.push({...v,loanId:String(c._id??""),loanNombre:c.nombre}):u.push(v)}l.amortizaciones=u}return l});const i=[...ge(a._migracion010_planesArchivados),...ge(a.planes).filter(xr)];delete a._migracion010_planesArchivados,delete a.planes,delete a.goals,delete a.escenarios;const r=a.config&&typeof a.config=="object"?{...a.config}:{};if(delete r.escenarioActivo,i.length>0||s.length>0||o>0){const c=r.archivoMigracion011??{},l={planes:[...c.planes??[],...i],amortizaciones:[...c.amortizaciones??[],...s],desactivados:(c.desactivados??0)+o};r.archivoMigracion011=l}return(a.config!==void 0||r.archivoMigracion011)&&(a.config=r),a}const wr=[{version:5,describe:"Formaliza el esquema; limpia restos de features eliminadas; añade config.features",migrate:rr},{version:6,describe:"Contabilidad real: crea transacciones y puntosControl (importa historicoSaldos y la clave history)",migrate:ur},{version:7,describe:"Retira historialPrecios: cada entrada pasa a ser una transacción real enlazada a su estimación",migrate:gr},{version:8,describe:"Gestor de objetivos: absorbe `goals` dentro de un Plan, con un vehículo por cuenta",migrate:br},{version:9,describe:"Personas: siembra la persona por defecto («Yo») donde ya caía todo implícitamente",migrate:hr},{version:10,describe:"Simplificación: retira escenarios/supuestos, objetivos de ahorro antiguos y el planificador financiero",migrate:$r},{version:11,describe:"Termina la 010: desactiva lo que solo existía en un supuesto, archiva planes y retira las claves huérfanas",migrate:Ir}],Ss=["history","escenarios","planes","goals"],Sr=["escenarios","planes","goals"];function Cs(t,e,a){let o=t;const s=[];for(const n of[...wr].sort((i,r)=>i.version-r.version))(e??0)>=n.version||(o=n.migrate(o,a),s.push(n.version));return{state:o,applied:s}}const At="state_",Ne="state__schemaVersion",ve="financeapp_",Va="state__modificadoEn",Ms="financeapp:sin-espacio";function Cr(){try{typeof window<"u"&&window.dispatchEvent(new CustomEvent(Ms))}catch{}}function Es(t=localStorage,e=ve){const a=o=>`${e}${o}`;return{get(o){try{const s=t.getItem(a(o));return s===null?null:JSON.parse(s)}catch{return null}},set(o,s){try{t.setItem(a(o),JSON.stringify(s)),o!==Va&&t.setItem(a(Va),JSON.stringify(Date.now()))}catch(n){console.error("No se pudo guardar en localStorage:",o,n),Cr()}},remove(o){try{t.removeItem(a(o))}catch{}},keys(){const o=[];for(let s=0;s<t.length;s++){const n=t.key(s);n!=null&&n.startsWith(e)&&o.push(n.slice(e.length))}return o}}}function Mr(t=localStorage,e=ve){const a=[];for(let s=0;s<t.length;s++){const n=t.key(s);n!=null&&n.startsWith(At)&&!n.startsWith(e)&&a.push(n)}const o=[];for(const s of a)try{const n=t.getItem(s);n!==null&&t.getItem(`${e}${s}`)===null&&(t.setItem(`${e}${s}`,n),o.push(s)),t.removeItem(s)}catch{}return o}function Er({ventanaMs:t=15e3,ahora:e=()=>Date.now()}={}){let a=null;function o(){return a?e()-a.cuando>t?(a=null,null):a:null}return{registrar(s){a={...s,cuando:e()}},pendiente:o,tomar(){const s=o();return a=null,s},limpiar(){a=null}}}const Ar={expenses:{articulo:"El",que:"gasto"},accounts:{articulo:"La",que:"cuenta"},loans:{articulo:"El",que:"préstamo"},nominas:{articulo:"La",que:"nómina"},inflacion:{articulo:"El",que:"periodo de inflación"},transacciones:{articulo:"El",que:"movimiento"},puntosControl:{articulo:"El",que:"punto de control"}};function Pr(t,e){const a=Ar[t]??{articulo:"El",que:"elemento"},o=e.concepto??e.nombre??e.titulo??(e.year!==void 0?String(e.year):null);return o?`${a.articulo} ${a.que} «${String(o)}»`:`${a.articulo} ${a.que}`}function _r(t){return st(new Date(t.getFullYear()+1,t.getMonth(),t.getDate()))}function Fr({adapter:t,hoy:e}){const a=e??new Date,o=st(a),s=()=>e?o:ot(),n=_r(a);let i=La(o,n);const r=new Set;let c=[];const l=Er();function u(T){for(const k of r)k(T)}function d(T){t.set(`${At}${T}`,i[T])}function p(){const T={};for(const L of Object.keys(i)){const O=t.get(`${At}${L}`);O!==null&&(T[L]=O)}for(const L of Ss){const O=t.get(`${At}${L}`);O!==null&&(T[L]=O)}const k=t.get(Ne),{state:R,applied:z}=Cs(T,k,{hoyISO:o,finISO:n});if(i=v(R),g(),z.length>0){for(const L of Object.keys(i))d(L);t.set(Ne,Xt);for(const L of Sr)t.remove(`${At}${L}`)}return c=z,{applied:z}}function v(T){const k=La(o,n),R={...k,...T};for(const L of Object.keys(k))L!=="config"&&(Array.isArray(R[L])||(R[L]=k[L]));const z=T.config&&typeof T.config=="object"?T.config:{};return R.config={...ka(o,n),...z},R}function g(){if(!Array.isArray(i.accounts)||i.accounts.length===0){i.accounts=[Ra(o)],d("accounts");return}const T=i.accounts.filter(k=>k.esCuentaPrincipal);if(T.length===0)i.accounts=i.accounts.map((k,R)=>R===0?{...k,esCuentaPrincipal:!0}:k),d("accounts");else if(T.length>1){let k=!1;i.accounts=i.accounts.map(R=>R.esCuentaPrincipal?k?{...R,esCuentaPrincipal:!1}:(k=!0,R):R),d("accounts")}}let b=null;function y(){const T=s();if(b&&b.origen===i.config&&b.dia===T)return b.config;const k=or(i.config,T);return b={origen:i.config,dia:T,config:k},k}function f(T){return T==="config"?y():i[T]}function h(T,k){i[T]=T==="config"?sr(y(),k,s()):k,d(T),u(T)}function C(T){h("config",{...y(),...T})}function S(T){return r.add(T),()=>r.delete(T)}function x(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function E(T,k){const R=[...i[T]],z={...k,_id:x()};return R.push(z),h(T,R),z}function M(T,k,R){const z=i[T].map(L=>L._id===k?{...L,...R}:L);h(T,z)}function I(T,k){const R=i[T],z=R.findIndex(L=>L._id===k);z<0||(l.registrar({col:T,item:R[z],indice:z}),h(T,R.filter((L,O)=>O!==z)))}function A(){const T=l.tomar();if(!T)return null;const k=[...i[T.col]];return k.splice(Math.min(T.indice,k.length),0,T.item),h(T.col,k),T}function q(){return l.pendiente()}function P(){const T=i.accounts||[],k=T.find(R=>R.esCuentaPrincipal&&R.activo)||T.find(R=>R.activo);return k?k._id:"default"}function w(T){var k;return((k=i.accounts.find(R=>R._id===T))==null?void 0:k.nombre)??T}function $(){return pe(i.tramosIRPFHistorico,i.config.tramos_irpf)}function j(){return pe(i.tramosGananciasCapitalHistorico,i.config.tramosGananciasCapital)}function F(){return structuredClone(i)}function D(T,k=null){const{state:R,applied:z}=Cs(T,k,{hoyISO:o,finISO:n});i=v(R),g();for(const L of Object.keys(i))d(L);t.set(Ne,Xt);for(const L of Object.keys(i))u(L);return{applied:z}}return{load:p,get:f,set:h,patchConfig:C,subscribe:S,addItem:E,updateItem:M,removeItem:I,deshacerBorrado:A,borradoPendiente:q,getPrincipalAccountId:P,accountName:w,resolverTramosIRPF:$,resolverTramosGanancias:j,snapshot:F,replaceAll:D,get schemaVersion(){return Xt},get migrationsApplied(){return[...c]},get today(){return o||ot()}}}function Dr(){let t=0,e=null;const a=new Set;function o(s){t+=1,e=s;for(const n of a)try{n(t,s)}catch(i){console.error("[cambios] un suscriptor ha fallado:",i)}return t}return{revision:()=>t,ultimoOrigen:()=>e,marcar:o,suscribir(s){return a.add(s),()=>a.delete(s)},crearMarca(s){let n=t;return{nombre:s,pendiente:()=>t>n,alDia:i=>{n=Math.max(n,i??t)},vista:()=>n}}}}const Zt=Object.keys(La("1970-01-01","1970-01-01"));function As(t){const e={};for(const a of Zt){const o=t.get(`${At}${a}`);o!=null&&(e[a]=o)}return e}function Tr(t,e){const a=[];for(const o of Zt){const s=e[o];s!=null&&(t(`${At}${o}`,s),a.push(o))}return a}function zr(t){return Zt.filter(e=>t[e]===void 0||t[e]===null)}function qr(t){var i;const e=r=>{const c=t[r];return Array.isArray(c)?c:[]};if(!Zt.filter(r=>r!=="config"&&r!=="accounts"&&r!=="personas").every(r=>e(r).length===0))return!1;const o=e("personas");return o.length===0||o.length===1&&((i=o[0])==null?void 0:i._id)==="default"?e("accounts").every(r=>r._id==="default"&&!(typeof r.saldoInicial=="number"&&r.saldoInicial!==0)&&!(Array.isArray(r.historicoSaldos)&&r.historicoSaldos.length>0)):!1}const Ps="_schemaVersion";function jr(t,e){const a=t[Ps];if(typeof a=="number"&&Number.isFinite(a))return Math.min(a,e);const o=r=>Array.isArray(t[r])?t[r]:[],s=t.config&&typeof t.config=="object"?t.config:null;if(s&&s.features===void 0)return 4;if(t.transacciones===void 0&&t.expenses!==void 0)return 5;if(o("expenses").some(r=>Array.isArray(r.historialPrecios)&&r.historialPrecios.length>0))return 6;if(t.personas===void 0&&t.expenses!==void 0)return 8;const n=r=>r.some(c=>Array.isArray(c.escenarioIds)&&c.escenarioIds.length>0);return t.escenarios!==void 0||t.planes!==void 0||t.goals!==void 0||n(o("expenses"))||n(o("loans"))||n(o("nominas"))||n(o("accounts"))||o("loans").some(r=>n(Array.isArray(r.amortizaciones)?r.amortizaciones:[]))?Math.min(10,e):e}const _s=`${ve}meta_proyectos`,Fs=`${ve}meta_proyectoActivo`,te="default",Nr="Mis finanzas";function Ua(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function be(t){return t===te?ve:`${ve}p_${t}_`}function Ds(){return[...Zt.map(t=>`${At}${t}`),Ne,Va]}function Rr(t=localStorage){function e(){try{const d=t.getItem(_s);if(!d)return[];const p=JSON.parse(d);return Array.isArray(p)?p:[]}catch{return[]}}function a(d){t.setItem(_s,JSON.stringify(d))}function o(){const d=e();if(d.some(g=>g._id===te))return d;const p=Date.now(),v=[{_id:te,nombre:Nr,creadoEn:p,actualizadoEn:p},...d];return a(v),v}function s(){try{const d=t.getItem(Fs);if(!d)return te;const p=JSON.parse(d);return typeof p=="string"&&p?p:te}catch{return te}}function n(d){t.setItem(Fs,JSON.stringify(d))}function i(d){const p=d.trim()||"Proyecto sin nombre",v=Date.now(),g={_id:Ua(),nombre:p,creadoEn:v,actualizadoEn:v};return a([...o(),g]),g}function r(d,p){const v=p.trim();v&&a(o().map(g=>g._id===d?{...g,nombre:v,actualizadoEn:Date.now()}:g))}function c(d,p){const v=o().find(f=>f._id===d);if(!v)throw new Error("Proyecto no encontrado.");const g=be(d),b={_id:Ua(),nombre:(p==null?void 0:p.trim())||`${v.nombre} (copia)`,creadoEn:Date.now(),actualizadoEn:Date.now()},y=be(b._id);for(const f of Ds()){const h=t.getItem(`${g}${f}`);h!==null&&t.setItem(`${y}${f}`,h)}return a([...o(),b]),b}function l(d){if(d===te)throw new Error("No se puede eliminar el proyecto original.");if(d===s())throw new Error("No se puede eliminar el proyecto activo. Cambia a otro primero.");const p=o();if(!p.some(g=>g._id===d))return;const v=be(d);for(const g of Ds())t.removeItem(`${v}${g}`);a(p.filter(g=>g._id!==d))}function u(d){const p=new Map(o().map(g=>[g._id,g]));for(const g of d){if(!g||typeof g._id!="string")continue;const b=p.get(g._id);(!b||(g.actualizadoEn??0)>b.actualizadoEn)&&p.set(g._id,g)}const v=[...p.values()];return a(v),v}return{listar:o,activo:s,establecerActivo:n,crear:i,renombrar:r,duplicar:c,eliminar:l,fusionarRemotos:u}}function kr(t,e,a){const o=Es(t,be(e)),s={};for(const n of a){const i=o.get(`${At}${n}`);s[n]=Array.isArray(i)?i:[]}return s}function Lr(t){const e=new Map;for(const s of Object.values(t))for(const n of s){const i=n==null?void 0:n._id;typeof i=="string"&&!e.has(i)&&e.set(i,Ua())}function a(s){if(typeof s=="string")return e.get(s)??s;if(Array.isArray(s))return s.map(a);if(s&&typeof s=="object"){const n={};for(const[i,r]of Object.entries(s))n[i]=a(r);return n}return s}const o={};for(const[s,n]of Object.entries(t))o[s]=n.map(a);return o}const It={nucleo:"Esenciales",dinero:"Mi dinero",planificacion:"Planificación",analisis:"Análisis del dashboard",datos:"Datos y sincronización"},Jt=[{id:"dashboard",nombre:"Dashboard",descripcion:"Saldo actual, extracto proyectado y evolución. No se puede desactivar.",grupo:It.nucleo,porDefecto:!0,nucleo:!0},{id:"expenses",nombre:"Gastos e ingresos",descripcion:"Estimaciones recurrentes y extraordinarias, transferencias entre cuentas y etiquetas.",grupo:It.dinero,porDefecto:!0},{id:"loans",nombre:"Préstamos",descripcion:"Tablas de amortización, TAE y amortizaciones anticipadas.",grupo:It.dinero,porDefecto:!0},{id:"nominas",nombre:"Nóminas",descripcion:"Salarios con IRPF por tramos, pagas extra y retribución flexible.",grupo:It.dinero,porDefecto:!0},{id:"accounts",nombre:"Cuentas y contabilidad",descripcion:"Cuentas, fondos de inversión, planes de pensiones, puntos de control de saldo, registro de movimientos reales, importación de extractos y análisis de precisión de las estimaciones.",grupo:It.dinero,porDefecto:!0},{id:"margenes",nombre:"Márgenes de seguridad",descripcion:"Umbrales mínimos de saldo por cuenta, con avisos al cruzarlos.",grupo:It.planificacion,porDefecto:!1},{id:"resumen-ejecutivo",nombre:"Resumen ejecutivo",descripcion:"Titulares del periodo: ingresos, gastos, ahorro y saldo final estimado.",grupo:It.analisis,porDefecto:!0},{id:"velas-saldo",nombre:"Velas del saldo",descripcion:"Apertura, cierre, máximo y mínimo del saldo por mes o por año.",grupo:It.analisis,porDefecto:!0},{id:"graficos-etiquetas",nombre:"Gráficos por etiqueta",descripcion:"Reparto y media mensual del gasto por etiqueta, con grupos de etiquetas.",grupo:It.analisis,porDefecto:!0},{id:"puntos-criticos",nombre:"Puntos críticos",descripcion:"Avisos de saldo negativo o por debajo del colchón en la proyección.",grupo:It.analisis,porDefecto:!0},{id:"precision-estimaciones",nombre:"Precisión de estimaciones",descripcion:"Acierto de cada estimación frente al gasto real, con ajuste sugerido.",grupo:It.analisis,porDefecto:!0,dependencias:["accounts","expenses"]},{id:"sync-nube",nombre:"Sincronización en la nube",descripcion:"Copia cifrada en Firebase o Dropbox, además del almacenamiento local.",grupo:It.datos,porDefecto:!0},{id:"autoguardado",nombre:"Autoguardado",descripcion:"Sube una copia a la nube cada cierto intervalo automáticamente.",grupo:It.datos,porDefecto:!1,dependencias:["sync-nube"]}],Or=new Map(Jt.map(t=>[t.id,t]));function Re(t){return Or.get(t)}function Ts(t){return Jt.filter(e=>(e.dependencias||[]).includes(t))}function Ya(){const t={};for(const e of Jt)t[e.id]=e.porDefecto;return t}function zs(){const t=[],e=new Map;for(const a of Jt)e.has(a.grupo)||(e.set(a.grupo,[]),t.push(a.grupo)),e.get(a.grupo).push(a);return t.map(a=>({grupo:a,features:e.get(a)}))}function Br(t){function e(){return{...Ya(),...t.get("config").features||{}}}function a(d){t.patchConfig({features:d})}function o(d,p=e(),v=new Set){const g=Re(d);if(!g)return!1;if(g.nucleo)return!0;if(p[d]===!1)return!1;if(v.has(d))return!0;v.add(d);for(const b of g.dependencias||[])if(!o(b,p,v))return!1;return!0}function s(d,p=e()){const v=Re(d);return v?(v.dependencias||[]).filter(g=>!o(g,p)):[]}function n(d,p){var C;const v=Re(d);if(!v)return{cambiadas:[]};if(v.nucleo)return{cambiadas:[],motivo:"nucleo-inmutable"};const g=e(),b=new Map(Jt.map(S=>[S.id,o(S.id,g)])),y={...g,[d]:p};let f;if(p){const S=[...v.dependencias||[]];for(;S.length;){const x=S.pop();y[x]===!1&&(y[x]=!0,f="dependencias-activadas"),S.push(...((C=Re(x))==null?void 0:C.dependencias)||[])}}else{const S=Ts(d).map(x=>x.id);for(;S.length;){const x=S.pop();y[x]!==!1&&(y[x]=!1,f="cascada-apagado"),S.push(...Ts(x).map(E=>E.id))}}return a(y),{cambiadas:Jt.filter(S=>o(S.id,y)!==b.get(S.id)).map(S=>S.id),motivo:f}}function i(){const d=e();return Jt.map(p=>{const v=s(p.id,d);return{...p,activa:o(p.id,d),...v.length>0&&d[p.id]!==!1?{bloqueadaPor:v}:{}}})}function r(){const d=e();return zs().map(({grupo:p,features:v})=>({grupo:p,features:v.map(g=>{const b=s(g.id,d);return{...g,activa:o(g.id,d),...b.length>0&&d[g.id]!==!1?{bloqueadaPor:b}:{}}})}))}function c(){a(Ya())}function l(d){return{_app:"financeapp",_tipo:"feature-profile",_v:1,...d?{nombre:d}:{},features:e()}}function u(d){const p=d,v=p&&typeof p=="object"&&p.features&&typeof p.features=="object"?p.features:null;if(!v)throw new Error('El perfil no tiene una sección "features" válida');const g=Ya(),b=[],y=[];for(const[f,h]of Object.entries(v)){if(!Re(f)){y.push(f);continue}if(typeof h!="boolean"){y.push(f);continue}g[f]=h,b.push(f)}return a(g),{aplicadas:b,ignoradas:y}}return{isEnabled:d=>o(d),setEnabled:n,estado:i,estadoPorGrupo:r,reset:c,exportProfile:l,importProfile:u,bloqueadaPor:d=>s(d)}}const ke=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function he(t,e,a="ok"){if(t.notify)return t.notify(e,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(e,a);console.info("[FinanceApp]",e)}function Hr(t){var s,n;const a=(((s=t.bloqueadaPor)==null?void 0:s.length)??0)>0?`<div style="font-size:11px;color:var(--yellow);margin-top:3px">Requiere: ${(n=t.bloqueadaPor)==null?void 0:n.map(ke).join(", ")}</div>`:"",o=t.nucleo?'<span style="font-size:10px;color:var(--text3);border:1px solid var(--border2);border-radius:3px;padding:1px 5px;margin-left:6px">siempre activa</span>':"";return`
    <div style="display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-bottom:1px solid var(--border)">
      <label class="toggle" style="margin-top:2px">
        <input type="checkbox" data-feature-toggle="${ke(t.id)}" ${t.activa?"checked":""} ${t.nucleo?"disabled":""}/>
        <span class="toggle-slider"></span>
      </label>
      <div style="flex:1;min-width:0">
        <div style="font-size:13px;color:var(--text);font-weight:500">${ke(t.nombre)}${o}</div>
        <div style="font-size:12px;color:var(--text2);line-height:1.5;margin-top:2px">${ke(t.descripcion)}</div>
        ${a}
      </div>
    </div>`}function Gr(t){return`
    <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:16px">
      Activa solo lo que uses. Se guarda con tus datos, así que se mantiene entre
      sesiones y viaja en las copias de seguridad. Al desactivar algo se apaga
      también lo que dependa de ello.
    </div>
    <div style="max-height:min(58vh,520px);overflow-y:auto;padding-right:4px">${t.estadoPorGrupo().map(({grupo:o,features:s})=>`
      <div style="margin-bottom:18px">
        <div class="card-title" style="margin-bottom:6px">${ke(o)}</div>
        ${s.map(Hr).join("")}
      </div>`).join("")}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid var(--border2)">
      <button class="btn-secondary" data-feature-action="export">Guardar perfil</button>
      <button class="btn-secondary" data-feature-action="import">Cargar perfil</button>
      <button class="btn-secondary" data-feature-action="reset" style="margin-left:auto">Restablecer</button>
    </div>
    <input type="file" data-feature-file accept=".json" style="display:none"/>`}function Vr(t){var s;const e=t.getElementById("modal-overlay"),a=t.getElementById("modal-content");if(e&&a)return{overlay:e,content:a,cerrar:()=>e.classList.add("hidden")};let o=t.getElementById("fa-features-overlay");return o||(o=t.createElement("div"),o.id="fa-features-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-feature-close>×</button><div id="fa-features-content"></div></div>',t.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-feature-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:t.getElementById("fa-features-content"),cerrar:()=>o==null?void 0:o.classList.add("hidden")}}function Ur(t){const e=t.document??document,{flags:a}=t;function o(i){i.innerHTML=`<div class="modal-title">Funcionalidades</div>${Gr(a)}`,s(i)}function s(i){var c,l,u;i.querySelectorAll("[data-feature-toggle]").forEach(d=>{d.addEventListener("change",()=>{var g;const p=d.dataset.featureToggle,v=a.setEnabled(p,d.checked);v.motivo==="dependencias-activadas"&&he(t,"Se han activado también las funcionalidades necesarias"),v.motivo==="cascada-apagado"&&he(t,"Se han desactivado las funcionalidades que dependían de esta","warn"),(g=t.onChange)==null||g.call(t,v.cambiadas),o(i)})});const r=i.querySelector("[data-feature-file]");(c=i.querySelector('[data-feature-action="export"]'))==null||c.addEventListener("click",()=>{const d=a.exportProfile(),p=new Blob([JSON.stringify(d,null,2)],{type:"application/json"}),v=URL.createObjectURL(p),g=e.createElement("a");g.href=v,g.download=`financeapp-funcionalidades-${ot()}.json`,g.click(),URL.revokeObjectURL(v),he(t,"Perfil de funcionalidades guardado")}),(l=i.querySelector('[data-feature-action="import"]'))==null||l.addEventListener("click",()=>r==null?void 0:r.click()),r==null||r.addEventListener("change",async()=>{var p,v;const d=(p=r.files)==null?void 0:p[0];if(d)try{const{aplicadas:g,ignoradas:b}=a.importProfile(JSON.parse(await d.text()));he(t,b.length>0?`Perfil cargado (${g.length} aplicadas, ${b.length} ignoradas por ser de otra versión)`:`Perfil cargado (${g.length} funcionalidades)`),(v=t.onChange)==null||v.call(t,g),o(i)}catch(g){he(t,"No se pudo cargar el perfil: "+g.message,"err")}finally{r.value=""}}),(u=i.querySelector('[data-feature-action="reset"]'))==null||u.addEventListener("click",()=>{var d;a.reset(),he(t,"Funcionalidades restablecidas"),(d=t.onChange)==null||d.call(t,[]),o(i)})}function n(){const i=Vr(e);o(i.content),i.overlay.classList.remove("hidden")}return{open:n,renderInto:o}}const Dt=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Yr={loans:"Préstamos",expenses:"Gastos e ingresos",accounts:"Cuentas",nominas:"Nóminas",transacciones:"Contabilidad",puntosControl:"Puntos de control",inflacion:"Inflación",tramosIRPFHistorico:"Tramos IRPF históricos",tramosGananciasCapitalHistorico:"Tramos de ganancias históricos",personas:"Personas"};function qs(t){return Yr[t]??t}function Nt(t,e,a="ok"){if(t.notify)return t.notify(e,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(e,a);console.info("[FinanceApp]",e)}function js(t,e){if(t.confirmar)return t.confirmar(e);const a=globalThis.UI;return a!=null&&a.confirm?a.confirm(e):typeof confirm=="function"?confirm(e):!0}function Wr(t){if(t.recargarPagina)return t.recargarPagina();location.reload()}function Kr(){var e,a,o,s;const t=globalThis;(a=(e=t.State)==null?void 0:e.load)==null||a.call(e),(s=(o=t.Router)==null?void 0:o.rerender)==null||s.call(o)}function Jr(t){var s;const e=t.getElementById("modal-overlay"),a=t.getElementById("modal-content");if(e&&a)return{overlay:e,content:a};let o=t.getElementById("fa-proyectos-overlay");return o||(o=t.createElement("div"),o.id="fa-proyectos-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-proyectos-close>×</button><div id="fa-proyectos-content"></div></div>',t.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-proyectos-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:t.getElementById("fa-proyectos-content")}}function Qr(t,e){const a=t._id===e,o=t._id==="default";return`
    <div class="dm-section" data-proyecto-fila="${Dt(t._id)}" style="padding:12px 15px">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <div style="flex:1;min-width:0;font-weight:600;font-size:13px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          ${Dt(t.nombre)}
        </div>
        ${a?'<span class="dm-badge dm-badge--local">Activo</span>':""}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
        ${a?"":`<button class="btn-primary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="cambiar" data-proyecto-id="${Dt(t._id)}">Cambiar a este</button>`}
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="renombrar" data-proyecto-id="${Dt(t._id)}">Renombrar</button>
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-proyecto-accion="duplicar" data-proyecto-id="${Dt(t._id)}">Duplicar</button>
        ${o||a?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px;color:var(--red)" data-proyecto-accion="eliminar" data-proyecto-id="${Dt(t._id)}">Eliminar</button>`}
      </div>
    </div>`}function Xr(t,e,a){const o=t.filter(i=>i._id!==e);if(o.length===0)return"";const s=o.map(i=>`<option value="${Dt(i._id)}">${Dt(i.nombre)}</option>`).join(""),n=a.map(i=>`
      <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text2);padding:4px 0">
        <input type="checkbox" data-proyecto-import-col="${Dt(i)}"/> ${Dt(qs(i))}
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
    </div>`}function Zr(){return`
    <div class="dm-section">
      <div class="dm-section-head"><span class="dm-badge dm-badge--local">Nuevo proyecto</span></div>
      <div style="display:flex;gap:8px">
        <input type="text" id="proyecto-nuevo-nombre" class="auth-input" placeholder="Nombre del proyecto" style="flex:1"/>
        <button class="btn-primary dm-btn" style="width:auto;padding:8px 14px" id="proyecto-nuevo-btn">Crear</button>
      </div>
    </div>`}function tc(t){const e=t.document??document,{proyectos:a}=t;function o(){const r=a.listar(),c=a.activo()._id;return`
      <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:14px">
        Cada proyecto es una instancia separada: sus propias cuentas, gastos,
        préstamos, todo. Cambiar de proyecto recarga la página.
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;max-height:min(46vh,420px);overflow-y:auto;padding-right:2px;margin-bottom:14px">
        ${r.map(l=>Qr(l,c)).join("")}
      </div>
      ${Zr()}
      ${Xr(r,c,a.colecciones)}`}function s(r){r.innerHTML=`<div class="modal-title">Proyectos</div>${o()}`,n(r)}function n(r){var c,l;r.querySelectorAll("[data-proyecto-accion]").forEach(u=>{u.addEventListener("click",()=>{const d=u.dataset.proyectoId,p=u.dataset.proyectoAccion,v=a.listar().find(g=>g._id===d);if(v){if(p==="cambiar"){if(!js(t,`¿Cambiar a "${v.nombre}"? Se recargará la página.`))return;a.cambiarA(d),Wr(t);return}if(p==="renombrar"){const g=typeof prompt=="function"?prompt("Nuevo nombre",v.nombre):null;if(!g||!g.trim())return;a.renombrar(d,g.trim()),Nt(t,"Proyecto renombrado"),s(r);return}if(p==="duplicar"){const g=`${v.nombre} (copia)`,b=typeof prompt=="function"?prompt("Nombre de la copia",g):g;if(b===null)return;const y=a.duplicar(d,b.trim()||g);Nt(t,`"${y.nombre}" creado como copia de "${v.nombre}" ✓`),s(r);return}if(p==="eliminar"){if(!js(t,`¿Eliminar "${v.nombre}"? Se borran todos sus datos y no se puede deshacer.`))return;try{a.eliminar(d),Nt(t,`"${v.nombre}" eliminado`),s(r)}catch(g){Nt(t,g.message,"err")}}}})}),(c=r.querySelector("#proyecto-nuevo-btn"))==null||c.addEventListener("click",()=>{const u=r.querySelector("#proyecto-nuevo-nombre"),d=u==null?void 0:u.value.trim();if(!d){Nt(t,"Ponle un nombre al proyecto","warn");return}const p=a.crear(d);Nt(t,`"${p.nombre}" creado ✓`),s(r)}),(l=r.querySelector("#proyecto-import-btn"))==null||l.addEventListener("click",()=>{var v;const u=(v=r.querySelector("#proyecto-import-origen"))==null?void 0:v.value;if(!u)return;const d=[...r.querySelectorAll("[data-proyecto-import-col]:checked")].map(g=>g.dataset.proyectoImportCol);if(d.length===0){Nt(t,"Elige al menos una colección para importar","warn");return}const{importadas:p}=a.importarDesde(u,d);if(p.length===0){Nt(t,"El proyecto de origen no tenía nada en esas colecciones","warn");return}Nt(t,`Importado: ${p.map(qs).join(", ")} ✓`),Kr(),s(r)})}function i(){const r=Jr(e);s(r.content),r.overlay.classList.remove("hidden")}return{open:i,renderInto:s}}const sa=["#2ee6a8","#6366f1","#f59e0b","#ef4444","#8b5cf6","#06b6d4","#f97316","#ec4899"],ee=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function ye(t,e,a="ok"){if(t.notify)return t.notify(e,a);const o=globalThis.UI;if(o!=null&&o.toast)return o.toast(e,a);console.info("[FinanceApp]",e)}function ec(t,e){if(t.confirmar)return t.confirmar(e);const a=globalThis.UI;return a!=null&&a.confirm?a.confirm(e):typeof confirm=="function"?confirm(e):!0}function ac(t){var s;const e=t.getElementById("modal-overlay"),a=t.getElementById("modal-content");if(e&&a)return{overlay:e,content:a};let o=t.getElementById("fa-personas-overlay");return o||(o=t.createElement("div"),o.id="fa-personas-overlay",o.className="modal-overlay",o.innerHTML='<div class="modal-box"><button class="modal-close" data-personas-close>×</button><div id="fa-personas-content"></div></div>',t.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&(o==null||o.classList.add("hidden"))}),(s=o.querySelector("[data-personas-close]"))==null||s.addEventListener("click",()=>o==null?void 0:o.classList.add("hidden"))),{overlay:o,content:t.getElementById("fa-personas-content")}}function oc(t){const e=t.color||sa[0];return`
    <div class="dm-section" data-persona-fila="${ee(t._id)}" style="padding:12px 15px;${t.activo?"":"opacity:.55"}">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span style="width:12px;height:12px;border-radius:50%;background:${ee(e)};flex:none"></span>
        <div style="flex:1;min-width:0;font-weight:600;font-size:13px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          ${ee(t.nombre)}
        </div>
        ${t.esPorDefecto?'<span class="dm-badge dm-badge--local">Por defecto</span>':""}
        ${t.activo?"":'<span class="dm-badge">Inactiva</span>'}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="renombrar" data-persona-id="${ee(t._id)}">Renombrar</button>
        ${t.esPorDefecto?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="defecto" data-persona-id="${ee(t._id)}">Hacer por defecto</button>`}
        <button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px" data-persona-accion="activo" data-persona-id="${ee(t._id)}">${t.activo?"Desactivar":"Activar"}</button>
        ${t.esPorDefecto?"":`<button class="btn-secondary dm-btn" style="width:auto;padding:6px 12px;color:var(--red)" data-persona-accion="eliminar" data-persona-id="${ee(t._id)}">Eliminar</button>`}
      </div>
    </div>`}function sc(){return`
    <div class="dm-section">
      <div class="dm-section-head"><span class="dm-badge dm-badge--local">Nueva persona</span></div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <input type="text" id="persona-nuevo-nombre" class="auth-input" placeholder="Nombre" style="flex:1;min-width:120px"/>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${sa.map((t,e)=>`<div data-persona-color="${t}" style="width:22px;height:22px;border-radius:50%;background:${t};cursor:pointer;
                border:2px solid ${e===0?"white":"transparent"}"></div>`).join("")}
        </div>
        <input type="hidden" id="persona-nuevo-color" value="${sa[0]}"/>
        <button class="btn-primary dm-btn" style="width:auto;padding:8px 14px" id="persona-nuevo-btn">Crear</button>
      </div>
    </div>`}function nc(t){const e=t.document??document,{store:a}=t;function o(){return`
      <div style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:14px">
        Un gasto, una nómina o un préstamo sin reparto es siempre 100% de la
        persona por defecto. Añade más personas solo si quieres repartir algo
        entre varias.
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;max-height:min(46vh,420px);overflow-y:auto;padding-right:2px;margin-bottom:14px">
        ${a.get("personas").map(oc).join("")}
      </div>
      ${sc()}`}function s(c){c.innerHTML=`<div class="modal-title">Personas</div>${o()}`,i(c)}function n(){var c;(c=t.onDatosCambiados)==null||c.call(t)}function i(c){var u;c.querySelectorAll("[data-persona-accion]").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.personaId,v=d.dataset.personaAccion,g=a.get("personas"),b=g.find(y=>y._id===p);if(b){if(v==="renombrar"){const y=typeof prompt=="function"?prompt("Nuevo nombre",b.nombre):null;if(!y||!y.trim())return;a.updateItem("personas",p,{nombre:y.trim()}),ye(t,"Persona renombrada"),n(),s(c);return}if(v==="defecto"){a.set("personas",g.map(y=>({...y,esPorDefecto:y._id===p}))),ye(t,`"${b.nombre}" es ahora la persona por defecto`),n(),s(c);return}if(v==="activo"){a.updateItem("personas",p,{activo:!b.activo}),n(),s(c);return}if(v==="eliminar"){if(g.length<=1){ye(t,"No se puede eliminar la única persona del proyecto.","err");return}if(!ec(t,`¿Eliminar "${b.nombre}"? Lo que tuviera repartido con ella queda sin esa referencia.`))return;a.removeItem("personas",p),ye(t,`"${b.nombre}" eliminada`),n(),s(c)}}})});const l=c.querySelector("#persona-nuevo-color");c.querySelectorAll("[data-persona-color]").forEach(d=>{d.addEventListener("click",()=>{const p=d.getAttribute("data-persona-color");l&&(l.value=p),c.querySelectorAll("[data-persona-color]").forEach(v=>{v.style.border=v.getAttribute("data-persona-color")===p?"2px solid white":"2px solid transparent"})})}),(u=c.querySelector("#persona-nuevo-btn"))==null||u.addEventListener("click",()=>{const d=c.querySelector("#persona-nuevo-nombre"),p=d==null?void 0:d.value.trim();if(!p){ye(t,"Ponle un nombre a la persona","warn");return}const v=(l==null?void 0:l.value)||sa[0],g=a.addItem("personas",{nombre:p,color:v,esPorDefecto:!1,activo:!0});ye(t,`"${g.nombre}" creada ✓`),n(),s(c)})}function r(){const c=ac(e);s(c.content),c.overlay.classList.remove("hidden")}return{open:r,renderInto:s}}const Ns={expenses:"expenses",loans:"loans",nominas:"nominas",accounts:"accounts",margenes:"margenes"};function Rs(t,e){t.querySelectorAll("[data-feature]").forEach(a=>{const o=a.dataset.feature;if(!o)return;const s=e(o);a.style.display=s?"":"none",s?(a.removeAttribute("aria-hidden"),"disabled"in a&&(a.disabled=!1)):(a.setAttribute("aria-hidden","true"),"disabled"in a&&(a.disabled=!0))})}function ic({flags:t,document:e=document,router:a,rutasExtra:o}){function s(){const r=e.querySelector(".nav-btn.active[data-view]");return(r==null?void 0:r.dataset.view)??null}function n(){let r=!1;const c=Object.entries((o==null?void 0:o())??{}).map(([l,u])=>[u,l]);for(const[l,u]of[...Object.entries(Ns),...c]){const d=t.isEnabled(l),p=e.querySelector(`.nav-btn[data-view="${u}"]`);p&&(p.style.display=d?"":"none"),!d&&s()===u&&(r=!0)}if(e.querySelectorAll(".nav-section").forEach(l=>{const u=[...l.querySelectorAll(".nav-btn[data-view]")];if(u.length===0)return;const d=u.some(p=>p.style.display!=="none");l.style.display=d?"":"none"}),Rs(e,l=>t.isEnabled(l)),r){const l=a??globalThis.Router;l==null||l.navigate("dashboard")}}function i(r=e.body){if(typeof MutationObserver>"u")return()=>{};let c=!1;const l=new MutationObserver(()=>{if(!c){c=!0;try{Rs(e,u=>t.isEnabled(u))}finally{c=!1}}});return l.observe(r,{childList:!0,subtree:!0}),()=>l.disconnect()}return{apply:n,observar:i,vistaPara:r=>Ns[r]}}const rc="toast toast-deshacer";function cc(t){const{store:e,rerender:a,duracionMs:o=12e3}=t,s=t.contenedor??(()=>document.getElementById("toast-container"));let n=null,i=null,r=null;function c(){i&&clearTimeout(i),i=null,n==null||n.remove(),n=null}function l(d){const p=s();if(!p)return;c();const v=document.createElement("div");v.className=rc,v.style.display="flex",v.style.alignItems="center",v.style.gap="12px";const g=document.createElement("span");g.textContent=`${Pr(d.col,d.item)} se ha eliminado.`,g.style.flex="1";const b=document.createElement("button");b.type="button",b.className="btn-secondary btn-sm",b.textContent="Deshacer",b.style.flexShrink="0",b.addEventListener("click",()=>{const y=e.deshacerBorrado();if(c(),!y)return;const f=s();if(f){const h=document.createElement("div");h.className="toast toast-ok",h.textContent="Deshecho.",f.appendChild(h),setTimeout(()=>h.remove(),2500)}a==null||a()}),v.appendChild(g),v.appendChild(b),p.appendChild(v),n=v,i=setTimeout(c,o)}const u=e.subscribe(()=>{const d=e.borradoPendiente();if(!d){r=null,c();return}d!==r&&(r=d,l(d))});return()=>{u(),c()}}function na(t){return String(t??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}function ks(t,e){const a=na(t),o=na(e);if(!o)return-1;const s=a.indexOf(o);return s<0?-1:s===0?0:/[\s\-/_(«"']/.test(a[s-1])?1:2}const Le=t=>{const e=Number(t);return Number.isFinite(e)?`${e.toLocaleString("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2})} €`:""};function lc(t){const e=[],a=o=>{var s,n;return((n=(s=t.accounts)==null?void 0:s.find(i=>i._id===o))==null?void 0:n.nombre)??""};for(const o of t.expenses??[]){const s=o.tipo==="ingreso";e.push({tipo:s?"ingreso":"gasto",etiqueta:s?"Ingreso":"Gasto",id:o._id,titulo:o.concepto,detalle:[Le(o.cuantia),a(o.cuenta)].filter(Boolean).join(" · "),ruta:"expenses",extra:[...o.tags??[],a(o.cuenta)].join(" ")})}for(const o of t.accounts??[])e.push({tipo:"cuenta",etiqueta:"Cuenta",id:o._id,titulo:o.nombre,detalle:Le(o.saldoInicial),ruta:"accounts"});for(const o of t.loans??[])e.push({tipo:"prestamo",etiqueta:"Préstamo",id:o._id,titulo:o.nombre,detalle:Le(o.capital),ruta:"loans",extra:[...o.tags??[],a(o.cuenta)].join(" ")});for(const o of t.nominas??[])e.push({tipo:"nomina",etiqueta:"Nómina",id:o._id,titulo:o.nombre,detalle:`${Le(o.bruto)} brutos`,ruta:"nominas"});for(const o of t.transacciones??[])e.push({tipo:"movimiento",etiqueta:"Movimiento",id:o._id,titulo:o.concepto,detalle:[o.fecha,Le(o.importeCts/100),a(o.cuentaId)].filter(Boolean).join(" · "),ruta:"accounts",extra:(o.tags??[]).join(" ")});return e}function dc(t,e,a={}){const{maximo:o=12,rutasDisponibles:s=null}=a,n=na(e);if(n.length<2)return[];const i=c=>s===null||s.includes(c),r=[];for(const c of lc(t)){if(!i(c.ruta))continue;const l=ks(c.titulo,n),u=l>=0?-1:Math.min(ks(c.extra??"",n),2);if(l<0&&u<0)continue;const d=l>=0?l:3;r.push({tipo:c.tipo,etiqueta:c.etiqueta,id:c.id,titulo:c.titulo,detalle:c.detalle,ruta:c.ruta,peso:d*1e3+Math.min(999,na(c.titulo).length)})}return r.sort((c,l)=>c.peso-l.peso||c.titulo.localeCompare(l.titulo,"es")),r.slice(0,o)}const uc="buscador-overlay",Ls="btn-buscador";function pc(t){const e=t.doc??document,a=t.rutasDisponibles??(()=>null);let o=null,s=null,n=null,i=[],r=0;function c(){const S=e.createElement("div");S.id=uc,S.className="modal-overlay",S.style.alignItems="flex-start",S.style.paddingTop="10vh";const x=e.createElement("div");x.className="modal-box",x.style.maxWidth="560px",x.style.padding="14px";const E=e.createElement("input");E.type="search",E.className="form-input",E.placeholder="Buscar gastos, cuentas, préstamos, movimientos…",E.setAttribute("aria-label","Buscar en toda la aplicación"),E.autocomplete="off";const M=e.createElement("div");return M.style.marginTop="10px",M.style.maxHeight="52vh",M.style.overflowY="auto",x.appendChild(E),x.appendChild(M),S.appendChild(x),e.body.appendChild(S),S.addEventListener("click",I=>{I.target===S&&b()}),E.addEventListener("input",()=>{r=0,u()}),E.addEventListener("keydown",v),o=S,s=E,n=M,S}function l(){if(n){if(n.textContent="",i.length===0){const S=e.createElement("div");S.style.padding="14px 4px",S.style.fontSize="13px",S.style.color="var(--text3)";const x=(s==null?void 0:s.value.trim())??"";S.textContent=x.length<2?"Escribe al menos dos letras.":"Nada que se parezca a eso.",n.appendChild(S);return}i.forEach((S,x)=>{const E=e.createElement("button");E.type="button",E.className="buscador-fila",E.dataset.indice=String(x),x===r&&E.classList.add("activa");const M=e.createElement("div");M.style.minWidth="0";const I=e.createElement("div");I.textContent=S.titulo,I.style.fontSize="13px",I.style.overflow="hidden",I.style.textOverflow="ellipsis",I.style.whiteSpace="nowrap";const A=e.createElement("div");A.textContent=S.detalle,A.style.fontSize="11px",A.style.color="var(--text3)",A.style.overflow="hidden",A.style.textOverflow="ellipsis",A.style.whiteSpace="nowrap",M.appendChild(I),S.detalle&&M.appendChild(A);const q=e.createElement("span");q.className="tag",q.textContent=S.etiqueta,q.style.flexShrink="0",E.appendChild(M),E.appendChild(q),E.addEventListener("click",()=>p(x)),n.appendChild(E)})}}function u(){const S=(s==null?void 0:s.value)??"";i=dc(t.estado(),S,{rutasDisponibles:a()}),r>=i.length&&(r=Math.max(0,i.length-1)),l()}function d(S){var x,E;i.length!==0&&(r=(r+S+i.length)%i.length,l(),(E=(x=n==null?void 0:n.querySelector(".buscador-fila.activa"))==null?void 0:x.scrollIntoView)==null||E.call(x,{block:"nearest"}))}function p(S){const x=i[S];x&&(b(),t.navegar(x.ruta))}function v(S){S.key==="Escape"?(S.preventDefault(),b()):S.key==="ArrowDown"?(S.preventDefault(),d(1)):S.key==="ArrowUp"?(S.preventDefault(),d(-1)):S.key==="Enter"&&(S.preventDefault(),p(r))}function g(){const S=o??c();S.classList.remove("hidden"),S.style.display="",r=0,s&&(s.value="",s.focus()),u()}function b(){o&&(o.style.display="none",i=[])}function y(){return!!o&&o.style.display!=="none"}function f(S){(S.ctrlKey||S.metaKey)&&(S.key==="k"||S.key==="K")&&(S.preventDefault(),y()?b():g())}e.addEventListener("keydown",f);let h=null;function C(){const S=e.getElementById("period-bar");if(!S||e.getElementById(Ls))return;const x=e.createElement("button");x.id=Ls,x.type="button",x.className="btn-secondary",x.title="Buscar en toda la aplicación (Ctrl+K)",x.setAttribute("aria-label","Buscar"),x.textContent="🔍 Buscar",x.style.marginLeft="auto",x.addEventListener("click",g),S.appendChild(x),h=x}return C(),()=>{e.removeEventListener("keydown",f),h==null||h.remove(),o==null||o.remove(),o=null,s=null,n=null}}const mc=new Set(["date","month","datetime-local","time","week"]),fc=/^(\d|Arrow(Up|Down|Left|Right)|Backspace|Delete)$/,ia=Symbol.for("financeapp.camposFecha");function gc(t){if(t.ownerDocument.activeElement===t)return!0;try{return t.matches(":focus-within")}catch{return!1}}function Wa(t){return!!t&&t.tagName==="INPUT"&&mc.has(t.type)}function vc(t=window){if(t[ia])return t[ia];const e=new WeakSet,a=new WeakSet,o=new WeakSet;function s(l){if(e.delete(l),!!a.has(l)&&(a.delete(l),!!l.isConnected)){o.add(l);try{l.dispatchEvent(new Event("change",{bubbles:!0}))}finally{o.delete(l)}}}const n=l=>{Wa(l.target)&&(l.key==="Enter"?s(l.target):fc.test(l.key)&&e.add(l.target))},i=l=>{const u=l.target;!Wa(u)||o.has(u)||!e.has(u)||gc(u)&&(l.stopImmediatePropagation(),a.add(u))},r=l=>{Wa(l.target)&&s(l.target)};t.addEventListener("keydown",n,!0),t.addEventListener("change",i,!0),t.addEventListener("blur",r,!0);const c=()=>{t.removeEventListener("keydown",n,!0),t.removeEventListener("change",i,!0),t.removeEventListener("blur",r,!0),delete t[ia]};return t[ia]=c,c}const Ka="aviso-guardado";function bc(t){const e=t.doc??document,a=t.contenedor??(()=>e.getElementById("toast-container")),o=t.msExito??1800,s=t.cambios.crearMarca("guardado");let n="oculto",i=!1,r=null,c=null;function l(){var g;r&&clearTimeout(r),r=null,(g=e.getElementById(Ka))==null||g.remove()}function u(){if(n==="oculto")return l();const g=a();if(!g)return;let b=e.getElementById(Ka);b||(b=e.createElement("div"),b.id=Ka,g.appendChild(b)),b.className=`toast toast-guardado toast-guardado--${n}`,b.style.display="flex",b.style.alignItems="center",b.style.gap="12px",b.textContent="";const y=e.createElement("span");if(y.style.flex="1",b.appendChild(y),n==="pendiente")y.textContent="Tienes cambios sin guardar.",b.appendChild(d("Guardar ahora","btn-primary btn-sm",()=>void p())),b.appendChild(d("Ocultar","btn-secondary btn-sm",()=>{i=!0,n="oculto",u()}));else if(n==="subiendo"){y.textContent="Subiendo…";const f=e.createElement("span");f.className="guardado-giro",f.setAttribute("aria-hidden","true"),b.appendChild(f)}else n==="guardado"?y.textContent="¡Guardado!":n==="error"&&(y.textContent="No se ha podido guardar.",b.appendChild(d("Reintentar","btn-primary btn-sm",()=>void p())))}function d(g,b,y){const f=e.createElement("button");return f.type="button",f.className=b,f.textContent=g,f.style.flexShrink="0",f.addEventListener("click",y),f}async function p(){if(c)return c;r&&clearTimeout(r);const g=t.cambios.revision();return n="subiendo",u(),c=(async()=>{try{await t.guardar(),s.alDia(g),n="guardado",u(),r=setTimeout(()=>{n=s.pendiente()?"pendiente":"oculto",n==="pendiente"&&(i=!1),u()},o)}catch(b){console.error("[guardado] no se ha podido subir la copia:",b),n=t.hayDestino()?"error":"oculto",u()}finally{c=null}})(),c}const v=t.cambios.suscribir(()=>{t.hayDestino()&&(i=!1,n!=="subiendo"&&(n="pendiente",u()))});return{estado:()=>i&&n==="oculto"?"oculto":n,guardarAhora:p,hayPendiente:()=>s.pendiente(),detener(){v(),l()}}}function hc({document:t=document,isEnabled:e}={}){const a=new Map;let o=null;function s(g){return`view-${g}`}function n(g){const b=t.getElementById(s(g.route));if(b)return b;const y=t.querySelector(".view-container");if(!y)return null;const f=t.createElement("div");return f.id=s(g.route),f.className="view hidden",y.appendChild(f),f}function i(g){if(t.querySelector(`.nav-btn[data-view="${g.route}"]`))return;const b=t.querySelectorAll(".nav-section"),y=b[g.seccion??Math.max(0,b.length-1)];if(!y)return;const f=t.createElement("button");f.className="nav-btn",f.dataset.view=g.route;const h=g.iconoEmoji?`<span class="nav-emoji" aria-hidden="true">${g.iconoEmoji}</span>`:g.iconoPath?`<svg viewBox="0 0 24 24"><path d="${g.iconoPath}"/></svg>`:"";f.innerHTML=`${h}<span>${g.nombre}</span>`,y.appendChild(f),f.addEventListener("click",()=>{const C=globalThis.Router;C==null||C.navigate(g.route)})}function r(g){a.set(g.route,g),n(g),i(g)}function c(){return[...a.keys()].filter(g=>{const b=a.get(g);return!e||e(b.flagId??b.id)})}function l(g){return c().includes(g)}function u(g){const b=a.get(g);if(!b||e&&!e(b.flagId??b.id))return!1;const y=n(b);if(!y)return!1;if(o&&o!==g){const f=a.get(o),h=t.getElementById(s(o));f!=null&&f.unmount&&h&&f.unmount(h)}return b.mount(y),o=g,!0}function d(){o&&u(o)}function p(){const g={};for(const[b,y]of a)g[b]=y.flagId??y.id;return g}function v(){for(const g of a.values())n(g),i(g)}return{register:r,routes:c,has:l,mount:u,rerender:d,flagPorRuta:p,attachToShell:v,get activa(){return o}}}const yc="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4l5 2.18V11c0 3.5-2.33 6.79-5 7.93-2.67-1.14-5-4.43-5-7.93V7.18L12 5z";function Ja(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function $c(t){const{store:e}=t,a=t.hoy??ot,o=()=>J(a()),s=()=>e.get("config").margenesSeguridad??[];function n(v){var g;e.patchConfig({margenesSeguridad:v}),(g=t.onDatosCambiados)==null||g.call(t)}function i(v,g){const b=s().map(f=>({...f,puntos:(f.puntos??[]).map(h=>({...h}))})),y=b.find(f=>f._id===v);y&&(g(y),n(b))}function r(v){const g=e.get("config"),b=Aa(v,e.get("expenses"),g,e.get("loans"),a(),!1,o());return _(b)}function c(v,g,b){const y=g.tipo==="fijo",f=y?"":`<span class="text-sm" style="color:var(--text3)">${m(_((g.meses??0)*b))}</span>`;return`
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
      </tr>`}function l(v,g,b){const y=v.cuentas&&v.cuentas.length>0?v.cuentas.map(S=>{var x;return((x=g.find(E=>E._id===S))==null?void 0:x.nombre)??S}).join(", "):"Todas las cuentas activas",h=[...v.puntos??[]].sort((S,x)=>S.fecha.localeCompare(x.fecha)).map(S=>c(v,S,b)).join(""),C=v.activo?`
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
      </div>`}function u(v,g){const b=g?s().find(C=>C._id===g):null,y=e.get("accounts").filter(C=>C.activo),f=new Set((b==null?void 0:b.cuentas)??[]),h=y.map(C=>`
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
          <div class="form-group"><label class="form-label">Fecha</label><input class="form-input" type="date" id="mg-p-fecha" value="${m(ot())}"/></div>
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
      </div>`}function d(v,g){const b=document.getElementById("modal-overlay"),y=zt();!b||!y||(u(y,v),b.classList.remove("hidden"),et(y,".mg-acc-chip",f=>{const h=f,C=y.querySelector(`[data-chip="${h.value}"]`);C&&(C.style.cssText=`cursor:pointer;${h.checked?"border-color:var(--accent);color:var(--accent)":""}`)}),et(y,"#mg-p-tipo",f=>{const h=f.value==="fijo",C=y.querySelector("#mg-p-importe-wrap"),S=y.querySelector("#mg-p-meses-wrap");C&&(C.style.display=h?"":"none"),S&&(S.style.display=h?"none":"")}),B(y,"[data-cerrar-form]",()=>b.classList.add("hidden")),B(y,"[data-guardar-margen]",f=>{var E,M,I,A,q;const h=f.getAttribute("data-guardar-margen")||"",C=((E=y.querySelector("#mg-nombre"))==null?void 0:E.value.trim())??"";if(!C)return U("El nombre es obligatorio","err");const S=[...y.querySelectorAll(".mg-acc-chip:checked")].map(P=>P.value),x=s().map(P=>({...P}));if(h){const P=x.findIndex(w=>w._id===h);if(P===-1)return U("Margen no encontrado","err");x[P]={...x[P],nombre:C,cuentas:S}}else{const P=((M=y.querySelector("#mg-p-tipo"))==null?void 0:M.value)??"fijo",w={_id:Ja(),fecha:((I=y.querySelector("#mg-p-fecha"))==null?void 0:I.value)||ot(),tipo:P,importe:parseFloat(((A=y.querySelector("#mg-p-importe"))==null?void 0:A.value)??"0")||0,meses:parseFloat(((q=y.querySelector("#mg-p-meses"))==null?void 0:q.value)??"1")||1};x.push({_id:Ja(),nombre:C,activo:!0,cuentas:S,puntos:[w]})}n(x),U(h?"Margen actualizado":"Margen creado"),b.classList.add("hidden"),g()}))}function p(v){const g=s(),b=e.get("accounts"),y=De(e.get("expenses"),o());v.innerHTML=`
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
             </div>`:g.map(h=>l(h,b,y)).join("")}`;const f=()=>p(v);B(v,"[data-nuevo-margen]",()=>d(null,f)),B(v,"[data-editar-margen]",h=>d(h.getAttribute("data-editar-margen"),f)),B(v,"[data-borrar-margen]",h=>{$t("¿Eliminar este margen de seguridad?")&&(n(s().filter(C=>C._id!==h.getAttribute("data-borrar-margen"))),U("Margen eliminado"),f())}),et(v,"[data-toggle-margen]",h=>{const C=h.getAttribute("data-toggle-margen");i(C,S=>{S.activo=h.checked}),f()}),B(v,"[data-add-punto]",h=>{const C=h.getAttribute("data-add-punto");i(C,S=>{S.puntos=[...S.puntos??[],{_id:Ja(),fecha:ot(),tipo:"fijo",importe:0,meses:1}]}),f()}),B(v,"[data-borrar-punto]",h=>{const C=h.closest("[data-punto]");if(!C)return;const S=C.dataset.margen,x=C.dataset.punto;i(S,E=>{E.puntos=(E.puntos??[]).filter(M=>M._id!==x)}),f()}),et(v,"[data-campo]",h=>{const C=h.closest("[data-punto]");if(!C)return;const S=h.getAttribute("data-campo"),x=h.value;i(C.dataset.margen,E=>{const M=(E.puntos??[]).find(I=>I._id===C.dataset.punto);M&&(S==="fecha"?M.fecha=x:S==="tipo"?M.tipo=x:S==="importe"?M.importe=parseFloat(x)||0:M.meses=parseFloat(x)||0)}),f()})}return{id:"margenes",route:"margenes",nombre:"Márgenes de seguridad",flagId:"margenes",seccion:2,iconoPath:yc,mount:p}}const xc=[...Array.from({length:31},(t,e)=>String(e+1)),"ultimo"],Ic=[["1","1º"],["2","2º"],["3","3º"],["4","4º"],["5","5º"],["-1","Último"]],wc=[["1","lunes"],["2","martes"],["3","miércoles"],["4","jueves"],["5","viernes"],["6","sábado"],["0","domingo"]];function Sc(t){const e=t||"";if(e.startsWith("dia:"))return{modo:"dia",dia:e.slice(4)||"1",nth:"1",wd:"1"};if(e.startsWith("nthweekday:")){const[,a="1",o="1"]=e.split(":");return{modo:"nthweekday",dia:"1",nth:a,wd:o}}return{modo:"none",dia:"1",nth:"1",wd:"1"}}const Qa=(t,e)=>t.map(([a,o])=>`<option value="${m(a)}"${a===e?" selected":""}>${m(o)}</option>`).join("");function Os(t,e="dp"){const{modo:a,dia:o,nth:s,wd:n}=Sc(t),i=Qa(xc.map(r=>[r,r==="ultimo"?"Último día":r]),o);return`<div class="form-group" data-diapago="${m(e)}">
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
        <select class="form-select" data-dp-n style="width:auto;min-width:72px">${Qa(Ic,s)}</select>
        <select class="form-select" data-dp-wd style="width:auto;min-width:105px">${Qa(wc,n)}</select>
        del mes
      </span>
    </div>
  </div>`}function Bs(t){var o,s,n;const e=t.querySelector("[data-diapago]");if(!e)return;const a=((o=e.querySelector("[data-dp-modo]"))==null?void 0:o.value)??"none";(s=e.querySelector("[data-dp-dia]"))==null||s.style.setProperty("display",a==="dia"?"":"none"),(n=e.querySelector("[data-dp-nth]"))==null||n.style.setProperty("display",a==="nthweekday"?"":"none")}function Hs(t){const e=t.querySelector("[data-diapago]");if(!e)return"";const a=s=>{var n;return((n=e.querySelector(s))==null?void 0:n.value)??""},o=a("[data-dp-modo]");return o==="dia"?`dia:${a("[data-dp-dnum]")}`:o==="nthweekday"?`nthweekday:${a("[data-dp-n]")}:${a("[data-dp-wd]")}`:""}const Cc={partesIguales:"partes iguales",porcentaje:"%",importe:"€ exactos"};function Mc(t,e){const a=new Set(((e==null?void 0:e.participantes)??[]).map(o=>o.personaId));return t.filter(o=>o.activo||a.has(o._id))}function $e(t,e,a,o){if(a.filter(c=>c.activo).length<2)return"";const s=(e==null?void 0:e.modo)??"",n=new Map(((e==null?void 0:e.participantes)??[]).map(c=>[c.personaId,c.valor])),i=s==="porcentaje"||s==="importe",r=c=>{const l=n.has(c._id),u=n.get(c._id);return`<label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text2);padding:3px 0">
      <input type="checkbox" class="reparto-persona" data-reparto-persona="${m(o)}" value="${m(c._id)}"${l?" checked":""}/>
      <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m(c.nombre)}</span>
      <input type="number" class="auth-input" data-reparto-valor="${m(o)}" data-persona="${m(c._id)}"
             value="${u??""}" step="0.01" min="0" placeholder="${s==="porcentaje"?"%":"€"}"
             style="width:64px;padding:4px 6px;${i?"":"display:none"}"/>
    </label>`};return`<div class="form-group mt-8" data-reparto="${m(o)}">
    <label class="form-label">${m(t)}</label>
    <select class="form-select" data-reparto-modo="${m(o)}">
      <option value=""${s?"":" selected"}>Sin reparto (100% persona por defecto)</option>
      <option value="partesIguales"${s==="partesIguales"?" selected":""}>Partes iguales</option>
      <option value="porcentaje"${s==="porcentaje"?" selected":""}>Porcentaje</option>
      <option value="importe"${s==="importe"?" selected":""}>Importe exacto</option>
    </select>
    <div data-reparto-participantes="${m(o)}" style="margin-top:6px;${s?"":"display:none"}">
      ${Mc(a,e).map(r).join("")}
    </div>
  </div>`}function xe(t,e){var i;const a=t.querySelector(`[data-reparto="${e}"]`);if(!a)return;const o=((i=a.querySelector(`[data-reparto-modo="${e}"]`))==null?void 0:i.value)??"",s=a.querySelector(`[data-reparto-participantes="${e}"]`);s&&(s.style.display=o?"":"none");const n=o==="porcentaje"||o==="importe";a.querySelectorAll(`[data-reparto-valor="${e}"]`).forEach(r=>{r.style.display=n?"":"none"})}function Ie(t,e){var i;const a=t.querySelector(`[data-reparto="${e}"]`);if(!a)return;const o=((i=a.querySelector(`[data-reparto-modo="${e}"]`))==null?void 0:i.value)??"";if(!o)return;const s=[...a.querySelectorAll(".reparto-persona:checked")];if(s.length===0)return;const n=s.map(r=>{const c=r.value,l=a.querySelector(`[data-reparto-valor="${e}"][data-persona="${c}"]`),u=l?parseFloat(l.value):NaN;return Number.isFinite(u)?{personaId:c,valor:u}:{personaId:c}});return{modo:o,participantes:n}}function Gs(t,e){return!t||t.participantes.length===0?"":`${t.participantes.map(o=>{var s;return((s=e.find(n=>n._id===o.personaId))==null?void 0:s.nombre)??"?"}).join(", ")} (${Cc[t.modo]})`}function Xa(t,e,a){const o=Gs(t,a),s=Gs(e,a);return!o&&!s?"":o===s?`Reparto: ${o}`:[s&&`Paga: ${s}`,o&&`Consume: ${o}`].filter(Boolean).join(" · ")}const Ec="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z",Ac=[["extraordinario","Único / Extraordinario"],["diaria","Diaria"],["mensual","Mensual"]];function Pc(t){const e=t.hoy??ot,a={mostrarExpirados:!1,orden:"concepto",sentido:1,tipo:"",cuenta:"",desde:"",hasta:"",busqueda:"",tags:new Set},o=()=>{var f;return(f=t.onDatosCambiados)==null?void 0:f.call(t)},s=()=>t.store.get("accounts"),n=f=>{var h;return((h=s().find(C=>C._id===(f||"default")))==null?void 0:h.nombre)??(f||"default")};function i(){const f=e();let h=[...t.store.get("expenses")];if(a.mostrarExpirados||(h=h.filter(C=>!C.fechaFin||C.fechaFin>=f)),a.tipo&&(h=h.filter(C=>C.tipo===a.tipo)),a.cuenta&&(h=h.filter(C=>(C.cuenta||"default")===a.cuenta)),a.desde&&(h=h.filter(C=>(C.fechaInicio??"")>=a.desde)),a.hasta&&(h=h.filter(C=>(C.fechaInicio??"")<=a.hasta)),a.busqueda){const C=a.busqueda.toLowerCase();h=h.filter(S=>S.concepto.toLowerCase().includes(C))}return a.tags.size>0&&(h=h.filter(C=>(C.tags||[]).some(S=>a.tags.has(S)))),h.sort((C,S)=>{const x=C[a.orden]??"",E=S[a.orden]??"";return typeof x=="number"&&typeof E=="number"?(x-E)*a.sentido:String(x).localeCompare(String(E))*a.sentido})}function r(){return[...new Set(t.store.get("expenses").flatMap(f=>f.tags||[]))].filter(Boolean).sort()}function c(f,h){const C=a.orden===f?a.sentido===1?"↑":"↓":"";return`<span class="exp-col-head" data-orden="${f}">${m(h)} <span class="sort-arrow">${C}</span></span>`}function l(f,h=!1){return(h?'<option value="">Todas las cuentas</option>':"")+s().filter(S=>S.activo!==!1).map(S=>`<option value="${m(S._id)}"${S._id===f?" selected":""}>${m(S.nombre)}</option>`).join("")}function u(f){const h=f.tipo==="transferencia",C=Xa(f.repartoConsumo,f.repartoPago,t.store.get("personas")),S=ya(f.diaPago??""),x=f.tipoFrecuencia==="extraordinario"?"Único":`Cada ${f.frecuencia??1} ${f.tipoFrecuencia==="diaria"?"día(s)":"mes(es)"}${S?` · ${S}`:""}`,E=!!f.fechaFin&&f.fechaFin<e(),M=h?'<span class="badge badge-purple">⇄ transf.</span>':f.tipo==="ingreso"?'<span class="badge badge-active">ingreso</span>':'<span class="badge badge-red">gasto</span>',I=h?`${m(n(f.cuenta))} → ${m(n(f.cuentaDestino))}`:m(n(f.cuenta)),A=(f.tags||[]).map(q=>`<span class="tag${a.tags.has(q)?" active":""}" data-tag="${m(q)}" title="Filtrar por ${m(q)}">${m(q)}</span>`).join("");return`<div class="exp-table-row">
      <div>
        <div style="font-weight:500">${m(f.concepto)}</div>
        <div class="tag-list mt-4">${A}</div>
      </div>
      <div>${M}</div>
      <div class="num ${f.tipo==="ingreso"?"pos":h?"":"neg"}">${h?"⇄ ":""}${m(_(f.cuantia))}</div>
      <div class="text-sm">${m(x)}</div>
      <div class="text-sm exp-col-hide">${I}</div>
      <div class="flex gap-8 items-center exp-col-hide">
        <label class="toggle"><input type="checkbox" data-activo="${m(f._id)}"${f.activo?" checked":""}/><span class="toggle-slider"></span></label>
        ${f.tipo==="gasto"&&f.clasificacion==="deseo"?'<span class="badge" style="background:rgba(255,209,102,0.15);color:#ffb020" title="Gasto clasificado como deseo">deseo</span>':""}
        ${f.tipo==="gasto"&&f.clasificacion===null?'<span class="badge badge-inactive" title="Excluido del análisis de distribución">sin clasificar</span>':""}
        ${f.basico?'<span class="badge badge-orange" title="Gasto básico">⚑ básico</span>':""}
        ${f.tipo==="gasto"&&f.imprevisto?'<span class="badge" style="background:rgba(213,81,129,0.14);color:#e87ba4" title="Cuenta como imprevisto en «Este mes»">imprevisto</span>':""}
        ${f.tipo==="gasto"&&!f.imprevisto&&Je(f)?'<span class="badge" style="background:rgba(77,159,255,0.12);color:#4d9fff" title="Cuenta como factura en «Este mes»">factura</span>':""}
        ${f.ajustadaDesdeId?`<span class="badge" style="background:rgba(99,179,237,0.12);color:#63b3ed" title="Creada por un ajuste automático el ${m(f.ajustadaEn??"")}">ajustada</span>`:""}
        ${C?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(C)}">👥 reparto</span>`:""}
        ${E?'<span class="badge badge-inactive">Exp.</span>':""}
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
      </div>`}function p(f){const h=(f==null?void 0:f.tipo)==="transferencia",C=t.store.get("personas"),S=(x,E,M,I,A="")=>`<div class="form-group"><label class="form-label">${m(E)}</label>
       <input class="form-input" type="${M}" id="${x}" value="${m(I)}" placeholder="${m(A)}"/></div>`;return`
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
            ${Ac.map(([x,E])=>`<option value="${x}"${((f==null?void 0:f.tipoFrecuencia)??"mensual")===x?" selected":""}>${m(E)}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="grid-2 mt-8">
        ${S("ef-fecha-ini","Fecha inicio","date",(f==null?void 0:f.fechaInicio)??e())}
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
          <div class="mt-8">${Os(f==null?void 0:f.diaPago,"exp")}</div>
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
                  <option value=""${(f==null?void 0:f.esFactura)===void 0?" selected":""}>Automático${f?` (ahora: ${Je({...f,esFactura:void 0})?"sí":"no"})`:""}</option>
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
          ${h?"":`${$e("Reparto de consumo",f==null?void 0:f.repartoConsumo,C,"consumo")}
                 ${$e("Reparto de pago",f==null?void 0:f.repartoPago,C,"pago")}`}
        </div>
      </details>

      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-cancelar>Cancelar</button>
        <button class="btn-primary" data-guardar="${m((f==null?void 0:f._id)??"")}">Guardar</button>
      </div>`}function v(f){var S;const h=((S=f.querySelector("#ef-tipo"))==null?void 0:S.value)??"gasto",C=(x,E)=>{const M=f.querySelector(x);M&&(M.style.display=E?"":"none")};C("#ef-destino-wrap",h==="transferencia"),C("#ef-basico-wrap",h!=="transferencia"),C("#ef-irpf-wrap",h==="ingreso"),C("#ef-clasificacion-wrap",h==="gasto"),C("#ef-factura-wrap",h==="gasto"),C("#ef-imprevisto-wrap",h==="gasto")}function g(f,h,C){const S=document.getElementById("modal-overlay"),x=zt();!S||!x||(x.innerHTML=`<div class="modal-title">${m(h)}</div>${p(f)}`,S.classList.remove("hidden"),et(x,"#ef-tipo",()=>v(x)),et(x,"[data-dp-modo]",()=>Bs(x)),et(x,'[data-reparto-modo="consumo"]',()=>xe(x,"consumo")),et(x,'[data-reparto-modo="pago"]',()=>xe(x,"pago")),B(x,"[data-cancelar]",()=>S.classList.add("hidden")),B(x,"[data-guardar]",E=>{b(x,E.getAttribute("data-guardar")||"")&&(S.classList.add("hidden"),C())}))}function b(f,h){const C=D=>{var T;return((T=f.querySelector(D))==null?void 0:T.value)??""},S=D=>{var T;return!!((T=f.querySelector(D))!=null&&T.checked)},x=C("#ef-tipo")||"gasto",E=x==="transferencia",M=C("#ef-concepto").trim(),I=parseFloat(C("#ef-cuantia").replace(",",".")),A=C("#ef-fecha-ini"),q=C("#ef-fecha-fin")||null,P=M?!Number.isFinite(I)||I<=0?"La cuantía debe ser mayor que 0 (el signo lo pone el tipo: gasto o ingreso)":A?q&&q<A?"La fecha de fin no puede ser anterior a la de inicio":E&&C("#ef-cuenta")===(C("#ef-cuenta-dest")||"default")?"En una transferencia, la cuenta de destino tiene que ser distinta de la de origen":"":"Indica la fecha de inicio":"Escribe un concepto";if(P)return U(P,"err"),!1;const w=C("#ef-tags").split(",").map(D=>D.trim()).filter(D=>D&&D!=="transferencia"),$=E?[...new Set([...w,"transferencia"])]:[...new Set(w)],j=C("#ef-clasificacion"),F={concepto:M,tipo:x,cuantia:I,frecuencia:parseInt(C("#ef-frecuencia"),10)||1,tipoFrecuencia:C("#ef-tipo-frec")||"mensual",fechaInicio:A,fechaFin:q,diaPago:Hs(f),cuenta:C("#ef-cuenta"),cuentaDestino:E?C("#ef-cuenta-dest")||"default":void 0,activo:S("#ef-activo"),basico:!E&&S("#ef-basico"),sujetoIRPF:!E&&S("#ef-sujetoIRPF"),clasificacion:x==="gasto"?j||null:void 0,esFactura:x==="gasto"?C("#ef-factura")==="si"?!0:C("#ef-factura")==="no"?!1:void 0:void 0,imprevisto:x==="gasto"&&S("#ef-imprevisto")?!0:void 0,tags:$,repartoConsumo:E?void 0:Ie(f,"consumo"),repartoPago:E?void 0:Ie(f,"pago")};return h?(t.store.updateItem("expenses",h,F),U("Actualizado")):(t.store.addItem("expenses",F),U("Creado")),o(),!0}function y(f,h){const C=f.querySelector("[data-busqueda]");let S;C==null||C.addEventListener("input",()=>{clearTimeout(S),S=setTimeout(()=>{a.busqueda=C.value,h();const x=f.querySelector("[data-busqueda]");x==null||x.focus(),x==null||x.setSelectionRange(x.value.length,x.value.length)},250)}),et(f,"[data-expirados]",x=>{a.mostrarExpirados=x.checked,h()}),et(f,"[data-f-tipo]",x=>{a.tipo=x.value,h()}),et(f,"[data-f-cuenta]",x=>{a.cuenta=x.value,h()}),et(f,"[data-f-desde]",x=>{a.desde=x.value,h()}),et(f,"[data-f-hasta]",x=>{a.hasta=x.value,h()}),B(f,"[data-limpiar]",()=>{a.tipo="",a.cuenta="",a.desde="",a.hasta="",a.busqueda="",a.tags=new Set,h()}),B(f,"[data-limpiar-tags]",()=>{a.tags=new Set,h()}),B(f,"[data-tag]",x=>{const E=x.getAttribute("data-tag");a.tags.has(E)?a.tags.delete(E):a.tags.add(E),h()}),B(f,"[data-orden]",x=>{const E=x.getAttribute("data-orden");a.orden===E?a.sentido=a.sentido===1?-1:1:(a.orden=E,a.sentido=1),h()}),B(f,"[data-nuevo]",()=>g(null,"Nuevo gasto/ingreso",h)),B(f,"[data-editar]",x=>{const E=t.store.get("expenses").find(M=>M._id===x.getAttribute("data-editar"));E&&g(E,"Editar",h)}),B(f,"[data-duplicar]",x=>{const E=t.store.get("expenses").find(A=>A._id===x.getAttribute("data-duplicar"));if(!E)return;const{_id:M,...I}=E;g({...I,concepto:`${E.concepto} (copia)`},"Duplicar movimiento",h)}),B(f,"[data-borrar]",x=>{$t("¿Eliminar?")&&(t.store.removeItem("expenses",x.getAttribute("data-borrar")),U("Eliminado"),o(),h())}),et(f,"[data-activo]",x=>{const E=x;t.store.updateItem("expenses",E.getAttribute("data-activo"),{activo:E.checked}),o(),h()})}return{id:"expenses",route:"expenses",nombre:"Gastos e Ingresos",flagId:"expenses",seccion:1,iconoPath:Ec,iconoEmoji:"💸",mount(f){const h=()=>d(f);d(f),f.dataset.wired!=="1"&&(y(f,h),f.dataset.wired="1")}}}function ra(t,e,a){return t.reduce((o,s)=>{if(s.esAmortizacion)return o;const n=Ot(e,a,s.fecha);return o+(n>0?s.interes/n:s.interes)},0)}function Vs(t,e,a,o){return t.reduce((s,n)=>{const i=Ot(e,a,n.fecha),r=n.esAmortizacion?n.amortizacion+n.comisionAmort:n.cuota;return s+(i>0?r/i:r)},0)+o}function _c(t,e,a){const o=t.amortizaciones||[];return o.map((s,n)=>{const i=vt({...t,amortizaciones:o.slice(0,n)}),r=vt({...t,amortizaciones:o.slice(0,n+1)});return{nominal:i.totalIntereses-r.totalIntereses,real:ra(i.tabla,e,a)-ra(r.tabla,e,a)}})}const Za=(t,e,a="",o="")=>`<div class="stat-card">
     <div class="stat-label">${m(t)}</div>
     <div class="stat-value ${o}">${e}</div>
     ${a}
   </div>`;function Fc(t,e){const a=Mo(t),o=(t.amortizaciones||[]).length>0,s=e.periodos.length>0,n=e.usarInflacion&&s,i=s?Eo(e.periodos,t.fechaInicio||e.hoy,a.fechaFin||e.hoy,0):0,r=s?Ao(t.tin||0,i):null,c=o&&s?_c(t,e.periodos,e.hoy):[],l=c.length?ra(a.sinAmort.tabla,e.periodos,e.hoy)-ra(a.tabla,e.periodos,e.hoy):null,u=l===null?null:l-a.costeTotalAmort,d=n?Vs(a.tabla,e.periodos,e.hoy,a.comAp):null,p=n&&o?Vs(a.sinAmort.tabla,e.periodos,e.hoy,a.comAp):null;return`<div class="loan-card" style="${e.completado?"opacity:0.65":""}">
    <div class="loan-card-header" data-toggle-loan="${m(t._id)}">
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        <span class="loan-card-title">${m(t.nombre)}</span>
        ${e.completado?'<span class="badge badge-active" style="background:rgba(46,230,168,0.15);color:var(--accent)">✓ Finalizado</span>':""}
        ${t.simulacion?'<span class="badge badge-sim">SIM</span>':""}
        ${t.activo?"":'<span class="badge badge-inactive">Inactivo</span>'}
        ${t.tipoTasa==="variable"?'<span class="badge badge-orange">Variable</span>':""}
        ${t.basico!==!1?'<span class="badge badge-orange" title="Cuota incluida en el colchón económico">⚑ básico</span>':""}
        ${(()=>{const v=Xa(t.repartoConsumo,t.repartoPago,e.personas);return v?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(v)}">👥 reparto</span>`:""})()}
        ${(t.tags||[]).map(v=>`<span class="tag">${m(v)}</span>`).join("")}
      </div>
      <div class="loan-card-meta">
        <span class="loan-tin">${m(t.tin)}%</span>
        <span class="text-sm">${m(_(a.cuota))}/mes</span>
        <span class="text-sm">${m(a.fechaFin||"—")}</span>
        <button class="btn-icon" data-amort-loan="${m(t._id)}" title="Añadir amortización"><svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg></button>
        <button class="btn-icon" data-editar-loan="${m(t._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger" data-borrar-loan="${m(t._id)}">✕</button>
      </div>
    </div>
    <div class="loan-card-body" data-body-loan="${m(t._id)}">

      <div class="grid-4 mb-12">
        ${Za("Cuota mensual",m(_(a.cuota)),e.cuotaMes>0?`<div class="stat-sub" style="color:var(--accent)">Este mes: ${m(_(e.cuotaMes))}</div>`:"")}
        ${Za("Total intereses",m(_(a.totalIntereses)),o?`<div class="stat-sub" style="text-decoration:line-through;color:var(--text3)" title="Sin amortizaciones">${m(_(a.sinAmort.totalIntereses))}</div>`:"","neg")}
        <div class="stat-card">
          <div class="stat-label">Fecha fin</div>
          <div class="stat-value" style="font-size:14px">${m(a.fechaFin||"—")}</div>
          ${o&&a.fechaFin!==a.sinAmort.fechaFin?`<div class="stat-sub" style="text-decoration:line-through;color:var(--text3)" title="Sin amortizaciones">${m(a.sinAmort.fechaFin||"—")}${a.ahorroTiempo>0?` (−${a.ahorroTiempo}m)`:""}</div>`:""}
        </div>
        ${Za("Total pagado",m(_(a.totalPagado)),t.capital?`<div class="stat-sub">Capital: ${m(_(t.capital))}</div>`:"","neg")}
      </div>

      <div class="grid-2 mb-12" style="gap:10px">
        <div class="stat-card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
          <div><div class="stat-label">TAE</div><div class="stat-value">${m(Io(a.tae))}</div></div>
          <div><div class="stat-label">TIN</div><div class="stat-value">${m(t.tin)}%</div></div>
          ${r!==null?`<div title="Tipo de interés real (Fisher): TIN ajustado por la inflación media del ${i.toFixed(2)}% anual durante el préstamo">
                   <div class="stat-label">TIN real</div>
                   <div class="stat-value" style="color:${r<=0?"var(--accent)":r<t.tin?"var(--yellow)":"var(--text)"}">${r.toFixed(2)}%
                     <span style="font-size:10px;color:var(--text3);font-weight:400">(inf. ${i.toFixed(1)}%)</span>
                   </div>
                 </div>`:""}
          <div><div class="stat-label">Plazo original</div><div class="stat-value" style="font-size:14px">${m(t.meses)} meses</div></div>
        </div>
        <div class="stat-card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
          <div><div class="stat-label">Capital</div><div class="stat-value">${m(_(t.capital))}</div></div>
          <div><div class="stat-label">Apertura</div><div class="stat-value neg">${m(_(a.comAp))}</div></div>
          <div><div class="stat-label">Inicio</div><div class="stat-value" style="font-size:14px">${m(t.fechaInicio)}</div></div>
          ${t.diaPago?`<div><div class="stat-label">Día de cobro</div><div class="stat-value" style="font-size:14px">${m(ya(t.diaPago))}</div></div>`:""}
        </div>
      </div>

      ${o?"":`<div class="loan-optim-cta">
               <div class="loan-optim-cta-text">
                 <strong>¿Quieres pagar menos intereses?</strong>
                 Simula amortizaciones anticipadas y descubre cuánto puedes ahorrar.
               </div>
               <button class="btn-primary btn-sm" data-amort-loan="${m(t._id)}">+ Amortizar</button>
             </div>`}

      ${o?`<div class="card" style="background:var(--bg3);padding:12px;margin-bottom:12px">
               <div class="card-title" style="margin-bottom:8px;color:var(--accent)">💰 Ahorro por amortizaciones</div>
               ${l!==null?`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:10px">
                        <div><div class="stat-label">Ahorro intereses <span style="font-size:10px;color:var(--text3)">(nominal)</span></div><div class="num pos">${m(_(a.ahorroIntereses))}</div></div>
                        <div title="Intereses ahorrados en euros de hoy, descontando la inflación proyectada">
                          <div class="stat-label">Ahorro intereses <span style="font-size:10px;color:var(--yellow)">real (€ hoy)</span></div>
                          <div class="num pos" style="color:var(--yellow)">${m(_(l))}</div>
                        </div>
                        <div><div class="stat-label">Coste amortizaciones</div><div class="num neg">${m(_(a.costeTotalAmort))}</div></div>
                        <div><div class="stat-label">Ahorro neto <span style="font-size:10px;color:var(--text3)">(nominal)</span></div><div class="num ${a.ahorroNeto>=0?"pos":"neg"}">${m(_(a.ahorroNeto))}</div></div>
                        <div title="Ahorro neto en euros de hoy">
                          <div class="stat-label">Ahorro neto <span style="font-size:10px;color:var(--yellow)">real (€ hoy)</span></div>
                          <div class="num ${(u??0)>=0?"pos":"neg"}" style="color:var(--yellow)">${m(_(u??0))}</div>
                        </div>
                        <div><div class="stat-label">Plazo acortado</div><div class="num pos">${a.ahorroTiempo>0?`${a.ahorroTiempo} meses`:"—"}</div></div>
                      </div>
                      <div style="font-size:10px;color:var(--text3);margin-top:4px">Real = euros de hoy descontando una inflación media del ${i.toFixed(1)}% anual</div>`:`<div class="grid-4" style="gap:8px">
                        <div><div class="stat-label">Ahorro intereses</div><div class="num pos">${m(_(a.ahorroIntereses))}</div></div>
                        <div><div class="stat-label">Coste amortizaciones</div><div class="num neg">${m(_(a.costeTotalAmort))}</div></div>
                        <div><div class="stat-label">Ahorro neto</div><div class="num ${a.ahorroNeto>=0?"pos":"neg"}">${m(_(a.ahorroNeto))}</div></div>
                        <div><div class="stat-label">Plazo acortado</div><div class="num pos">${a.ahorroTiempo>0?`${a.ahorroTiempo} meses`:"—"}</div></div>
                      </div>`}
             </div>`:""}

      ${d!==null?Dc(t,a.totalPagado,d,p):""}

      <div class="card-title">Cuadro de amortización</div>
      <div class="table-wrap"><table>
        <thead><tr>
          <th>Mes</th><th>Fecha</th><th>Cuota</th><th>Intereses</th><th>Amort.</th><th>Cap. pendiente</th>
          ${n?'<th title="Valor de la cuota en euros de hoy descontando la inflación acumulada">Precio real (€ hoy)</th>':""}
          <th></th>
        </tr></thead>
        <tbody>${a.tabla.map(v=>Tc(v,n,e)).join("")}</tbody>
      </table></div>

      ${o?`<div class="card-title mt-12">Amortizaciones programadas</div>
             ${(t.amortizaciones||[]).map((v,g)=>zc(t._id,v,c[g]??null)).join("")}`:""}
    </div>
  </div>`}function Dc(t,e,a,o){const s=t.tipoTasa==="variable"?'<div class="text-sm mt-8" style="color:var(--text3)">⚠ Tipo variable: el beneficio real dependerá de cómo evolucione el índice de referencia.</div>':"";if(o!==null){const r=o-a,c=r>=0;return`<div class="card mb-12" style="background:var(--bg3);padding:12px">
      <div class="card-title" style="margin-bottom:8px;color:var(--yellow)">📉 Coste ajustado a inflación</div>
      <div class="grid-3" style="gap:8px">
        <div><div class="stat-label">Real sin amortizar (€ hoy)</div><div class="num neg">${m(_(o))}</div></div>
        <div><div class="stat-label">Real con amortizar (€ hoy)</div><div class="num neg">${m(_(a))}</div></div>
        <div><div class="stat-label">${c?"Ahorro real neto":"Sobrecoste real neto"}</div>
             <div class="num ${c?"pos":"neg"}">${c?"−":"+"}${m(_(Math.abs(r)))}</div></div>
      </div>
      <div class="text-sm mt-4" style="color:var(--text3)">Comparación en euros de hoy: cuánto ahorran las amortizaciones en términos reales.</div>
      ${s}
    </div>`}const n=e-a,i=n>=0;return`<div class="card mb-12" style="background:var(--bg3);padding:12px">
    <div class="card-title" style="margin-bottom:8px;color:var(--yellow)">📉 Coste ajustado a inflación</div>
    <div class="grid-3" style="gap:8px">
      <div><div class="stat-label">Coste total nominal</div><div class="num neg">${m(_(e))}</div></div>
      <div><div class="stat-label">Coste total en € de hoy</div><div class="num ${i?"pos":"neg"}">${m(_(a))}</div></div>
      <div><div class="stat-label">${i?"Ahorro por inflación":"Sobrecoste real"}</div>
           <div class="num ${i?"pos":"neg"}">${i?"−":"+"}${m(_(Math.abs(n)))}</div></div>
    </div>
    ${s}
  </div>`}function Tc(t,e,a){let o="";if(e&&!t.esAmortizacion){const s=Ot(a.periodos,a.hoy,t.fecha);o=m(_(s>0?t.cuota/s:t.cuota))}return`<tr ${t.esAmortizacion?'style="background:var(--yellow-dim)"':""}>
    <td class="num">${t.esAmortizacion?"—":m(t.mes)}</td>
    <td class="num">${m(t.fecha)}</td>
    <td class="num">${t.esAmortizacion?"—":m(_(t.cuota))}</td>
    <td class="num ${t.interes>0?"neg":""}">${m(_(t.interes))}</td>
    <td class="num">${m(_(t.amortizacion))}</td>
    <td class="num">${m(_(t.capitalPendiente))}</td>
    ${e?`<td class="num pos" style="font-size:11px">${o}</td>`:""}
    <td>${t.esAmortizacion?`<span class="badge badge-sim">AMORT${t.simulacion?" SIM":""}</span>`:""}</td>
  </tr>`}function zc(t,e,a){return`<div class="amort-item" style="flex-wrap:wrap">
    <span class="num">${m(e.fecha)}</span>
    <span class="num">${m(_(e.cantidad))}</span>
    <span class="badge ${e.simulacion?"badge-sim":"badge-active"}">${e.simulacion?"SIM":"REAL"}</span>
    <span class="badge badge-blue">${e.tipo==="plazo"?"↓ plazo":"↓ cuota"}</span>
    ${a?`<span style="font-size:11px;color:var(--text3);margin-left:4px" title="Ahorro de intereses atribuible a esta amortización">
             Ahorro: <span class="pos">${m(_(a.nominal))}</span> nominal
             · <span style="color:var(--yellow)">${m(_(a.real))} real</span>
           </span>`:""}
    <button class="btn-icon" data-duplicar-amort="${m(t)}|${m(e._id)}" title="Duplicar" aria-label="Duplicar amortización"><svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></button>
    <button class="btn-icon" data-editar-amort="${m(t)}|${m(e._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
    <button class="btn-danger btn-sm" data-borrar-amort="${m(t)}|${m(e._id)}">✕</button>
  </div>`}const xt=(t,e,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(e)}</label>
   <input class="form-input" type="${a}" id="${t}" value="${m(o)}" placeholder="${m(s)}"/></div>`,Oe=(t,e,a,o)=>`<div class="form-group"><label class="form-label">${m(e)}</label>
   <select class="form-select" id="${t}">
     ${a.map(([s,n])=>`<option value="${m(s)}"${s===o?" selected":""}>${m(n)}</option>`).join("")}
   </select></div>`,Be=(t,e,a,o="")=>`<label class="form-label">${m(e)}</label>
   <label class="toggle"><input type="checkbox" id="${t}"${a?" checked":""}/><span class="toggle-slider"></span></label>
   ${o?`<span class="text-sm" style="margin-left:6px">${m(o)}</span>`:""}`,qc=(t,e)=>t.filter(a=>a.activo!==!1).map(a=>`<option value="${m(a._id)}"${a._id===e?" selected":""}>${m(a.nombre)}</option>`).join("");function jc(t,e,a,o=ot()){return`
    <div class="grid-2">
      ${xt("f-nombre","Nombre del préstamo","text",(t==null?void 0:t.nombre)??"","Ej: Hipoteca ING")}
      ${xt("f-capital","Importe pendiente (€)","number",(t==null?void 0:t.capital)??"","150000")}
    </div>
    <div class="grid-3 mt-8">
      ${xt("f-tin","Tipo de interés TIN (%)","number",(t==null?void 0:t.tin)??"","2.5")}
      ${xt("f-meses","Plazo (meses)","number",(t==null?void 0:t.meses)??"","360")}
      ${xt("f-fecha","Fecha de inicio","date",(t==null?void 0:t.fechaInicio)??o)}
    </div>

    <details class="form-advanced mt-12"${t!=null&&t._id?" open":""}>
      <summary class="form-advanced-summary">Opciones</summary>
      <div class="form-advanced-body">
        <div class="grid-2 mt-8">
          <div class="form-group"><label class="form-label">Cuenta bancaria</label>
            <select class="form-select" id="f-cuenta">${qc(e,(t==null?void 0:t.cuenta)??"default")}</select></div>
          ${Os(t==null?void 0:t.diaPago,"loan")}
        </div>
        <div class="mt-8">
          ${Oe("f-tipo-tasa","Tipo de interés",[["fijo","Tipo fijo — la cuota no varía"],["variable","Tipo variable — la cuota puede cambiar con el mercado"]],(t==null?void 0:t.tipoTasa)??"fijo")}
        </div>
        <div class="grid-2 mt-8">
          ${xt("f-com-ap","Com. apertura (%)","number",(t==null?void 0:t.comisionApertura)??0,"1")}
          ${xt("f-com-am","Com. amort. anticipada (%)","number",(t==null?void 0:t.comisionAmort)??0,"0.5")}
        </div>
        <div class="form-group mt-8">
          <label class="form-label">Etiquetas (separadas por coma)</label>
          <input class="form-input" type="text" id="f-tags" value="${m(((t==null?void 0:t.tags)??[]).join(", "))}" placeholder="hipoteca, vivienda"/>
        </div>
        <div class="form-row mt-8">
          ${Be("f-basico","Gasto básico",(t==null?void 0:t.basico)!==!1,"Incluir la cuota en el cálculo del colchón económico")}
        </div>
        ${$e("Reparto de consumo",t==null?void 0:t.repartoConsumo,a,"consumo")}
        ${$e("Reparto de pago",t==null?void 0:t.repartoPago,a,"pago")}
        <div class="form-row mt-8" style="flex-wrap:wrap;row-gap:6px">
          ${Be("f-activo","Activo",(t==null?void 0:t.activo)!==!1)}
          <span style="margin-left:12px"></span>
          ${Be("f-sim","Simulación",!!(t!=null&&t.simulacion))}
          <span style="margin-left:12px"></span>
          ${Be("f-mostrar-fin","Mostrar fin en dashboard",(t==null?void 0:t.mostrarFechaFinEnDashboard)!==!1)}
        </div>
      </div>
    </details>

    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-loan="${m((t==null?void 0:t._id)??"")}">Guardar</button>
    </div>`}function Nc(t,e,a=ot()){return`
    <div class="grid-2">
      ${xt("am-fecha","Fecha","date",(e==null?void 0:e.fecha)??a)}
      ${xt("am-cant","Cantidad (€)","number",(e==null?void 0:e.cantidad)??"","10000")}
    </div>
    <div class="mt-8">
      ${Oe("am-tipo","Efecto",[["cuota","Reducir cuota (mantener plazo)"],["plazo","Reducir plazo (mantener cuota)"]],(e==null?void 0:e.tipo)??"cuota")}
    </div>
    <div class="form-row mt-8">
      ${Be("am-sim","Simulación",!!(e!=null&&e.simulacion))}
    </div>
    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-amort="${m(t)}|${m((e==null?void 0:e._id)??"")}">${e!=null&&e._id?"Guardar cambios":"Añadir"}</button>
    </div>`}const Rc="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z";function kc(t){const e=t.hoy??ot;let a=!1;const o=new Set;let s=null;const n=()=>{var E;return(E=t.onDatosCambiados)==null?void 0:E.call(t)};function i(E){const M=E.filter(A=>A.activo);if(M.length<2)return"";const I=(A,q)=>`<button class="btn-secondary btn-sm" data-persona-tab="${A===null?"":m(A)}"
               style="${s===A?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">${m(q)}</button>`;return`<div class="flex gap-6 mb-8 flex-wrap">
      ${I(null,"Todas")}
      ${M.map(A=>I(A._id,A.nombre)).join("")}
    </div>`}function r(E){if(!E.activo||E.simulacion)return!1;const M=vt(E).tabla.filter(I=>!I.esAmortizacion);return M.length===0?!0:M[M.length-1].fecha<e()}function c(E,M){const I=e(),A=I.slice(0,7),q=new Map;let P=0;for(const w of E){if(!w.activo||w.simulacion||M.has(w._id)||(w.fechaInicio||"")>I)continue;const $=vt(w).tabla.filter(F=>!F.esAmortizacion&&F.fecha.startsWith(A)),j=$.length>0?$[0].cuota:0;q.set(w._id,j),P+=j}return{porLoan:q,total:P,activos:[...q.values()].filter(w=>w>0).length}}function l(E){const M=e().slice(0,7),I=[];for(const A of E){if(!A.activo||A.simulacion)continue;const q=vt(A).tabla.filter(w=>!w.esAmortizacion),P=q[q.length-1];P&&P.fecha.slice(0,7)===M&&I.push({loan:A,cuota:P.cuota})}return I}function u(E){return E.length<=1?E[0]??"":`${E.slice(0,-1).join(", ")} y ${E[E.length-1]}`}function d(E){const M=t.store.get("config"),I=M.dashboardStart,A=M.dashboardEnd,q=Math.max(1,(J(A).getTime()-J(I).getTime())/(30.44*864e5));let P=0;for(const w of E)!w.activo||w.simulacion||(P+=vt(w).tabla.filter($=>!$.esAmortizacion&&$.fecha>=I&&$.fecha<=A).reduce(($,j)=>$+j.cuota,0));return{media:P/q,desde:I,hasta:A}}function p(E){const M=t.store.get("personas"),I=We(M),A=[...t.store.get("loans")].sort((R,z)=>z.tin-R.tin),q=s?A.filter(R=>Ia(R.repartoConsumo,R.repartoPago,I).has(s)):A,P=new Set(q.filter(r).map(R=>R._id)),w=a?q:q.filter(R=>!P.has(R._id)),$=c(A,new Set(A.filter(r).map(R=>R._id))),j=d(A),F=l(A),D=t.store.get("config"),T=t.store.get("inflacion"),k=new Date(J(e())).toLocaleDateString("es-ES",{month:"long",year:"numeric"});E.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Mis <span>Préstamos</span></h1>
        <div class="page-actions">
          ${P.size>0?`<button class="btn-secondary btn-sm" data-toggle-finalizados>${a?"Ocultar":"Mostrar"} finalizados (${P.size})</button>`:""}
          <button class="btn-primary" data-nuevo-loan>+ Nuevo préstamo</button>
        </div>
      </div>
      ${i(M)}
      ${F.length>0?`<div class="card mb-14" style="padding:12px 16px;background:rgba(46,230,168,0.07);border:1px solid rgba(46,230,168,0.25)">
               <div style="display:flex;gap:10px;align-items:flex-start">
                 <span style="font-size:16px">🎉</span>
                 <div style="font-size:13px;color:var(--text)">
                   Este mes se ${F.length===1?"acaba":"acaban"} ${m(u(F.map(R=>R.loan.nombre)))}
                   — te liberará <strong style="color:var(--accent)">${m(_(F.reduce((R,z)=>R+z.cuota,0)))}</strong> de cuotas para el mes que viene.
                 </div>
               </div>
             </div>`:""}
      ${$.total>0||j.media>.01?`<div class="card mb-14" style="padding:14px 18px">
               <div class="flex gap-24 items-center flex-wrap">
                 ${$.total>0?`<div>
                          <div class="stat-label">Cuotas este mes (${m(k)})</div>
                          <div style="font-family:var(--font-mono);font-size:24px;font-weight:700;color:var(--text);margin-top:2px">${m(_($.total))}</div>
                          <div class="text-sm" style="color:var(--text3);margin-top:2px">${$.activos} préstamo${$.activos!==1?"s":""} activo${$.activos!==1?"s":""} este mes</div>
                        </div>`:""}
                 ${j.media>.01?`<div>
                          <div class="stat-label">Cuota media del período</div>
                          <div style="font-family:var(--font-mono);font-size:24px;font-weight:700;color:var(--text2);margin-top:2px">${m(_(j.media))}<span style="font-size:13px;font-weight:400;color:var(--text3);margin-left:4px">/mes</span></div>
                          <div class="text-sm" style="color:var(--text3);margin-top:2px">${m(j.desde)} → ${m(j.hasta)}</div>
                        </div>`:""}
               </div>
             </div>`:""}
      <div id="loans-list">
        ${w.length===0?'<div class="text-sm" style="text-align:center;padding:40px 0">Sin préstamos.</div>':w.map(R=>Fc(R,{periodos:T,usarInflacion:!!D.usarInflacion,hoy:e(),cuotaMes:$.porLoan.get(R._id)??0,completado:P.has(R._id),personas:M})).join("")}
      </div>`;for(const R of E.querySelectorAll("[data-body-loan]"))o.has(R.dataset.bodyLoan??"")&&R.classList.add("open")}const v=()=>document.getElementById("modal-overlay"),g=()=>zt(),b=()=>{var E;return(E=v())==null?void 0:E.classList.add("hidden")};function y(E,M){const I=v(),A=g();return!I||!A?null:(A.innerHTML=`<div class="modal-title">${m(E)}</div>${M}`,I.classList.remove("hidden"),B(A,"[data-cancelar]",b),A)}function f(E,M){const I=E?t.store.get("loans").find(q=>q._id===E)??null:null,A=y(E?"Editar préstamo":"Nuevo préstamo",jc(I,t.store.get("accounts"),t.store.get("personas"),e()));A&&(A.addEventListener("change",q=>{const P=q.target;P!=null&&P.matches("[data-dp-modo]")&&Bs(A),P!=null&&P.matches('[data-reparto-modo="consumo"]')&&xe(A,"consumo"),P!=null&&P.matches('[data-reparto-modo="pago"]')&&xe(A,"pago")}),B(A,"[data-guardar-loan]",q=>{h(A,q.getAttribute("data-guardar-loan")||"")&&(b(),M())}))}function h(E,M){const I=F=>{var D;return((D=E.querySelector(F))==null?void 0:D.value)??""},A=F=>{var D;return!!((D=E.querySelector(F))!=null&&D.checked)},q=I("#f-nombre").trim(),P=parseFloat(I("#f-capital")),w=parseFloat(I("#f-tin")),$=parseInt(I("#f-meses"),10);if(!q||!Number.isFinite(P)||!Number.isFinite(w)||!Number.isFinite($))return U("Completa los campos obligatorios","err"),!1;const j={nombre:q,capital:P,tin:w,meses:$,fechaInicio:I("#f-fecha"),comisionApertura:parseFloat(I("#f-com-ap"))||0,comisionAmort:parseFloat(I("#f-com-am"))||0,diaPago:Hs(E),cuenta:I("#f-cuenta"),simulacion:A("#f-sim"),activo:A("#f-activo"),mostrarFechaFinEnDashboard:A("#f-mostrar-fin"),tipoTasa:I("#f-tipo-tasa"),basico:A("#f-basico"),tags:I("#f-tags").split(",").map(F=>F.trim()).filter(Boolean),repartoConsumo:Ie(E,"consumo"),repartoPago:Ie(E,"pago")};return M?(t.store.updateItem("loans",M,j),U("Préstamo actualizado")):(t.store.addItem("loans",{...j,amortizaciones:[]}),U("Préstamo creado")),n(),!0}function C(E,M,I,{duplicar:A=!1}={}){const q=t.store.get("loans").find(F=>F._id===E);if(!q)return;const P=M?(q.amortizaciones||[]).find(F=>F._id===M)??null:null;if(A&&!P)return;const w=A&&P?{...P,_id:""}:P,j=y(A?"Duplicar amortización":M?"Editar amortización":"Añadir amortización",Nc(E,w,e()));j&&B(j,"[data-guardar-amort]",F=>{const[D,T]=(F.getAttribute("data-guardar-amort")||"").split("|");S(j,D,T)&&(b(),I([D]))})}function S(E,M,I){var D;const A=T=>{var k;return((k=E.querySelector(T))==null?void 0:k.value)??""},q=A("#am-fecha"),P=parseFloat(A("#am-cant"));if(!q||!Number.isFinite(P)||P<=0)return U("Fecha y cantidad requeridas","err"),!1;const w=t.store.get("loans").find(T=>T._id===M);if(!w)return!1;const $={fecha:q,cantidad:P,tipo:A("#am-tipo"),simulacion:!!((D=E.querySelector("#am-sim"))!=null&&D.checked)},j=w.amortizaciones||[],F=I?j.map(T=>T._id===I?{...T,...$}:T):[...j,{_id:Date.now().toString(36),...$}];return t.store.updateItem("loans",M,{amortizaciones:F}),U(I?"Amortización actualizada":"Amortización añadida"),n(),!0}function x(E,M){B(E,"[data-toggle-finalizados]",()=>{a=!a,M()}),B(E,"[data-persona-tab]",I=>{s=I.getAttribute("data-persona-tab")||null,M()}),B(E,"[data-nuevo-loan]",()=>f(null,M)),B(E,"[data-toggle-loan]",(I,A)=>{var $;if(($=A.target)!=null&&$.closest("button"))return;const q=I.getAttribute("data-toggle-loan"),P=[...E.querySelectorAll("[data-body-loan]")].find(j=>j.dataset.bodyLoan===q);(P==null?void 0:P.classList.toggle("open"))?o.add(q):o.delete(q)}),B(E,"[data-editar-loan]",I=>f(I.getAttribute("data-editar-loan"),M)),B(E,"[data-borrar-loan]",I=>{if(!$t("¿Eliminar préstamo?"))return;const A=I.getAttribute("data-borrar-loan");t.store.removeItem("loans",A),o.delete(A),U("Eliminado"),n(),M()}),B(E,"[data-amort-loan]",I=>{const A=I.getAttribute("data-amort-loan");o.add(A),C(A,null,M)}),B(E,"[data-duplicar-amort]",I=>{const[A,q]=(I.getAttribute("data-duplicar-amort")||"").split("|");o.add(A),C(A,q,M,{duplicar:!0})}),B(E,"[data-editar-amort]",I=>{const[A,q]=(I.getAttribute("data-editar-amort")||"").split("|");o.add(A),C(A,q,M)}),B(E,"[data-borrar-amort]",I=>{const[A,q]=(I.getAttribute("data-borrar-amort")||"").split("|"),P=t.store.get("loans").find(w=>w._id===A);P&&(t.store.updateItem("loans",A,{amortizaciones:(P.amortizaciones||[]).filter(w=>w._id!==q)}),U("Amortización eliminada"),n(),M([A]))})}return{id:"loans",route:"loans",nombre:"Préstamos",flagId:"loans",seccion:1,iconoPath:Rc,iconoEmoji:"🏦",mount(E){const M=(I=[])=>{for(const A of I)o.add(A);p(E)};p(E),E.dataset.wired!=="1"&&(x(E,M),E.dataset.wired="1")}}}const to=6.35;function we(t){return(t.retribucionFlexible||[]).reduce((e,a)=>e+(a.importe||0)*12,0)}function Us(t){return Math.max(0,(t.bruto||0)-we(t))}function Lc(t){return[...t].sort((e,a)=>(a.bruto||0)-(e.bruto||0)||String(e._id).localeCompare(String(a._id)))}function Oc(t){const e=t.reduce((i,r)=>i+(r.bruto||0),0),a=t.reduce((i,r)=>i+we(r),0),o=Math.max(0,e-a),s=Gt(e,a),n=new Map;for(const i of t)n.set(i._id,o>0?s*(Us(i)/o):0);return n}function Ys(t,e,a){if(t.irpfModo==="manual")return Us(t)*((t.irpfPct||0)/100);if(!e||e.length===0)return Pt(Gt(t.bruto||0,we(t)),a);const o=Lc(e.filter(i=>i.irpfModo!=="manual")),s=Oc(e);let n=0;for(const i of o){const r=s.get(i._id)??0;if(i._id===t._id)return Pt(n+r,a)-Pt(n,a);n+=r}return Pt(Gt(t.bruto||0,we(t)),a)}function Bc(t,e){return t.reduce((a,o)=>a+Ys(o,t,e),0)}function Hc(t,e){var s;const a=[...e||[]].sort((n,i)=>n[0]-i[0]);let o=((s=a[0])==null?void 0:s[1])??19;for(const[n,i]of a)if(t>=n)o=i;else break;return o}function Gc(t,e){if(!t||t.length===0)return 0;const a=t.reduce((s,n)=>s+(n.bruto||0),0),o=t.reduce((s,n)=>s+we(n),0);return Hc(Gt(a,o),e)}function Vc(t,e,a){const o=t.bruto||0,s=we(t),n=Math.max(0,o-s),i=t.nPagas||12,r=t.ssPct??to,c=n*(r/100),l=Ys(t,e,a);return{brutoAnual:o,flexAnual:s,baseDineraria:n,nPagas:i,ssPct:r,ssAnual:c,irpfAnual:l,irpfPct:n>0?l/n*100:0,netoPorPaga:(n-c-l)/i}}function Uc(t){const e=new Map,a=[];for(const o of t){const s=o.grupoNomina||"";if(!s){a.push(o);continue}const n=e.get(s)??[];n.push(o),e.set(s,n)}return{grupos:e,sueltas:a}}const Yc={transporte:125,restaurante:220,otros:null},Wc={transporte:"Transporte",restaurante:"Restaurante",otros:"Otros"},Kc=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],Se=(t,e,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(e)}</label>
   <input class="form-input" type="${a}" id="${t}" value="${m(o)}" placeholder="${m(s)}"/></div>`,Jc=(t,e)=>t.filter(a=>a.activo!==!1).map(a=>`<option value="${m(a._id)}"${a._id===e?" selected":""}>${m(a.nombre)}</option>`).join("");function Qc(t,e){const a=t.map((n,i)=>{const r=e.find(u=>u._id===n.cuenta),c=Yc[n.tipo],l=c!=null&&n.importe>c;return`<div class="flex gap-8 items-center" style="padding:5px 0;border-bottom:1px solid var(--border)">
        <span class="badge badge-blue" style="min-width:88px;text-align:center">${m(Wc[n.tipo]??n.tipo)}</span>
        <span style="flex:1;font-size:12px">${m(_(n.importe))}/mes${l?` <span style="color:var(--red)" title="Supera el límite orientativo de ${m(_(c))}/mes">⚠</span>`:""}</span>
        <span style="font-size:11px;color:var(--text3);min-width:120px">${r?m(r.nombre):'<span style="color:var(--yellow)">Sin cuenta</span>'}</span>
        <button class="btn-danger btn-sm" data-flex-borrar="${i}">✕</button>
      </div>`}).join(""),o=e.filter(n=>(n.modeloFondo||"cuenta")!=="pension"&&n.activo!==!1),s=o.filter(n=>(n.modeloFondo||"cuenta")==="beneficio");return`<div style="margin-bottom:8px">${a||'<div style="font-size:12px;color:var(--text3);padding:4px 0">Sin componentes. Añade transporte o restaurante.</div>'}</div>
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
    <button class="btn-secondary btn-sm mt-6" data-flex-anadir>+ Añadir componente</button>`}function Xc(t,e){const a=e.hoy??ot(),o=(t==null?void 0:t.nPagas)??12,s=[12,14,16].includes(o);return`
    <div class="grid-2">
      ${Se("nf-nombre","Nombre / Empresa","text",(t==null?void 0:t.nombre)??"","Ej: Empresa S.A.")}
      ${Se("nf-bruto","Bruto anual (€)","number",(t==null?void 0:t.bruto)??"","30000")}
    </div>
    <div class="grid-2 mt-8">
      <div class="form-group"><label class="form-label">Número de pagas</label>
        <select class="form-select" id="nf-npagas">
          ${[12,14,16].map(n=>`<option value="${n}"${s&&o===n?" selected":""}>${n} pagas</option>`).join("")}
          <option value="custom"${s?"":" selected"}>Personalizado</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Cuenta</label>
        <select class="form-select" id="nf-cuenta">${Jc(e.accounts,(t==null?void 0:t.cuenta)??e.cuentaPrincipal)}</select></div>
    </div>
    <div id="nf-preview" class="card mt-12" style="background:var(--surface2);padding:12px;font-size:13px"></div>

    <details class="form-advanced mt-12"${t!=null&&t._id?" open":""}>
      <summary class="form-advanced-summary">Opciones</summary>
      <div class="form-advanced-body">
        <div class="grid-2 mt-8">
          ${Se("nf-fecha-ini","Fecha inicio","date",(t==null?void 0:t.fechaInicio)??a)}
          ${Se("nf-fecha-fin","Fecha fin (opcional)","date",(t==null?void 0:t.fechaFin)??"")}
        </div>
        <div class="grid-2 mt-8">
          ${Se("nf-grupo","Grupo (opcional)","text",(t==null?void 0:t.grupoNomina)??"","Ej: Empresa principal")}
          <div class="form-group"><label class="form-label">Mes actualización IPC (opcional)</label>
            <select class="form-select" id="nf-mes-ipc">
              <option value="">Sin ajuste IPC</option>
              ${Kc.map((n,i)=>`<option value="${i+1}"${(t==null?void 0:t.mesActualizacionIPC)===i+1?" selected":""}>${m(n)} (${i+1})</option>`).join("")}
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
              <option value="auto"${((t==null?void 0:t.irpfModo)??"auto")==="auto"?" selected":""}>Auto (tramos)</option>
              <option value="manual"${(t==null?void 0:t.irpfModo)==="manual"?" selected":""}>Manual (%)</option>
            </select>
          </div>
        </div>
        <div id="nf-irpfpct-wrap" class="mt-8"${(t==null?void 0:t.irpfModo)==="manual"?"":' style="display:none"'}>
          ${Se("nf-irpfpct","Retención IRPF (%)","number",(t==null?void 0:t.irpfPct)??0,"20")}
        </div>
        <div class="grid-3 mt-8">
          <div class="form-group"><label class="form-label">Representación en predicciones</label>
            <select class="form-select" id="nf-representacion">
              <option value="detallado"${((t==null?void 0:t.representacion)??"detallado")==="detallado"?" selected":""}>Detallado (bruto + gastos SS/IRPF)</option>
              <option value="simplificado"${(t==null?void 0:t.representacion)==="simplificado"?" selected":""}>Simplificado (neto directo)</option>
            </select>
          </div>
          <div class="form-group"><label class="form-label">Cotización SS empleado (%)</label>
            <input class="form-input" type="number" id="nf-sspct" value="${((t==null?void 0:t.ssPct)??to).toFixed(2)}" min="0" max="50" step="0.01" placeholder="6.35"/>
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
        ${$e("Reparto de consumo",t==null?void 0:t.repartoConsumo,e.personas,"consumo")}
        ${$e("Reparto de pago",t==null?void 0:t.repartoPago,e.personas,"pago")}
      </div>
    </details>

    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-nomina="${m((t==null?void 0:t._id)??"")}">Guardar</button>
    </div>`}function Ws(t,e){const a=i=>{var r;return((r=t.querySelector(i))==null?void 0:r.value)??""},o=(i,r=0)=>{const c=parseFloat(a(i));return Number.isFinite(c)?c:r},s=a("#nf-npagas"),n=s==="custom"?parseInt(a("#nf-npagas-custom"),10)||12:parseInt(s,10)||12;return{nombre:a("#nf-nombre").trim(),bruto:o("#nf-bruto"),nPagas:n,irpfModo:a("#nf-irpfmodo")||"auto",irpfPct:o("#nf-irpfpct"),ssPct:o("#nf-sspct",to),representacion:a("#nf-representacion")||"detallado",fechaInicio:a("#nf-fecha-ini"),fechaFin:a("#nf-fecha-fin")||null,cuenta:a("#nf-cuenta"),grupoNomina:a("#nf-grupo").trim(),mesActualizacionIPC:parseInt(a("#nf-mes-ipc"),10)||null,retribucionFlexible:e,repartoConsumo:Ie(t,"consumo"),repartoPago:Ie(t,"pago")}}function Zc(t,e,a,o){const s=Ws(t,e),n=e.reduce((f,h)=>f+(h.importe||0)*12,0),i=Math.max(0,s.bruto-n),r=i*(s.ssPct/100),c=s.irpfModo==="manual"?i*(s.irpfPct/100):Pt(Gt(s.bruto,n),a.tramos),l=i-r-c,u=i/s.nPagas,d=r/s.nPagas,p=c/s.nPagas,v=u-d-p,g=s.grupoNomina?a.nominas.filter(f=>f.grupoNomina===s.grupoNomina&&f._id!==o):[],b=g.length>0?`<div style="margin-top:6px;color:var(--yellow);font-size:11px">⚡ En el grupo "${m(s.grupoNomina)}" con ${m(g.map(f=>f.nombre).join(", "))} — el IRPF final se calculará al tipo marginal del grupo.</div>`:"",y=n>0?`<span style="color:var(--text2)">Retrib. flexible:</span><span style="color:var(--accent)">-${m(_(n))}/año (exento IRPF y SS)</span>
         <span style="color:var(--text2)">Base dineraria:</span><span>${m(_(i))}</span>`:"";return`<strong>Vista previa</strong>
    <div style="margin-top:8px;display:grid;grid-template-columns:1fr 1fr;gap:4px">
      <span style="color:var(--text2)">Bruto total:</span><span>${m(_(s.bruto))}</span>
      ${y}
      <span style="color:var(--text2)">SS empleado:</span><span class="neg">-${m(_(r))} (${s.ssPct.toFixed(2)}%)</span>
      <span style="color:var(--text2)">IRPF anual:</span><span class="neg">-${m(_(c))} (${i>0?(c/i*100).toFixed(1):"0"}%)</span>
      <span style="color:var(--text2)">Neto dinerario:</span><span class="pos">${m(_(l))}</span>
      ${n>0?`<span style="color:var(--text2)">+ Beneficios especie:</span><span style="color:var(--accent)">${m(_(n))}</span>`:""}
      <span style="color:var(--text2)">Neto/paga:</span><span style="font-weight:600">${m(_(v))}</span>
      <span style="color:var(--text2)">En predicciones:</span><span style="font-size:11px">${s.representacion==="simplificado"?`ingreso ${m(_(v))}/paga`:`ingreso ${m(_(u))} − SS ${m(_(d))} − IRPF ${m(_(p))}`}${n>0?" + recargas flex":""}</span>
    </div>${b}`}function tl(t,e,a,o){const s=()=>{const r=t.querySelector("#flex-comp-container");r&&(r.innerHTML=Qc(e,a.accounts))},n=()=>{const r=t.querySelector("#nf-preview");r&&(r.innerHTML=Zc(t,e,a,o))},i=()=>{var c,l;const r=(u,d)=>{const p=t.querySelector(u);p&&(p.style.display=d?"":"none")};r("#nf-custom-pagas-wrap",((c=t.querySelector("#nf-npagas"))==null?void 0:c.value)==="custom"),r("#nf-irpfpct-wrap",((l=t.querySelector("#nf-irpfmodo"))==null?void 0:l.value)==="manual"),n()};t.addEventListener("input",r=>{var c;(c=r.target)!=null&&c.closest("#nf-bruto, #nf-irpfpct, #nf-npagas-custom, #nf-grupo, #nf-sspct")&&n()}),et(t,"#nf-npagas, #nf-irpfmodo, #nf-representacion",i),et(t,'[data-reparto-modo="consumo"]',()=>xe(t,"consumo")),et(t,'[data-reparto-modo="pago"]',()=>xe(t,"pago")),B(t,"[data-flex-anadir]",()=>{var l,u,d;const r=((l=t.querySelector("#fc-tipo"))==null?void 0:l.value)||"transporte",c=parseFloat(((u=t.querySelector("#fc-importe"))==null?void 0:u.value)??"")||0;if(!c)return U("Importe requerido","err");e.push({_id:Date.now().toString(36),tipo:r,importe:c,cuenta:((d=t.querySelector("#fc-cuenta"))==null?void 0:d.value)||""}),s(),n()}),B(t,"[data-flex-borrar]",r=>{e.splice(Number(r.getAttribute("data-flex-borrar")),1),s(),n()}),s(),n()}const Ks=t=>t.slice(0,3).map(([,e])=>`${e}%`).join(" · ")+(t.length>3?" …":"");function el(t){let e=null,a=[];const o=()=>document.getElementById("modal-overlay"),s=()=>zt(),n=()=>{var p;return(p=o())==null?void 0:p.classList.add("hidden")},i=()=>t.store.get("config").tramos_irpf??Ht;function r(p,v){const g=o(),b=s();return!g||!b?null:(b.innerHTML=`<div class="modal-title">${m(p)}</div>${v}`,g.classList.remove("hidden"),B(b,"[data-cerrar]",n),b)}function c(){e=null;const p=[...t.store.get("tramosIRPFHistorico")].sort((b,y)=>b.año-y.año),v="display:grid;grid-template-columns:90px 1fr auto;gap:0;padding:10px 12px;border-top:1px solid var(--border);align-items:center",g=r("Tramos IRPF por ejercicio",`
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
          <span class="text-sm" style="color:var(--text2)">${m(Ks(i()))}</span>
          <button class="btn-secondary btn-sm" data-editar-tabla="default">Editar</button>
        </div>
        ${p.map(b=>`<div style="${v}">
              <span style="font-weight:600;font-size:13px">${b.año}</span>
              <span class="text-sm" style="color:var(--text2)">${m(Ks(b.tramos))}</span>
              <div class="flex gap-6">
                <button class="btn-secondary btn-sm" data-editar-tabla="${b.año}">Editar</button>
                <button class="btn-danger btn-sm" data-borrar-tabla="${b.año}">✕</button>
              </div>
            </div>`).join("")}
      </div>
      <div class="flex gap-8 items-center mt-4">
        <input class="form-input" type="number" id="irpf-new-year" placeholder="Año (ej: ${t.año()})" style="width:130px;flex:none" min="2000" max="2100"/>
        <button class="btn-secondary" data-anadir-anyo>+ Añadir tabla para año</button>
      </div>
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-cerrar>Cerrar</button>
      </div>`);g&&(B(g,"[data-editar-tabla]",b=>{const y=b.getAttribute("data-editar-tabla");d(y==="default"?"default":Number(y))}),B(g,"[data-borrar-tabla]",b=>{const y=Number(b.getAttribute("data-borrar-tabla"));$t(`¿Eliminar la tabla del ejercicio ${y}?`)&&(t.store.set("tramosIRPFHistorico",t.store.get("tramosIRPFHistorico").filter(f=>f.año!==y)),U(`Tabla ${y} eliminada`),t.onDatosCambiados(),c())}),B(g,"[data-anadir-anyo]",()=>{var f;const b=parseInt(((f=g.querySelector("#irpf-new-year"))==null?void 0:f.value)??"",10);if(!b||b<2e3||b>2100)return U("Año inválido","err");const y=t.store.get("tramosIRPFHistorico");if(y.some(h=>h.año===b))return U("Ya existe una tabla para ese año","err");t.store.set("tramosIRPFHistorico",[...y,{_id:Date.now().toString(36),año:b,tramos:i().map(h=>[...h])}]),t.onDatosCambiados(),d(b)}))}function l(){return a.map(([p,v],g)=>`<div class="grid-2 mt-8">
          <input class="form-input" type="number" data-tr-min="${g}" value="${p}" placeholder="Desde €" min="0"/>
          <div class="flex gap-8">
            <input class="form-input" type="number" data-tr-pct="${g}" value="${v}" placeholder="%" min="0" max="100" style="flex:1"/>
            <button class="btn-danger" data-tr-borrar="${g}">✕</button>
          </div>
        </div>`).join("")}function u(p){a=[...p.querySelectorAll("[data-tr-min]")].map((g,b)=>{const y=p.querySelector(`[data-tr-pct="${b}"]`);return[parseFloat(g.value)||0,parseFloat((y==null?void 0:y.value)??"")||0]})}function d(p){var h;e=p;const v=t.store.get("tramosIRPFHistorico");a=(p==="default"?i():((h=v.find(C=>C.año===p))==null?void 0:h.tramos)??i()).map(C=>[...C]);const b=p==="default"?"tabla por defecto":`ejercicio ${p}`,y=r(`Tramos IRPF — ${p==="default"?"Por defecto":p}`,`
      <button class="btn-secondary btn-sm mb-12" data-volver>← Volver a la lista</button>
      <div class="text-sm mb-8" style="color:var(--text2)">Tramos marginales IRPF — ${m(b)}. Orden ascendente por base imponible.</div>
      <div id="irpf-tramos-rows">${l()}</div>
      <button class="btn-secondary btn-sm mt-8" data-tr-anadir>+ Añadir tramo</button>
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-volver>Cancelar</button>
        <button class="btn-primary" data-tr-guardar>Guardar</button>
      </div>`);if(!y)return;const f=()=>{const C=y.querySelector("#irpf-tramos-rows");C&&(C.innerHTML=l())};B(y,"[data-volver]",c),B(y,"[data-tr-anadir]",()=>{u(y),a.push([0,0]),f()}),B(y,"[data-tr-borrar]",C=>{u(y),a.splice(Number(C.getAttribute("data-tr-borrar")),1),f()}),B(y,"[data-tr-guardar]",()=>{u(y);const C=[...a].sort((S,x)=>S[0]-x[0]);if(C.length===0)return U("Añade al menos un tramo","err");e==="default"?(t.store.patchConfig({tramos_irpf:C}),U("Tabla por defecto guardada")):(t.store.set("tramosIRPFHistorico",t.store.get("tramosIRPFHistorico").map(S=>S.año===e?{...S,tramos:C}:S)),U(`Tabla ${e} guardada`)),t.onDatosCambiados(),c()})}return{abrir:c}}const Js=1500,ae=(t,e,a,o,s="")=>`<div class="form-group"><label class="form-label">${m(e)}</label>
   <input class="form-input" type="${a}" id="${t}" value="${m(o)}" placeholder="${m(s)}"/></div>`,al=(t,e,a,o)=>`<div class="form-group"><label class="form-label">${m(e)}</label>
   <select class="form-select" id="${t}">
     ${a.map(([s,n])=>`<option value="${m(s)}"${s===o?" selected":""}>${m(n)}</option>`).join("")}
   </select></div>`,ol=t=>(t.modeloFondo||"cuenta")==="pension";function sl(t,e,a,o){return t.length===0?`<div class="card text-sm" style="padding:24px;text-align:center;color:var(--text2)">
      Sin planes de pensiones. Crea uno con el botón "+ Nuevo plan de pensiones".
    </div>`:`<div class="grid-3">${t.map(s=>nl(s,e,a,o)).join("")}</div>`}function nl(t,e,a,o){const s=Sa(t);if(!s)return"";const n=Ca(t,e,a),i=o.slice(0,4),r=(t.aportaciones||[]).filter(l=>l.fecha>=`${i}-01-01`).reduce((l,u)=>l+u.cantidad,0),c=Math.min(r,Js)*(n/100);return`<div class="card">
    <div class="flex justify-between items-center mb-10">
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        <span class="card-title" style="margin:0">${m(t.nombre)}</span>
        <span class="badge" style="background:rgba(255,209,102,0.15);color:var(--yellow)">🔒 Pensión</span>
        ${t.grupoNomina?`<span class="badge badge-blue">Grupo: ${m(t.grupoNomina)}</span>`:""}
      </div>
      <div class="flex gap-8">
        <button class="btn-icon" data-editar-pension="${m(t._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
        <button class="btn-danger btn-sm" data-borrar-pension="${m(t._id)}">✕</button>
      </div>
    </div>
    <div class="grid-2" style="gap:6px;margin-bottom:8px">
      <div class="stat-card"><div class="stat-label">Valor actual</div><div class="stat-value">${m(_(s.saldo))}</div></div>
      <div class="stat-card"><div class="stat-label">Coste base</div><div class="stat-value">${m(_(s.costBase))}</div></div>
    </div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Revalorización</span><span class="num ${s.beneficio>=0?"pos":"neg"}">${m(_(s.beneficio))}</span></div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">🔓 Disponible</span><span class="num pos">${m(_(s.disponible))}</span></div>
    <div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">🔒 Bloqueado</span><span class="num" style="color:var(--yellow)">${m(_(s.bloqueado))}</span></div>
    <div style="margin-top:10px;padding:8px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border)">
      <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Año ${m(i)}</div>
      <div class="flex justify-between mb-4"><span class="text-sm" style="color:var(--text2)">Aportado</span><span class="num ${r>Js?"neg":""}">${m(_(r))}</span></div>
      <div class="flex justify-between mb-4"><span class="text-sm" style="color:var(--text2)">Ahorro IRPF est.</span><span class="num pos">${m(_(c))}</span></div>
    </div>
    <div style="margin-top:6px;font-size:11px;color:var(--text3)">${t.grupoNomina?`Tipo marginal grupo "${m(t.grupoNomina)}": ${n}%`:`Tipo fijo configurado: ${t.impuestoRetirada||0}%`}</div>
    ${s.proxDesbloqueo?`<div style="font-size:11px;color:var(--text3)">Próx. desbloqueo: ${m(s.proxDesbloqueo)}</div>`:""}
  </div>`}function il(t){return`<div>${t.map((a,o)=>`<div class="flex gap-8 items-center" style="padding:4px 0;border-bottom:1px solid var(--border)">
        <span style="min-width:70px;font-size:12px">${m(a.fechaInicio||"—")}</span>
        <span style="flex:1;font-size:12px">${m(_(a.importe))} / ${m(a.periodicidad)}</span>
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
    <button class="btn-secondary btn-sm mt-6" data-aport-anadir>+ Añadir aportación</button>`}function rl(t,e){const a=[...(t==null?void 0:t.historicoSaldos)??[]].sort((i,r)=>r.fecha.localeCompare(i.fecha)),o=a[0]?a[0].saldo:(t==null?void 0:t.saldo)??0,s=[...new Set(e.nominas.filter(i=>i.grupoNomina).map(i=>i.grupoNomina))],n=!!(t!=null&&t.grupoNomina);return`
    <div class="grid-2">
      ${ae("pen-nombre","Nombre del plan","text",(t==null?void 0:t.nombre)??"","Ej: Plan de Pensiones ING")}
      ${ae("pen-saldo","Saldo actual (€)","number",o,"5000")}
    </div>
    <div class="auth-hint mt-8">Cambiar el saldo añade un punto al histórico con la fecha de hoy.</div>
    <div class="grid-2 mt-8">
      ${ae("pen-saldo-ini","Saldo inicial (€)","number",(t==null?void 0:t.saldoInicial)??0,"0")}
      ${ae("pen-fecha-ini","Fecha saldo inicial","date",(t==null?void 0:t.fechaInicialSaldo)??e.hoy)}
    </div>
    <div class="grid-2 mt-8">
      ${ae("pen-interes","Rentabilidad anual (%)","number",(t==null?void 0:t.interes)??0,"4")}
      ${al("pen-periodo","Capitalización",[["diario","Diario"],["mensual","Mensual"],["anual","Anual"]],(t==null?void 0:t.periodoCobro)??"mensual")}
    </div>
    <div class="grid-2 mt-8">
      ${ae("pen-bloqueo","Bloqueo (meses)","number",(t==null?void 0:t.bloqueoMeses)??120,"120")}
      <div id="pen-impuesto-wrap"${n?' style="display:none"':""}>
        ${ae("pen-impuesto","% impuesto retirada (fijo)","number",(t==null?void 0:t.impuestoRetirada)??0,"24")}
      </div>
    </div>
    <div class="form-group mt-8">
      <label class="form-label">Grupo (para IRPF marginal real)</label>
      <select class="form-select" id="pen-grupo">
        <option value="">Sin grupo — usar tipo fijo</option>
        ${s.map(i=>`<option value="${m(i)}"${(t==null?void 0:t.grupoNomina)===i?" selected":""}>${m(i)}</option>`).join("")}
      </select>
      ${s.length===0?'<div class="text-sm mt-4" style="color:var(--text3)">Crea grupos en las nóminas para poder seleccionarlos aquí.</div>':""}
    </div>
    <div class="form-group mt-8">
      <label class="form-label">Aportaciones programadas</label>
      <div id="pen-aport-container"></div>
    </div>
    <div class="form-group mt-8"><label class="form-label">Descripción</label>
      <input class="form-input" type="text" id="pen-desc" value="${m((t==null?void 0:t.descripcion)??"")}" placeholder="Plan de pensiones..."/></div>
    <div class="form-row mt-8" style="flex-wrap:wrap;row-gap:6px">
      <label class="form-label">Activo</label>
      <label class="toggle"><input type="checkbox" id="pen-activo"${(t==null?void 0:t.activo)!==!1?" checked":""}/><span class="toggle-slider"></span></label>
      <label class="form-label" style="margin-left:12px">Simulación</label>
      <label class="toggle"><input type="checkbox" id="pen-sim"${t!=null&&t.simulacion?" checked":""}/><span class="toggle-slider"></span></label>
    </div>
    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-pension="${m((t==null?void 0:t._id)??"")}">Guardar</button>
    </div>`}function cl(t,e,a){const o=()=>{const s=t.querySelector("#pen-aport-container");s&&(s.innerHTML=il(e))};et(t,"#pen-grupo",s=>{const n=t.querySelector("#pen-impuesto-wrap");n&&(n.style.display=s.value?"none":"")}),B(t,"[data-aport-anadir]",()=>{var n,i,r,c;const s=parseFloat(((n=t.querySelector("#paport-importe"))==null?void 0:n.value)??"")||0;if(!s)return U("Importe requerido","err");e.push({_id:Date.now().toString(36),importe:s,periodicidad:((i=t.querySelector("#paport-periodo"))==null?void 0:i.value)||"mensual",fechaInicio:((r=t.querySelector("#paport-inicio"))==null?void 0:r.value)||a,fechaFin:((c=t.querySelector("#paport-fin"))==null?void 0:c.value)||""}),o()}),B(t,"[data-aport-borrar]",s=>{e.splice(Number(s.getAttribute("data-aport-borrar")),1),o()}),o()}function ll(t,e,a,o){var y;const s=f=>{var h;return((h=t.querySelector(f))==null?void 0:h.value)??""},n=(f,h=0)=>{const C=parseFloat(s(f));return Number.isFinite(C)?C:h},i=f=>{var h;return!!((h=t.querySelector(f))!=null&&h.checked)},r=s("#pen-nombre").trim();if(!r)return{datos:{},error:"Nombre obligatorio"};const c=n("#pen-saldo"),l=s("#pen-grupo"),u={nombre:r,grupoNomina:l,saldo:c,saldoInicial:n("#pen-saldo-ini"),fechaInicialSaldo:s("#pen-fecha-ini")||o,interes:n("#pen-interes"),periodoCobro:s("#pen-periodo")||"mensual",modeloFondo:"pension",bloqueoMeses:parseInt(s("#pen-bloqueo"),10)||120,impuestoRetirada:l?0:n("#pen-impuesto"),planAportaciones:e,descripcion:s("#pen-desc").trim(),activo:i("#pen-activo"),simulacion:i("#pen-sim")},d=[...(a==null?void 0:a.historicoSaldos)??[]],p=[...(a==null?void 0:a.aportaciones)??[]],g=((y=[...d].sort((f,h)=>h.fecha.localeCompare(f.fecha))[0])==null?void 0:y.saldo)??(a==null?void 0:a.saldo)??null,b=Date.now().toString(36);return a?(g===null||Math.abs(c-g)>.005)&&(d.push({_id:b,fecha:o,saldo:c,nota:"Actualización manual"}),c>(g??0)&&p.push({_id:`${b}a`,fecha:o,cantidad:c-(g??0)})):c>0&&(d.push({_id:b,fecha:o,saldo:c,nota:"Saldo inicial"}),p.push({_id:`${b}a`,fecha:u.fechaInicialSaldo??o,cantidad:c})),{datos:{...u,historicoSaldos:d,aportaciones:p}}}const dl="M20 6h-3V4c0-1.11-.89-2-2-2H9c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5 0H9V4h6v2z";function ul(t){const e=t.hoy??ot,a=()=>{var h;return(h=t.onDatosCambiados)==null?void 0:h.call(t)};let o=null;function s(h){const C=h.filter(x=>x.activo);if(C.length<2)return"";const S=(x,E)=>`<button class="btn-secondary btn-sm" data-persona-tab="${x===null?"":m(x)}"
               style="${o===x?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">${m(E)}</button>`;return`<div class="flex gap-6 mt-8 flex-wrap">
      ${S(null,"Todas")}
      ${C.map(x=>S(x._id,x.nombre)).join("")}
    </div>`}function n(){const h=t.store.get("config");return pe(t.store.get("tramosIRPFHistorico"),h.tramos_irpf??Ht)(Number(e().slice(0,4)))}function i(h,C,S){const x=Vc(h,C,S),E=!!C&&h.irpfModo!=="manual",M=Xa(h.repartoConsumo,h.repartoPago,t.store.get("personas")),I=[h.mesActualizacionIPC?`<span class="badge badge-blue" title="Actualización IPC en el mes ${h.mesActualizacionIPC}">IPC m${h.mesActualizacionIPC}</span>`:"",x.flexAnual>0?`<span class="badge" style="background:rgba(99,214,160,0.12);color:#63d6a0" title="Retribución flexible exenta de IRPF y SS">RF ${m(_(x.flexAnual))}/año</span>`:"",Math.abs(x.ssPct-6.35)>.01?`<span class="badge" style="background:rgba(255,200,80,0.12);color:var(--yellow)" title="Cotización SS del empleado personalizada">SS ${x.ssPct.toFixed(2)}%</span>`:"",M?`<span class="badge" style="background:rgba(139,92,246,0.12);color:#a78bfa" title="${m(M)}">👥 reparto</span>`:""].join("");return`<div class="exp-table-row">
      <div>
        <div style="font-weight:500">${m(h.nombre||"—")}</div>
        <div class="flex gap-4 mt-4 flex-wrap">${I}</div>
      </div>
      <div class="num">${m(_(x.brutoAnual))}
        ${x.flexAnual>0?`<div class="text-sm" style="color:var(--accent)">Diner. ${m(_(x.baseDineraria))}</div>`:""}
        <div class="text-sm" style="color:var(--text2)">${m(_(x.netoPorPaga))}</div>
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
    </div>`}const r=h=>{var C;return((C=t.store.get("accounts").find(S=>S._id===(h||"default")))==null?void 0:C.nombre)??(h||"default")};function c(h,C,S){const x=C.reduce((I,A)=>I+(A.bruto||0),0),E=Bc(C,S),M=x>0?E/x*100:0;return`<div style="margin-bottom:16px">
      <div class="exp-table-head" style="background:var(--surface2);padding:8px 12px;border-radius:var(--radius) var(--radius) 0 0;flex-wrap:wrap;gap:6px">
        <span style="font-weight:600;font-size:13px">Grupo: ${m(h)}</span>
        <span class="text-sm" style="color:var(--text2)">Bruto total: <strong>${m(_(x))}</strong></span>
        <span class="text-sm" style="color:var(--red)">IRPF efectivo: <strong>${M.toFixed(1)}%</strong> (${m(_(E))}/año)</span>
      </div>
      <div class="card" style="padding:0;overflow:hidden;border-radius:0 0 var(--radius) var(--radius)">
        ${C.map(I=>i(I,C,S)).join("")}
      </div>
    </div>`}function l(h){const C=n(),S=t.store.get("personas"),x=We(S),E=[...t.store.get("nominas")].sort((w,$)=>($.bruto||0)-(w.bruto||0)),M=o?E.filter(w=>Ia(w.repartoConsumo,w.repartoPago,x).has(o)):E,{grupos:I,sueltas:A}=Uc(M),q=t.store.get("accounts").filter(ol),P=E.filter(w=>w.activo!==!1);h.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Rendimientos <span>del Trabajo</span></h1>
        <div class="flex gap-8">
          <button class="btn-secondary" data-tramos>⚙ Tramos IRPF</button>
          <button class="btn-secondary" data-nueva-pension>+ Nuevo plan de pensiones</button>
          <button class="btn-primary" data-nueva-nomina>+ Nueva nómina</button>
        </div>
      </div>
      ${s(S)}
      ${t.store.get("inflacion").length>0?'<div class="auth-hint mt-8" style="font-size:12px">📈 Módulo de inflación activo — las nóminas con <em>Mes actualización IPC</em> se actualizarán anualmente según los datos de inflación configurados.</div>':""}
      ${M.length===0?'<div class="card text-sm" style="padding:24px;text-align:center;color:var(--text2)">Sin nóminas configuradas.</div>':""}
      ${[...I.entries()].map(([w,$])=>c(w,$,C)).join("")}
      ${A.length>0?`<div class="card" style="padding:0;overflow:hidden;margin-bottom:16px">
               <div class="exp-table-head">
                 <span class="exp-col-head">Concepto</span><span class="exp-col-head">Bruto anual</span>
                 <span class="exp-col-head">Pagas</span><span class="exp-col-head">IRPF efectivo</span>
                 <span class="exp-col-head">Modo</span><span class="exp-col-head exp-col-hide">Cuenta</span><span></span>
               </div>
               ${A.map(w=>i(w,null,C)).join("")}
             </div>`:""}

      <div class="page-header" style="margin-top:24px">
        <h2 class="page-title" style="font-size:1.1rem">Planes de <span>Pensiones</span></h2>
      </div>
      <div class="auth-hint mb-12" style="border-color:var(--yellow)">
        💼 El rescate tributa como <strong>rendimiento del trabajo</strong> (tramos IRPF generales).
        Asocia un plan a un grupo para que use el tipo marginal real del grupo.
      </div>
      <div>${sl(q,P,C,e())}</div>`}const u=()=>document.getElementById("modal-overlay"),d=()=>zt(),p=()=>{var h;return(h=u())==null?void 0:h.classList.add("hidden")};function v(h,C){const S=u(),x=d();return!S||!x?null:(x.innerHTML=`<div class="modal-title">${m(h)}</div>${C}`,S.classList.remove("hidden"),B(x,"[data-cancelar]",p),x)}function g(h,C){const S=h?t.store.get("nominas").find(I=>I._id===h)??null:null,x=[...(S==null?void 0:S.retribucionFlexible)??[]].map(I=>({...I})),E={accounts:t.store.get("accounts"),nominas:t.store.get("nominas"),personas:t.store.get("personas"),cuentaPrincipal:t.store.getPrincipalAccountId(),tramos:n(),hoy:e()},M=v(h?"Editar nómina":"Nueva nómina",Xc(S,E));M&&(tl(M,x,E,h??""),B(M,"[data-guardar-nomina]",I=>{const A=Ws(M,x);if(!A.nombre||A.bruto<=0)return U("Nombre y bruto anual son obligatorios","err");const q=I.getAttribute("data-guardar-nomina")||"",P={...A,activo:!0,tags:["nomina"]};q?(t.store.updateItem("nominas",q,P),U("Nómina actualizada")):(t.store.addItem("nominas",P),U("Nómina creada")),a(),p(),C()}))}function b(h,C){const S=h?t.store.get("accounts").find(M=>M._id===h)??null:null,x=[...(S==null?void 0:S.planAportaciones)??[]].map(M=>({...M})),E=v(h?"Editar plan de pensiones":"Nuevo plan de pensiones",rl(S,{nominas:t.store.get("nominas"),hoy:e()}));E&&(cl(E,x,e()),B(E,"[data-guardar-pension]",M=>{const{datos:I,error:A}=ll(E,x,S,e());if(A)return U(A,"err");const q=M.getAttribute("data-guardar-pension")||"";q?(t.store.updateItem("accounts",q,I),U("Plan actualizado")):(t.store.addItem("accounts",I),U("Plan creado")),a(),p(),C()}))}function y(h,C,S){B(h,"[data-persona-tab]",x=>{o=x.getAttribute("data-persona-tab")||null,C()}),B(h,"[data-nueva-nomina]",()=>g(null,C)),B(h,"[data-editar-nom]",x=>g(x.getAttribute("data-editar-nom"),C)),B(h,"[data-borrar-nom]",x=>{$t("¿Eliminar esta nómina?")&&(t.store.removeItem("nominas",x.getAttribute("data-borrar-nom")),U("Eliminada"),a(),C())}),et(h,"[data-activo-nom]",x=>{const E=x;t.store.updateItem("nominas",E.getAttribute("data-activo-nom"),{activo:E.checked}),a(),C()}),B(h,"[data-tramos]",()=>S.abrir()),B(h,"[data-nueva-pension]",()=>b(null,C)),B(h,"[data-editar-pension]",x=>b(x.getAttribute("data-editar-pension"),C)),B(h,"[data-borrar-pension]",x=>{$t("¿Eliminar este plan de pensiones?")&&(t.store.removeItem("accounts",x.getAttribute("data-borrar-pension")),U("Plan eliminado"),a(),C())})}let f=null;return{id:"nominas",route:"nominas",nombre:"Nóminas",flagId:"nominas",seccion:1,iconoPath:dl,iconoEmoji:"🤑",mount(h){const C=()=>l(h);f??(f=el({store:t.store,onDatosCambiados:()=>{a(),C()},año:()=>Number(e().slice(0,4))})),l(h),h.dataset.wired!=="1"&&(y(h,C,f),h.dataset.wired="1")}}}const pl="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",ml="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",Qs={transporte:{label:"Transporte",limiteAnual:1500},restaurante:{label:"Restaurante",limiteAnual:2640},otros:{label:"Otros",limiteAnual:null}},fl={entradas:[],salidas:[],totalAportaciones:0,totalReembolsos:0,retencion:0};function gl(t,e){const a=t.filter(c=>c.activo&&Mt(c)==="inversion");if(a.length===0)return"";let o=0,s=0,n=0,i=0;for(const c of a){const l=Ke(c,e);l&&(o+=l.saldo,s+=l.costBase,n+=l.plusvalia,i+=l.impuesto)}const r=s>0?(n/s*100).toFixed(1):"0";return`
    <div class="card mb-14" style="border-color:rgba(16,185,129,0.3)">
      <div class="card-title" style="color:#10b981">Cartera — Fondos de Inversión</div>
      <div class="grid-4" style="gap:8px;margin-top:10px">
        <div class="stat-card"><div class="stat-label">Valor de mercado</div><div class="stat-value">${m(_(o))}</div></div>
        <div class="stat-card"><div class="stat-label">Coste base total</div><div class="stat-value">${m(_(s))}</div></div>
        <div class="stat-card"><div class="stat-label">Plusvalía latente (${m(r)}%)</div><div class="stat-value ${n>=0?"pos":"neg"}">${m(_(n))}</div></div>
        <div class="stat-card"><div class="stat-label">Impuesto estimado</div><div class="stat-value neg">${m(_(i))}</div><div class="stat-sub">Neto: ${m(_(o-i))}</div></div>
      </div>
      <div class="auth-hint mt-8" style="border-color:rgba(16,185,129,0.3)">
        📈 Los traspasos entre fondos son <strong>neutros fiscalmente</strong> (art. 94 LIRPF). El impuesto solo se devenga al reembolsar (retirar a cuenta bancaria).
      </div>
    </div>`}function vl(t,e){if(!t.activo||!t.interes||t.interes<=0)return"";const{dashboardStart:a,dashboardEnd:o}=e.config,s=Math.max(1,(J(o).getTime()-J(a).getTime())/(30.44*864e5)),n=Pe(t,a),i=n*(Math.pow(1+t.interes/100,s/12)-1);let r="";if(e.config.usarInflacion&&e.inflacion.length>0){const c=n*(Ot(e.inflacion,a,o)-1),l=i-c;r=`
      <div class="flex justify-between mt-6">
        <span class="text-sm" style="color:var(--text2)">Pérdida poder adq.</span>
        <span class="num neg">${m(_(c))}</span>
      </div>
      <div class="flex justify-between mt-6">
        <span class="text-sm" style="font-weight:600">Beneficio real</span>
        <span class="num" style="color:${l>=0?"var(--accent)":"var(--red)"};font-weight:600">${m(_(l))}</span>
      </div>`}return`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border2)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Remuneración estimada (${m(a.slice(0,7))} → ${m(o.slice(0,7))})</div>
    <div class="flex justify-between">
      <span class="text-sm" style="color:var(--text2)">Intereses brutos</span>
      <span class="num pos">${m(_(i))}</span>
    </div>${r}
  </div>`}function bl(t,e){const a=Qs[t.tipoBeneficio??""]??{label:"Beneficio",limiteAnual:null},{limiteAnual:o}=a,s=e.nominas.flatMap(v=>(v.retribucionFlexible??[]).filter(g=>g.cuenta===t._id).map(g=>({nomina:v,importe:g.importe}))),n=s.reduce((v,g)=>v+g.importe,0),i=n*12,r=o!==null&&i>o,c=o!==null?Math.min(i,o):i,l=t.grupoNomina?e.nominas.filter(v=>(v.grupoNomina||"")===t.grupoNomina&&v.activo!==!1):s.slice(0,1).map(v=>v.nomina),u=Gc(l,e.tramosIRPF),d=c*u/100,p=t.grupoNomina?`grupo "${t.grupoNomina}", tipo marginal ${u}%`:`tipo marginal ${u}%`;return`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid rgba(99,214,160,0.35)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Tarjeta beneficio — ${m(a.label)}</div>
    <div class="flex justify-between mb-5">
      <span class="text-sm" style="color:var(--text2)">Recarga mensual</span>
      <span class="num pos">${m(_(n))}/mes</span>
    </div>
    <div class="flex justify-between mb-5">
      <span class="text-sm" style="color:var(--text2)">Recarga anual</span>
      <span class="num ${r?"neg":"pos"}">${m(_(i))}/año${r?` ⚠ excede límite ${m(_(o))}`:""}</span>
    </div>
    ${o!==null?`<div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Límite exención</span><span class="num">${m(_(o))}/año</span></div>`:""}
    ${d>0?`<div class="flex justify-between mb-5"><span class="text-sm" style="color:var(--text2)">Ahorro IRPF estimado</span>
             <span class="num pos" title="Importe exento × ${m(p)}">≈ ${m(_(d))}/año <span style="font-size:10px;color:var(--text3)">(${m(u)}%)</span></span></div>`:""}
    ${s.length>0?s.map(v=>`<div style="font-size:11px;color:var(--text3)">↩ ${m(v.nomina.nombre)}: ${m(_(v.importe))}/mes</div>`).join(""):'<div style="font-size:11px;color:var(--yellow)">Sin nómina vinculada — configúrala en Nóminas.</div>'}
  </div>`}function hl(t){const e=Sa(t);return e?`<div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--yellow-dark, #7a6010)">
    <div style="font-size:11px;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">Análisis fiscal — Pensión</div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">🔓 Disponible</span><span class="num pos">${m(_(e.disponible))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">🔒 Bloqueado</span><span class="num" style="color:var(--yellow)">${m(_(e.bloqueado))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">📈 Revalorización</span><span class="num ${e.beneficio>=0?"pos":"neg"}">${m(_(e.beneficio))}</span></div>
    <div class="flex justify-between mb-6"><span class="text-sm" style="color:var(--text2)">💰 Coste base</span><span class="num">${m(_(e.costBase))}</span></div>
    <div style="font-size:10px;color:var(--text3);margin-top:4px">
      ${e.proxDesbloqueo?`Próx. desbloqueo: ${m(e.proxDesbloqueo)}`:"Todas las aportaciones disponibles"}
      · ${m(t.impuestoRetirada??0)}% sobre beneficio al retirar · ${e.numAportaciones} aportaciones
    </div>
  </div>`:""}function yl(t,e){const a=Ke(t,e.tramosGanancias);if(!a)return"";const o=e.config,s=e.flujos(t._id),n=J(o.dashboardStart),i=J(o.dashboardEnd),r=Math.max(0,(i.getTime()-n.getTime())/(30.44*864e5)),c=a.saldo+s.totalAportaciones-s.totalReembolsos,l=t.interes>0?Math.pow(1+t.interes/100,1/12)-1:0,u=c>0&&r>0?Math.max(0,c*Math.pow(1+l,r)):Math.max(0,c),d=a.costBase+s.totalAportaciones,p=Math.max(0,u-d),v=wa(p,e.tramosGanancias),g=p>0?(v/p*100).toFixed(1):"0",b=t.interes>0?`${t.interes}% anual`:"sin rentabilidad",y=a.saldo>0?(a.plusvalia/a.saldo*100).toFixed(1):"0",f=(M,I,A)=>M.map(q=>`<div class="flex justify-between mt-4">
          <span class="text-sm" style="color:var(--text2)">${I} ${m(q.contraparte)}: ${m(q.concepto)}</span>
          <span class="num ${A}">${m(_(q.total))} · ${q.ocurrencias} mov.</span>
        </div>`).join(""),C=s.entradas.length>0||s.salidas.length>0?`<div style="margin-top:8px;padding:8px 10px;background:var(--bg2);border-radius:var(--radius);border:1px solid var(--border)">
         <div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">Flujos en período (${m(o.dashboardStart.slice(0,7))} → ${m(o.dashboardEnd.slice(0,7))})</div>
         ${f(s.entradas,"↓","pos")}
         ${f(s.salidas,"↑","neg")}
         <div style="border-top:1px solid var(--border);margin-top:6px;padding-top:6px">
           ${s.totalAportaciones>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Total aportaciones</span><span class="num pos">${m(_(s.totalAportaciones))}</span></div>`:""}
           ${s.totalReembolsos>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Total reembolsos</span><span class="num neg">${m(_(s.totalReembolsos))}</span></div>`:""}
           ${s.retencion>0?`<div class="flex justify-between mt-4"><span class="text-sm" style="color:var(--text2)">Retención estimada (art. 101)</span><span class="num neg">${m(_(s.retencion))}</span></div>`:s.salidas.length>0?'<div style="font-size:10px;color:var(--text3);margin-top:4px">Sin plusvalía latente: los reembolsos no generan retención</div>':""}
         </div>
       </div>`:'<div style="font-size:10px;color:var(--text3);margin-top:6px">Gestiona aportaciones/reembolsos en <em>Gastos e Ingresos</em> → tipo Transferencia</div>',S=e.invModo(t._id),x=M=>`padding:3px 10px;border-radius:20px;border:1px solid ${M?"var(--accent)":"var(--border)"};background:${M?"var(--accent-dim)":"transparent"};color:${M?"var(--accent)":"var(--text3)"};cursor:pointer;font-size:11px`,E=S==="real"?`<div class="grid-3 mb-8" style="gap:8px">
           <div class="stat-card"><div class="stat-label">Coste base</div><div class="stat-value">${m(_(a.costBase))}</div></div>
           <div class="stat-card"><div class="stat-label">Valor actual</div><div class="stat-value pos">${m(_(a.saldo))}</div></div>
           <div class="stat-card"><div class="stat-label">Neto actual</div><div class="stat-value pos">${m(_(a.neto))}</div><div class="stat-sub">${m(y)}% plusvalía</div></div>
         </div>`:`<div class="grid-3 mb-8" style="gap:8px">
           <div class="stat-card"><div class="stat-label">Aportaciones totales</div><div class="stat-value">${m(_(d))}</div><div class="stat-sub">Coste base proyectado</div></div>
           <div class="stat-card"><div class="stat-label">Valor proyectado</div><div class="stat-value pos">${m(_(u))}</div><div class="stat-sub">${m(b)} · ${m(o.dashboardEnd)}</div></div>
           <div class="stat-card"><div class="stat-label">Valor neto proyectado</div><div class="stat-value pos">${m(_(u-v))}</div><div class="stat-sub">${m(g)}% imp. efectivo</div></div>
         </div>`;return`
    <div style="margin-top:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid rgba(16,185,129,0.3)">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px">Fondo de inversión</div>
        <div style="display:flex;gap:4px">
          <button data-inv-modo="${m(t._id)}|real" style="${x(S==="real")}">Real</button>
          <button data-inv-modo="${m(t._id)}|proyeccion" style="${x(S==="proyeccion")}">Proyección</button>
        </div>
      </div>
      ${E}
      ${C}
    </div>`}function $l(t,e){const a=[...t.historicoSaldos||[]].sort((c,l)=>l.fecha.localeCompare(c.fecha)),o=a[0],s=Bt(t),n=Mt(t),i=t.esCuentaPrincipal,r=[i?'<span class="badge badge-blue" title="Cuenta seleccionada por defecto en nuevos gastos">Principal</span>':"",n==="pension"?'<span class="badge" style="background:rgba(255,209,102,0.15);color:var(--yellow)">🔒 Pensión</span>':"",n==="inversion"?'<span class="badge" style="background:rgba(16,185,129,0.12);color:#10b981">📈 Inversión</span>':"",n==="beneficio"?`<span class="badge" style="background:rgba(99,214,160,0.12);color:#63d6a0">🎫 ${m((Qs[t.tipoBeneficio??""]??{label:"Beneficio"}).label)}</span>`:"",t.simulacion?'<span class="badge badge-sim">SIM</span>':""].join("");return`<div class="card" style="${i?"border-color:var(--accent2)":""}">
    <div class="flex justify-between items-center mb-12">
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        <span class="card-title" style="margin:0">${m(t.nombre)}</span>
        ${r}
      </div>
      <div class="flex gap-8">
        ${i?"":`<button class="btn-icon" data-principal-acc="${m(t._id)}" title="Marcar como cuenta principal" style="font-size:14px">★</button>`}
        <button class="btn-icon" data-hist-acc="${m(t._id)}" title="Histórico de saldos"><svg viewBox="0 0 24 24"><path d="${ml}"/></svg></button>
        <button class="btn-icon" data-editar-acc="${m(t._id)}" title="Editar"><svg viewBox="0 0 24 24"><path d="${pl}"/></svg></button>
        <button class="btn-danger" data-borrar-acc="${m(t._id)}">✕</button>
      </div>
    </div>
    <div class="grid-2 mb-8" style="gap:8px">
      <div class="stat-card"><div class="stat-label">Saldo inicial</div><div class="stat-value">${m(_(t.saldoInicial||0))}</div><div class="stat-sub">${m(t.fechaInicialSaldo||"—")}</div></div>
      <div class="stat-card"><div class="stat-label">Saldo actual</div><div class="stat-value">${m(_(s))}</div>${o?`<div class="stat-sub">Registro: ${m(o.fecha)}</div>`:'<div class="stat-sub" style="color:var(--text3)">Sin histórico</div>'}</div>
    </div>
    ${t.interes>0?`<div class="flex gap-8 flex-wrap mb-8"><span class="badge badge-active">${m(t.interes)}% rentabilidad</span><span class="badge badge-blue">Cap. ${m(t.periodoCobro??"mensual")}</span></div>`:'<div class="mb-8"><span class="badge badge-inactive">Sin remuneración</span></div>'}
    ${vl(t,e)}
    ${n==="beneficio"?bl(t,e):""}
    ${n==="pension"?hl(t):""}
    ${n==="inversion"?yl(t,e):""}
    ${a.length>0?`<div class="text-sm mt-8">${a.length} punto${a.length>1?"s":""} en histórico · último ${m(o.fecha)}</div>`:'<div class="text-sm" style="color:var(--text3)">Sin histórico</div>'}
    ${t.descripcion?`<div class="mt-8 text-sm">${m(t.descripcion)}</div>`:""}
  </div>`}const xl=[["cuenta","Cuenta bancaria"],["inversion","Fondo de inversión"],["beneficio","Tarjeta beneficio"]];function Il(t){return`<div>${t.map((a,o)=>`<div class="flex gap-8 items-center" style="padding:4px 0;border-bottom:1px solid var(--border)">
        <span style="min-width:70px;font-size:12px">${m(a.fechaInicio||"—")}</span>
        <span style="flex:1;font-size:12px">${m(_(a.importe))} / ${m(a.periodicidad)}</span>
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
    <button class="btn-secondary btn-sm mt-6" data-aport-anadir>+ Añadir aportación</button>`}function wl(t,e){const a=t?Mt(t):"cuenta",o=[...new Set(e.nominas.filter(n=>n.grupoNomina).map(n=>n.grupoNomina))],s=n=>n?"":' style="display:none"';return`
    <div class="grid-2">
      ${xt("ac-nombre","Nombre","text",(t==null?void 0:t.nombre)??"","Ej: Cuenta ING, Fondo Vanguard")}
      ${Oe("ac-modelo","Tipo",xl,a)}
    </div>
    <div class="grid-2 mt-8">
      ${xt("ac-saldo","Saldo actual (€)","number",e.saldoActual,"5000")}
      ${xt("ac-saldo-ini","Saldo inicial (€)","number",(t==null?void 0:t.saldoInicial)??0,"5000")}
    </div>
    <div class="auth-hint mt-8">El <strong>saldo inicial</strong> es el punto de arranque del extracto en el Dashboard.
      Cambiar el <strong>saldo actual</strong> registra un punto de control con la fecha de hoy.</div>
    <div class="grid-2 mt-8">
      ${xt("ac-interes","Rentabilidad anual (%)","number",(t==null?void 0:t.interes)??0,"7")}
      ${xt("ac-fecha-ini","Fecha saldo inicial","date",(t==null?void 0:t.fechaInicialSaldo)??e.hoy)}
    </div>
    <div class="form-row mt-8">
      <label class="form-label">Activa</label>
      <label class="toggle"><input type="checkbox" id="ac-activo"${(t==null?void 0:t.activo)!==!1?" checked":""}/><span class="toggle-slider"></span></label>
    </div>

    <details class="form-advanced mt-12"${t?" open":""}>
      <summary class="form-advanced-summary">Opciones</summary>
      <div class="form-advanced-body">
        <div class="mt-8">
          ${Oe("ac-periodo","Capitalización",[["diario","Diario"],["semanal","Semanal"],["mensual","Mensual"]],(t==null?void 0:t.periodoCobro)??"mensual")}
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
            ${Oe("ac-tipo-beneficio","Tipo de beneficio",[["transporte","Transporte (límite 1.500 €/año)"],["restaurante","Restaurante (límite 2.640 €/año)"],["otros","Otros beneficios"]],(t==null?void 0:t.tipoBeneficio)??"transporte")}
          </div>
          <div class="form-group mt-8">
            <label class="form-label">Grupo de nóminas (para el tipo marginal de IRPF)</label>
            <select class="form-select" id="ac-beneficio-grupo">
              <option value="">Sin grupo — usar la primera nómina vinculada</option>
              ${o.map(n=>`<option value="${m(n)}"${(t==null?void 0:t.grupoNomina)===n?" selected":""}>${m(n)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="form-group mt-8">
          <label class="form-label">Aportaciones programadas</label>
          <div id="ac-aport-container"></div>
        </div>
        <div class="form-group mt-8"><label class="form-label">Descripción</label>
          <input class="form-input" type="text" id="ac-desc" value="${m((t==null?void 0:t.descripcion)??"")}" placeholder="Fondo indexado global..."/></div>
        <div class="form-row mt-8">
          <label class="form-label">Simulación</label>
          <label class="toggle"><input type="checkbox" id="ac-sim"${t!=null&&t.simulacion?" checked":""}/><span class="toggle-slider"></span></label>
        </div>
      </div>
    </details>

    <div class="flex gap-8 mt-16" style="justify-content:flex-end">
      <button class="btn-secondary" data-cancelar>Cancelar</button>
      <button class="btn-primary" data-guardar-acc="${m((t==null?void 0:t._id)??"")}">Guardar</button>
    </div>`}function Sl(t,e,a){const o=()=>{const s=t.querySelector("#ac-aport-container");s&&(s.innerHTML=Il(e))};et(t,"#ac-modelo",s=>{const n=s.value,i=(r,c)=>{const l=t.querySelector(r);l&&(l.style.display=c?"":"none")};i("#ac-inversion-hint",n==="inversion"),i("#ac-beneficio-fields",n==="beneficio")}),B(t,"[data-aport-anadir]",()=>{var n,i,r,c;const s=parseFloat(((n=t.querySelector("#aport-importe"))==null?void 0:n.value)??"")||0;if(!s)return U("Importe requerido","err");e.push({_id:Date.now().toString(36),importe:s,periodicidad:((i=t.querySelector("#aport-periodo"))==null?void 0:i.value)||"mensual",fechaInicio:((r=t.querySelector("#aport-inicio"))==null?void 0:r.value)||a,fechaFin:((c=t.querySelector("#aport-fin"))==null?void 0:c.value)||""}),o()}),B(t,"[data-aport-borrar]",s=>{e.splice(Number(s.getAttribute("data-aport-borrar")),1),o()}),o()}function Cl(t,e,a,o,s){const n=g=>{var b;return((b=t.querySelector(g))==null?void 0:b.value)??""},i=(g,b=0)=>{const y=parseFloat(n(g));return Number.isFinite(y)?y:b},r=g=>{var b;return!!((b=t.querySelector(g))!=null&&b.checked)},c=n("#ac-nombre").trim();if(!c)return{datos:{},error:"Nombre obligatorio"};const l=n("#ac-modelo")||"cuenta",u=l==="beneficio",d=i("#ac-saldo"),p={nombre:c,saldo:d,saldoInicial:i("#ac-saldo-ini"),fechaInicialSaldo:n("#ac-fecha-ini")||s,interes:i("#ac-interes"),periodoCobro:n("#ac-periodo")||"mensual",descripcion:n("#ac-desc").trim(),activo:r("#ac-activo"),simulacion:r("#ac-sim"),modeloFondo:l,planAportaciones:e,tipoBeneficio:u?n("#ac-tipo-beneficio")||"transporte":void 0,grupoNomina:u?n("#ac-beneficio-grupo"):(a==null?void 0:a.grupoNomina)??"",...a?{}:{historicoSaldos:[],aportaciones:[],esCuentaPrincipal:!1}};if(!a&&d<=0)return{datos:p};if(!(o===null||Math.abs(d-o)>.005))return{datos:p};if(l==="inversion"&&d>(o??0)){const g=Date.now().toString(36);p.aportaciones=[...(a==null?void 0:a.aportaciones)??[],{_id:`${g}a`,fecha:a?s:p.fechaInicialSaldo??s,cantidad:d-(o??0)}]}return{datos:p,punto:{fecha:s,saldo:d,nota:a?"Actualización manual":"Saldo inicial"}}}function eo(t){return[...t].sort((e,a)=>a.fecha.localeCompare(e.fecha)).map(e=>({_id:e._id,fecha:e.fecha,saldo:nt(e.saldoCts),nota:e.nota,derivado:e.origen==="derivado"}))}function Ml(t,e,a,o,s,{semanalActivo:n=!0}={}){const i=a.map(u=>`<div class="flex gap-8 items-center" style="padding:8px 0;border-bottom:1px solid var(--border)${u.derivado?";opacity:0.75":""}">
        <span class="num" style="min-width:110px">${m(u.fecha)}</span>
        <span class="num" style="flex:1;color:${u.saldo>=o?"var(--accent)":"var(--red)"}">${m(_(u.saldo))}</span>
        <span class="text-sm" style="flex:2;color:var(--text2)">${u.derivado?'<span class="badge">semanal · calculado</span>':m(u.nota??"")}</span>
        <button class="btn-secondary btn-sm" title="Usar como punto de arranque del extracto" data-hist-inicial="${m(e)}|${m(u._id)}">⟲ Inicio</button>
        <button class="btn-danger btn-sm" data-hist-borrar="${m(e)}|${m(u._id)}">✕</button>
      </div>`).join(""),r=a.filter(u=>u.derivado).length,c=a.length-r,l=n?r>0?`${r} de los puntos son <strong>semanales calculados</strong>: el saldo al cierre de cada semana según los movimientos de la cuenta, partiendo de tus saldos reales. El resto los has registrado tú y mandan sobre el saldo.`+(c===0?' <span style="color:var(--yellow)">No hay ningún saldo real registrado, así que se calculan partiendo de 0 € y pueden salir en negativo: añade abajo el saldo real de alguna fecha para corregirlos.</span>':""):"Los puntos que registras aquí anclan el saldo. «Recalcular semanal» añade además un punto por semana con lo que dicen los movimientos.":"El cálculo semanal está desactivado: el histórico tiene solo los saldos que registras tú.";return`
    <div class="flex justify-between items-center" style="gap:10px;flex-wrap:wrap">
      <div class="card-title" style="margin:0">Histórico — ${m(t)}</div>
      <div class="flex gap-8 items-center" style="flex-wrap:wrap">
        ${n?`<button class="btn-secondary btn-sm" data-hist-semanal="${m(e)}"
          title="Recalcula un punto por semana con el saldo al cierre de cada una, a partir de los movimientos. Si el arranque de la cuenta es posterior al primer movimiento, lo retrasa hasta él para que no tape la curva.">↻ Recalcular semanal</button>`:""}
        ${r>0?`<button class="btn-secondary btn-sm" data-hist-quitar-calculados="${m(e)}"
          title="Quita los ${r} puntos semanales calculados y deja solo los saldos que has registrado tú. Volverán a calcularse cuando registres un saldo o importes un extracto, salvo que desactives el cálculo.">🗑 Quitar calculados</button>`:""}
        <label class="flex gap-8 items-center text-sm" style="color:var(--text2);cursor:pointer"
          title="Si lo desactivas, esta cuenta deja de calcular puntos semanales (y se quitan los que haya); el histórico queda solo con tus saldos reales.">
          <span class="toggle"><input type="checkbox" data-hist-semanal-activo="${m(e)}" ${n?"checked":""} aria-label="Calcular puntos semanales"/><span class="toggle-slider"></span></span>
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
      <button class="btn-primary" data-hist-anadir="${m(e)}">Añadir</button>
    </div>`}const Xs=t=>t.slice(0,3).map(([,e])=>`${e}%`).join(" · ")+(t.length>3?" …":"");function El(t){let e=null,a=[];const o=()=>document.getElementById("modal-overlay"),s=()=>zt(),n=()=>{var p;return(p=o())==null?void 0:p.classList.add("hidden")},i=()=>t.store.get("config").tramosGananciasCapital??_e;function r(p,v){const g=o(),b=s();return!g||!b?null:(b.innerHTML=`<div class="modal-title">${m(p)}</div>${v}`,g.classList.remove("hidden"),B(b,"[data-cerrar]",n),b)}function c(){e=null;const p=[...t.store.get("tramosGananciasCapitalHistorico")].sort((b,y)=>b.año-y.año),v="display:grid;grid-template-columns:90px 1fr auto;gap:0;padding:10px 12px;border-top:1px solid var(--border);align-items:center",g=r("Tramos — Ganancias de capital",`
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
          <span class="text-sm" style="color:var(--text2)">${m(Xs(i()))}</span>
          <button class="btn-secondary btn-sm" data-editar-tg="default">Editar</button>
        </div>
        ${p.map(b=>`<div style="${v}">
              <span style="font-weight:600;font-size:13px">${b.año}</span>
              <span class="text-sm" style="color:var(--text2)">${m(Xs(b.tramos))}</span>
              <div class="flex gap-6">
                <button class="btn-secondary btn-sm" data-editar-tg="${b.año}">Editar</button>
                <button class="btn-danger btn-sm" data-borrar-tg="${b.año}">✕</button>
              </div>
            </div>`).join("")}
      </div>
      <div class="flex gap-8 items-center mt-4">
        <input class="form-input" type="number" id="tg-new-year" placeholder="Año (ej: ${t.año()})" style="width:130px;flex:none" min="2000" max="2100"/>
        <button class="btn-secondary" data-anadir-anyo-tg>+ Añadir tabla para año</button>
      </div>
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-cerrar>Cerrar</button>
      </div>`);g&&(B(g,"[data-editar-tg]",b=>{const y=b.getAttribute("data-editar-tg");d(y==="default"?"default":Number(y))}),B(g,"[data-borrar-tg]",b=>{const y=Number(b.getAttribute("data-borrar-tg"));$t(`¿Eliminar la tabla del ejercicio ${y}?`)&&(t.store.set("tramosGananciasCapitalHistorico",t.store.get("tramosGananciasCapitalHistorico").filter(f=>f.año!==y)),U(`Tabla ${y} eliminada`),t.onDatosCambiados(),c())}),B(g,"[data-anadir-anyo-tg]",()=>{var f;const b=parseInt(((f=g.querySelector("#tg-new-year"))==null?void 0:f.value)??"",10);if(!b||b<2e3||b>2100)return U("Año inválido","err");const y=t.store.get("tramosGananciasCapitalHistorico");if(y.some(h=>h.año===b))return U("Ya existe una tabla para ese año","err");t.store.set("tramosGananciasCapitalHistorico",[...y,{_id:Date.now().toString(36),año:b,tramos:i().map(h=>[...h])}]),t.onDatosCambiados(),d(b)}))}function l(){return a.map(([p,v],g)=>`<div class="grid-2 mt-8">
          <input class="form-input" type="number" data-tg-min="${g}" value="${p}" placeholder="Desde €" min="0"/>
          <div class="flex gap-8">
            <input class="form-input" type="number" data-tg-pct="${g}" value="${v}" placeholder="%" min="0" max="100" style="flex:1"/>
            <button class="btn-danger" data-tg-borrar="${g}">✕</button>
          </div>
        </div>`).join("")}function u(p){a=[...p.querySelectorAll("[data-tg-min]")].map((v,g)=>{const b=p.querySelector(`[data-tg-pct="${g}"]`);return[parseFloat(v.value)||0,parseFloat((b==null?void 0:b.value)??"")||0]})}function d(p){var f;e=p;const v=t.store.get("tramosGananciasCapitalHistorico");a=(p==="default"?i():((f=v.find(h=>h.año===p))==null?void 0:f.tramos)??i()).map(h=>[...h]);const b=r(`Ganancias de capital — ${p==="default"?"Por defecto":p}`,`
      <button class="btn-secondary btn-sm mb-12" data-volver-tg>← Volver a la lista</button>
      <div class="text-sm mb-8" style="color:var(--text2)">Orden ascendente por base del ahorro.</div>
      <div id="tg-rows">${l()}</div>
      <button class="btn-secondary btn-sm mt-8" data-tg-anadir>+ Añadir tramo</button>
      <div class="flex gap-8 mt-16" style="justify-content:flex-end">
        <button class="btn-secondary" data-volver-tg>Cancelar</button>
        <button class="btn-primary" data-tg-guardar>Guardar</button>
      </div>`);if(!b)return;const y=()=>{const h=b.querySelector("#tg-rows");h&&(h.innerHTML=l())};B(b,"[data-volver-tg]",c),B(b,"[data-tg-anadir]",()=>{u(b),a.push([0,0]),y()}),B(b,"[data-tg-borrar]",h=>{u(b),a.splice(Number(h.getAttribute("data-tg-borrar")),1),y()}),B(b,"[data-tg-guardar]",()=>{u(b);const h=[...a].sort((C,S)=>C[0]-S[0]);if(h.length===0)return U("Añade al menos un tramo","err");e==="default"?(t.store.patchConfig({tramosGananciasCapital:h}),U("Tabla por defecto guardada")):(t.store.set("tramosGananciasCapitalHistorico",t.store.get("tramosGananciasCapitalHistorico").map(C=>C.año===e?{...C,tramos:h}:C)),U(`Tabla ${e} guardada`)),t.onDatosCambiados(),c()})}return{abrir:c}}const Al=[{id:"cuentas",etiqueta:"Cuentas"},{id:"movimientos",etiqueta:"Movimientos"},{id:"importar",etiqueta:"Importar CSV"},{id:"cierre",etiqueta:"Cierre y precisión"}];function Pl(t){return`<div class="flex gap-6 mb-14 flex-wrap" data-cuentas-tabs>
    ${Al.map(e=>`<button class="btn-secondary btn-sm" data-cuentas-tab="${e.id}" style="${e.id===t?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">${e.etiqueta}</button>`).join("")}
  </div>`}function _l(t,e){if(t===0)return e===0?100:0;const a=Math.abs(e-t)/Math.abs(t);return Math.max(0,Math.min(100,(1-a)*100))}function Zs(t,e){const a=J(t),o=[];for(let s=1;s<=e;s++){const n=new Date(a.getFullYear(),a.getMonth()-s,1);o.push(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`)}return o.reverse()}function Fl(t,e,a){const o=Zs(a,1)[0],s=e.slice(0,7)<o?e.slice(0,7):o,n=[];let[i,r]=t.slice(0,7).split("-").map(Number);for(;`${i}-${String(r).padStart(2,"0")}`<=s;)n.push(`${i}-${String(r).padStart(2,"0")}`),++r>12&&(r=1,i++);return n}function ao(t){const[e,a]=t.split("-").map(Number),o=new Date(e,a,0);return{inicio:`${t}-01`,fin:`${t}-${String(o.getDate()).padStart(2,"0")}`}}function Dl(t,e){const{inicio:a,fin:o}=ao(e);return oo(t,a,o)}function oo(t,e,a){return Fe([t],{start:e,end:a}).reduce((s,n)=>s+Math.abs(n.cuantia),0)}function Tl(t,e){const{inicio:a,fin:o}=ao(e);return Ye(t.fechaInicio,t.fechaFin,a,o)}function zl(t){function e(s,n={}){var P;const{mesesHistorial:i=12,mesesMedia:r=3,hoy:c=ot(),desde:l,hasta:u}=n,d=t.transacciones({estimacionId:s._id}),v=d.length===0&&(((P=s.tags)==null?void 0:P.length)??0)>0?t.transacciones({tags:s.tags}):d,g=l&&u?Fl(l,u,c):Zs(c,i),b=new Map(g.map(w=>{const{inicio:$,fin:j}=ao(w);return[w,{inicio:l&&l>$?l:$,fin:u&&u<j?u:j}]})),y=new Map;for(const w of v){const $=b.get(w.fecha.slice(0,7));if(!$||w.fecha<$.inicio||w.fecha>$.fin)continue;const j=w.fecha.slice(0,7);y.set(j,(y.get(j)??0)+Math.abs(w.importeCts)/100)}const f=[];for(const w of g){const $=y.get(w);if($===void 0||!Tl(s,w))continue;const j=b.get(w),F=Z(oo(s,j.inicio,j.fin));f.push({mes:w,estimado:F,real:Z($),desviacion:Z($-F),precision:_l(F,$)})}const h=Z(f.reduce((w,$)=>w+$.estimado,0)),C=Z(f.reduce((w,$)=>w+$.real,0)),S=f.reduce((w,$)=>w+Math.abs($.estimado),0),x=f.length===0?null:S>0?f.reduce((w,$)=>w+$.precision*Math.abs($.estimado),0)/S:f.reduce((w,$)=>w+$.precision,0)/f.length,E=f.slice(-r),M=E.length>0?Z(E.reduce((w,$)=>w+$.real,0)/E.length):null,I=E.reduce((w,$)=>w+$.estimado,0),A=E.reduce((w,$)=>w+$.real,0),q=I>0?A/I:null;return{estimacionId:s._id,concepto:s.concepto,tags:s.tags??[],meses:f,estimadoTotal:h,realTotal:C,desviacionTotal:Z(C-h),precision:x,mediaRealReciente:M,factorReciente:q,infraestimada:C>h}}function a(s,n={}){return s.filter(i=>i.tipo!=="transferencia").map(i=>e(i,n)).sort((i,r)=>i.precision===null&&r.precision===null?i.concepto.localeCompare(r.concepto):i.precision===null?1:r.precision===null?-1:i.precision-r.precision)}function o(s){const n=new Map;for(const i of s)if(i.precision!==null)for(const r of i.tags.length>0?i.tags:["sin_tag"]){const c=n.get(r)??{estimado:0,real:0,pesoPrecision:0,peso:0,n:0};c.estimado+=i.estimadoTotal,c.real+=i.realTotal,c.pesoPrecision+=i.precision*Math.abs(i.estimadoTotal),c.peso+=Math.abs(i.estimadoTotal),c.n+=1,n.set(r,c)}return[...n.entries()].map(([i,r])=>({tag:i,estimadoTotal:Z(r.estimado),realTotal:Z(r.real),desviacionTotal:Z(r.real-r.estimado),precision:r.peso>0?r.pesoPrecision/r.peso:null,estimaciones:r.n})).sort((i,r)=>(i.precision??101)-(r.precision??101))}return{analizarEstimacion:e,analizarTodas:a,analizarPorTag:o}}function ql(t){const[e,a]=t.split("-").map(Number);return`${t}-${String(new Date(e,a,0).getDate()).padStart(2,"0")}`}function jl(t,e){const a=[];let[o,s]=t.slice(0,7).split("-").map(Number);const[n,i]=e.slice(0,7).split("-").map(Number);for(;o<n||o===n&&s<=i;)a.push(`${o}-${String(s).padStart(2,"0")}`),s+=1,s>12&&(s=1,o+=1);return a}function Nl(t,e,a,o){const s=r=>e.filter(c=>c.tipo===r&&c.activo!==!1),n=s("gasto"),i=s("ingreso");return jl(a,o).map(r=>{const c={desde:`${r}-01`,hasta:ql(r)},l=b=>Z(t.transacciones({...c,tipo:b}).reduce((y,f)=>y+Math.abs(f.importeCts)/100,0)),u=b=>Z(b.reduce((y,f)=>y+Dl(f,r),0)),d=u(n),p=l("gasto"),v=u(i),g=l("ingreso");return{mes:r,estimado:d,real:p,ingresosEstimados:v,ingresosReales:g,netoEstimado:Z(v-d),netoReal:Z(g-p)}})}const ca=640,Ce=200,ft={top:14,right:16,bottom:26,left:54};function Rl(t){return bt(t).slice(0,3)}const kl={gasto:t=>({estimado:t.estimado,real:t.real}),ingreso:t=>({estimado:t.ingresosEstimados,real:t.ingresosReales}),neto:t=>({estimado:t.netoEstimado,real:t.netoReal})};function Ll(t,e="gasto"){if(t.length===0)return'<div class="text-sm" style="color:var(--text3)">Sin meses que mostrar en este intervalo.</div>';const a=kl[e],o=t.flatMap(y=>[a(y).estimado,a(y).real]),s=ca-ft.left-ft.right,n=Ce-ft.top-ft.bottom,i=Math.max(1,...o),r=Math.min(0,...o),c=i-r||1,l=y=>ft.left+(t.length===1?s/2:y/(t.length-1)*s),u=y=>ft.top+n-(y-r)/c*n,d=t.map((y,f)=>`${l(f)},${u(a(y).estimado)}`).join(" "),p=t.map((y,f)=>`${l(f)},${u(a(y).real)}`).join(" "),v=r<0?`<line x1="${ft.left}" y1="${u(0).toFixed(1)}" x2="${ca-ft.right}" y2="${u(0).toFixed(1)}" stroke="var(--border)" stroke-width="1" stroke-dasharray="2,3"/>`:"",g=t.map((y,f)=>`<circle cx="${l(f).toFixed(1)}" cy="${u(a(y).real).toFixed(1)}" r="3" fill="var(--accent)"><title>${m(bt(y.mes))}: ${m(_(a(y).real))}</title></circle>`).join(""),b=t.map((y,f)=>`<text x="${l(f).toFixed(1)}" y="${Ce-8}" font-size="9" text-anchor="middle" fill="var(--text3)" font-family="var(--font-mono)">${m(Rl(y.mes))}</text>`).join("");return`
    <svg viewBox="0 0 ${ca} ${Ce}" style="width:100%;height:auto;max-height:220px" role="img" aria-label="Real frente a estimado por mes">
      <line x1="${ft.left}" y1="${ft.top}" x2="${ft.left}" y2="${Ce-ft.bottom}" stroke="var(--border)" stroke-width="1"/>
      <line x1="${ft.left}" y1="${Ce-ft.bottom}" x2="${ca-ft.right}" y2="${Ce-ft.bottom}" stroke="var(--border)" stroke-width="1"/>
      <text x="4" y="${ft.top+8}" font-size="9" fill="var(--text3)" font-family="var(--font-mono)">${m(_(i))}</text>
      ${v}
      <polyline points="${d}" fill="none" stroke="var(--text3)" stroke-width="1.5" stroke-dasharray="4,3"/>
      <polyline points="${p}" fill="none" stroke="var(--accent)" stroke-width="2"/>
      ${g}
      ${b}
    </svg>
    <div class="flex gap-14" style="font-size:11px;color:var(--text2);margin-top:4px">
      <span><span style="display:inline-block;width:10px;height:2px;background:var(--accent);vertical-align:middle;margin-right:4px"></span>Real</span>
      <span><span style="display:inline-block;width:10px;border-top:1.5px dashed var(--text3);vertical-align:middle;margin-right:4px"></span>Estimado</span>
    </div>`}const tn={gasto:"Gasto",ingreso:"Ingreso",ajuste:"Ajuste",transferencia:"Transferencia propia"},Ol=[25,50,100,250,0];function Bl(t){return{cuentaId:"",mes:t,filtroTexto:"",vista:"mensual",periodoDesde:an(t,5),periodoHasta:t,detalleAbierto:new Set,intervaloDesde:He(an(t,5)).desde,intervaloHasta:He(t).hasta,comparativa:"neto",pagina:1,porPagina:50}}function en(t,e,a){const o=t.length;if(a<=0)return{pagina:t,actual:1,paginas:1,total:o,desde:o>0?1:0,hasta:o};const s=Math.max(1,Math.ceil(o/a)),n=Math.min(Math.max(1,e),s),i=(n-1)*a;return{pagina:t.slice(i,i+a),actual:n,paginas:s,total:o,desde:o>0?i+1:0,hasta:Math.min(i+a,o)}}function la(t,e,a){if(t.total===0)return"";const o=(n,i,r,c)=>`<button class="btn-secondary btn-sm" data-acc-pagina="${n}" ${r?"":"disabled"} title="${m(c)}"
             style="padding:2px 9px;font-size:11px${r?"":";opacity:0.4;cursor:default"}">${i}</button>`,s=Ol.map(n=>`<option value="${n}"${n===e?" selected":""}>${n===0?"todos":`${n} por página`}</option>`).join("");return`
    <div class="flex justify-between items-center flex-wrap" style="gap:8px;margin:8px 0">
      <div class="text-sm" style="color:var(--text3)">
        ${t.desde}–${t.hasta} de ${t.total} ${m(a)}${t.paginas>1?` · página ${t.actual} de ${t.paginas}`:""}
      </div>
      <div class="flex gap-6 items-center">
        ${o(1,"«",t.actual>1,"Primera")}
        ${o(t.actual-1,"‹ Anterior",t.actual>1,"Página anterior")}
        ${o(t.actual+1,"Siguiente ›",t.actual<t.paginas,"Página siguiente")}
        ${o(t.paginas,"»",t.actual<t.paginas,"Última")}
        <select class="form-select" data-acc-por-pagina style="font-size:11px;padding:2px 6px;width:auto">${s}</select>
      </div>
    </div>`}function so(t,e,a,o){const s=t===e?"background:var(--accent);color:#04120c;border-color:var(--accent)":"";return`<button class="btn-secondary btn-sm" data-acc-comparativa="${t}" title="${m(o)}" style="${s}">${m(a)}</button>`}function He(t){const[e,a]=t.split("-").map(Number),o=new Date(e,a,0).getDate();return{desde:`${t}-01`,hasta:`${t}-${String(o).padStart(2,"0")}`}}function an(t,e){const[a,o]=t.split("-").map(Number),s=new Date(a,o-1-e,1);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}`}function no(t,e){const[a,o]=t<=e?[t,e]:[e,t];return{desde:He(a).desde,hasta:He(o).hasta}}function Hl(t,e){return t<=e?{desde:t,hasta:e}:{desde:e,hasta:t}}function io(t){const e=new Map;for(const a of t){const o=a.concepto.trim(),s=e.get(o);s?s.push(a):e.set(o,[a])}return[...e.entries()].filter(([,a])=>a.length>1).map(([a,o])=>{const s=new Set(o.map(n=>n.estimacionId??null));return{concepto:a,movimientos:o.slice().sort((n,i)=>n.fecha.localeCompare(i.fecha)),total:o.reduce((n,i)=>n+i.importeCts,0),estimacionComun:s.size===1?s.values().next().value??null:null,tagsComunes:[...new Set(o.flatMap(n=>n.tags))].sort()}}).sort((a,o)=>o.movimientos.length-a.movimientos.length||a.concepto.localeCompare(o.concepto))}function Gl(t,e){if(t.tagsComunes.length===0)return null;const a=new Set(t.movimientos.map(n=>n._id)),o=e.filter(n=>!a.has(n._id)&&n.tipo==="gasto"&&n.tags.some(i=>t.tagsComunes.includes(i))).reduce((n,i)=>n+Math.abs(i.importeCts),0),s=Math.abs(t.total);return{tags:t.tagsComunes,transferidoCts:s,gastadoCts:o,diferenciaCts:o-s}}function Vl(t){if(!t)return'<div class="text-sm" style="color:var(--text3)">Añade etiquetas para comparar lo traspasado con el gasto real que cubre.</div>';const e=t.diferenciaCts===0?"var(--text2)":t.diferenciaCts>0?"var(--red)":"var(--accent)",a=t.diferenciaCts>0?"+":"";return`
    <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:12px">
      <span>Traspasado: <strong style="font-family:var(--font-mono)">${m(_(nt(t.transferidoCts)))}</strong></span>
      <span>Gastado en esas etiquetas: <strong style="font-family:var(--font-mono)">${m(_(nt(t.gastadoCts)))}</strong></span>
      <span style="color:${e}">Diferencia: <strong style="font-family:var(--font-mono)">${a}${m(_(nt(t.diferenciaCts)))}</strong></span>
    </div>`}function Ul(t,e){const{ledger:a}=t,o=(t.hoy??ot)(),s=t.accounts().filter($=>$.activo),n=e.vista==="agrupado",i=e.vista==="intervalo",{desde:r,hasta:c}=n?no(e.periodoDesde,e.periodoHasta):i?Hl(e.intervaloDesde,e.intervaloHasta):He(e.mes),l={cuentaId:e.cuentaId||void 0,desde:r,hasta:c,texto:e.filtroTexto||void 0},u=a.transacciones(l),d=t.estimaciones().filter($=>$.tipo!=="transferencia"),p=[...d.map($=>({_id:$._id,etiqueta:`${m($.concepto)} (${m(_($.cuantia))})`})),...t.loans().filter($=>$.activo).map($=>({_id:$._id,etiqueta:`Préstamo: ${m($.nombre)}`})),...t.nominas().filter($=>$.activo).map($=>({_id:$._id,etiqueta:`Nómina: ${m($.nombre)}`}))],v=u.filter($=>$.tipo!=="transferencia"&&$.importeCts<0).reduce(($,j)=>$+j.importeCts,0),g=u.filter($=>$.tipo!=="transferencia"&&$.importeCts>0).reduce(($,j)=>$+j.importeCts,0),b=e.cuentaId?a.saldoCuenta(e.cuentaId,c):a.saldoTotal(c),y=e.cuentaId?a.puntosControl(e.cuentaId):a.puntosControl(),f=s.map($=>`<option value="${m($._id)}"${$._id===e.cuentaId?" selected":""}>${m($.nombre)}</option>`).join(""),h=$=>'<option value="">— sin asignar —</option>'+p.map(j=>`<option value="${m(j._id)}"${j._id===$?" selected":""}>${j.etiqueta}</option>`).join(""),C=$=>Object.keys(tn).map(j=>`<option value="${j}"${j===$?" selected":""}>${tn[j]}</option>`).join(""),S=en(u,e.pagina,e.porPagina),x=new Map(t.accounts().map($=>[$._id,$.nombre])),E=S.pagina.map($=>`
      <tr data-tx="${m($._id)}" style="border-bottom:1px solid var(--border)${$.tipo==="transferencia"?";opacity:0.7":""}">
        <td style="padding:7px 8px;font-family:var(--font-mono);font-size:12px;color:var(--text2);white-space:nowrap">${m($.fecha)}</td>
        <td style="padding:7px 8px;font-size:13px">${m($.concepto)}</td>
        <td style="padding:7px 8px">${cs($.tags)}</td>
        <td style="padding:7px 8px;font-size:12px;color:var(--text2)">${m(x.get($.cuentaId)??$.cuentaId)}</td>
        <td style="padding:7px 8px">
          <select class="form-input" data-tx-tipo="${m($._id)}" style="font-size:11px;padding:3px 6px" title="Una transferencia entre tus cuentas no cuenta como gasto ni ingreso">${C($.tipo)}</select>
        </td>
        <td style="padding:7px 8px">
          <select class="form-input" data-tx-estimacion="${m($._id)}" style="font-size:11px;padding:3px 6px;max-width:190px">${h($.estimacionId)}</select>
        </td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:13px;white-space:nowrap">${Yt(nt($.importeCts))}</td>
        <td style="padding:7px 8px;text-align:right;white-space:nowrap">
          ${$.importeCts<0&&$.tipo!=="transferencia"?`<button type="button" class="btn-secondary tx-imprevisto${$.imprevisto?" activo":""}" data-tx-imprevisto="${m($._id)}" aria-pressed="${$.imprevisto?"true":"false"}"
                  title="${$.imprevisto?$.estimacionId?"Marcado como imprevisto, pero cuenta a través de su estimación":"Marcado como imprevisto. Pulsa para quitar la marca":"Marcar como imprevisto"}">⚡${$.imprevisto?" Imprevisto":""}</button>`:""}
          <button class="btn-secondary" data-tx-editar="${m($._id)}" style="padding:3px 7px;font-size:11px">Editar</button>
          <button class="btn-secondary" data-tx-borrar="${m($._id)}" style="padding:3px 7px;font-size:11px;color:var(--red)">×</button>
        </td>
      </tr>`).join(""),M=i?Nl(a,d,r,c):[],I=n?a.transacciones({desde:r,hasta:c}):[],A=n?io(u):[],q=en(A,e.pagina,e.porPagina),P=q.pagina.map($=>{const j=e.detalleAbierto.has($.concepto),F=j?`<tr style="background:var(--bg2);border-bottom:1px solid var(--border)">
             <td colspan="5" style="padding:9px 8px 9px 26px">
               <div class="text-sm mb-6" style="color:var(--text2)">
                 Etiquetas del grupo — para conciliar un traspaso con el gasto real que cubre (p. ej. «gasolina, super, personal»)
               </div>
               <div class="flex gap-8 items-center flex-wrap mb-8">
                 ${cs($.tagsComunes)}
                 <input class="form-input" type="text" data-grp-tags="${m($.concepto)}" list="acc-tags-list" placeholder="añadir etiquetas…" style="flex:1;min-width:160px;font-size:12px;padding:3px 6px"/>
                 <button class="btn-secondary btn-sm" data-grp-tags-asignar="${m($.concepto)}">Asignar</button>
               </div>
               ${Vl(Gl($,I))}
             </td>
           </tr>`:"",D=j?$.movimientos.map(T=>{var k;return`
            <tr style="border-bottom:1px solid var(--border);background:var(--bg2)">
              <td style="padding:5px 8px 5px 26px;font-size:12px;color:var(--text2)">
                <span style="font-family:var(--font-mono)">${m(T.fecha)}</span> · ${m(((k=t.accounts().find(R=>R._id===T.cuentaId))==null?void 0:k.nombre)??T.cuentaId)}
              </td>
              <td></td>
              <td style="padding:5px 8px">
                <select class="form-input" data-tx-estimacion="${m(T._id)}" style="font-size:11px;padding:2px 5px;max-width:190px">${h(T.estimacionId)}</select>
              </td>
              <td style="padding:5px 8px;text-align:right;font-family:var(--font-mono);font-size:12px;white-space:nowrap">${Yt(nt(T.importeCts))}</td>
              <td></td>
            </tr>`}).join(""):"";return`
      <tr data-grp="${m($.concepto)}" style="border-bottom:1px solid var(--border)">
        <td style="padding:7px 8px">
          <button class="btn-secondary" data-grp-detalle="${m($.concepto)}" style="padding:2px 7px;font-size:11px;margin-right:6px">${j?"▾":"▸"}</button>
          <span style="font-size:13px">${m($.concepto)}</span>
        </td>
        <td style="padding:7px 8px;font-size:12px;color:var(--text2);white-space:nowrap">${$.movimientos.length} movimientos</td>
        <td style="padding:7px 8px">
          <select class="form-input" data-grp-estimacion="${m($.concepto)}" style="font-size:11px;padding:3px 6px;max-width:190px" title="Asigna la estimación a los ${$.movimientos.length} movimientos del grupo de golpe">${h($.estimacionComun)}</select>
        </td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:13px;white-space:nowrap">${Yt(nt($.total))}</td>
        <td></td>
      </tr>${F}${D}`}).join(""),w=y.slice().reverse().slice(0,8).map($=>{var j;return`
      <div style="display:flex;align-items:center;gap:10px;padding:5px 0;border-bottom:1px solid var(--border);font-size:12px">
        <span style="font-family:var(--font-mono);color:var(--text2)">${m($.fecha)}</span>
        <span style="color:var(--text3)">${m(((j=t.accounts().find(F=>F._id===$.cuentaId))==null?void 0:j.nombre)??$.cuentaId)}</span>
        <span style="margin-left:auto;font-family:var(--font-mono)">${m(_(nt($.saldoCts)))}</span>
        ${$.nota?`<span style="color:var(--text3)">${m($.nota)}</span>`:""}
        <button class="btn-secondary" data-pc-borrar="${m($._id)}" style="padding:2px 6px;font-size:11px;color:var(--red)">×</button>
      </div>`}).join("");return`
    <div class="grid-2 mb-14" style="align-items:start">
      <div class="card">
        <div class="flex justify-between items-center flex-wrap" style="gap:8px;margin-bottom:10px">
          <div class="card-title" style="margin:0">Movimientos reales</div>
          <div class="flex gap-6">
            <button class="btn-secondary btn-sm" data-acc-vista="mensual" style="${e.vista==="mensual"?"background:var(--accent);color:#04120c;border-color:var(--accent)":""}">Mes</button>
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
                   <input class="form-input" type="month" id="acc-periodo-desde" value="${m(e.periodoDesde)}" style="width:140px"/>
                 </div>
                 <div class="form-group" style="margin:0">
                   <label class="form-label">Hasta</label>
                   <input class="form-input" type="month" id="acc-periodo-hasta" value="${m(e.periodoHasta)}" style="width:140px"/>
                 </div>`:i?`<div class="form-group" style="margin:0">
                     <label class="form-label">Desde</label>
                     <input class="form-input" type="date" id="acc-intervalo-desde" value="${m(e.intervaloDesde)}" style="width:150px"/>
                   </div>
                   <div class="form-group" style="margin:0">
                     <label class="form-label">Hasta</label>
                     <input class="form-input" type="date" id="acc-intervalo-hasta" value="${m(e.intervaloHasta)}" style="width:150px"/>
                   </div>`:`<div class="form-group" style="margin:0">
                     <label class="form-label">Mes</label>
                     <input class="form-input" type="month" id="acc-mes" value="${m(e.mes)}" style="width:140px"/>
                   </div>`}
          <div class="form-group" style="margin:0;flex:1;min-width:120px">
            <label class="form-label">Buscar</label>
            <input class="form-input" type="text" id="acc-buscar" value="${m(e.filtroTexto)}" placeholder="concepto…"/>
          </div>
        </div>

        <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:12px;font-size:12px">
          <span>Gastos: ${Yt(nt(v))}</span>
          <span>Ingresos: ${Yt(nt(g))}</span>
          <span>Neto: ${Yt(nt(g+v))}</span>
          <span style="margin-left:auto">Saldo a ${m(c)}: <strong>${m(_(b))}</strong></span>
        </div>

        ${n?`<div class="text-sm mb-8" style="color:var(--text3)">Conceptos idénticos repetidos entre ${m(e.periodoDesde)} y ${m(e.periodoHasta)}. Cambia la estimación de la fila para asignarla a todos los movimientos del grupo a la vez.</div>
               ${la(q,e.porPagina,"conceptos")}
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
                     ${P||'<tr><td colspan="5" style="padding:18px;text-align:center;color:var(--text2);font-size:13px">Ningún concepto se repite en este periodo.</td></tr>'}
                   </tbody>
                 </table>
               </div>
               ${la(q,e.porPagina,"conceptos")}`:`${la(S,e.porPagina,"movimientos")}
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
               ${la(S,e.porPagina,"movimientos")}
               ${i?`<div class="divider"></div>
                      <div class="flex justify-between items-center flex-wrap mb-8" style="gap:8px">
                        <div class="card-title" style="margin:0">Real frente a estimado — ${m(r)} → ${m(c)}</div>
                        <div class="flex gap-6">
                          ${so("neto",e.comparativa,"Neto","Ingresos menos gastos: no se descuadra por un traspaso entre tus cuentas")}
                          ${so("gasto",e.comparativa,"Gasto","Solo el gasto")}
                          ${so("ingreso",e.comparativa,"Ingresos","Solo lo que entra")}
                        </div>
                      </div>
                      ${Ll(M,e.comparativa)}`:""}`}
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
            <datalist id="acc-tags-list">${t.tagsConocidas().map($=>`<option value="${m($)}"></option>`).join("")}</datalist>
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
    </div>`}function Yl(t,e,a,o){const{ledger:s}=e,n=()=>{a.pagina=1,o()};et(t,"#acc-cuenta",r=>{a.cuentaId=r.value,n()}),et(t,"#acc-mes",r=>{a.mes=r.value||a.mes,n()}),B(t,"[data-acc-vista]",r=>{a.vista=r.getAttribute("data-acc-vista")||"mensual",n()}),et(t,"#acc-periodo-desde",r=>{a.periodoDesde=r.value||a.periodoDesde,n()}),et(t,"#acc-periodo-hasta",r=>{a.periodoHasta=r.value||a.periodoHasta,n()}),B(t,"[data-acc-pagina]",r=>{var c;r.disabled||(a.pagina=Number(r.getAttribute("data-acc-pagina"))||1,o(),(c=t.querySelector("[data-acc-tabla]"))==null||c.scrollIntoView({block:"start"}))}),et(t,"[data-acc-por-pagina]",r=>{const c=Number(r.value);a.porPagina=Number.isFinite(c)&&c>=0?c:50,a.pagina=1,o()}),B(t,"[data-acc-comparativa]",r=>{a.comparativa=r.getAttribute("data-acc-comparativa")||"neto",o()}),et(t,"#acc-intervalo-desde",r=>{a.intervaloDesde=r.value||a.intervaloDesde,n()}),et(t,"#acc-intervalo-hasta",r=>{a.intervaloHasta=r.value||a.intervaloHasta,n()}),B(t,"[data-grp-detalle]",r=>{const c=r.getAttribute("data-grp-detalle");a.detalleAbierto.has(c)?a.detalleAbierto.delete(c):a.detalleAbierto.add(c),o()}),et(t,"[data-grp-estimacion]",r=>{const c=r.getAttribute("data-grp-estimacion"),l=r.value||null,{desde:u,hasta:d}=no(a.periodoDesde,a.periodoHasta),p=s.transacciones({cuentaId:a.cuentaId||void 0,desde:u,hasta:d,texto:a.filtroTexto||void 0}),v=io(p).find(g=>g.concepto===c);if(v){for(const g of v.movimientos)s.asignarEstimacion(g._id,l);U(`Estimación asignada a ${v.movimientos.length} movimientos`),e.onDatosCambiados(),o()}}),B(t,"[data-grp-tags-asignar]",r=>{var b;const c=r.getAttribute("data-grp-tags-asignar"),l=((b=r.closest("tr"))==null?void 0:b.querySelector("[data-grp-tags]"))??null,u=((l==null?void 0:l.value)??"").split(",").map(y=>y.trim().toLowerCase()).filter(Boolean);if(u.length===0)return U("Escribe al menos una etiqueta","err");const{desde:d,hasta:p}=no(a.periodoDesde,a.periodoHasta),v=s.transacciones({cuentaId:a.cuentaId||void 0,desde:d,hasta:p,texto:a.filtroTexto||void 0}),g=io(v).find(y=>y.concepto===c);if(g){for(const y of g.movimientos)s.actualizar(y._id,{tags:[...new Set([...y.tags,...u])]});U(`Etiquetas añadidas a ${g.movimientos.length} movimientos`),e.onDatosCambiados(),o()}});const i=t.querySelector("#acc-buscar");i==null||i.addEventListener("input",()=>{a.filtroTexto=i.value,clearTimeout(i._t),i._t=window.setTimeout(()=>{n();const r=document.getElementById("acc-buscar");r&&(r.focus(),r.setSelectionRange(r.value.length,r.value.length))},200)}),B(t,"#nt-guardar",()=>{var u;const r=Et(t,"#nt-concepto").trim(),c=ls(t,"#nt-importe");if(!r)return U("Indica un concepto","err");if(!(c>0))return U("Indica un importe mayor que cero","err");const l=Et(t,"#nt-tags").split(",").map(d=>d.trim().toLowerCase()).filter(Boolean);s.registrar({fecha:Et(t,"#nt-fecha")||(e.hoy??ot)(),cuentaId:Et(t,"#nt-cuenta"),importe:c,concepto:r,tags:l,tipo:Et(t,"#nt-tipo"),estimacionId:Et(t,"#nt-estimacion")||null,imprevisto:((u=t.querySelector("#nt-imprevisto"))==null?void 0:u.checked)||void 0}),U("Movimiento registrado"),e.onDatosCambiados(),o()}),B(t,"[data-tx-borrar]",r=>{const c=r.dataset.txBorrar;$t("¿Eliminar este movimiento?")&&(s.eliminar(c),U("Movimiento eliminado"),e.onDatosCambiados(),o())}),B(t,"[data-tx-editar]",r=>{const c=r.dataset.txEditar,l=s.transacciones().find(p=>p._id===c);if(!l)return;const u=window.prompt(`Importe de "${l.concepto}" (€)`,String(Math.abs(nt(l.importeCts))));if(u===null)return;const d=parseFloat(u.replace(",","."));if(!Number.isFinite(d)||d<=0)return U("Importe no válido","err");s.actualizar(c,{importe:d}),U("Movimiento actualizado"),e.onDatosCambiados(),o()}),B(t,"[data-tx-imprevisto]",r=>{const c=r.getAttribute("data-tx-imprevisto"),l=s.transacciones().find(d=>d._id===c);if(!l)return;const u=!l.imprevisto;s.actualizar(c,{imprevisto:u||void 0}),U(u?l.estimacionId?"Marcado como imprevisto. Ojo: está asignado a una estimación y cuenta a través de ella":"Marcado como imprevisto":"Ya no es un imprevisto"),e.onDatosCambiados(),o()}),et(t,"[data-tx-estimacion]",r=>{const c=r.getAttribute("data-tx-estimacion");s.asignarEstimacion(c,r.value||null),U("Asignación actualizada"),e.onDatosCambiados()}),et(t,"[data-tx-tipo]",r=>{const c=r.getAttribute("data-tx-tipo");s.actualizar(c,{tipo:r.value}),U("Tipo actualizado"),e.onDatosCambiados(),o()}),B(t,"#pc-guardar",()=>{if(Et(t,"#pc-saldo").trim()==="")return U("Indica el saldo","err");const c=ls(t,"#pc-saldo");s.registrarPuntoControl(Et(t,"#pc-cuenta"),Et(t,"#pc-fecha")||(e.hoy??ot)(),c,Et(t,"#pc-nota").trim()||void 0),U("Saldo real registrado"),e.onDatosCambiados(),o()}),B(t,"[data-pc-borrar]",r=>{$t("¿Eliminar este punto de control?")&&(s.eliminarPuntoControl(r.dataset.pcBorrar),U("Punto de control eliminado"),e.onDatosCambiados(),o())})}function ro(t,e,a={}){const{umbralPrecision:o=90,variacionMinimaPct:s=5}=a;if(t.precision===null||t.factorReciente===null||t.meses.length===0||t.precision>=o)return null;const n=Z(e*t.factorReciente),i=Z(n-e),r=e!==0?i/Math.abs(e)*100:n!==0?100:0;if(Math.abs(r)<s)return null;const c=t.meses.slice(-3).length;return{estimacionId:t.estimacionId,concepto:t.concepto,cuantiaActual:Z(e),cuantiaSugerida:n,diferencia:i,variacionPct:r,precision:t.precision,mesesConsiderados:c,motivo:i>0?`El gasto real de los últimos ${c} meses supera lo previsto en un ${Math.round((t.factorReciente-1)*100)} %`:`El gasto real de los últimos ${c} meses se queda un ${Math.round((1-t.factorReciente)*100)} % por debajo de lo previsto`}}function Wl(t){function e(){return`exp_${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`}function a(n,i,r={}){const c=r.hoy??ot(),l=t.get("expenses"),u=l.find(g=>g._id===n);if(!u)throw new Error(`La estimación ${n} no existe`);const d={...u,fechaFin:c},p={...u,_id:e(),cuantia:Z(i),fechaInicio:c,fechaFin:u.fechaFin??null,ajustadaDesdeId:u._id,ajustadaEn:c},v=l.map(g=>g._id===n?d:g);return v.push(p),t.set("expenses",v),{estimacionCerrada:d,estimacionNueva:p}}function o(n,i={}){const r=[],c=[];for(const l of n)try{r.push(a(l.estimacionId,l.cuantiaSugerida,i))}catch(u){c.push({estimacionId:l.estimacionId,error:u.message})}return{aplicadas:r,errores:c}}function s(n){const i=t.get("expenses"),r=new Map(i.map(b=>[b._id,b])),c=r.get(n);if(!c)return[];const l=[];let u=c;const d=new Set;for(;u!=null&&u.ajustadaDesdeId&&!d.has(u._id);){d.add(u._id);const b=r.get(u.ajustadaDesdeId);if(!b)break;l.unshift(b),u=b}const p=[];let v=c;const g=new Set([c._id]);for(;;){const b=i.find(y=>y.ajustadaDesdeId===v._id&&!g.has(y._id));if(!b)break;g.add(b._id),p.push(b),v=b}return[...l,c,...p]}return{aplicar:a,aplicarTodas:o,cadena:s}}function on(t){var s;const e=t.estimaciones(),a=((s=t.rango)==null?void 0:s.call(t))??null,o=new Map(e.map(n=>[n._id,n]));return t.precision.analizarTodas(e,a?{desde:a.desde,hasta:a.hasta}:{}).map(n=>{const i=o.get(n.estimacionId);return{analisis:n,estimacion:i,sugerencia:ro(n,i.cuantia)}}).filter(n=>!!n.estimacion)}function Kl(t){var a;const e=((a=t.rango)==null?void 0:a.call(t))??null;return e?m(`Limitado al periodo de la cabecera (${e.desde} → ${e.hasta}): se comparan los meses ya cerrados que caen dentro, recortados al intervalo. El mes en curso nunca entra.`):"Se comparan solo los meses ya cerrados que tengan movimientos reales."}function Jl(t){var r;const e=on(t),a=e.filter(c=>c.analisis.precision!==null),o=e.filter(c=>c.sugerencia!==null),s=t.precision.analizarPorTag(e.map(c=>c.analisis));if(a.length===0)return`
      <div class="card mb-14">
        <div class="card-title">Precisión de las estimaciones</div>
        <div class="text-sm" style="color:var(--text2);line-height:1.6">
          Todavía no hay datos reales que comparar${(r=t.rango)!=null&&r.call(t)?" en el periodo de la cabecera":""}. Registra movimientos
          y asígnalos a una estimación (o etiquétalos igual) y aquí verás qué acierto tiene cada
          previsión, con la opción de ajustarla.
        </div>
      </div>`;const n=s.map(c=>`
      <tr style="border-bottom:1px solid var(--border)">
        <td style="padding:7px 8px"><span class="tag">${m(c.tag)}</span></td>
        <td style="padding:7px 8px;text-align:right;font-size:12px;color:var(--text2)">${c.estimaciones}</td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${m(_(c.estimadoTotal))}</td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${m(_(c.realTotal))}</td>
        <td style="padding:7px 8px;text-align:right;font-family:var(--font-mono);font-size:12px">${Yt(c.desviacionTotal)}</td>
        <td style="padding:7px 8px;text-align:right">${Fi(c.precision)}</td>
      </tr>`).join(""),i=(c,l="left")=>`<th style="padding:7px 8px;text-align:${l};font-size:10px;text-transform:uppercase;color:var(--text3);font-family:var(--font-mono)">${c}</th>`;return`
    <div class="card mb-14">
      <div class="flex justify-between items-center mb-12" style="flex-wrap:wrap;gap:8px">
        <span class="card-title" style="margin:0">Ajuste de las estimaciones</span>
        ${o.length>0?`<button class="btn-primary" id="ajustar-todas" style="padding:6px 12px;font-size:12px">Ajustar automáticamente todas (${o.length})</button>`:""}
      </div>
      <div class="text-sm" style="color:var(--text2);line-height:1.6">
        ${Kl(t)}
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
    </div>`}function Ql(t,e,a){B(t,"#ajustar-todas",()=>{const o=on(e).map(r=>r.sugerencia).filter(r=>r!==null);if(o.length===0)return;const s=o.map(r=>`• ${r.concepto}: ${_(r.cuantiaActual)} → ${_(r.cuantiaSugerida)}`).join(`
`);if(!$t(`Se van a ajustar ${o.length} estimaciones:

${s}

¿Continuar?`))return;const{aplicadas:n,errores:i}=e.adjuster.aplicarTodas(o,{hoy:e.hoy()});U(i.length>0?`${n.length} ajustadas, ${i.length} con error`:`${n.length} estimaciones ajustadas`,i.length>0?"warn":"ok"),e.onDatosCambiados(),a()})}const Xl=[";",",","	","|"],Zl={fecha:["fecha","f. valor","fecha valor","fecha operacion","date","f.operacion","f. operacion"],concepto:["concepto","descripcion","detalle","movimiento","referencia","description","observaciones"],importe:["importe","cantidad","amount","euros","import"],debe:["debe","cargo","salida","pago","debito"],haber:["haber","abono","entrada","ingreso","credito"]};function da(t){return t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim()}function ua(t,e){const a=[];let o="",s=!1;for(let n=0;n<t.length;n++){const i=t[n];s?i==='"'?t[n+1]==='"'?(o+='"',n++):s=!1:o+=i:i==='"'?s=!0:i===e?(a.push(o.trim()),o=""):o+=i}return a.push(o.trim()),a}function td(t){let e=";",a=-1;for(const o of Xl){const s=t.slice(0,20).map(c=>ua(c,o).length),n=Math.max(...s);if(n<2)continue;const r=s.filter(c=>c===n).length*10+n;r>a&&(a=r,e=o)}return e}function Ge(t){let e=(t??"").trim();if(!e)return null;let a=!1;if(/^\(.*\)$/.test(e)&&(a=!0,e=e.slice(1,-1).trim()),e.endsWith("-")&&(a=!0,e=e.slice(0,-1).trim()),e.startsWith("-")&&(a=!0,e=e.slice(1).trim()),e.startsWith("+")&&(e=e.slice(1).trim()),e=e.replace(/[€$£\s  ]/g,""),!e)return null;const o=e.lastIndexOf(","),s=e.lastIndexOf(".");let n="";o>=0&&s>=0?n=o>s?",":".":o>=0?n=/,\d{3}$/.test(e)&&e.replace(/,/g,"").length>3?"":",":s>=0&&(n=/\.\d{3}$/.test(e)&&e.replace(/\./g,"").length>3?"":".");let i,r="0";if(n){const u=n===","?o:s;i=e.slice(0,u).replace(/[.,]/g,""),r=e.slice(u+1).replace(/[.,]/g,"")}else i=e.replace(/[.,]/g,"");if(!/^\d*$/.test(i)||!/^\d*$/.test(r)||i===""&&r==="")return null;const c=(r+"00").slice(0,2),l=Number(i||"0")*100+Number(c);return Number.isFinite(l)?a?-l:l:null}function co(t){const e=(t??"").trim();if(!e)return null;let a=e.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);if(a)return sn(Number(a[1]),Number(a[2]),Number(a[3]));if(a=e.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/),a){let o=Number(a[3]);return o<100&&(o+=o<70?2e3:1900),sn(o,Number(a[2]),Number(a[1]))}return null}function sn(t,e,a){if(e<1||e>12||a<1||a>31)return null;const o=new Date(t,e-1,a);return o.getFullYear()!==t||o.getMonth()!==e-1||o.getDate()!==a?null:`${t}-${String(e).padStart(2,"0")}-${String(a).padStart(2,"0")}`}function nn(t){const e=t.filter(a=>a.trim());return e.length===0?0:e.filter(a=>co(a)!==null).length/e.length}function rn(t){const e=t.filter(a=>a.trim());return e.length===0?0:e.filter(a=>Ge(a)!==null).length/e.length}function ed(t,e){const a={fecha:-1,concepto:-1,importe:-1,debe:-1,haber:-1},o=new Set,s=n=>e.map(i=>i[n]??"");for(const n of["fecha","importe","debe","haber","concepto"])for(let i=0;i<t.length;i++){if(o.has(i))continue;const r=da(t[i]);if(r&&Zl[n].some(c=>r===c||r.startsWith(c)||r.includes(c))){if(n==="importe"&&da(t[i]).includes("saldo"))continue;a[n]=i,o.add(i);break}}if(a.fecha<0){let n=-1,i=.6;for(let r=0;r<t.length;r++){if(o.has(r))continue;const c=nn(s(r));c>i&&(i=c,n=r)}n>=0&&(a.fecha=n,o.add(n))}if(a.importe<0&&a.debe<0&&a.haber<0){let n=-1,i=.6;for(let r=0;r<t.length;r++){if(o.has(r)||da(t[r]).includes("saldo"))continue;const c=rn(s(r));c>i&&(i=c,n=r)}n>=0&&(a.importe=n,o.add(n))}if(a.concepto<0){let n=-1,i=0;for(let r=0;r<t.length;r++){if(o.has(r))continue;const c=s(r);if(rn(c)>.5||nn(c)>.5)continue;const l=c.reduce((u,d)=>u+d.length,0)/Math.max(1,c.length);l>i&&(i=l,n=r)}n>=0&&(a.concepto=n)}return a}function ad(t){const e=t.replace(/^﻿/,"").split(/\r\n|\n|\r/).filter(u=>u.trim()!=="");if(e.length===0)return{separador:";",cabeceras:[],filas:[],lineaCabecera:0,mapeo:{fecha:-1,concepto:-1,importe:-1,debe:-1,haber:-1}};const a=td(e),o=e.map(u=>ua(u,a).length),s=Math.max(...o);let n=o.findIndex(u=>u===s);n<0&&(n=0);const i=ua(e[n],a);let r=e.slice(n+1).map(u=>ua(u,a));const c=co(i[0]??"")!==null||i.some(u=>Ge(u)!==null&&/\d/.test(u));c&&(r=[i,...r]);const l=ed(c?i.map(()=>""):i,r.slice(0,40));return{separador:a,cabeceras:c?i.map((u,d)=>`Columna ${d+1}`):i,filas:r,lineaCabecera:n+1,mapeo:l}}function cn(t,e,a){return`${t}|${e}|${da(a).replace(/\s+/g," ")}`}function od(t,e,a=[]){const o=new Map;for(const n of a){const i=cn(n.fecha,n.importeCts,n.concepto);o.set(i,(o.get(i)??0)+1)}const s=new Map;return t.filas.map((n,i)=>{const r=[],c=e.fecha>=0?co(n[e.fecha]??""):null;e.fecha<0?r.push("sin columna de fecha"):c||r.push(`fecha ilegible: «${n[e.fecha]??""}»`);let l=null;if(e.importe>=0)l=Ge(n[e.importe]??""),l===null&&r.push(`importe ilegible: «${n[e.importe]??""}»`);else if(e.debe>=0||e.haber>=0){const p=e.debe>=0?Ge(n[e.debe]??""):null,v=e.haber>=0?Ge(n[e.haber]??""):null;p===null&&v===null?r.push("sin importe en Debe ni en Haber"):p!==null&&p!==0?l=-Math.abs(p):v!==null&&v!==0?l=Math.abs(v):l=0}else r.push("sin columna de importe");l===0&&r.push("importe cero");const u=(e.concepto>=0?n[e.concepto]??"":"").trim()||"Movimiento importado";let d=!1;if(c&&l!==null){const p=cn(c,l,u),v=(s.get(p)??0)+1;s.set(p,v),d=v<=(o.get(p)??0)}return{linea:t.lineaCabecera+1+i,fecha:c,concepto:u,importeCts:l,errores:r,duplicada:d}})}function sd(t,e){const a=t.filter(s=>s.errores.length===0&&(e||!s.duplicada)),o=a.map(s=>s.fecha).filter(s=>!!s).sort();return{total:t.length,importables:a.length,conError:t.filter(s=>s.errores.length>0).length,duplicadas:t.filter(s=>s.duplicada).length,sumaCts:a.reduce((s,n)=>s+(n.importeCts??0),0),desde:o[0]??null,hasta:o[o.length-1]??null}}function pa(){return{abierto:!1,nombreFichero:"",analisis:null,mapeo:null,filas:[],cuentaId:"",incluirDuplicadas:!1,error:""}}const nd=[{clave:"fecha",etiqueta:"Fecha"},{clave:"concepto",etiqueta:"Concepto"},{clave:"importe",etiqueta:"Importe (con signo)"},{clave:"debe",etiqueta:"Debe (salidas)"},{clave:"haber",etiqueta:"Haber (entradas)"}];function lo(t,e){if(!e.analisis||!e.mapeo){e.filas=[];return}const a=t.ledger.transacciones(e.cuentaId?{cuentaId:e.cuentaId}:{}).map(o=>({fecha:o.fecha,importeCts:o.importeCts,concepto:o.concepto}));e.filas=od(e.analisis,e.mapeo,a)}function id(t,e){const a=t.accounts().filter(s=>s.activo);if(!e.abierto)return`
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
      </div>`;const o=a.map(s=>`<option value="${m(s._id)}"${s._id===e.cuentaId?" selected":""}>${m(s.nombre)}</option>`).join("");return`
    <div class="card">
      <div class="flex justify-between items-center mb-12" style="gap:10px;flex-wrap:wrap">
        <div class="card-title" style="margin:0">Importar extracto</div>
        <button class="btn-secondary btn-sm" data-imp-cerrar>Cancelar</button>
      </div>

      ${e.error?`<div class="alert-card alert-danger mb-12"><div class="alert-body">${m(e.error)}</div></div>`:""}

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

      ${e.analisis&&e.mapeo?cd(e,e.analisis,e.mapeo):rd()}
    </div>`}function rd(){return`
    <div class="text-sm" style="color:var(--text3);line-height:1.7">
      Se reconocen los formatos habituales de los bancos españoles: separador <code>;</code>,
      importes como <code>1.234,56</code>, fechas <code>dd/mm/aaaa</code> y columnas
      <em>Debe</em>/<em>Haber</em> separadas. Si algo se detecta mal, se puede corregir a mano
      antes de importar.
    </div>`}function cd(t,e,a){const o=sd(t.filas,t.incluirDuplicadas),s=r=>`<option value="-1"${r<0?" selected":""}>— ninguna —</option>`+e.cabeceras.map((c,l)=>`<option value="${l}"${l===r?" selected":""}>${m(c||`Columna ${l+1}`)}</option>`).join(""),n=t.filas.filter(r=>r.errores.length>0),i=t.filas.slice(0,12);return`
    <div class="divider"></div>

    <div class="text-sm mb-12" style="color:var(--text2)">
      <strong>${m(t.nombreFichero)}</strong> · ${e.filas.length} línea${e.filas.length!==1?"s":""}
      · separador <code>${m(e.separador==="	"?"tabulador":e.separador)}</code>
    </div>

    <div class="card-title mb-8">Qué es cada columna</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:14px">
      ${nd.map(r=>`<div class="form-group">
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
        <div class="stat-value" style="font-size:1.15rem">${Yt(nt(o.sumaCts))}</div>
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
             <input type="checkbox" id="imp-duplicadas"${t.incluirDuplicadas?" checked":""} />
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
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${r.importeCts===null?"—":m(_(nt(r.importeCts)))}</td>
                <td style="font-size:11px;color:${u}">${m(l)}</td>
              </tr>`}).join("")}
        </tbody>
      </table>
    </div>
    ${t.filas.length>i.length?`<div class="text-sm mb-12" style="color:var(--text3)">…y ${t.filas.length-i.length} más.</div>`:""}

    <div class="flex gap-8" style="justify-content:flex-end;flex-wrap:wrap">
      <button class="btn-secondary" data-imp-cerrar>Cancelar</button>
      <button class="btn-primary" data-imp-confirmar${o.importables===0||!t.cuentaId?" disabled":""}>
        Importar ${o.importables} movimiento${o.importables!==1?"s":""}
      </button>
    </div>
    ${t.cuentaId?"":'<div class="text-sm mt-8" style="color:var(--yellow);text-align:right">Elige antes la cuenta de destino.</div>'}`}function ld(t,e,a,o){B(t,"[data-imp-sincronizar]",()=>{const n=e.ledger.sincronizarHistoricoImportado();if(n.length===0)return U("Nada que sincronizar: no hay movimientos importados todavía");const i=u=>{var d;return((d=e.accounts().find(p=>p._id===u))==null?void 0:d.nombre)??u},r=n.reduce((u,d)=>u+d.eliminados,0),c=n.reduce((u,d)=>u+d.semanales,0),l=n.map(u=>`${i(u.cuentaId)} (${u.semanales})`).join(", ");U(`Histórico al día: ${c} punto${c!==1?"s":""} semanal${c!==1?"es":""} · ${l}`+(r>0?` · ${r} manual${r!==1?"es":""} sustituido${r!==1?"s":""}`:"")),e.onDatosCambiados(),o()}),B(t,"[data-imp-abrir]",()=>{const n=e.accounts().filter(i=>i.activo);Object.assign(a,pa(),{abierto:!0,cuentaId:n.length===1?n[0]._id:""}),o()}),B(t,"[data-imp-cerrar]",()=>{Object.assign(a,pa()),o()}),et(t,"#imp-cuenta",n=>{a.cuentaId=n.value,lo(e,a),o()}),et(t,"#imp-duplicadas",n=>{a.incluirDuplicadas=n.checked,o()}),et(t,"[data-imp-col]",n=>{const i=n,r=i.dataset.impCol;a.mapeo&&(a.mapeo[r]=Number(i.value),lo(e,a),o())});const s=t.querySelector("#imp-fichero");s==null||s.addEventListener("change",()=>{var i;const n=(i=s.files)==null?void 0:i[0];n&&dd(n).then(r=>{const c=ad(r);a.nombreFichero=n.name,a.error=c.filas.length===0?"El fichero no tiene ninguna línea de datos reconocible.":"",a.analisis=c,a.mapeo={...c.mapeo},lo(e,a),o()}).catch(r=>{a.error=`No se ha podido leer el fichero: ${r.message}`,o()})}),B(t,"[data-imp-confirmar]",()=>{if(!a.cuentaId)return;const n=a.filas.filter(l=>l.errores.length===0&&(a.incluirDuplicadas||!l.duplicada));if(n.length===0)return;for(const l of n)e.ledger.registrar({fecha:l.fecha,cuentaId:a.cuentaId,importe:Math.abs(nt(l.importeCts)),tipo:l.importeCts<0?"gasto":"ingreso",concepto:l.concepto,origen:"importado"});const i=n.map(l=>l.fecha).sort(),r=e.ledger.eliminarPuntosControlEnRango(a.cuentaId,i[0],i[i.length-1]),c=e.ledger.generarPuntosSemanales(a.cuentaId);U(`${n.length} movimiento${n.length!==1?"s":""} importado${n.length!==1?"s":""} · histórico con ${c} punto${c!==1?"s":""} semanal${c!==1?"es":""}`+(r>0?` · ${r} punto${r!==1?"s":""} de control manual sustituido${r!==1?"s":""}`:"")),Object.assign(a,pa()),e.onDatosCambiados(),o()})}function dd(t){return t.arrayBuffer().then(e=>{const a=new TextDecoder("utf-8").decode(e);if(!a.includes("�"))return a;try{return new TextDecoder("iso-8859-1").decode(e)}catch{return a}})}function ud(t,e){if(e<t)return 0;let a=0,[o,s]=t.slice(0,7).split("-").map(Number);for(;`${o}-${String(s).padStart(2,"0")}`<=e.slice(0,7);){const n=new Date(o,s,0).getDate(),i=`${o}-${String(s).padStart(2,"0")}-01`,r=`${o}-${String(s).padStart(2,"0")}-${String(n).padStart(2,"0")}`,c=t>i?t:i,l=e<r?e:r,u=(J(l).getTime()-J(c).getTime())/864e5+1;a+=u/n,++s>12&&(s=1,o++)}return a}function pd(t){const[e,a]=t.split("-").map(Number),o=new Date(e,a,0).getDate();return{desde:`${t}-01`,hasta:`${t}-${String(o).padStart(2,"0")}`}}function md(t){const[e,a]=t.slice(0,7).split("-").map(Number),o=new Date(e,a-2,1);return`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}`}function uo(t){return t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\d+/g,"").replace(/\s+/g," ").trim()}function ln(t,e,a){const o=new Map(e.map(n=>[n._id,[]])),s=e.filter(n=>{var i;return!a(n._id)&&(((i=n.tags)==null?void 0:i.length)??0)>0});for(const n of t){if(n.estimacionId&&o.has(n.estimacionId)){o.get(n.estimacionId).push(n);continue}if(n.estimacionId)continue;let i=null,r=0;for(const c of s){const l=(c.tags??[]).filter(u=>n.tags.includes(u)).length;l!==0&&(l>r||l===r&&i&&c._id<i._id)&&(i=c,r=l)}i&&o.get(i._id).push(n)}return o}function dn(t,e,a,o={}){const n=t.filter(c=>c.tipo!=="transferencia"&&c.activo!==!1&&Ye(c.fechaInicio,c.fechaFin,e,a)).map(c=>({_id:c._id,concepto:c.concepto,tipo:c.tipo==="ingreso"?"ingreso":"gasto",tags:c.tags??[],estimado:Z(oo(c,e,a)),origen:"estimacion",periodicidad:xo(c.tipoFrecuencia,c.frecuencia),cuantia:c.cuantia})),i=(o.nominas??[]).filter(c=>c.activo!==!1&&Ye(c.fechaInicio,c.fechaFin,e,a));if(i.length>0){const c=Ea(i,{start:e,end:a},null,[],o.resolverTramosIRPF);for(const l of i){const d=c.filter(p=>p.sourceId===l._id||p.sourceId.startsWith(`${l._id}_`)).reduce((p,v)=>p+(v.tipo==="ingreso"?Math.abs(v.cuantia):-Math.abs(v.cuantia)),0);n.push({_id:l._id,concepto:l.nombre,tipo:"ingreso",tags:l.tags??[],estimado:Z(d),origen:"nomina",periodicidad:`${l.nPagas} pagas al año`})}}const r=(o.loans??[]).filter(c=>c.activo!==!1);if(r.length>0){const c=Ma(r,{start:e,end:a});for(const l of r){const u=c.filter(d=>d.sourceId===l._id);u.length!==0&&n.push({_id:l._id,concepto:`Cuota ${l.nombre}`,tipo:"gasto",tags:l.tags??[],estimado:Z(u.reduce((d,p)=>d+Math.abs(p.cuantia),0)),origen:"prestamo",periodicidad:"cuota mensual"})}}return n}function fd(t,e,a,o={}){const{desde:s,hasta:n}=pd(a);return{...un(t,e,s,n,o),mes:a}}function un(t,e,a,o,s={}){const n=t.transacciones({desde:a,hasta:o}),i=new Set(s.omitidos??[]),r=F=>F.tipo!=="transferencia"&&!i.has(uo(F.concepto)),c=n.filter(F=>r(F)&&F.importeCts<0),l=n.filter(F=>r(F)&&F.importeCts>0),u=n.filter(F=>F.tipo!=="transferencia"&&i.has(uo(F.concepto))),d=new Map((s.analisis??[]).map(F=>[F.estimacionId,F])),p=dn(e,a,o,s),v=F=>new Set(F.filter(D=>t.transacciones({estimacionId:D._id}).length>0).map(D=>D._id)),g=p.filter(F=>F.tipo==="gasto"),b=p.filter(F=>F.tipo==="ingreso"),y=ln(c,g,F=>v(g).has(F)),f=ln(l,b,F=>v(b).has(F)),h=new Set,C=new Set,S=(F,D,T)=>{for(const z of D)T.add(z._id);const k=Z(D.reduce((z,L)=>z+Math.abs(L.importeCts)/100,0)),R=F.origen==="estimacion"?d.get(F._id):void 0;return{estimacionId:F._id,concepto:F.concepto,tipo:F.tipo,origen:F.origen,periodicidad:F.periodicidad,tags:F.tags,estimado:F.estimado,real:k,desviacion:Z(k-F.estimado),sinMovimiento:D.length===0,sugerencia:R?ro(R,F.cuantia??0,{hoy:s.hoy}):null}},x=g.map(F=>S(F,y.get(F._id)??[],h)),E=b.map(F=>S(F,f.get(F._id)??[],C)),M=(F,D)=>{const T=new Map;for(const k of F){if(D.has(k._id))continue;const R=uo(k.concepto),z=T.get(R)??{concepto:k.concepto,clave:R,total:0,movimientos:0,ids:[]};z.total=Z(z.total+Math.abs(k.importeCts)/100),z.movimientos+=1,z.ids.push(k._id),T.set(R,z)}return[...T.values()].sort((k,R)=>R.total-k.total)},I=M(c,h),A=M(l,C),q=M(u,new Set),P=Z(x.reduce((F,D)=>F+D.estimado,0)),w=Z(c.reduce((F,D)=>F+Math.abs(D.importeCts)/100,0)),$=Z(E.reduce((F,D)=>F+D.estimado,0)),j=Z(l.reduce((F,D)=>F+D.importeCts/100,0));return{mes:a.slice(0,7),desde:a,hasta:o,estimado:P,real:w,desviacion:Z(w-P),ingresosEstimados:$,ingresosReales:j,desviacionIngresos:Z(j-$),netoEstimado:Z($-P),netoReal:Z(j-w),desviacionNeta:Z(j-w-($-P)),filas:[...x,...E].sort((F,D)=>Math.abs(D.desviacion)-Math.abs(F.desviacion)),sinEstimacion:I,totalSinEstimacion:Z(I.reduce((F,D)=>F+D.total,0)),ingresosSinPrever:A,totalIngresosSinPrever:Z(A.reduce((F,D)=>F+D.total,0)),porTag:gd(g,c),meses:ud(a,o),omitidos:q,totalOmitido:Z(q.reduce((F,D)=>F+D.total,0)),vacio:n.length===0}}function gd(t,e){const a=new Map,o=(s,n,i)=>{for(const r of s.length>0?s:["sin etiqueta"]){const c=a.get(r)??{estimado:0,real:0};c[n]+=i,a.set(r,c)}};for(const s of t)o(s.tags,"estimado",s.estimado);for(const s of e)o(s.tags,"real",Math.abs(s.importeCts)/100);return[...a.entries()].map(([s,n])=>({tag:s,estimado:Z(n.estimado),real:Z(n.real),desviacion:Z(n.real-n.estimado)})).filter(s=>s.estimado>0||s.real>0).sort((s,n)=>n.real-s.real||n.estimado-s.estimado)}function pn(t){const e=new Set;for(const a of t.transacciones())e.add(a.fecha.slice(0,7));return[...e].sort().reverse()}const ma=26,po=7,mo=(ma+po)*2,mn=2*Math.PI*ma,fn=12;function vd(t){if(t.estimado<=0)return t.real>0?{color:"var(--yellow)",fraccion:1,etiqueta:["sin","prever"]}:{color:"var(--text3)",fraccion:0,etiqueta:["—"]};const e=t.real/t.estimado*100;return{color:e>110?"var(--red)":e>100?"var(--yellow)":"var(--accent)",fraccion:Math.min(1,t.real/t.estimado),etiqueta:[`${Math.round(e)}%`]}}function bd(t){const{color:e,fraccion:a,etiqueta:o}=vd(t),s=mo/2,n=`${t.tag}: real ${_(t.real)} de ${_(t.estimado)} previsto (${t.desviacion>=0?"+":""}${_(t.desviacion)})`;return`
    <div style="text-align:center;min-width:96px">
      <svg viewBox="0 0 ${mo} ${mo}" style="width:78px;height:78px" role="img" aria-label="${m(n)}">
        <title>${m(n)}</title>
        <circle cx="${s}" cy="${s}" r="${ma}" fill="none" stroke="var(--bg3)" stroke-width="${po}"/>
        <circle cx="${s}" cy="${s}" r="${ma}" fill="none" stroke="${e}" stroke-width="${po}"
                stroke-linecap="round" stroke-dasharray="${(mn*a).toFixed(2)} ${mn.toFixed(2)}"
                transform="rotate(-90 ${s} ${s})"/>
        ${o.map((i,r)=>{const c=o.length>1?9:12,l=s+(o.length>1?r*10-1:4);return`<text x="${s}" y="${l}" text-anchor="middle" font-size="${c}" font-family="var(--font-mono)" fill="var(--text2)">${m(i)}</text>`}).join("")}
      </svg>
      <div style="font-size:11px;color:var(--text);margin-top:2px;word-break:break-word">${m(t.tag)}</div>
      <div style="font-size:10px;color:var(--text2);font-family:var(--font-mono)">${m(_(t.real))}</div>
      <div style="font-size:10px;color:var(--text3);font-family:var(--font-mono)">de ${m(_(t.estimado))}</div>
    </div>`}function hd(t){if(t.length===0)return'<div class="text-sm" style="color:var(--text3)">Sin gasto etiquetado en este periodo.</div>';const e=t.slice(0,fn),a=t.slice(fn),o=a.reduce((s,n)=>s+n.real,0);return`
    <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start">
      ${e.map(bd).join("")}
    </div>
    <div class="flex flex-wrap" style="gap:6px 18px;font-size:11px;color:var(--text2);margin-top:10px">
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--accent);margin-right:4px"></span>dentro de lo previsto</span>
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--yellow);margin-right:4px"></span>pasado o sin prever</span>
      <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--red);margin-right:4px"></span>más de un 10 % por encima</span>
      ${a.length>0?`<span style="color:var(--text3)">y ${a.length} etiqueta(s) más, ${m(_(o))}</span>`:""}
    </div>`}function yd(){return{mes:"",modo:"mes"}}function gn(t,e){if(e.mes)return e.mes;const a=pn(t.ledger),o=md((t.hoy??ot)());return a.includes(o)?o:a[0]??o}function Ve(t,e){var i;const a=(t.hoy??ot)(),o=t.estimaciones(),s={hoy:a,nominas:t.nominas(),loans:t.loans(),resolverTramosIRPF:(i=t.resolverTramosIRPF)==null?void 0:i.call(t),omitidos:t.omitidos()};if(e.modo==="periodo"){const{desde:r,hasta:c}=t.periodo(),l=t.precision.analizarTodas(o,{hoy:a,desde:r,hasta:c});return un(t.ledger,o,r,c,{...s,analisis:l})}const n=t.precision.analizarTodas(o,{hoy:a});return fd(t.ledger,o,gn(t,e),{...s,analisis:n})}function vn(t){var s;const e=(t.hoy??ot)(),a=dn(t.estimaciones(),e,e,{nominas:t.nominas(),loans:t.loans(),resolverTramosIRPF:(s=t.resolverTramosIRPF)==null?void 0:s.call(t)}),o=n=>a.filter(i=>i.tipo===n).map(i=>`<option value="${m(i._id)}">${m(i.concepto)}</option>`).join("");return{gasto:o("gasto"),ingreso:o("ingreso")}}function Rt(t,e){return e<=0?"—":`${m(_(t/e))}/mes`}function bn(t,e,a,o){const s=e?"background:var(--accent);color:#04120c;border-color:var(--accent)":"";return`<button class="btn-secondary btn-sm" data-cie-modo="${t}" title="${m(o)}" style="${s}">${m(a)}</button>`}function $d(t,e){const a=e.modo==="periodo",o=gn(t,e),s=pn(t.ledger);s.includes(o)||s.unshift(o);const n=Ve(t,e),i=a?"Cierre del periodo":"Cierre de mes",r=a?`del ${m(n.desde)} al ${m(n.hasta)}`:m(bt(o)),c=`
    <div class="flex gap-6 items-center flex-wrap">
      ${bn("mes",!a,"Mes","Cierra un mes natural completo")}
      ${bn("periodo",a,"Periodo del header","Cierra el intervalo configurado arriba, aunque cruce varios meses o corte uno por la mitad")}
      ${a?`<span class="text-sm" style="color:var(--text2);font-family:var(--font-mono);margin-left:4px">${m(n.desde)} → ${m(n.hasta)}</span>`:`<select class="form-select" id="cie-mes" style="width:auto;min-width:150px">
               ${s.map(d=>`<option value="${m(d)}"${d===o?" selected":""}>${m(bt(d))}</option>`).join("")}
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
          <div class="stat-value" style="font-size:1.15rem">${m(_(n.real))}</div>
          <div class="stat-sub">${Rt(n.real,n.meses)} · previsto ${m(_(n.estimado))} (${Rt(n.estimado,n.meses)})</div>
          <div class="stat-sub">${l(n.desviacion)}${m(_(n.desviacion))} · ${l(n.desviacion)}${Rt(n.desviacion,n.meses)}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Ingresos</div>
          <div class="stat-value" style="font-size:1.15rem">${m(_(n.ingresosReales))}</div>
          <div class="stat-sub">${Rt(n.ingresosReales,n.meses)} · previsto ${m(_(n.ingresosEstimados))} (${Rt(n.ingresosEstimados,n.meses)})</div>
          <div class="stat-sub">${l(n.desviacionIngresos)}${m(_(n.desviacionIngresos))} · ${l(n.desviacionIngresos)}${Rt(n.desviacionIngresos,n.meses)}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Desviación neta</div>
          <div class="stat-value" style="font-size:1.15rem;color:${u}">${l(n.desviacionNeta)}${m(_(n.desviacionNeta))}</div>
          <div class="stat-sub">${l(n.desviacionNeta)}${Rt(n.desviacionNeta,n.meses)}</div>
          <div class="stat-sub">neto real ${m(_(n.netoReal))} · previsto ${m(_(n.netoEstimado))}</div>
        </div>
        <div class="stat-card" style="padding:12px">
          <div class="stat-label">Sin prever</div>
          <div class="stat-value" style="font-size:1.15rem;color:${n.totalSinEstimacion>0?"var(--yellow)":"var(--text)"}">${m(_(n.totalSinEstimacion))}</div>
          <div class="stat-sub">${Rt(n.totalSinEstimacion,n.meses)} · ${n.sinEstimacion.length} concepto${n.sinEstimacion.length!==1?"s":""} de gasto</div>
          <div class="stat-sub">${n.totalIngresosSinPrever>0?`${m(_(n.totalIngresosSinPrever))} de ingreso`:"sin ingresos sueltos"}</div>
        </div>
      </div>
      <div class="text-sm mb-12" style="color:var(--text3)">
        El periodo son ${m(n.meses.toFixed(1).replace(".",","))} meses; «/mes» es el total repartido entre ellos.
      </div>

      ${xd(n)}
      ${Id(n,vn(t))}
      ${Sd(n,vn(t))}
      ${wd(n)}
    </div>

    <div class="card mb-14">
      <div class="card-title mb-8">Real frente a previsto por etiqueta</div>
      <div class="text-sm mb-12" style="color:var(--text3)">
        Cada anillo es una etiqueta: cuánto llevas gastado de lo que tenías previsto en el periodo.
        Un movimiento con varias etiquetas cuenta en todas, así que los anillos no reparten el total.
      </div>
      ${hd(n.porTag)}
    </div>`}function xd(t){const e=t.filas.filter(o=>o.estimado>0||o.real>0);if(e.length===0)return'<div class="text-sm" style="color:var(--text3)">No tienes estimaciones de gasto activas en este periodo.</div>';const a=e.filter(o=>o.sugerencia);return`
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
          ${e.map(o=>{const s=o.tipo==="gasto"?o.desviacion>0:o.desviacion<0,n=o.desviacion===0?"var(--text2)":s?"var(--red)":"var(--accent)",i=o.sugerencia;return`<tr>
                <td style="font-size:12px">
                  ${m(o.concepto)}
                  ${o.tipo==="ingreso"?'<span class="badge" style="margin-left:6px">ingreso</span>':""}
                  ${o.sinMovimiento?'<span class="badge badge-yellow" style="margin-left:6px">sin movimiento</span>':""}
                  <div style="font-size:10px;color:var(--text3)">${m(o.periodicidad)}</div>
                </td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${m(_(o.estimado))}</td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px">${m(_(o.real))}</td>
                <td style="text-align:right;font-family:var(--font-mono);font-size:12px;color:${n}">
                  ${o.desviacion>0?"+":""}${m(_(o.desviacion))}
                </td>
                <td style="text-align:right">
                  ${i?`<button class="btn-secondary btn-sm" data-cie-ajustar="${m(o.estimacionId)}"
                           title="Pasar el importe de cada pago (${m(o.periodicidad)}) de ${m(_(i.cuantiaActual))} a ${m(_(i.cuantiaSugerida))} · ${m(i.motivo)}"
                           style="font-size:11px;padding:2px 9px">→ ${m(_(i.cuantiaSugerida))}/pago</button>`:""}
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
           </div>`:""}`}function hn(t,e,a,o){return`<tr>
    <td style="font-size:12px">${m(t.concepto)}</td>
    <td style="text-align:right;font-size:12px;color:var(--text3)">${t.movimientos}</td>
    <td style="text-align:right;font-family:var(--font-mono);font-size:12px;color:${o}">${m(_(t.total))}</td>
    <td style="text-align:right;font-family:var(--font-mono);font-size:11px;color:var(--text3)">${Rt(t.total,e)}</td>
    <td style="text-align:right;white-space:nowrap">
      <select class="form-select" data-cie-asignar="${m(t.clave)}" style="font-size:11px;padding:2px 6px;max-width:150px">
        <option value="">Asignar a…</option>
        ${a}
      </select>
      <button class="btn-secondary btn-sm" data-cie-imprevisto="${m(t.clave)}" title="Marcar estos movimientos como imprevisto: se siguen aparte en «Este mes» y entran en la estimación de imprevistos"
              style="font-size:11px;padding:2px 8px;margin-left:4px">⚡ Imprevisto</button>
      <button class="btn-secondary btn-sm" data-cie-omitir="${m(t.clave)}" title="No contar este concepto en el cierre"
              style="font-size:11px;padding:2px 8px;margin-left:4px">Omitir</button>
    </td>
  </tr>`}const yn=`<thead><tr>
  <th style="cursor:default">Concepto</th>
  <th style="cursor:default;text-align:right">Movimientos</th>
  <th style="cursor:default;text-align:right">Total</th>
  <th style="cursor:default;text-align:right">Al mes</th>
  <th style="cursor:default"></th>
</tr></thead>`;function Id(t,e){return t.sinEstimacion.length===0?`<div class="alert-card alert-info">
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
        ${yn}
        <tbody>
          ${t.sinEstimacion.slice(0,10).map(a=>hn(a,t.meses,e.gasto,"var(--yellow)")).join("")}
        </tbody>
      </table>
    </div>
    ${t.sinEstimacion.length>10?`<div class="text-sm mt-8" style="color:var(--text3)">…y ${t.sinEstimacion.length-10} concepto(s) más.</div>`:""}`}function wd(t){return t.omitidos.length===0?"":`
    <div class="card-title mb-8 mt-14">No se cuentan</div>
    <div class="text-sm mb-8" style="color:var(--text3)">
      ${t.omitidos.length} concepto(s) omitido(s), ${m(_(t.totalOmitido))} en el periodo. No suman ni en gasto ni en ingresos.
    </div>
    <div class="flex gap-6 flex-wrap">
      ${t.omitidos.map(e=>`<button class="btn-secondary btn-sm" data-cie-restaurar="${m(e.clave)}" title="Volver a contarlo"
                    style="font-size:11px;padding:2px 9px">${m(e.concepto)} · ${m(_(e.total))} ✕</button>`).join("")}
    </div>`}function Sd(t,e){return t.ingresosSinPrever.length===0?"":`
    <div class="card-title mb-8 mt-14">Ingresos que no tenías previstos</div>
    <div class="text-sm mb-8" style="color:var(--text3)">
      Si alguno es el otro lado de un traspaso entre tus cuentas, márcalo como transferencia en Movimientos
      y dejará de contar en los dos sitios.
    </div>
    <div class="table-wrap">
      <table style="min-width:520px">
        ${yn}
        <tbody>
          ${t.ingresosSinPrever.slice(0,10).map(a=>hn(a,t.meses,e.ingreso,"var(--accent)")).join("")}
        </tbody>
      </table>
    </div>
    ${t.ingresosSinPrever.length>10?`<div class="text-sm mt-8" style="color:var(--text3)">…y ${t.ingresosSinPrever.length-10} concepto(s) más.</div>`:""}`}function Cd(t,e,a,o){et(t,"#cie-mes",s=>{a.mes=s.value,o()}),B(t,"[data-cie-modo]",s=>{a.modo=s.getAttribute("data-cie-modo")||"mes",o()}),B(t,"[data-cie-omitir]",s=>{const n=s.getAttribute("data-cie-omitir"),i=e.omitidos();i.includes(n)||(e.setOmitidos([...i,n]),U("Concepto omitido: deja de contar en el cierre"),o())}),B(t,"[data-cie-imprevisto]",s=>{var c;const n=s.getAttribute("data-cie-imprevisto"),r=Ve(e,a).sinEstimacion.find(l=>l.clave===n);if(r){for(const l of r.ids)e.ledger.actualizar(l,{imprevisto:!0});U(`${r.ids.length} movimiento${r.ids.length===1?"":"s"} marcado${r.ids.length===1?"":"s"} como imprevisto`),(c=e.onDatosCambiados)==null||c.call(e),o()}}),B(t,"[data-cie-restaurar]",s=>{const n=s.getAttribute("data-cie-restaurar");e.setOmitidos(e.omitidos().filter(i=>i!==n)),o()}),et(t,"[data-cie-asignar]",s=>{const n=s,i=n.getAttribute("data-cie-asignar"),r=n.value;if(!r)return;const c=Ve(e,a),l=[...c.sinEstimacion,...c.ingresosSinPrever].find(u=>u.clave===i);if(l){if(!$t(`Se van a asignar ${l.movimientos} movimiento(s) de «${l.concepto}». ¿Continuar?`)){n.value="";return}for(const u of l.ids)e.ledger.asignarEstimacion(u,r);U(`${l.movimientos} movimiento(s) asignados`),e.onDatosCambiados(),o()}}),B(t,"[data-cie-ajustar]",s=>{const n=s.dataset.cieAjustar,r=Ve(e,a).filas.find(c=>c.estimacionId===n);r!=null&&r.sugerencia&&(e.adjuster.aplicar(r.sugerencia.estimacionId,r.sugerencia.cuantiaSugerida,{hoy:(e.hoy??ot)()}),U(`«${r.concepto}» ajustada a ${_(r.sugerencia.cuantiaSugerida)}`),e.onDatosCambiados(),o())}),B(t,"[data-cie-ajustar-todas]",()=>{const n=Ve(e,a).filas.map(c=>c.sugerencia).filter(c=>c!==null);if(n.length===0)return;const{aplicadas:i,errores:r}=e.adjuster.aplicarTodas(n,{hoy:(e.hoy??ot)()});U((i.length===1?"1 estimación ajustada":`${i.length} estimaciones ajustadas`)+(r.length>0?` · ${r.length} con error`:"")),e.onDatosCambiados(),o()})}const Md="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z";function Ed(t){const e=t.hoy??ot,a=()=>{var D;return(D=t.onDatosCambiados)==null?void 0:D.call(t)},o=new Map;let s="cuentas";const n=Bl(e().slice(0,7)),i=pa(),r=yd(),c=()=>t.store.get("expenses"),l=()=>t.store.get("accounts"),u={ledger:t.ledger,accounts:l,estimaciones:c,loans:()=>t.store.get("loans"),nominas:()=>t.store.get("nominas"),tagsConocidas:()=>t.tags.todas(),onDatosCambiados:a,hoy:e},d={ledger:t.ledger,accounts:l,onDatosCambiados:a},p=()=>t.store.get("config"),v=()=>({desde:p().dashboardStart,hasta:p().dashboardEnd}),g={ledger:t.ledger,precision:t.precision,adjuster:t.adjuster,estimaciones:c,nominas:()=>t.store.get("nominas"),loans:()=>t.store.get("loans"),resolverTramosIRPF:()=>pe(t.store.get("tramosIRPFHistorico"),p().tramos_irpf??Ht),omitidos:()=>p().cierreOmitidos??[],setOmitidos:D=>t.store.patchConfig({cierreOmitidos:D}),onDatosCambiados:a,periodo:v,hoy:e},b={precision:t.precision,adjuster:t.adjuster,estimaciones:c,onDatosCambiados:a,rango:()=>r.modo==="periodo"?v():null,hoy:e},y=D=>{var T;return((T=t.store.get("accounts").find(k=>k._id===D))==null?void 0:T.nombre)??D},f=()=>pe(t.store.get("tramosIRPFHistorico"),p().tramos_irpf??Ht)(Number(e().slice(0,4))),h=()=>pe(t.store.get("tramosGananciasCapitalHistorico"),p().tramosGananciasCapital??_e),C=()=>h()(Number(e().slice(0,4)));function S(){const D=p(),T=t.store.get("accounts"),k=Oo({loans:[],expenses:t.store.get("expenses").filter(N=>N.tipo==="transferencia"),accounts:T,config:{dashboardStart:D.dashboardStart,dashboardEnd:D.dashboardEnd,fechaReferencia:D.dashboardStart},nominas:[],resolverTramosGanancias:h()}),R=new Map,z=N=>{let G=R.get(N);return G||(G={entradas:[],salidas:[],totalAportaciones:0,totalReembolsos:0,retencion:0},R.set(N,G)),G},L=(N,G)=>{const V=`${G.sourceId}`,K=N.find(W=>W.concepto===V),Q=K??{concepto:V,contraparte:"",total:0,ocurrencias:0};Q.total+=Math.abs(G.cuantia),Q.ocurrencias+=1,K||N.push(Q)};for(const N of k){if(!N.cuenta)continue;const G=z(N.cuenta);N.sourceType==="transfer-in"||N.sourceType==="traspaso-in"?(G.totalAportaciones+=Math.abs(N.cuantia),L(G.entradas,N)):N.sourceType==="transfer-out"||N.sourceType==="traspaso-out"?(G.totalReembolsos+=Math.abs(N.cuantia),L(G.salidas,N)):N.sourceType==="investment-tax"&&(G.retencion+=Math.abs(N.cuantia))}const O=t.store.get("expenses");for(const N of R.values())for(const[G,V]of[[N.entradas,"cuenta"],[N.salidas,"cuentaDestino"]])for(const K of G){const Q=O.find(W=>W._id===K.concepto);K.contraparte=y((Q==null?void 0:Q[V])??"default"),K.concepto=(Q==null?void 0:Q.concepto)||(V==="cuenta"?"Aportación":"Reembolso")}return R}function x(D){const T=s==="cuentas"?`<div class="page-actions">
          <button class="btn-secondary" data-tramos-ganancias title="Configurar los tramos del impuesto sobre ganancias de capital">⚙ Tramos ganancias capital</button>
          <button class="btn-secondary" data-reset-base>↻ Actualizar saldo base</button>
          <button class="btn-primary" data-nueva-acc>+ Nueva cuenta / fondo</button>
        </div>`:"";let k;if(s==="cuentas"){const L=t.store.get("accounts").filter(G=>Mt(G)!=="pension"),O=S(),N={config:p(),inflacion:t.store.get("inflacion"),nominas:t.store.get("nominas"),tramosIRPF:f(),tramosGanancias:C(),flujos:G=>O.get(G)??fl,invModo:G=>o.get(G)??"proyeccion"};k=`${gl(L,N.tramosGanancias)}<div class="grid-3">${L.map(G=>$l(G,N)).join("")}</div>`}else s==="movimientos"?k='<div id="acc-tx"></div>':s==="importar"?k='<div id="acc-import"></div>':k='<div id="acc-cierre"></div><div id="acc-precision" data-feature="precision-estimaciones"></div>';D.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Cuentas y <span>Contabilidad</span></h1>
        ${T}
      </div>
      ${Pl(s)}
      ${k}`;const R=()=>x(D);if(s==="movimientos"){const z=D.querySelector("#acc-tx");z.innerHTML=Ul(u,n),Yl(z,u,n,R)}else if(s==="importar"){const z=D.querySelector("#acc-import");z.innerHTML=id(d,i),ld(z,d,i,R)}else if(s==="cierre"){const z=D.querySelector("#acc-cierre"),L=D.querySelector("#acc-precision");z.innerHTML=$d(g,r),L.innerHTML=Jl(b),Cd(z,g,r,R),Ql(L,b,R)}}const E=()=>document.getElementById("modal-overlay"),M=()=>zt(),I=()=>{var D;return(D=E())==null?void 0:D.classList.add("hidden")};function A(D,T){const k=E(),R=M();return!k||!R?null:(R.innerHTML=D?`<div class="modal-title">${m(D)}</div>${T}`:T,k.classList.remove("hidden"),B(R,"[data-cancelar]",I),R)}function q(D,T){const k=D?t.store.get("accounts").find(O=>O._id===D)??null:null,R=[...(k==null?void 0:k.planAportaciones)??[]].map(O=>({...O})),z=k?P(k):null,L=A(D?"Editar cuenta / fondo":"Nueva cuenta / fondo",wl(k,{nominas:t.store.get("nominas"),hoy:e(),saldoActual:z??0}));L&&(Sl(L,R,e()),B(L,"[data-guardar-acc]",O=>{const N=O.getAttribute("data-guardar-acc")||"",{datos:G,punto:V,error:K}=Cl(L,R,k,z,e());if(K)return U(K,"err");let Q=N;N?t.store.updateItem("accounts",N,G):Q=t.store.addItem("accounts",G)._id,V&&t.ledger.registrarPuntoControl(Q,V.fecha,V.saldo,V.nota),U(N?"Actualizada":"Cuenta / fondo creado"),a(),I(),T()}))}function P(D){const T=t.ledger.puntosControl(D._id);return T.length>0?eo(T)[0].saldo:D.saldo??null}function w(D,T){var L;const k=t.store.get("accounts").find(O=>O._id===D);if(!k)return;const R=A("Histórico de saldos",Ml(k.nombre,D,eo(t.ledger.puntosControl(D)),k.saldoInicial||0,e(),{semanalActivo:t.ledger.historicoSemanalActivo(D)}));if(!R)return;const z=()=>{T(),w(D,T)};B(R,"[data-hist-anadir]",()=>{var V,K,Q;const O=((V=R.querySelector("#hi-fecha"))==null?void 0:V.value)??"",N=parseFloat(((K=R.querySelector("#hi-saldo"))==null?void 0:K.value)??""),G=((Q=R.querySelector("#hi-nota"))==null?void 0:Q.value.trim())??"";if(!O||!Number.isFinite(N))return U("Fecha y saldo requeridos","err");t.ledger.registrarPuntoControl(D,O,N,G||void 0),U("Punto añadido"),a(),z()}),B(R,"[data-hist-borrar]",O=>{const[,N]=(O.getAttribute("data-hist-borrar")||"").split("|");t.ledger.eliminarPuntoControl(N),U("Eliminado"),a(),z()}),B(R,"[data-hist-semanal]",O=>{const N=O.getAttribute("data-hist-semanal"),G=t.ledger.generarPuntosSemanales(N);U(G>0?`Histórico con ${G} punto${G!==1?"s":""} semanal${G!==1?"es":""}`:"Sin movimientos con los que calcular el histórico"),a(),z()}),B(R,"[data-hist-quitar-calculados]",O=>{const N=O.getAttribute("data-hist-quitar-calculados"),G=t.ledger.eliminarPuntosDerivados(N);U(`${G} punto${G!==1?"s":""} calculado${G!==1?"s":""} quitado${G!==1?"s":""}`),a(),z()}),(L=R.querySelector("[data-hist-semanal-activo]"))==null||L.addEventListener("change",O=>{const N=O.currentTarget,G=N.getAttribute("data-hist-semanal-activo"),V=t.ledger.setHistoricoSemanal(G,N.checked);U(N.checked?`Cálculo semanal activado (${V} punto${V!==1?"s":""})`:"Cálculo semanal desactivado"),a(),z()}),B(R,"[data-hist-inicial]",O=>{const[N,G]=(O.getAttribute("data-hist-inicial")||"").split("|"),V=t.ledger.puntosControl(N).find(Q=>Q._id===G);if(!V)return;const K=eo([V])[0].saldo;t.store.updateItem("accounts",N,{saldoInicial:K,fechaInicialSaldo:V.fecha}),U(`Punto inicial → ${V.fecha} (${_(K)})`),a(),z()})}function $(D){const T=t.store.get("accounts").filter(z=>z.activo);if(T.length===0)return U("No hay cuentas activas","err");const k=e(),R=T.map(z=>`• ${z.nombre}: ${_(P(z)??z.saldoInicial??0)}`).join(`
`);if($t(`¿Actualizar el saldo inicial de estas cuentas a su saldo actual (${k})?

${R}

Esto recalibra el punto de arranque del dashboard.`)){for(const z of T)t.store.updateItem("accounts",z._id,{saldoInicial:P(z)??z.saldoInicial??0,fechaInicialSaldo:k});U("Saldo base actualizado"),a(),D()}}function j(D,T,k){B(D,"[data-cuentas-tab]",R=>{s=R.getAttribute("data-cuentas-tab")||"cuentas",T()}),B(D,"[data-nueva-acc]",()=>q(null,T)),B(D,"[data-editar-acc]",R=>q(R.getAttribute("data-editar-acc"),T)),B(D,"[data-tramos-ganancias]",()=>k.abrir()),B(D,"[data-reset-base]",()=>$(T)),B(D,"[data-hist-acc]",R=>w(R.getAttribute("data-hist-acc"),T)),B(D,"[data-principal-acc]",R=>{const z=R.getAttribute("data-principal-acc");t.store.set("accounts",t.store.get("accounts").map(L=>({...L,esCuentaPrincipal:L._id===z}))),U("Cuenta marcada como principal"),a(),T()}),B(D,"[data-borrar-acc]",R=>{var K,Q;const z=R.getAttribute("data-borrar-acc"),L=t.store.get("accounts");if(L.length<=1)return U("Debe existir al menos una cuenta","err");const O=L.find(W=>W._id===z);if(!O)return;const G=[[((K=t.ledger)==null?void 0:K.transacciones({cuentaId:z}).length)??0,"movimiento","movimientos"],[((Q=t.ledger)==null?void 0:Q.puntosControl(z).filter(W=>W.origen!=="derivado").length)??0,"saldo anotado","saldos anotados"],[t.store.get("expenses").filter(W=>(W.cuenta||"default")===z||W.cuentaDestino===z).length,"gasto o ingreso","gastos o ingresos"],[t.store.get("nominas").filter(W=>W.cuenta===z).length,"nómina","nóminas"],[t.store.get("loans").filter(W=>(W.cuenta||"default")===z).length,"préstamo","préstamos"]].filter(([W])=>W>0).map(([W,X,dt])=>`${W} ${W===1?X:dt}`);if(G.length>0){if(O.activo===!1)return U("Esta cuenta ya está desactivada y tiene datos: no se puede eliminar","warn");if(!$t(`«${O.nombre}» tiene ${G.join(", ")}.

No se puede eliminar sin dejar esos datos sueltos. ¿Desactivarla? Dejará de contar en la proyección y conservará su historial; puedes reactivarla al editarla.`))return;let W=t.store.get("accounts").map(X=>X._id===z?{...X,activo:!1,esCuentaPrincipal:!1}:X);if(!W.some(X=>X.esCuentaPrincipal)){const X=W.find(dt=>dt.activo!==!1)??W[0];W=W.map(dt=>dt._id===X._id?{...dt,esCuentaPrincipal:!0}:dt)}t.store.set("accounts",W),U("Cuenta desactivada"),a(),T();return}if(!$t(`¿Eliminar la cuenta «${O.nombre}»? No tiene movimientos ni nada asociado.`))return;t.store.removeItem("accounts",z);const V=t.store.get("accounts");V.length>0&&!V.some(W=>W.esCuentaPrincipal)&&t.store.set("accounts",V.map((W,X)=>X===0?{...W,esCuentaPrincipal:!0}:W)),U("Cuenta eliminada"),a(),T()}),B(D,"[data-inv-modo]",R=>{const[z,L]=(R.getAttribute("data-inv-modo")||"").split("|");o.set(z,L==="real"?"real":"proyeccion"),T()})}let F=null;return{id:"accounts",route:"accounts",nombre:"Cuentas y contabilidad",flagId:"accounts",seccion:1,iconoPath:Md,mount(D){const T=()=>x(D);F??(F=El({store:t.store,onDatosCambiados:()=>{a(),T()},año:()=>Number(e().slice(0,4))})),x(D),D.dataset.wired!=="1"&&(j(D,T,F),D.dataset.wired="1")}}}function $n(t,e,a=!1){const o=Math.abs(Ct(e));return t==="ingreso"?o:t==="gasto"||a?-o:o}function Ad(t){function e(w){return`${w}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`}function a(w={}){var j;const $=(j=w.texto)==null?void 0:j.trim().toLowerCase();return t.get("transacciones").filter(F=>!(w.cuentaId&&F.cuentaId!==w.cuentaId||w.desde&&F.fecha<w.desde||w.hasta&&F.fecha>w.hasta||w.tipo&&F.tipo!==w.tipo||w.estimacionId&&F.estimacionId!==w.estimacionId||w.tags&&w.tags.length>0&&!w.tags.some(D=>F.tags.includes(D))||$&&!F.concepto.toLowerCase().includes($))).sort((F,D)=>F.fecha.localeCompare(D.fecha)||F._id.localeCompare(D._id))}function o(w){const $={_id:e("tx"),fecha:w.fecha,cuentaId:w.cuentaId,importeCts:$n(w.tipo,w.importe,w.negativo),concepto:w.concepto,tags:w.tags??[],estimacionId:w.estimacionId??null,tipo:w.tipo,origen:w.origen??"manual",...w.nota?{nota:w.nota}:{},...w.imprevisto?{imprevisto:!0}:{}};return t.set("transacciones",[...t.get("transacciones"),$]),$}function s(w,$){t.set("transacciones",t.get("transacciones").map(j=>{if(j._id!==w)return j;const{importe:F,...D}=$,T={...j,...D};return F!==void 0&&(T.importeCts=$n(T.tipo,F,T.importeCts<0)),T}))}function n(w){t.set("transacciones",t.get("transacciones").filter($=>$._id!==w))}function i(w,$){s(w,{estimacionId:$})}function r(w){return t.get("puntosControl").filter($=>!w||$.cuentaId===w).sort(($,j)=>$.fecha.localeCompare(j.fecha))}function c(w){return r(w).filter($=>$.origen!=="derivado")}function l(w,$,j,F){const D={_id:e("pc"),fecha:$,cuentaId:w,saldoCts:Ct(j),...F?{nota:F}:{}},T=t.get("puntosControl").filter(k=>!(k.cuentaId===w&&k.fecha===$));return t.set("puntosControl",[...T,D].sort((k,R)=>k.fecha.localeCompare(R.fecha))),p(w),D}function u(w){const $=t.get("puntosControl").find(j=>j._id===w);t.set("puntosControl",t.get("puntosControl").filter(j=>j._id!==w)),$&&($.origen==="derivado"?C($.cuentaId):p($.cuentaId))}function d(w,$,j){const F=T=>T.cuentaId===w&&T.origen!=="derivado"&&T.fecha>=$&&T.fecha<=j,D=t.get("puntosControl").filter(F).length;return D===0?0:(t.set("puntosControl",t.get("puntosControl").filter(T=>!F(T))),C(w),D)}function p(w){var N,G;if(!g(w))return b(w),0;const $=c(w),j=t.get("transacciones").filter(V=>V.cuentaId===w).sort((V,K)=>V.fecha.localeCompare(K.fecha)),F=(N=j[0])==null?void 0:N.fecha,D=(G=j[j.length-1])==null?void 0:G.fecha,T=t.get("puntosControl").filter(V=>!(V.cuentaId===w&&V.origen==="derivado"));if(!F)return t.set("puntosControl",T),C(w),0;const k=[];for(let V=Ae(F);V<=D;V=Ae(Lt(V,1)))k.push(V);k[k.length-1]!==D&&k.push(D);const R=new Set($.map(V=>Ae(V.fecha))),z=$[0],L=V=>{const K=$.filter(Q=>Q.fecha<=V).pop();return!K&&z?j.filter(Q=>Q.fecha>V&&Q.fecha<=z.fecha).reduce((Q,W)=>Q-W.importeCts,z.saldoCts):j.filter(Q=>Q.fecha<=V&&(!K||Q.fecha>K.fecha)).reduce((Q,W)=>Q+W.importeCts,(K==null?void 0:K.saldoCts)??0)},O=k.filter(V=>!R.has(Ae(V))).map(V=>({_id:e("pcd"),fecha:V,cuentaId:w,saldoCts:L(V),origen:"derivado"}));return t.set("puntosControl",[...T,...O].sort((V,K)=>V.fecha.localeCompare(K.fecha))),v(w,F,L(F)),C(w),O.length}function v(w,$,j){const F=t.get("accounts"),D=F.find(T=>T._id===w);!D||D.fechaInicialSaldo&&D.fechaInicialSaldo<=$||t.set("accounts",F.map(T=>T._id===w?{...T,saldoInicial:nt(j),fechaInicialSaldo:$}:T))}function g(w){var $;return(($=t.get("accounts").find(j=>j._id===w))==null?void 0:$.historicoSemanal)!==!1}function b(w){const $=t.get("puntosControl"),j=$.filter(D=>!(D.cuentaId===w&&D.origen==="derivado")),F=$.length-j.length;return F>0&&t.set("puntosControl",j),C(w),F}function y(w,$){const j=t.get("accounts");return j.some(F=>F._id===w)?(t.set("accounts",j.map(F=>F._id===w?{...F,historicoSemanal:$}:F)),p(w)):0}function f(w){return(w??[...new Set(t.get("transacciones").map(j=>j.cuentaId))]).reduce((j,F)=>j+p(F),0)}function h(w){const $=t.get("transacciones").filter(D=>D.origen==="importado"&&(!w||D.cuentaId===w)),j=new Map;for(const D of $){const T=j.get(D.cuentaId);T?T.push(D.fecha):j.set(D.cuentaId,[D.fecha])}const F=[];for(const[D,T]of j){T.sort();const k=d(D,T[0],T[T.length-1]);F.push({cuentaId:D,eliminados:k,semanales:p(D)})}return F}function C(w){const $=r(w),j=t.get("accounts");j.some(F=>F._id===w)&&t.set("accounts",j.map(F=>F._id===w?{...F,historicoSaldos:$.map(D=>({_id:D._id,fecha:D.fecha,saldo:nt(D.saldoCts),...D.nota?{nota:D.nota}:{}}))}:F))}function S(w,$=ot()){const j=c(w).filter(k=>k.fecha<=$).pop(),F=j==null?void 0:j.fecha,D=(j==null?void 0:j.saldoCts)??0;return t.get("transacciones").filter(k=>k.cuentaId===w&&k.fecha<=$&&(F===void 0||k.fecha>F)).reduce((k,R)=>k+R.importeCts,D)}function x(w,$){return nt(S(w,$))}function E(w=ot(),$){const j=$??t.get("accounts").filter(F=>F.activo).map(F=>F._id);return nt(j.reduce((F,D)=>F+S(D,w),0))}function M(){return t.get("transacciones").length>0||t.get("puntosControl").length>0}function I(){const w=[...t.get("transacciones").map($=>$.fecha),...t.get("puntosControl").map($=>$.fecha)];return w.length>0?w.sort().pop()??null:null}function A(w={}){return nt(a(w).reduce(($,j)=>$+j.importeCts,0))}function q(w={}){const $=new Map;for(const j of a(w)){const F=j.fecha.slice(0,7);$.set(F,($.get(F)??0)+j.importeCts)}return new Map([...$.entries()].sort(([j],[F])=>j.localeCompare(F)).map(([j,F])=>[j,nt(F)]))}function P(w={}){const $=new Map;for(const j of a(w))for(const F of j.tags.length>0?j.tags:["sin_tag"])$.set(F,($.get(F)??0)+j.importeCts);return new Map([...$.entries()].map(([j,F])=>[j,nt(F)]))}return{transacciones:a,registrar:o,actualizar:s,eliminar:n,asignarEstimacion:i,puntosControl:r,registrarPuntoControl:l,eliminarPuntoControl:u,eliminarPuntosControlEnRango:d,sincronizarHistoricoImportado:h,generarPuntosSemanales:p,generarPuntosSemanalesTodas:f,historicoSemanalActivo:g,eliminarPuntosDerivados:b,setHistoricoSemanal:y,saldoCuenta:x,saldoCuentaCts:S,saldoTotal:E,tieneDatos:M,ultimaFecha:I,total:A,totalPorMes:q,totalPorTag:P}}function Tt(t){return t.trim().toLowerCase()}function Pd(t){function e(){const l=new Map,u=(d,p)=>{const v=Tt(d);if(!v)return;const g=l.get(v)??{tag:v,estimaciones:0,reales:0,total:0};g[p]+=1,g.total+=1,l.set(v,g)};for(const d of t.get("expenses"))for(const p of d.tags??[])u(p,"estimaciones");for(const d of t.get("transacciones"))for(const p of d.tags??[])u(p,"reales");return[...l.values()].sort((d,p)=>p.total-d.total||d.tag.localeCompare(p.tag))}function a(){return e().map(l=>l.tag)}function o(l){return e().filter(u=>l==="estimaciones"?u.reales===0:u.estimaciones===0).map(u=>u.tag)}function s(l,u,d){const p=Tt(u),v=(l??[]).map(Tt);if(!v.includes(p))return l??[];const g=v.filter(b=>b!==p);return d===null?[...new Set(g)]:[...new Set([...g,Tt(d)])]}function n(l,u){const d=Tt(u);if(!d)throw new Error("El nuevo nombre de la etiqueta no puede estar vacío");return c(l,d)}function i(l,u){let d=0;for(const p of l)Tt(p)!==Tt(u)&&(d+=c(p,Tt(u)).cambiados);return{cambiados:d}}function r(l){return c(l,null)}function c(l,u){let d=0;const p=t.get("expenses").map(M=>{const I=s(M.tags,l,u);return I!==M.tags&&(d+=1),I===M.tags?M:{...M,tags:I}});t.set("expenses",p);const v=t.get("transacciones").map(M=>{const I=s(M.tags,l,u);return I!==M.tags&&(d+=1),I===M.tags?M:{...M,tags:I}});t.set("transacciones",v);const g=t.get("loans").map(M=>{const I=s(M.tags,l,u);return I!==M.tags&&(d+=1),I===M.tags?M:{...M,tags:I}});t.set("loans",g);const b=t.get("nominas").map(M=>{const I=s(M.tags,l,u);return I!==M.tags&&(d+=1),I===M.tags?M:{...M,tags:I}});t.set("nominas",b);const y=t.get("config"),f=Tt(l),h=M=>{const I=(M??[]).map(Tt);if(!I.includes(f))return M??[];const A=I.filter(q=>q!==f);return u===null?[...new Set(A)]:[...new Set([...A,u])]},C={},S=h(y.activeTagsFilter),x=h(y.tagCategorias),E=h(y.tagGrupos);return S!==y.activeTagsFilter&&(C.activeTagsFilter=S),x!==y.tagCategorias&&(C.tagCategorias=x),E!==y.tagGrupos&&(C.tagGrupos=E),Object.keys(C).length>0&&t.patchConfig(C),{cambiados:d}}return{uso:e,todas:a,soloEn:o,renombrar:n,fusionar:i,eliminar:r}}const _d=3;function xn(t){return t<.005?0:t}function Fd(t){if(t.length<2)return null;const e=t.reduce((o,s)=>o+s,0)/t.length,a=t.reduce((o,s)=>o+(s-e)**2,0)/(t.length-1);return Math.sqrt(a)}function Dd(t){const e=[],a=[],o=[];for(const i of t){if(i.meses.length<_d)continue;const r=Fd(i.meses.map(c=>c.desviacion));r!==null&&(e.push(r),a.push(r/Math.sqrt(i.meses.length)),o.push(i.meses.length))}if(e.length===0)return{sigmaMensual:0,sigmaDeriva:0,estimaciones:0,mesesMinimos:0,mesesMaximos:0,fiable:!1};const s=Math.sqrt(e.reduce((i,r)=>i+r*r,0)),n=Math.sqrt(a.reduce((i,r)=>i+r*r,0));return{sigmaMensual:xn(s),sigmaDeriva:xn(n),estimaciones:e.length,mesesMinimos:Math.min(...o),mesesMaximos:Math.max(...o),fiable:!0}}function In(t,e,a=1,o=0){if(e<=0)return 0;const s=Math.max(0,t)*Math.sqrt(e),n=Math.max(0,o)*e;return s===0&&n===0?0:Z(a*Math.hypot(s,n))}function Td(t,e,a={}){if(!e.fiable||t.length===0)return[];const{z:o=1}=a,s=a.desde??t[0].fecha,[n,i]=s.slice(0,7).split("-").map(Number);return t.map(r=>{const[c,l]=r.fecha.slice(0,7).split("-").map(Number),u=Math.max(0,(c-n)*12+(l-i)),d=In(e.sigmaMensual,u,o,e.sigmaDeriva);return{fecha:r.fecha,saldo:r.saldoAcum,arriba:Z(r.saldoAcum+d),abajo:Z(r.saldoAcum-d)}})}function zd(t,e=1){if(!t.fiable)return"Necesita al menos 3 meses de contabilidad real para medir cuánto se desvían tus estimaciones.";if(t.sigmaMensual===0)return"Sin margen de error: tus estimaciones se desvían siempre lo mismo, así que no hay incertidumbre que dibujar. Si se desvían de forma sistemática, ajústalas desde el cierre de mes.";const a=e>=2?"95 %":"68 %",o=t.mesesMinimos===t.mesesMaximos?`${t.mesesMinimos}`:`${t.mesesMinimos}–${t.mesesMaximos}`;return`Banda de ±${e} desviación${e!==1?"es":""} típica${e!==1?"s":""} (${a} de los casos), medida sobre ${t.estimaciones} estimación${t.estimaciones!==1?"es":""} con ${o} mes${t.mesesMaximos!==1?"es":""} de datos reales. Se ensancha con el tiempo, y tanto más deprisa cuanto menos historial haya: tu gasto medio también es una estimación.`}const fo="financeapp_session",qd=["local","dropbox","firebase"];function jd(t){if(!t)return null;try{const e=JSON.parse(t);if(!e||!qd.includes(e.modo))return null;const a=Number(e.creadaEn),o=Number(e.ultimoUso);return!Number.isFinite(a)||!Number.isFinite(o)?null:{modo:e.modo,...typeof e.email=="string"?{email:e.email}:{},...typeof e.passphrase=="string"?{passphrase:e.passphrase}:{},creadaEn:a,ultimoUso:o}}catch{return null}}function Nd({storage:t,autoLogoutMinutos:e=()=>0,ahora:a=()=>Date.now(),graciaActiva:o=()=>!1}={}){const s=()=>t??(typeof localStorage<"u"?localStorage:null);function n(v){const g=s();if(g)try{v?g.setItem(fo,JSON.stringify(v)):g.removeItem(fo)}catch{}}function i(){const v=s();if(!v)return null;try{return jd(v.getItem(fo))}catch{return null}}function r(){const v=i();return v?(a()-v.ultimoUso)/6e4:null}function c(){const v=e();if(!Number.isFinite(v)||v<=0||o())return!1;const g=r();return g!==null&&g>=v}function l(){const v=i();return v?c()?(n(null),null):v:null}function u(v){const g=a(),b={modo:v.modo,...v.email?{email:v.email}:{},...v.passphrase?{passphrase:v.passphrase}:{},creadaEn:g,ultimoUso:g};return n(b),b}function d(){const v=i();v&&n({...v,ultimoUso:a()})}function p(){n(null)}return{abrir:u,leer:l,tocar:d,cerrar:p,caducada:c,inactividadMinutos:r,get activa(){return l()!==null}}}const wn=["pointerdown","keydown","visibilitychange"];function Rd({sesion:t,onCaducada:e,intervaloMs:a=3e4,setIntervalImpl:o=setInterval,clearIntervalImpl:s=clearInterval,target:n=typeof document<"u"?document:void 0}){let i=!0;const r=()=>{i&&t.tocar()};for(const u of wn)n==null||n.addEventListener(u,r);const c=o(()=>{i&&t.caducada()&&(l(),t.cerrar(),e())},a);function l(){if(i){i=!1,s(c);for(const u of wn)n==null||n.removeEventListener(u,r)}}return l}const kd=[{minutos:0,etiqueta:"Nunca (solo manualmente)"},{minutos:15,etiqueta:"Tras 15 minutos de inactividad"},{minutos:60,etiqueta:"Tras 1 hora de inactividad"},{minutos:480,etiqueta:"Tras 8 horas de inactividad"},{minutos:10080,etiqueta:"Tras 7 días de inactividad"}],Ld="FinanceApp",Od=new TextEncoder().encode("financeapp-bio-passphrase-v1");function Sn(t){return new Uint8Array(new ArrayBuffer(t))}const go="financeapp_bio_credencial",vo="financeapp_bio_secreto",bo="financeapp_bio_ultimo_desbloqueo",Cn="financeapp_bio_gracia_min",Bd=5;function Hd(){return{create:t=>navigator.credentials.create(t),get:t=>navigator.credentials.get(t),async disponiblePlataforma(){if(typeof window>"u"||!window.PublicKeyCredential)return!1;try{return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch{return!1}}}}function fa(t){const e=t instanceof Uint8Array?t:new Uint8Array(t);let a="";for(const o of e)a+=String.fromCharCode(o);return btoa(a)}function ga(t){const e=atob(t),a=Sn(e.length);for(let o=0;o<e.length;o++)a[o]=e.charCodeAt(o);return a}function Gd(t){return fa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Vd(t){const e=t.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-t.length%4)%4);return ga(e)}function Mn(t){return t.getClientExtensionResults()}function Ud(t={}){const e=t.webauthn??Hd(),a=t.subtle??(typeof crypto<"u"?crypto.subtle:void 0),o=t.storage??(typeof localStorage<"u"?localStorage:void 0),s=t.ahora??(()=>Date.now()),n=t.randomBytes??(x=>crypto.getRandomValues(Sn(x)));function i(){if(!o)throw new Error("No hay almacenamiento local disponible.");return o}function r(){return e.disponiblePlataforma()}function c(){const x=o==null?void 0:o.getItem(go);if(!x)return null;try{const E=JSON.parse(x);return typeof E.credencialId!="string"||typeof E.salt!="string"?null:E}catch{return null}}function l(){return c()!==null}async function u(x){const E=await a.importKey("raw",x,"HKDF",!1,["deriveKey"]);return a.deriveKey({name:"HKDF",hash:"SHA-256",salt:new Uint8Array(0),info:Od},E,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function d(x,E){const M=n(12),I=await a.encrypt({name:"AES-GCM",iv:M},x,new TextEncoder().encode(E));return`${fa(M)}:${fa(I)}`}async function p(x,E){const[M,I]=E.split(":"),A=ga(M),q=ga(I),P=await a.decrypt({name:"AES-GCM",iv:A},x,q);return new TextDecoder().decode(P)}async function v(x,E){var T,k;if(!x)throw new Error("No hay clave de cifrado que envolver.");const M=n(32),I=n(32),A=n(16),q=await e.create({publicKey:{challenge:I,rp:{name:Ld},user:{id:A,name:"financeapp-local",displayName:"FinanceApp en este dispositivo"},pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"required"},extensions:{prf:{eval:{first:M}}},timeout:6e4}});if(!q)throw new Error("No se ha podido crear la credencial biométrica.");const P=Mn(q);if(!((T=P.prf)!=null&&T.enabled))throw new Error("Este dispositivo o navegador no admite desbloqueo con huella (falta soporte de la extensión PRF).");let w=((k=P.prf.results)==null?void 0:k.first)??null;if(w||(w=await g(q.rawId,M)),!w)throw new Error("El sensor no ha devuelto material de cifrado.");const $=await u(w),j=await d($,x),F={credencialId:Gd(q.rawId),salt:fa(M),modo:E,creadaEn:s()},D=i();D.setItem(go,JSON.stringify(F)),D.setItem(vo,j)}async function g(x,E){var I,A;const M=await e.get({publicKey:{challenge:n(32),allowCredentials:[{id:x,type:"public-key"}],userVerification:"required",extensions:{prf:{eval:{first:E}}},timeout:6e4}});return M?((A=(I=Mn(M).prf)==null?void 0:I.results)==null?void 0:A.first)??null:null}async function b(){const x=c();if(!x)throw new Error("No hay huella configurada en este dispositivo.");const E=o==null?void 0:o.getItem(vo);if(!E)throw new Error("No hay clave guardada. Vuelve a activar el desbloqueo con huella.");const M=await g(Vd(x.credencialId).buffer,ga(x.salt));if(!M)throw new Error("No se ha podido leer la huella. Inténtalo de nuevo o usa la clave.");const I=await u(M),A=await p(I,E);return f(),A}function y(){o==null||o.removeItem(go),o==null||o.removeItem(vo),o==null||o.removeItem(bo)}function f(){o==null||o.setItem(bo,String(s()))}function h(){const x=o==null?void 0:o.getItem(Cn);if(x==null)return Bd;const E=Number(x);return Number.isFinite(E)&&E>0?E:0}function C(x){o==null||o.setItem(Cn,String(Math.max(0,Math.floor(x)||0)))}function S(){if(!l())return!1;const x=h();if(x<=0)return!1;const E=o==null?void 0:o.getItem(bo),M=E?Number(E):NaN;return Number.isFinite(M)?s()-M<x*6e4:!1}return{disponible:r,registrada:l,leerCredencial:c,registrar:v,desbloquear:b,olvidar:y,marcarDesbloqueo:f,dentroDeGracia:S,graciaMinutos:h,configurarGracia:C}}function En(){if(typeof localStorage<"u"){const M=Mr();M.length>0&&console.info(`[FinanceApp] Recuperadas claves escritas fuera del espacio de nombres: ${M.join(", ")}`)}const t=Rr(),e=t.activo(),a=be(e),o=Es(localStorage,a),s=Fr({adapter:o}),n=Dr(),{applied:i}=s.load();i.length>0&&console.info(`[FinanceApp] Migraciones aplicadas: ${i.join(", ")} (esquema v${Xt})`),s.subscribe(M=>n.marcar(M));function r(){var I,A,q,P,w;const M=globalThis;(A=(I=M.FirebaseService)==null?void 0:I.isConnected)!=null&&A.call(I)&&((w=(P=(q=M.FirebaseService).uploadRegistroProyectos)==null?void 0:P.call(q))==null||w.catch($=>console.warn("[FinanceApp] No se ha podido subir la lista de proyectos:",$ instanceof Error?$.message:$)))}const c={listar:()=>t.listar(),activo:()=>t.listar().find(M=>M._id===e)??t.listar()[0],colecciones:Zt.filter(M=>M!=="config"),crear:M=>{const I=t.crear(M);return r(),I},renombrar:(M,I)=>{t.renombrar(M,I),r()},duplicar:(M,I)=>{const A=t.duplicar(M,I);return r(),A},eliminar:M=>{t.eliminar(M),r()},cambiarA:M=>t.establecerActivo(M),fusionarRemotos:M=>t.fusionarRemotos(M),importarDesde:(M,I)=>{const A=kr(localStorage,M,I),q=Lr(A),P=[];for(const w of I){const $=q[w];if(!Array.isArray($)||$.length===0)continue;const j=s.get(w);s.set(w,[...j,...$]),P.push(w)}return P.length>0&&n.marcar("importado-de-otro-proyecto"),{importadas:P}}},l=Br(s);typeof window<"u"&&vc(window);const u=Ud(),d=Nd({autoLogoutMinutos:()=>{var I,A;const M=(A=(I=globalThis.State)==null?void 0:I.get)==null?void 0:A.call(I,"config");return Number((M==null?void 0:M.autoLogoutMinutos)??s.get("config").autoLogoutMinutos??0)},graciaActiva:()=>u.dentroDeGracia()}),p=Ad(s),v=Pd(s),g=zl(p),b=Wl(s),y=hc({isEnabled:M=>l.isEnabled(M)}),f=ic({flags:l,rutasExtra:()=>y.flagPorRuta()}),h=Ur({flags:l,onChange:()=>{var M,I;y.attachToShell(),f.apply(),(I=(M=globalThis.Router)==null?void 0:M.rerender)==null||I.call(M)}}),C=tc({proyectos:c}),S=()=>{var I,A,q,P,w,$;const M=globalThis;if((A=(I=M.State)==null?void 0:I.load)==null||A.call(I),((P=(q=M.Router)==null?void 0:q.current)==null?void 0:P.call(q))==="dashboard")try{($=(w=M.DashboardModule)==null?void 0:w.render)==null||$.call(w)}catch(j){console.error("[FinanceApp] No se ha podido repintar el cuadro de mando tras el cambio:",j)}};function x(){const I=globalThis.FinanceMath;if(!I){console.error("[informe] FinanceMath no está cargado");return}const A=ot(),q=s.get("config"),P=s.get("accounts").filter(N=>N.activo),w=s.get("expenses"),$=s.get("loans"),j=s.get("nominas"),F=q.contarImprevistos!==!1;let D=null;const T=(N,G=!1)=>(V,K,Q=A)=>I.generarExtracto($,w,s.get("accounts"),{...q,dashboardStart:V,dashboardEnd:K,fechaReferencia:Q,corregirConSaldoReal:G,...N?{reservaImprevistos:N}:{}},null,j,s.get("inflacion")),k=T(null),R={generarExtracto:k,gastos:w,prestamos:$,movimientos:s.get("transacciones"),hoy:A};let z=null;try{const N=A.slice(0,7),G=k(`${N}-01`,Ut(N));z=Fa(R,G).estimacion,F&&(D=ns(R,G))}catch(N){console.error("[informe] Sin estimación de imprevistos:",N)}const L=T(D),O=c.activo().nombre;Hi({hoy:A,proyecto:O,construir:(N,G)=>tr(Ui({desde:N,hasta:G,hoy:A,proyecto:O,cuentas:P,gastos:w,prestamos:$,generarExtracto:L,saldoEnFecha:(V,K)=>I.saldoEnFecha(V,K),ultimoSaldoConocido:(V,K)=>I.fechaUltimoSaldoConocido([V],K)??"",imprevistos:z,contarImprevistos:F,cuadroDeMando:(()=>{var V;try{const K=T(D,q.corregirConSaldoReal===!0)(N,G,A);if(K.length===0)return null;const Q=Number(((V=K[K.length-1])==null?void 0:V.saldoAcum)??NaN);return Number.isFinite(Q)?{saldoFinal:Q}:null}catch{return null}})()}))})}const E=nc({store:s,onDatosCambiados:S});return y.register(Pc({store:s,onDatosCambiados:S})),y.register(kc({store:s,onDatosCambiados:S})),y.register(ul({store:s,onDatosCambiados:S})),y.register(Ed({store:s,ledger:p,tags:v,precision:g,adjuster:b,onDatosCambiados:S})),y.register($c({store:s,onDatosCambiados:S})),{version:Xt,core:Nn,engine:{generarExtracto:Oo,recomputarSaldoAcum:Ln,saldoHoy:On,sumarPorTags:Bo,providers:{proyectarGastos:Fe,proyectarPrestamos:Ma,proyectarTransferencias:To,proyectarNominas:Ea,proyectarInteresesCuentas:qo,proyectarAportaciones:zo,proyectarRetencionesFiscales:jo,proyectarInflacionGastos:No,proyectarPerdidaAhorro:Ro},analysis:Vn,margins:Xn,avisos:ai,dashboard:vi,mes:Ii,precisionSaldo:_i},store:s,flags:l,featureRegistry:{all:Jt,porGrupo:zs},ui:{tarjetaMes:ji,abrirHistoricoMeses:Oi,abrirCrearInforme:()=>x(),openFeatures:h.open,openProyectos:C.open,openPersonas:E.open,applyGating:f.apply,watchGating:()=>f.observar(),instalarDeshacer:()=>cc({store:s,rerender:()=>{var I,A,q,P;const M=globalThis;(A=(I=M.State)==null?void 0:I.load)==null||A.call(I),(P=(q=M.Router)==null?void 0:q.rerender)==null||P.call(q)}}),avisoGuardado:null,instalarBuscador:()=>pc({estado:()=>({accounts:s.get("accounts"),expenses:s.get("expenses"),loans:s.get("loans"),nominas:s.get("nominas"),transacciones:s.get("transacciones")}),rutasDisponibles:()=>y.routes(),navegar:M=>{var I,A;return(A=(I=globalThis.Router)==null?void 0:I.navigate)==null?void 0:A.call(I,M)}})},app:y,session:Object.assign(d,{vigilar:M=>Rd({sesion:d,onCaducada:M}),opciones:kd}),biometria:u,cambios:n,datos:{colecciones:Zt,snapshot:()=>({...As(o),[Ps]:Xt}),aplicar:(M,{sellar:I=!0}={})=>{const A=I?(P,w)=>o.set(P,w):(P,w)=>{const $=globalThis.StorageAdapter;$!=null&&$.setRestaurando?$.setRestaurando(P,w):o.set(P,w)},q=Tr(A,M);for(const P of Ss)M[P]!==void 0&&M[P]!==null&&A(`${At}${P}`,M[P]);return q.length>0&&A(Ne,jr(M,Xt)),s.load(),n.marcar("copia-restaurada"),q},faltantes:M=>zr(M),esVacioOPorDefecto:()=>qr(As(o)),recargar:()=>{s.load(),n.marcar("recarga-externa")}},proyectos:c,accounting:{ledger:p,tags:v,precision:g,adjuster:b,sugerirAjuste:ro,medirVariabilidad:Dd,bandaDeConfianza:Td,bandaAcumulada:In,describirBanda:zd}}}function Yd(){try{const t=En();return window.FinanceApp=t,t}catch(t){const e=t;return window.FinanceAppError={mensaje:(e==null?void 0:e.message)??String(t),stack:e==null?void 0:e.stack},console.error("[FinanceApp] El paquete nuevo no pudo arrancar:",t),null}}const gt=typeof window<"u"?Yd():null;if(gt){let t=!1;const e=()=>{var s,n,i;if(gt.app.attachToShell(),gt.ui.applyGating(),!t){t=!0,gt.ui.watchGating(),gt.ui.instalarDeshacer(),gt.ui.instalarBuscador();const r=globalThis,c=()=>{var p,v,g,b;return(v=(p=r.FirebaseService)==null?void 0:p.isConnected)!=null&&v.call(p)?r.FirebaseService:(b=(g=r.DropboxService)==null?void 0:g.isConnected)!=null&&b.call(g)?r.DropboxService:null};gt.ui.avisoGuardado=bc({cambios:gt.cambios,hayDestino:()=>c()!==null,guardar:async()=>{const p=c();if(!(p!=null&&p.uploadBackup))throw new Error("No hay ningún destino de copia conectado.");const v=globalThis.AuthModule;v!=null&&v.guardarEnNube?await v.guardarEnNube():await p.uploadBackup()}});const l=document.getElementById("sidebar-proyecto-activo"),u=document.getElementById("sidebar-proyecto-activo-nombre");l&&u&&(u.textContent=gt.proyectos.activo().nombre,l.classList.remove("hidden"),l.addEventListener("click",()=>gt.ui.openProyectos())),(s=document.getElementById("btn-proyectos"))==null||s.addEventListener("click",()=>gt.ui.openProyectos());const d=gt.store.get("config").archivoMigracion011;if(d&&!d.avisado&&d.desactivados+d.amortizaciones.length>0){const p=d.desactivados+d.amortizaciones.length,v=globalThis.UI;setTimeout(()=>{var g;return(g=v==null?void 0:v.toast)==null?void 0:g.call(v,`Se han desactivado ${p} elemento${p===1?"":"s"} que venía${p===1?"":"n"} de un supuesto. Búscalos con la etiqueta «supuesto-archivado».`,"warn")},1500),gt.store.patchConfig({archivoMigracion011:{...d,avisado:!0}})}(n=document.getElementById("btn-personas"))==null||n.addEventListener("click",()=>gt.ui.openPersonas()),(i=document.getElementById("btn-informe"))==null||i.addEventListener("click",()=>gt.ui.abrirCrearInforme())}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e(),document.addEventListener("click",s=>{const n=s.target;n!=null&&n.closest(".nav-btn[data-view]")&&setTimeout(e,0)}),window.addEventListener(Ms,()=>{if(document.getElementById("aviso-sin-espacio"))return;const s=document.querySelector(".view-container");if(!(s!=null&&s.parentElement))return;const n=document.createElement("div");n.id="aviso-sin-espacio",n.setAttribute("role","alert"),n.className="card",n.style.cssText="border:1px solid var(--red);background:rgba(255,77,109,0.09);padding:10px 16px;margin:10px 20px 0;font-size:13px;display:flex;gap:12px;align-items:center;flex-wrap:wrap";const i=document.createElement("span");i.style.flex="1",i.textContent="No se ha podido guardar: el almacenamiento de este navegador está lleno o bloqueado. Los últimos cambios pueden perderse al recargar. Exporta una copia ahora.";const r=document.createElement("button");r.className="btn-primary btn-sm",r.textContent="Exportar copia",r.addEventListener("click",()=>{var c,l;return(l=(c=globalThis.DataIO)==null?void 0:c.exportJSON)==null?void 0:l.call(c)}),n.append(i,r),s.parentElement.insertBefore(n,s)});let a=null;const o=`${be(gt.proyectos.activo()._id)}${At}`;window.addEventListener("storage",s=>{!s.key||!s.key.startsWith(o)||s.key.endsWith("_modificadoEn")||s.key.endsWith("_schemaVersion")||(a&&clearTimeout(a),a=setTimeout(()=>{var i,r,c;a=null,gt.store.load(),((i=document.getElementById("modal-overlay"))==null?void 0:i.classList.contains("hidden"))===!1||(c=(r=globalThis.Router)==null?void 0:r.rerender)==null||c.call(r)},150))})}return ba.bootstrap=En,Object.defineProperty(ba,Symbol.toStringTag,{value:"Module"}),ba}({});
//# sourceMappingURL=financeapp-core.js.map
