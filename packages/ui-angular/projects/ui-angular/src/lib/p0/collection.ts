import { ChangeDetectionStrategy, Component, computed, effect, input, output, TemplateRef, untracked } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowDown, lucideArrowUp, lucideChevronsUpDown } from '@ng-icons/lucide';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BigsoButtonComponent } from '../button/button.component';
import { BigsoLinkComponent } from '../link/link.component';
import { BigsoNoticeComponent } from '../notice/notice.component';
import { HlmCardImports } from '../spartan/card/index';
import { HlmInputImports } from '../spartan/input/index';
import { HlmNativeSelectImports } from '../spartan/native-select/index';
import { HlmBreadcrumbImports } from '../spartan/breadcrumb/index';
import { HlmPaginationImports } from '../spartan/pagination/index';
import { HlmSkeletonImports } from '../spartan/skeleton/index';
import { HlmTableImports } from '../spartan/table/index';
import { HlmDropdownMenuImports } from '../spartan/dropdown-menu/index';
import { HlmButtonImports } from '../spartan/button/index';

export interface BigsoCollectionFilter { readonly query: string; readonly status: string; }
export interface BigsoCollectionColumn { readonly key:string; readonly label:string; readonly sortable?:boolean; readonly numeric?:boolean; }
export interface BigsoCollectionRow { readonly id:string; readonly label:string; readonly cells:Readonly<Record<string,string|number>>; }
export interface BigsoCollectionSort { readonly key:string; readonly direction:'asc'|'desc'; }
export interface BigsoCollectionAction { readonly id:string; readonly label:string; readonly disabled?:boolean; }
export interface BigsoCollectionCellContext { $implicit:BigsoCollectionRow; column:BigsoCollectionColumn; }
export interface BigsoBreadcrumbItem { readonly label:string; readonly href?:string; }

@Component({selector:'bigso-page-header',imports:[BigsoButtonComponent,BigsoLinkComponent,HlmBreadcrumbImports],changeDetection:ChangeDetectionStrategy.OnPush,template:`
<header class="mb-6 grid gap-3">@if(breadcrumbs().length){<nav hlmBreadcrumb aria-label="Jerarquía de página"><ol hlmBreadcrumbList>@for(item of breadcrumbs();track $index){@if(!$first){<li hlmBreadcrumbSeparator></li>}<li hlmBreadcrumbItem>@if(item.href){<bigso-link [href]="item.href">{{ item.label }}</bigso-link>}@else{<span hlmBreadcrumbPage>{{ item.label }}</span>}</li>}</ol></nav>}
<div class="flex flex-wrap items-start justify-between gap-4"><div class="min-w-0">@switch(headingLevel()){ @case(2){<h2 class="text-2xl font-semibold">{{ title() }}</h2>} @case(3){<h3 class="text-2xl font-semibold">{{ title() }}</h3>} @default{<h1 class="text-2xl font-semibold">{{ title() }}</h1>} }@if(description()){<p class="text-muted-foreground">{{ description() }}</p>}</div>@if(actionLabel()){<bigso-button (click)="action.emit()">{{ actionLabel() }}</bigso-button>}</div><ng-content select="[bigsoPageHeaderSecondary]" /></header>`})
export class BigsoPageHeaderComponent { readonly title=input.required<string>();readonly description=input('');readonly actionLabel=input('');readonly breadcrumbs=input<readonly BigsoBreadcrumbItem[]>([]);readonly headingLevel=input<1|2|3>(1);readonly action=output<void>(); }

