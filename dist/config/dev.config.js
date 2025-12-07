"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    port: process.env.PORT,
    db: {
        url: process.env.DB_URL,
    },
    jwt: {
        SECRET: process.env.JWT_SECRET,
    },
    google: {
        CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
        CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    },
});
//# sourceMappingURL=dev.config.js.map