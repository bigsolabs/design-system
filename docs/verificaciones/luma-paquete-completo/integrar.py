from pathlib import Path
import shutil,re,os,json
b=Path('/private/tmp/bigso-luma-p0-completo');lib=b/'biblioteca';base=lib/'projects/ui-angular/src/lib/spartan'
preserve={p.relative_to(base):p.read_bytes() for p in [base/'sidebar/lib/hlm-sidebar.service.ts',base/'sidebar/lib/hlm-sidebar.token.ts']}
for folder in (b/'generado/src/spartan').iterdir():
 name=folder.name;dest=base/name;shutil.copytree(folder/'src',dest,dirs_exist_ok=True)
 for f in dest.rglob('*.ts'):
  s=re.sub(r"'@spartan-ng/helm/([\w-]+)'",lambda m:"'"+Path(os.path.relpath(base/m[1]/'index',f.parent)).as_posix()+"'",f.read_text());f.write_text(s)
for path,content in preserve.items():(base/path).write_bytes(content)
# Internal layout dependencies remain internal. Required P0 recipes become public.
p=lib/'projects/ui-angular/src/public-api.ts';s=p.read_text()
for name in ['field','label','textarea','native-select','checkbox','dropdown-menu','breadcrumb','pagination','alert','skeleton']:
 s+="\nexport * from './lib/spartan/"+name+"/index';"
p.write_text(s+'\n')
# Native controlled wrappers no longer mutate incoming values.
p=lib/'projects/ui-angular/src/lib/text-field/text-field.component.ts';p.write_text(p.read_text().replace('    this.value = nextValue;\n',''))
p=lib/'projects/ui-angular/src/lib/checkbox/checkbox.component.ts';p.write_text(p.read_text().replace('      this.indeterminate = false;\n',''))
p=lib/'projects/ui-angular/src/lib/form-controls.spec.ts';s=p.read_text().replace("expect(field.value).toBe('carlos@example.com');","expect(field.value).toBe('');").replace('expect(checkbox.indeterminate).toBe(false);','expect(checkbox.indeterminate).toBe(true);').replace('expect(checkbox.ariaChecked).toBeNull();',"expect(checkbox.ariaChecked).toBe('mixed');");p.write_text(s)
# Luma native select and checkbox use Forms. Match the existing Angular baseline.
p=lib/'package.json';j=json.loads(p.read_text());j['peerDependencies']['@angular/forms']='22.3.0';j['devDependencies']['@angular/forms']='22.3.0';p.write_text(json.dumps(j,indent=2)+'\n')
