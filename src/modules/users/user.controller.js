import { application, Router } from "express";
import * as US from "./user.service.js";
const userRouter = Router()

// userRouter.post("/", US.createUser) ;

// userRouter.get("/", US.getUsers);

userRouter.post("/signup" , US.signUp)
userRouter.post("/login", US.userLogin )
userRouter.patch("/update" , US.userUpdate)
userRouter.delete("/delete", US.deleteUser)
userRouter.get("/user", US.getUsers)

export default userRouter

