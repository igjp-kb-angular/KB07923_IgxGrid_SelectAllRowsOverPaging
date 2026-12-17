import { ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { IGX_GRID_DIRECTIVES, IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_GRID_DIRECTIVES],
})
export class Home {
  private readonly grid1 = viewChild.required<IgxGridComponent>('grid1');

  protected readonly data = signal(Array.from({ length: 100 }, (_, i) => ({ id: i, name: 'Name' })));

  // 全ページの全行を選択する
  protected selectAll(): void {
    this.grid1().selectAllRows();
  }

  // 表示中のページの行だけを選択する
  protected selectCurrentPage(): void {
    const grid = this.grid1();
    grid.selectRows(grid.rowList.map((row) => row.data['id']));
  }
}
