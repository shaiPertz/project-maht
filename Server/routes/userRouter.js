import {Router} from "express";

import {checkUserCredentials} from "../middleware/checkUserCredentials.js";
import {loginUser,registerUser} from "../controllers/userController.js";
import {registerUserSchema} from "../validation/user/registerUserSchema.js"
import {validateBody} from "../middleware/validateBody.js"



const userRouter = Router();

userRouter.post("/login", checkUserCredentials, loginUser);
userRouter.post("/register",validateBody(registerUserSchema),registerUser)

export default userRouter;