@Component({selector:'bigso-filter-toolbar',imports:[ReactiveFormsModule,BigsoButtonComponent,HlmInputImports,HlmNativeSelectImports],changeDetection:ChangeDetectionStrategy.OnPush,template:`
<form class="mb-4 flex flex-wrap items-end gap-4" (submit)="$event.preventDefault(); submit()" aria-label="Filtros de colección"><div class="grid min-w-0 flex-1 gap-2"><label [for]="id()+'-search'">{{ searchLabel() }}</label><input hlmInput [id]="id()+'-search'" type="search" class="min-h-11" [formControl]="query" /></div>
<div class="grid gap-2"><label [for]="id()+'-status'">Estado</label><hlm-native-select [selectId]="id()+'-status'" selectClass="min-h-11" [formControl]="status">@for(option of statusOptions();track option.value){<option hlmNativeSelectOption [value]="option.value">{{ option.label }}</option>}</hlm-native-select></div><bigso-button type="submit">Buscar</bigso-button><bigso-button variant="secondary" (click)="clear()">Limpiar filtros</bigso-button>
</form><p role="status" class="mb-4 text-sm text-muted-foreground">{{ total() }} resultados. @if(value().query){Búsqueda: {{ value().query }}.} @if(value().status){Estado: {{ statusLabel() }}.}</p>`})
export class BigsoFilterToolbarComponent {
 readonly id=input.required<string>();readonly value=input<BigsoCollectionFilter>({query:'',status:''});readonly total=input(0);readonly searchLabel=input('Buscar por nombre o correo');readonly statusOptions=input<readonly {value:string;label:string}[]>([{value:'',label:'Todos'}]);readonly filterChange=output<BigsoCollectionFilter>();
 readonly query=new FormControl('',{nonNullable:true});readonly status=new FormControl('',{nonNullable:true});readonly statusLabel=computed(()=>this.statusOptions().find(x=>x.value===this.value().status)?.label??this.value().status);
 constructor(){effect(()=>{const value=this.value();untracked(()=>{this.query.setValue(value.query,{emitEvent:false});this.status.setValue(value.status,{emitEvent:false});});});}
 submit():void {this.filterChange.emit({query:this.query.value.trim(),status:this.status.value});} clear():void {this.filterChange.emit({query:'',status:''});}
}

@Component({selector:'bigso-pagination',imports:[HlmPaginationImports,BigsoButtonComponent],changeDetection:ChangeDetectionStrategy.OnPush,template:`
<nav hlmPagination [aria-label]="label()" class="mt-4"><ul hlmPaginationContent class="flex-wrap"><li hlmPaginationItem><bigso-button variant="secondary" [disabled]="pageCount()===0 || page()<=1" (click)="pageChange.emit(page()-1)">Anterior</bigso-button></li><li hlmPaginationItem><span aria-live="polite">Página {{ pageCount()===0 ? 0 : page() }} de {{ pageCount() }}</span></li><li hlmPaginationItem><bigso-button variant="secondary" [disabled]="pageCount()===0 || page()>=pageCount()" (click)="pageChange.emit(page()+1)">Siguiente</bigso-button></li></ul></nav>`})
export class BigsoPaginationComponent {readonly page=input(1);readonly total=input(0);readonly pageSize=input(5);readonly label=input('Páginas de la colección');readonly pageChange=output<number>();readonly pageCount=computed(()=>Math.ceil(Math.max(0,this.total())/Math.max(1,this.pageSize())));}

@Component({selector:'bigso-collection-empty',imports:[HlmCardImports,BigsoButtonComponent],changeDetection:ChangeDetectionStrategy.OnPush,template:`<section hlmCard><div hlmCardContent class="grid justify-items-start gap-4 pt-6"><h2 class="text-lg font-semibold">{{ kind()==='empty' ? 'Todavía no hay registros' : 'No se encontraron resultados' }}</h2><p class="text-muted-foreground">{{ kind()==='empty' ? 'Comienza creando el primer registro.' : 'Prueba otra búsqueda o limpia los filtros.' }}</p>@if(actionLabel()){<bigso-button (click)="action.emit()">{{ actionLabel() }}</bigso-button>}</div></section>`})
export class BigsoCollectionEmptyComponent {readonly kind=input<'empty'|'no-results'>('empty');readonly actionLabel=input('');readonly action=output<void>();}

@Component({selector:'bigso-collection-error',imports:[BigsoNoticeComponent,BigsoButtonComponent],changeDetection:ChangeDetectionStrategy.OnPush,template:`<bigso-notice tone="error" title="No se pudo cargar la colección" [action]="true">{{ message() }}<bigso-button bigsoNoticeAction variant="secondary" (click)="retry.emit()">Reintentar</bigso-button></bigso-notice>`})
export class BigsoCollectionErrorComponent {readonly message=input('Inténtalo de nuevo.');readonly retry=output<void>();}

@Component({selector:'bigso-collection-loading',imports:[HlmCardImports,HlmSkeletonImports],changeDetection:ChangeDetectionStrategy.OnPush,template:`<section hlmCard aria-busy="true" aria-label="Cargando colección"><div hlmCardContent class="grid gap-4 pt-6"><p role="status">Cargando registros…</p><div aria-hidden="true" class="grid gap-4">@for(row of placeholders;track row){<div hlmSkeleton class="h-11 w-full motion-reduce:animate-none"></div>}</div></div></section>`})
export class BigsoCollectionLoadingComponent {readonly placeholders=[0,1,2,3,4];}

