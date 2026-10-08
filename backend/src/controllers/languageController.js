import { languageRepository } from '../repositories/LanguageRepository.js';

export const getLanguages = async (req, res, next) => {
  try {
    const languages = await languageRepository.findAvailableLanguages();
    res.status(200).json({
      success: true,
      data: languages,
    });
  } catch (err) {
    next(err);
  }
};
