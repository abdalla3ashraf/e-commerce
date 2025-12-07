"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mergeUnique = void 0;
const mergeUnique = (oldArr, newArr) => {
    return Array.from(new Set([...oldArr, ...newArr]));
};
exports.mergeUnique = mergeUnique;
//# sourceMappingURL=mergeUnique.helper.js.map