import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Todo_app';
  task=""
  tasklist:{id:number, task:string}[]=[];
  addtask(){
    this.tasklist.push({id:this.tasklist.length+1, task:this.task})
    this.task=""
  }
  deleteTask(TaskId:number){
    this.tasklist=this.tasklist.filter((item)=>item.id!=TaskId)
  }
}
