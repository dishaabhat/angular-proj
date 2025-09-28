import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Project } from 'src/app/models/Project.model';
import { Sprint } from 'src/app/models/Sprint.model';
import { ProjectService } from 'src/app/service/project.service';
import { SprintService } from 'src/app/service/sprint.service';

@Component({
  selector: 'app-sprint',
  templateUrl: './sprint.component.html',
  styleUrls: ['./sprint.component.css']
})
export class SprintComponent {

  projects: Project[] = [];
  sprints: Sprint[] = [];

  isInsert: boolean = true;

  specificSprint: Sprint = {
    id: 0,
    name: "",
    description: "",
    sprintStart: new Date(),
    sprintEnd: new Date(),
    goal: "",
    createdAt: new Date(),
    updatedAt: new Date(),
    project: {
      owner : {username: ""},
      client: {name: ""}
    },
    status: "",
    issue: [],
  };

  sprintFormGroup : FormGroup = new FormGroup({
    id: new FormControl("", [Validators.required]),
    name: new FormControl("", [Validators.required]),
    project: new FormControl("", [Validators.required]),
    description: new FormControl("", [Validators.required]),
    sprintStart: new FormControl("", [Validators.required]),
    sprintEnd: new FormControl("", [Validators.required]),
    goal: new FormControl("", [Validators.required]),
    status: new FormControl("", [Validators.required]),
  })

  constructor(
    private sprintService: SprintService,
    private projectService: ProjectService    
  ) {  }

  ngOnInit() {
    this.getProjects();
    this.getSprint();
  }

  revert() {
    this.isInsert = !this.isInsert;
  }

  getProjects() {
    this.projectService.get().subscribe({
      next: (data) => this.projects = data,
      error: (error) => console.log(error),
      complete: () => console.log(`Projects Retrived Successfully`)      
    })
  }

  insert() {
    console.log(this.sprintFormGroup.value);
    this.sprintService.insert(this.sprintFormGroup.value).subscribe({
      next: (data) => alert("Data added successfully"),
      error: (error) => console.log(error),
      complete: () => console.log(`Data inserted successfully`)
    });
  }

  delete(id: any) {
    this.sprintService.delete(id).subscribe({
      next: (data) => alert("Data deleted successfully"),
      error: (error) => console.log(error),
      complete: () => {console.log(`Data deleted successfully`); this.getSprint()}
    })
  }

  update() {
    this.sprintService.update(this.sprintFormGroup.value).subscribe({
      next: (data) => alert("Data update successfully"),
      error: (error) => console.log(error),
      complete: () => {console.log(`Data updated  successfully`); this.getSprint()}
    });
  }

  updateToPrefillInformation(sprint: any) {

    let test = {
      ...sprint, project: sprint.project.id, status: sprint.status
    }

    console.log(test);    
    this.isInsert = !this.isInsert;
    this.sprintFormGroup.patchValue(test);
  }

  view(sprint: any){
    this.specificSprint = sprint;
  }

  getSprint() {
    this.sprintService.get().subscribe({
      next: (data) => this.sprints = data,
      error: (error) => console.log(error),
      complete: () => {console.log(`Sprints Retrived Successfully`); console.log(this.sprints)}      
    })
  } 

}
