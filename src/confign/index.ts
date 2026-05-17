import dotenv from "dotenv"
import path from "path"

dotenv.config({
    path: path.join(process.cwd(), ".env")
});

const config = {
    connection_string: process.env.POSTGRASQL_NEON_CONECTION_STRING as string,
    port: process.env.PORT as unknown as number,
    secret: process.env.SECRET
}

export default config;