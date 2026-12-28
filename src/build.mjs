// Gera index.html (na raiz do projeto) a partir dos módulos de src/. Uso: node src/build.mjs [PERM]
import {readFileSync as r,writeFileSync as w} from 'node:fs';
import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const S=dirname(fileURLToPath(import.meta.url)),R=join(S,'..'),PERM=process.argv[2]||'0.85';
const parts=['a_head.html','m1_core.js','m1b_caldnav.js','m2_mach.js','m2b_agua.js','m2c_bombas.js','m2d_doce.js','m2e_fuga.js','m2f_guincho.js','m2g_saidas.js','m2h_claraboia.js','m3_sets.js','m3a_moveis.js','m3b_rooms.js','m3k_banhos.js','m3c_nav.js','m3d_interiores.js','m3e_musica.js','m3f_cordas.js','m3g_arco.js','m3h_bussola.js','m3i_acabam.js','m3l_refino.js','m3j_conexoes.js','m3m_corredores.js','m3b1_casco.js','m3o_embarque.js','m3p_salas.js','m3p2_dinamos.js','m3n_toques.js','m3q_detalhes.js','m3r_terceira.js','m3s_maquinas.js','m3t_quarteto.js','m3u_pecas.js','m3u1_brinq.js','m3v_jogos.js','m3w_carga.js','m3z_porao.js','m3zb_cafe.js','m3zc_portas.js','m3zm_passagem.js','m3zn_longe.js','m3zd_cozinha.js','m3zo_servico.js','m3zp_scotland.js','m3zq_copas.js','m3zr_coz3.js','m3zs_rest.js','m3zt_comis.js','m3zu_cama.js','m3zv_dorm.js','m3zw_passd.js','m3zx_maqref.js','m3zy_copa1.js','m3zz_escd.js','m3zz_hosp.js','m3zz_escob.js','m3zz_escos.js','m3zz_copal.js','m3zz_esc3v.js','m3zz_esc3f.js','m3zz_esc3p.js','m3zz_servf.js','m3zz_banel.js','m3zz_turco.js','m3zz_corr3f.js','m3zz_corr3g.js','m3zz_barb.js','m3zz_criad.js','m3zz_cinza.js','m3zz_prov.js','m3zz_corre.js','m3zz_corrb.js','m3ze_lumin.js','m3zf_lunetas.js','m3zg_revisao.js','m3zi_squash.js','m3zj_pianos.js','m3zk_desenho.js','m3zl_suite.js','m3x_elevador.js','m3y_leitos.js','m4_data.js','m4b_busca.js','m5_app.js'];
/* entre um módulo e outro, a montagem devolve a vez ao navegador (mntVez, em m1_core.js) */
const VEZ='\nawait mntVez();\n',i1=parts.indexOf('m1b_caldnav.js');
let s=parts.map((f,i)=>(i>=i1?VEZ:'')+r(join(S,f),'utf8')).join('').replaceAll('__PERM__',PERM);
s=s.replace('/*@@CMD@@*/',()=>r(join(S,'m6_cmd.js'),'utf8')+VEZ+r(join(S,'m6b_acessos.js'),'utf8')+VEZ+r(join(S,'m6c_instr.js'),'utf8')+VEZ+r(join(S,'m6d_mapa.js'),'utf8')+VEZ+r(join(S,'m6e_mobilia.js'),'utf8')+VEZ+r(join(S,'m6f_destrocos.js'),'utf8')+VEZ+r(join(S,'m6g_portoes.js'),'utf8')+VEZ+r(join(S,'m6h_andar.js'),'utf8')+VEZ+r(join(S,'m6i_turcos.js'),'utf8')+VEZ+r(join(S,'m6i_ventila.js'),'utf8')+VEZ+r(join(S,'m6j_noite.js'),'utf8')+VEZ+r(join(S,'m6k_voltar.js'),'utf8')+VEZ+r(join(S,'m6l_guindastes.js'),'utf8')+VEZ+r(join(S,'m6m_tripula.js'),'utf8')+VEZ+r(join(S,'m6n_proa.js'),'utf8')+VEZ+r(join(S,'m6o_cabos.js'),'utf8')+VEZ+r(join(S,'m6p_lateral.js'),'utf8')+VEZ+r(join(S,'m6q_lanternas.js'),'utf8')+VEZ+r(join(S,'m6r_gavea.js'),'utf8')+VEZ+r(join(S,'m6s_grades.js'),'utf8')+VEZ+r(join(S,'m6t_planta.js'),'utf8')+VEZ+r(join(S,'m6u_teto.js'),'utf8'));
for(const f of ['iceberg']){const tag=`<script src="assets/models/${f}.js"></script>`;
 if(!s.includes(tag))throw new Error('falta '+tag);s=s.replace(tag,()=>'<script>'+r(join(R,'assets/models',f+'.js'),'utf8')+'</script>');}
const out=process.argv.includes('--out')?process.argv[process.argv.indexOf('--out')+1]:join(R,'index.html');
w(out,s);
// checagem de sintaxe de cada <script> inline
/* impressões digitais dos arquivos do uso offline, para o sw.js não baixar de novo o que não mudou */
if(out===join(R,'index.html')){const {createHash}=await import('node:crypto'),f=join(R,'sw.js'),t=r(f,'utf8'),core=/const CORE=\[([\s\S]*?)\];/.exec(t)[1].match(/'[^']+'/g).map(q=>q.slice(1,-1)),H={};
 for(const u of core)if(/\./.test(u)&&/\w$/.test(u)&&u!=='index.html')H[u]=createHash('sha256').update(r(join(R,u))).digest('hex').slice(0,12);
 const t2=t.replace(/const HASH=\{[^}]*\};/,()=>'const HASH='+JSON.stringify(H)+';');if(!/const HASH=\{/.test(t))throw new Error('sw.js sem HASH');if(t2!==t)w(f,t2);}
const vm=await import('node:vm');let n=0;
for(const m of s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)){try{new vm.Script(m[1]);n++;}catch(e){console.error('ERRO de sintaxe no script',n,e.message);process.exit(1);}}
console.log('OK',out,s.length,'bytes,',n,'scripts');
