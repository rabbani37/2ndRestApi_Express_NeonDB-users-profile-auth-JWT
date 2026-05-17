import app from "./app"
import config from "./confign"
import { initDB } from "./db/index_db"


const main = () => {
    initDB() // call the function to connect database

    app.listen(config.port, () => {
        console.log(`Example app listening on port http://localhost:${config.port}`)
    })

}
main()