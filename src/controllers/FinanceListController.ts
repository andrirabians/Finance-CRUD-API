import { Request, Response } from "express";
import {prisma} from "../libs/prisma";



const FinanceController ={
    index : async (req:Request, res:Response)=>{ 
        const list = await prisma.financeList.findMany();
        return res.json({message : "Successfully get finance lists", data : list})
    },
    create : async (req:Request, res:Response)=>{
        const {title, nominal, moneyflow, date, currency} = req.body;
        if(!title || !nominal || !moneyflow || !date || !currency){
            return res.status(400).json({
                message: "All fields are required"
            });
        }
        const result = await prisma.financeList.create({
            data : {
                title,
                nominal,
                moneyflow,
                date: new Date(date),
                currency
            }
        })
        return res.json ({message: "Successfully add data list", data:result })
    },
    show : async (req:Request, res:Response)=>{
        const {id}= req.params;
        const result = await prisma.financeList.findUnique({
            where : {
                id : Number(id)
            }})
        return res.json({message: "Successfully get finance list", data: result})
    },
    update : async (req:Request, res:Response)=>{
        const {id} = req.params;
        const {title,nominal,moneyflow,date,currency} = req.body;
        const result = await prisma.financeList.update({
            where : {
                id : Number(id)},
            data : {
                title,
                nominal,
                moneyflow,
                date : new Date(date),
                currency,
            }
        })
        return res.json({message: "Successfully updated finance list", data: result})
    },
    delete : async (req:Request, res:Response)=>{
        const {id} = req.params;
        const result = await prisma.financeList.delete({
            where : {
                id : Number(id)
            }
        })
        return res.json({message: "Successfully deleted finance list", data: {id}})
    }
}

export default FinanceController;