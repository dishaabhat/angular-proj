import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Client } from 'src/app/models/Client.model';
import { Project } from 'src/app/models/Project.model';
import { Users } from 'src/app/models/Users.model';
import { ClientService } from 'src/app/service/client.service';
import { ProjectService } from 'src/app/service/project.service';
import { UsersService } from 'src/app/service/users.service';

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css']
})
export class ProjectComponent {

  constructor(
    private clientService: ClientService,
    private userService: UsersService,
    private projectService: ProjectService
  ) { }

  users: Users[] = [];
  clients: Client[] = [];
  projects: Project[] = [];

  isInsert: boolean= true;

  revert() {
    this.isInsert = !this.isInsert;
  }

  projectFormGroup: FormGroup = new FormGroup({
    id: new FormControl("", [Validators.required]),
    name: new FormControl("", [Validators.required]),
    description: new FormControl("", [Validators.required]),
    owner: new FormControl({}, [Validators.required]),
    client: new FormControl({}, [Validators.required]),
  })

  ngOnInit() {
    this.getClientDetails();
    this.getUserDetails();
    this.getProjectData();
  }

  insert() {

    let project: Project = this.projectFormGroup.value;
    delete project.id;

    this.projectService.insert(project).subscribe({
      next: (data) => alert("Project added successfully"),
      error: (error) => console.log(error),
      complete: () => { console.log(`The data is added successfully`); this.getProjectData() }
    })

  }

  delete(id: any) {
    this.projectService.delete(id).subscribe({
      next: (data) => alert("Project deleted successfully"),
      error: (error) => console.log(error),
      complete: () => { console.log(`The data is added successfully`); this.getProjectData() }
    })

  }

  updateProjectDetailToPreFillInfo(project: Project){
    //TODO: see why the values for the update removes from the application
    let projectUpdated: Project = {
      id: project.id,
      name: project.name,
      description: project.description,
      client: project.client.id,
      owner: project.owner.id
    };    

    this.isInsert = !this.isInsert;

    this.projectFormGroup.patchValue(projectUpdated);
  }

  update() {
    let project: Project = this.projectFormGroup.value;

    this.projectService.update(project).subscribe({
      next: (data) => {alert("Project updated successfully"); console.log(`Data: ${data}`)},
      error: (error) => console.log(error),
      complete: () => { console.log(`The data is added successfully`); this.getProjectData() }
    })
  }

  getProjectData() {
    this.projectService.get().subscribe({
      next: (data) => {
        this.projects = data;
      },
      error: (error) => console.log(error),
      complete: () => { console.log(`The data is reterived successfully`); console.log(this.projects) }
    })
  }

  getClientDetails() {
    this.clientService.get().subscribe({
      next: (data) => this.clients = data,
      error: (error) => console.log(error),
      complete: () => console.log(`The data is reterived successfully`)
    })
  }

  getUserDetails() {
    this.userService.get().subscribe({
      next: (data) => this.users = data,
      error: (error) => console.log(error),
      complete: () => { console.log(`The data is reterived successfully`); console.log(this.users) }
    })
  }

}
