import { BaseRepository } from './base/BaseRepository.js';
import { Language } from '../models/Language.js';

export class LanguageRepository extends BaseRepository {
  constructor() {
    super(Language);
  }

  async findAvailableLanguages() {
    return this.findAll({ isAvailable: true }, { displayOrder: 1 });
  }

  async findByCode(code) {
    return this.findOne({ code, isAvailable: true });
  }
}

export const languageRepository = new LanguageRepository();
