import * as articleService from '../../src/services/article.service.js';

describe('Article Service', () => {

  test('should create article', async () => {

    const data = {
      title: 'Test Article',
      content: 'Lorem ipsum'
    };

    const article = await articleService.createArticle(data, 'user-id');

    expect(article).toHaveProperty('id');
    expect(article.title).toBe('Test Article');

  });

});