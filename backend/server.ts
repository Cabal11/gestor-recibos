import "dotenv/config"
import app from "./app.ts"


const PORT = Number(process.env.PORT_DEV || process.env.PORT || 4001)

app.listen(PORT, () => {
    console.log("Server running: ", PORT)
    
})