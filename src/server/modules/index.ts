import { userController } from "./user/user.controller";
import { authController } from "./auth/auth.controller";

export const apiControllers: any[] = [userController as any, authController as any];