@Component({selector:'bigso-data-table',imports:[NgTemplateOutlet,NgIcon,HlmCardImports,HlmTableImports,HlmButtonImports,HlmDropdownMenuImports,BigsoPaginationComponent,BigsoCollectionEmptyComponent,BigsoCollectionErrorComponent,BigsoCollectionLoadingComponent],providers:[provideIcons({lucideArrowDown,lucideArrowUp,lucideChevronsUpDown})],changeDetection:ChangeDetectionStrategy.OnPush,template:`
<section [attr.aria-label]="caption()+' — estado de la colección'" [attr.aria-busy]="state()==='loading'" class="min-w-0" data-slot="collection-region" tabindex="-1">
@switch(state()){@case('loading'){<bigso-collection-loading/>}@case('error'){<bigso-collection-error [message]="errorMessage()" (retry)="retry.emit()"/>}@default{
@if(rows().length){<div hlmCard><div hlmTableContainer role="region" tabindex="0" [attr.aria-label]="caption()" class="focus-visible:outline-2 focus-visible:outline-ring"><table hlmTable><caption hlmCaption class="sr-only">{{ caption() }}</caption><thead hlmTHead><tr hlmTr class="border-border">@for(column of columns();track column.key){<th hlmTh scope="col" [attr.aria-sort]="column.sortable && sort()?.key===column.key ? sort()?.direction==='asc' ? 'ascending' : 'descending' : null">@if(column.sortable){<button hlmBtn type="button" variant="ghost" class="min-h-11" [attr.aria-label]="'Ordenar por '+column.label" (click)="sortChange.emit({key:column.key,direction:sort()?.key===column.key && sort()?.direction==='asc' ? 'desc' : 'asc'})">{{ column.label }} <ng-icon [name]="sort()?.key===column.key ? (sort()?.direction==='asc' ? 'lucideArrowUp' : 'lucideArrowDown') : 'lucideChevronsUpDown'" aria-hidden="true" /></button>}@else{ {{ column.label }} }</th>}@if(actions().length){<th hlmTh scope="col">Acciones</th>}</tr></thead><tbody hlmTBody>@for(row of rows();track row.id){<tr hlmTr class="border-border motion-reduce:transition-none">@for(column of columns();track column.key){<td hlmTd [class.text-end]="column.numeric">@if(cellTemplates()[column.key];as cell){<ng-container [ngTemplateOutlet]="cell" [ngTemplateOutletContext]="{$implicit:row,column:column}"/>}@else{ {{ row.cells[column.key] ?? '—' }} }</td>}@if(actions().length){<td hlmTd><button hlmBtn type="button" variant="ghost" class="min-h-11" [hlmDropdownMenuTrigger]="menu" [attr.aria-label]="'Acciones de '+row.label" [attr.data-row-action-trigger]="row.id">Acciones</button><ng-template #menu><div hlmDropdownMenu>@for(action of actions();track action.id){<button hlmDropdownMenuItem class="min-h-11" [disabled]="action.disabled??false" (triggered)="rowAction.emit({id:row.id,action:action.id})">{{ action.label }}</button>}</div></ng-template></td>}</tr>}</tbody></table></div></div>}@else{<bigso-collection-empty [kind]="emptyKind()" [actionLabel]="emptyActionLabel()" (action)="emptyAction.emit()"/>}
<bigso-pagination [page]="page()" [total]="total()" [pageSize]="pageSize()" (pageChange)="pageChange.emit($event)"/>
}}</section>`})
export class BigsoDataTableComponent {
 readonly caption=input.required<string>();readonly columns=input.required<readonly BigsoCollectionColumn[]>();readonly rows=input.required<readonly BigsoCollectionRow[]>();readonly total=input.required<number>();readonly page=input(1);readonly pageSize=input(5);readonly sort=input<BigsoCollectionSort|null>(null);readonly state=input<'ready'|'loading'|'error'>('ready');readonly errorMessage=input('La colección no está disponible.');readonly emptyKind=input<'empty'|'no-results'>('empty');readonly emptyActionLabel=input('');readonly actions=input<readonly BigsoCollectionAction[]>([]);readonly cellTemplates=input<Readonly<Record<string,TemplateRef<BigsoCollectionCellContext>>>>({});
 readonly pageChange=output<number>();readonly sortChange=output<BigsoCollectionSort>();readonly rowAction=output<{id:string;action:string}>();readonly emptyAction=output<void>();readonly retry=output<void>();
}
