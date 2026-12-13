from pathlib import Path
import json,re,subprocess,sys
root=Path(__file__).resolve().parents[1]
if len(sys.argv) not in [2, 3]:
 raise SystemExit(f'Uso: {sys.argv[0]} TAR_UI [RAÍZ_REPO_UI]')
artifact=Path(sys.argv[1])
ui_root=Path(sys.argv[2]) if len(sys.argv)==3 else None
listing=subprocess.check_output(['tar','-xOf',str(artifact),'package/dist/types/bigso-ui.d.ts'],text=True)
source=(root/'docs/catalogo-p0.md').read_text()
public_names=set(re.findall(r'^export (?:declare )?(?:class|const|type|interface|function) (\w+)',listing,re.M))
for group in re.findall(r'^export \{([^}]+)\}',listing,re.M):
 for name in group.split(','):
  public_names.add(name.strip().split()[-1])

mapping={'C01':['BigsoButtonComponent','HlmButtonImports'],'C02':['BigsoButtonComponent','BigsoIconComponent'],'C03':['HlmInputImports','BigsoTextFieldComponent'],'C04':['HlmFieldImports','HlmLabelImports'],'C05':['HlmNativeSelectImports'],'C06':['HlmTextareaImports'],'C07':['HlmCheckboxImports','BigsoCheckboxComponent'],'C13':['HlmCardImports'],'C14':['BigsoBadgeComponent'],'C17':['HlmDialogImports'],'C19':['HlmDropdownMenuImports'],'C24':['HlmBreadcrumbImports','BigsoLinkComponent'],'C25':['BigsoPaginationComponent'],'C26':['HlmTableImports'],'C27':['BigsoNoticeComponent'],'C29':['HlmSkeletonImports'],'C31':['BigsoAdminLayoutComponent'],'C35':['BigsoLinkComponent'],'B01':['BigsoAdminLayoutComponent'],'B02':['BigsoAdminLayoutComponent','BigsoProfileMenuComponent'],'B03':['BigsoPageHeaderComponent'],'B04':['BigsoFilterToolbarComponent'],'B05':['BigsoDataTableComponent'],'B06':['BigsoCollectionEmptyComponent'],'B07':['BigsoCollectionErrorComponent'],'B08':['BigsoCollectionLoadingComponent'],'L01':['BigsoAdminLayoutComponent'],'L03':['BigsoPageHeaderComponent','BigsoFilterToolbarComponent','BigsoDataTableComponent','HlmDialogImports']}
# Rutas reales de las demostraciones; no implican que cada variante esté probada.
ejemplos={
 'C01':'main.ts','C02':'main.ts','C03':'clients.ts','C04':'clients.ts',
 'C05':'clients.ts','C06':'clients.ts','C07':'main.ts','C13':'surfaces.ts',
 'C14':'surfaces.ts','C17':'clients.ts','C19':'main.ts','C24':'main.ts',
 'C25':'main.ts','C26':'main.ts','C27':'surfaces.ts','C29':'main.ts',
 'C31':'main.ts','C35':'clients.ts','B01':'clients.ts','B02':'clients.ts',
 'B03':'clients.ts','B04':'clients.ts','B05':'clients.ts','B06':'blocks.ts',
 'B07':'blocks.ts','B08':'blocks.ts','L01':'clients.ts','L03':'clients.ts',
}
items=[]
for line in source.splitlines():
 m=re.match(r'^\| ([CB]\d+) \| ([^|]+) \|',line)
 if m:
  ident,name=m.groups(); items.append({'id':ident,'nombre':name.strip(),'categoria':'componente' if ident[0]=='C' else 'bloque'})
for ident,name in [('L01','Application Shell'),('L03','Collection CRUD')]:items.append({'id':ident,'nombre':name,'categoria':'layout'})
for item in items:
 exports=mapping[item['id']]; missing=[x for x in exports if not re.search(r'\b'+re.escape(x)+r'\b',listing)]
 if missing:raise SystemExit(f"{item['id']}: exports ausentes {missing}")
 item.update({'estado':'piloto','exports':exports,'paquete':'@bigso/ui','documentacion':'docs/catalogo-p0.md','ejemplo':'apps/p0-demo/src/'+ejemplos[item['id']],'pruebas': ('docs/verificaciones/luma-css-formularios-botones.md' if item['id'] in ['C01','C02','C03','C04','C05','C06','C07'] else 'docs/verificaciones/luma-superficies.md' if item['id'] in ['C13','C14','C27'] else 'docs/verificaciones/luma-bloques.md' if item['id'] in ['C19','C24','C25','C26','C29','B03','B04','B05','B06','B07','B08'] else 'docs/verificaciones/luma-crud.md'),'advertencia':'Integrado en UI como candidato local; la evidencia enlazada cubre la sección, no acredita todas las variantes ni estabilidad por ID.'})
# Los convenios y patrones enlazan sus casos en la matriz. Gallery tiene alcance documental.
demos_composicion={
 'LP01':'clients.ts','LP02':'clients.ts','LP03':'clients.ts','LP05':'surfaces.ts',
 'LP06':'clients.ts','LP07':'clients.ts','LP08':'clients.ts',
 **{ident:'clients.ts' for ident in ['P01','P02','P03','P04','P05','P07','P08','P10','P13','P14','P15','P16']},
}
for ident,name in [('LP01','Stack'),('LP02','Split'),('LP03','Grid'),('LP04','Gallery'),('LP05','Center'),('LP06','Cluster'),('LP07','Container'),('LP08','Level'),('P01','Navigation'),('P02','Filtering'),('P03','Search'),('P04','CRUD'),('P05','Forms'),('P07','Confirmation'),('P08','Feedback'),('P10','Responsive'),('P13','Data presentation'),('P14','Accessibility'),('P15','Overlays'),('P16','Theming')]:
 ficha='docs/fichas-p0-convenios-patrones.md#'+ident.lower()
 caso='docs/verificaciones/evidencia-catalogo-p0.md#'+ident.lower()
 demo=demos_composicion.get(ident)
 items.append({
  'id':ident,'nombre':name,'categoria':'convenio' if ident.startswith('LP') else 'patrón',
  'estado':'piloto' if demo else 'piloto-documental','exports':[],
  'documentacion':ficha,'ejemplo':'apps/p0-demo/src/'+demo if demo else ficha,
  'pruebas':caso if demo else None,'alcance_verificacion':caso,
  'advertencia':'Evidencia acotada al caso registrado.' if demo else 'Gallery está fuera de L03 y tiene ejemplo documental.',
 })

ids=[item['id'] for item in items]
if len(ids)!=48 or len(ids)!=len(set(ids)):
 raise SystemExit('El catálogo debe contener 48 IDs únicos.')
for item in items:
 for field in ['documentacion','ejemplo','pruebas','alcance_verificacion']:
  ref=item.get(field)
  if not ref:
   continue
  path, _, anchor=ref.partition('#')
  base=ui_root if path.startswith('apps/') else root
  if base is None:
   continue
  file=base/path
  if not file.is_file() or (anchor and f'id="{anchor}"' not in file.read_text()):
   raise SystemExit(f"{item['id']}: {field} inexistente: {ref}")
(root/'docs/catalogo-p0-generado.json').write_text(json.dumps({'artefacto':artifact.name,'elementos':items},ensure_ascii=False,indent=2)+'\n')
print('48 IDs únicos; 28 contratos con exports públicos comprobados; 19 composiciones con evidencia y 1 convenio documental.')
