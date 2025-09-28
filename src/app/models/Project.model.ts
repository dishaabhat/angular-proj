export interface Project {
    id?: number ;
	name: string ;
	description: string ;
	owner: any ;
	client: any ;
	createdAt?: Date ;
	sprints?: Array<any> ;
}