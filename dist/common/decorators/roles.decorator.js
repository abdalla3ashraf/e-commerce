"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Roles = exports.ROLES = void 0;
const common_1 = require("@nestjs/common");
exports.ROLES = 'ROLES';
const Roles = (roles) => {
    if (!roles || !roles.length)
        (0, common_1.SetMetadata)(exports.ROLES, []);
    return (0, common_1.SetMetadata)(exports.ROLES, roles);
};
exports.Roles = Roles;
//# sourceMappingURL=roles.decorator.js.map