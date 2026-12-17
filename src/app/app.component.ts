import { Component, OnInit } from '@angular/core';
import { IgxGridComponent } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'igx-grid-selection-over-paging';
  data = [] as any[];
  ngOnInit(): void {
    for (let i = 0; i < 100; i++) {
      const item = { id: i, name: "Name" };
      this.data.push(item);
    }
  }

  onClick(grid: IgxGridComponent) {
    grid.selectAllRows();
  }
}
