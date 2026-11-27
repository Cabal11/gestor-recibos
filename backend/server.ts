import app from "./app.ts"
import "dotenv/config"

const PORT = Number(process.env.PORT_DEV || process.env.PORT || 4001)

app.listen(PORT, () => {
    console.log("Server running: ", PORT)
    
})