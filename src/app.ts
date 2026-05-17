import express, { type Application, type Request, type Response } from "express";
import { userRouter } from "./module/user/user.route";
import { profileRoute } from "./module/profile/profile.route";
import { authRouter } from "./module/auth/auth.router";


const app: Application = express()

// ---middleware---
app.use(express.json())
app.use(express.text())
app.use(express.urlencoded())

app.use("/api/users", userRouter);
app.use("/api/profile",profileRoute)
app.use("/api/auth",authRouter)





export default app;