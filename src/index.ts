import  express  from "express";
import healthCheckRouter from "./routes/HealthCheckRoutes"
import financeListRouter from "./routes/FinanceListRouter"

const app = express();

app.use(express.json())
app.use(healthCheckRouter)
app.use(financeListRouter)


app.get("/", (req:express.Request, res: express.Response)=>{
    res.json("hello")
})

app.listen(3000, ()=> {
    console.log("server is running on port 3000")
})

