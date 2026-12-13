const { createRequire }=require('module');const fs=require('fs');const path=require('path');
const req=createRequire('/Users/cmontes/BIGSO/mi-bigso-frontend/package.json');
const {createTreeWithEmptyWorkspace}=req('@nx/devkit/testing');
const generate=req('@spartan-ng/cli/src/generators/ui/generator.js').default;
(async()=>{const tree=createTreeWithEmptyWorkspace();tree.write('components.json',JSON.stringify({componentsPath:'src/spartan',importAlias:'@spartan-ng/helm',style:'luma'}));tree.write('angular.json',JSON.stringify({version:1,projects:{}}));tree.write('tsconfig.json',JSON.stringify({compilerOptions:{}}));tree.write('package.json',JSON.stringify({name:'luma-probe',dependencies:{'@angular/core':'22.3.0','@angular/cdk':'22.3.0','@ng-icons/core':'32.0.0','@ng-icons/lucide':'32.0.0','@spartan-ng/brain':'1.11.2'}}));
for(const name of ['utils','button','card','input','dialog','field','label','textarea','native-select','checkbox','badge','dropdown-menu','breadcrumb','pagination','table','alert','skeleton','sidebar','sheet','separator','tooltip','collapsible'])await generate(tree,{name,angularCli:true,installPeerDependencies:false});
for(const c of tree.listChanges()){if(c.type!=='DELETE'){const dest=path.join('/private/tmp/bigso-luma-p0-completo/generado',c.path);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,c.content);}}
console.log('Generadas recetas oficiales Luma sin ejecutar tareas de instalación.');})();
