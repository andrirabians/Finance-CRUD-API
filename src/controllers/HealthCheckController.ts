import { Request, Response } from "express";

interface HealthCheckResponse {
    status : number;
    message : string
}

export const index = (req:Request,res:Response)=>{
    return res.json ({status :200 , message:"ok"}as HealthCheckResponse) 
}