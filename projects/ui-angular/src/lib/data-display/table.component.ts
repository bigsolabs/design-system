import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { BigsoButtonComponent } from '../button/button.component';
import { BigsoCheckboxComponent } from '../checkbox/checkbox.component';
import { BigsoLinkComponent } from '../link/link.component';
import { HlmTableImports } from '../spartan/table/index';

export interface BigsoTableColumn {
  readonly key: string;
  readonly label: string;
  readonly numeric?: boolean;
}

export interface BigsoTableRow {
  readonly id: string;
  readonly cells: Readonly<Record<string, string | number>>;
  readonly action?: { readonly label: string; readonly href?: string };
}

@Component({
  selector: 'bigso-table',
  imports: [BigsoButtonComponent, BigsoCheckboxComponent, BigsoLinkComponent, HlmTableImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div hlmTableContainer role="region" tabindex="0" [attr.aria-label]="caption()"
      class="rounded-xl focus-visible:outline-2 focus-visible:outline-ring">
      <table hlmTable>
        <caption hlmCaption class="sr-only">{{ caption() }}</caption>
        <thead hlmTHead>
          <tr hlmTr class="border-border">
            @if (selectionId()) {
              <th hlmTh scope="col"><span class="sr-only">Selección</span></th>
            }
            @for (column of columns(); track column.key) {
              <th hlmTh scope="col" [class.text-end]="column.numeric">{{ column.label }}</th>
            }
            @if (actions()) {
              <th hlmTh scope="col">Acciones</th>
            }
          </tr>
        </thead>
        <tbody hlmTBody>
          @for (row of rows(); track row.id) {
            <tr hlmTr class="border-border" [attr.data-state]="isSelected(row.id) ? 'selected' : null">
              @if (selectionId()) {
                <td hlmTd>
                  <bigso-checkbox [id]="selectionId() + '-' + row.id"
                    [checked]="isSelected(row.id)" (checkedChange)="setSelected(row.id, $event)">
                    <span class="sr-only">Seleccionar {{ row.cells[columns()[0]?.key ?? ''] ?? row.id }}</span>
                  </bigso-checkbox>
                </td>
              }
              @for (column of columns(); track column.key) {
                <td hlmTd [class.text-end]="column.numeric" [class.tabular-nums]="column.numeric">
                  {{ row.cells[column.key] ?? '—' }}
                </td>
              }
              @if (actions()) {
                <td hlmTd>
                  @if (row.action; as action) {
                    @if (action.href; as href) {
                      <bigso-link [href]="href" [ariaLabel]="action.label + ' ' + rowLabel(row)">{{ action.label }}</bigso-link>
                    } @else {
                      <bigso-button variant="secondary" [ariaLabel]="action.label + ' ' + rowLabel(row)"
                        (click)="rowAction.emit(row.id)">{{ action.label }}</bigso-button>
                    }
                  }
                </td>
              }
            </tr>
          } @empty {
            <tr><td hlmTd [attr.colspan]="columnCount()">{{ emptyMessage() }}</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class BigsoTableComponent {
  readonly caption = input.required<string>();
  readonly columns = input.required<readonly BigsoTableColumn[]>();
  readonly rows = input.required<readonly BigsoTableRow[]>();
  readonly emptyMessage = input('No hay resultados.');
  readonly selectionId = input('');
  readonly selectedIds = model<readonly string[]>([]);
  readonly actions = input(false);
  readonly rowAction = output<string>();

  protected readonly columnCount = computed(() =>
    Math.max(1, this.columns().length + Number(Boolean(this.selectionId())) + Number(this.actions())),
  );

  protected rowLabel(row: BigsoTableRow): string | number {
    const firstColumn = this.columns()[0];
    return firstColumn ? row.cells[firstColumn.key] ?? row.id : row.id;
  }

  protected isSelected(id: string): boolean {
    return this.selectedIds().includes(id);
  }

  protected setSelected(id: string, checked: boolean): void {
    this.selectedIds.update(ids => checked ? [...new Set([...ids, id])] : ids.filter(selected => selected !== id));
  }
}
