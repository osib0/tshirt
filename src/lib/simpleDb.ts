import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data');

export class SimpleDB {
  private collectionName: string;

  constructor(collectionName: string) {
    this.collectionName = collectionName;
  }

  private async getFilePath() {
    await fs.mkdir(DB_PATH, { recursive: true });
    return path.join(DB_PATH, `${this.collectionName}.json`);
  }

  private async read() {
    try {
      const filePath = await this.getFilePath();
      const data = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  private async write(data: any[]) {
    const filePath = await this.getFilePath();
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  }

  async find(query: any = {}) {
    let data = await this.read();
    return data.filter((item: any) => {
      for (let key in query) {
        if (typeof query[key] === 'object' && query[key].$regex) {
          const regex = new RegExp(query[key].$regex, query[key].$options);
          if (!regex.test(item[key])) return false;
        } else if (item[key] !== query[key]) {
          return false;
        }
      }
      return true;
    });
  }

  async findOne(query: any) {
    const results = await this.find(query);
    return results[0] || null;
  }

  async findById(id: string) {
    return this.findOne({ _id: id });
  }

  async insertOne(doc: any) {
    const data = await this.read();
    const newDoc = { ...doc, _id: Math.random().toString(36).substr(2, 9), createdAt: new Date() };
    data.push(newDoc);
    await this.write(data);
    return newDoc;
  }

  async insertMany(docs: any[]) {
    const data = await this.read();
    const newDocs = docs.map(doc => ({ ...doc, _id: Math.random().toString(36).substr(2, 9), createdAt: new Date() }));
    data.push(...newDocs);
    await this.write(data);
    return newDocs;
  }

  async deleteMany(query: any = {}) {
    await this.write([]);
  }

  async findByIdAndUpdate(id: string, update: any) {
    let data = await this.read();
    let updatedDoc = null;
    data = data.map((item: any) => {
      if (item._id === id) {
        updatedDoc = { ...item, ...update.$set, ...update.$inc ? { loyaltyPoints: (item.loyaltyPoints || 0) + (update.$inc.loyaltyPoints || 0) } : {} };
        return updatedDoc;
      }
      return item;
    });
    await this.write(data);
    return updatedDoc;
  }
}
