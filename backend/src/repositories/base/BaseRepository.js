export class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async findById(id) {
    return this.model.findById(id).lean();
  }

  async findOne(filter = {}) {
    return this.model.findOne(filter).lean();
  }

  async findAll(filter = {}, sort = { createdAt: -1 }) {
    return this.model.find(filter).sort(sort).lean();
  }

  async create(data) {
    const document = new this.model(data);
    return (await document.save()).toObject();
  }

  async createMany(items) {
    return this.model.insertMany(items);
  }

  async update(id, data) {
    return this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean();
  }

  async updateOne(filter, data) {
    return this.model.findOneAndUpdate(filter, data, { new: true, runValidators: true }).lean();
  }

  async delete(id) {
    return this.model.findByIdAndDelete(id).lean();
  }

  async deleteMany(filter = {}) {
    return this.model.deleteMany(filter);
  }

  async count(filter = {}) {
    return this.model.countDocuments(filter);
  }
}
