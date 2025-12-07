"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbstractRepository = void 0;
class AbstractRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async create(item) {
        const doc = new this.model(item);
        return await doc.save();
    }
    async getOne(filter, projection, options) {
        return await this.model.findOne(filter, projection, options);
    }
    async getMany(filter, projection, options) {
        return await this.model.find(filter, projection, options);
    }
    async countDocuments(filter) {
        return await this.model.countDocuments(filter);
    }
    async findOneAndUpdate(filter, update, options) {
        return await this.model.findOneAndUpdate(filter, update, options);
    }
    async findOneAndDelete(filter, options) {
        return await this.model.findOneAndDelete(filter, options);
    }
}
exports.AbstractRepository = AbstractRepository;
//# sourceMappingURL=abstract.repository.js.map