"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiscountType = exports.Provider = void 0;
var Provider;
(function (Provider) {
    Provider[Provider["LOCAL"] = 0] = "LOCAL";
    Provider[Provider["GOOGLE"] = 1] = "GOOGLE";
})(Provider || (exports.Provider = Provider = {}));
var DiscountType;
(function (DiscountType) {
    DiscountType[DiscountType["FIXED"] = 0] = "FIXED";
    DiscountType[DiscountType["PERCENTAGE"] = 1] = "PERCENTAGE";
})(DiscountType || (exports.DiscountType = DiscountType = {}));
//# sourceMappingURL=index.js.map