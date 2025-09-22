import { Component, OnInit } from '@angular/core';
import { RecordsService } from '../../services/records.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-records',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './records.component.html',
  styleUrls: ['./records.component.css']
})
export class RecordsComponent implements OnInit {

  records: any[] = [];
  newRecord = { user_id: 1, type: '', data: '' }; // ejemplo user_id 1

  constructor(private recordsService: RecordsService) { }

  ngOnInit(): void {
    this.loadRecords();
  }

  loadRecords(): void {
    this.recordsService.getRecordsByUser(1).subscribe({
      next: res => this.records = res,
      error: err => console.error('Error cargando registros', err)
    });
  }

  addRecord(): void {
    this.recordsService.createRecord(this.newRecord).subscribe({
      next: res => {
        console.log(res);
        this.loadRecords();
        this.newRecord.type = '';
        this.newRecord.data = '';
      },
      error: err => console.error('Error creando registro', err)
    });
  }

  updateRecord(record: any): void {
    this.recordsService.updateRecord(record).subscribe({
      next: res => {
        console.log(res);
        this.loadRecords();
      },
      error: err => console.error('Error actualizando registro', err)
    });
  }

  deleteRecord(id: number): void {
    this.recordsService.deleteRecord(id).subscribe({
      next: res => {
        console.log(res);
        this.loadRecords();
      },
      error: err => console.error('Error eliminando registro', err)
    });
  }
}
