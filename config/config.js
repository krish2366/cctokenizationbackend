import path from "path";
import dotenv  from "dotenv";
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