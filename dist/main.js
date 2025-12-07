"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const index_1 = require("./common/index");
const common_1 = require("@nestjs/common");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalInterceptors(new index_1.LoggingInterceptor(), new index_1.TransformInterceptor());
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        whitelist: true,
    }));
    await app.listen(process.env.PORT ?? 3000);
    console.log({ Date: new Date(), });
}
console.log("DB_URL ===>", process.env.DB_URL);
bootstrap();
//# sourceMappingURL=main.js.map