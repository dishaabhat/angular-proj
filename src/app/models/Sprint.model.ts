export interface Sprint {
    id?: number;
	name: string;
	description: string;
	sprintStart: Date;
	sprintEnd: Date;
	goal: string;
	createdAt?: Date;
	updatedAt?: Date;
	project?: any;
	status: string;
	issue?: Array<any>;
}