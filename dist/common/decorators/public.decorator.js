"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Public = exports.PUBLIC = void 0;
const common_1 = require("@nestjs/common");
exports.PUBLIC = 'PUBLIC';
const Public = () => {
    console.log('Public decorator called');
    return (0, common_1.SetMetadata)(exports.PUBLIC, true);
};
exports.Public = Public;
//# sourceMappingURL=public.decorator.js.map