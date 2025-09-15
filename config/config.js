import path from "path";
import { fileURLToPath } from 'url';
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, ".env") });

export default {
    port: process.env.PORT,
    db: {
        uri: process.env.MONGODB_URI,
    },
    accessToken: {
        secret: process.env.JWT_SECRET,
        expiry: process.env.JWT_EXPIRY,
    },
    refreshToken: {
        secret: process.env.REFRESH_SECRET,
        expiry: process.env.REFRESH_EXPIRY,
    },
};