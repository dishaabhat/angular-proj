export interface Users {
    id?: number;
    username: string;
    password: string;
    email: string;
    role: "ADMIN" | "PROJECT_OWNER" | "DEVELOPER" | "TESTER";
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
}








