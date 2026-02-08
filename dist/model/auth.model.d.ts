import { Model } from "sequelize";
import { UserRoles } from "../enum/user-role.enum.js";
export declare class Auth extends Model {
    id: number;
    username: string;
    email: string;
    password: string;
    birth_year: number;
    role: UserRoles;
    adress: string;
    otp: string | null;
    otpTime: number | null;
    isVerified: boolean;
    userpic: string;
}
//# sourceMappingURL=auth.model.d.ts.map