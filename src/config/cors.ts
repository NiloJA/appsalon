import type { CorsOptions } from "cors"
import 'dotenv/config'

const whiteList = [process.env.FRONTEND_URL, undefined]

export const options: CorsOptions = {
    origin: function (orig: any, callback) {
        if (!whiteList.includes(orig)) {
            callback(new Error('Error de CORS'))
        }
        callback(null, true)
    }
}