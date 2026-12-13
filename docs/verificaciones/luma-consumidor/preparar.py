from pathlib import Path
import json,shutil,re,os
b=Path('/private/tmp/bigso-luma-viabilidad');lib=b/'biblioteca'
for name in ['utils','button','card','input','dialog']:
 dest=lib/'src'/name;shutil.copytree(b/'generado/src/spartan'/name/'src',dest,dirs_exist_ok=True)
 for f in dest.rglob('*.ts'):
  s=re.sub(r"'@spartan-ng/helm/(\w+)'",lambda m:"'"+Path(os.path.relpath(lib/'src'/m[1]/'index',f.parent)).as_posix()+"'",f.read_text());f.write_text(s)
(lib/'src/public-api.ts').write_text('\n'.join("export * from './"+name+"/index';" for name in ['button','card','input','dialog']))
(lib/'package.json').write_text(json.dumps({'name':'@bigso/luma-probe','version':'0.0.0-probe','private':True,'license':'MIT','peerDependencies':{'@angular/core':'22.3.0','@angular/common':'22.3.0','@angular/cdk':'22.3.0','@spartan-ng/brain':'1.11.2','@ng-icons/core':'32.0.0','@ng-icons/lucide':'32.0.0','class-variance-authority':'0.7.1','cn':'0.5.2','rxjs':'7.8.2'},'dependencies':{'tslib':'2.9.1'}},indent=2))
(lib/'ng-package.json').write_text(json.dumps({'dest':'dist','lib':{'entryFile':'src/public-api.ts'},'assets':['LICENSE.md']}))
shutil.copy2('/Users/cmontes/BIGSO/@bigso/ui-angular/tsconfig.json',lib/'tsconfig.json');shutil.copy2('/Users/cmontes/BIGSO/@bigso/ui-angular/projects/ui-angular/src/lib/spartan/LICENSE.md',lib/'LICENSE.md')
(lib/'node_modules').symlink_to('/Users/cmontes/BIGSO/@bigso/ui-angular/node_modules',target_is_directory=True)
consumer=b/'consumidor';shutil.copytree('/Users/cmontes/BIGSO/mi-bigso-frontend/templates/admin',consumer,ignore=shutil.ignore_patterns('node_modules','dist','package-lock.json'),dirs_exist_ok=True)
p=consumer/'package.json';j=json.loads(p.read_text());j['name']='bigso-luma-consumer';j['dependencies']['@bigso/luma-probe']='file:../biblioteca/dist/bigso-luma-probe-0.0.0-probe.tgz';j['dependencies']['@bigso/tokens']='file:../tokens/bigso-tokens-0.0.0-local.tgz';p.write_text(json.dumps(j,indent=2))
shutil.copytree('/private/tmp/bigso-admin-entrega.xVFZB4/node_modules/@bigso/tokens',b/'tokens',dirs_exist_ok=True)
