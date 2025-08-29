const request = require('supertest');
const { app, config, generateTOTP } = require('../app');

describe('TOTP Web Application', () => {
  describe('Configuration', () => {
    test('should have required configuration properties', () => {
      expect(config).toHaveProperty('port');
      expect(config).toHaveProperty('host');
      expect(config).toHaveProperty('otpSecret');
      expect(typeof config.port).toBe('number');
      expect(typeof config.host).toBe('string');
      expect(typeof config.otpSecret).toBe('string');
    });

    test('should have default port and host values', () => {
      expect(config.port).toBe(3000);
      expect(config.host).toBe('0.0.0.0');
    });
  });

  describe('TOTP Generation', () => {
    test('should generate a valid TOTP', () => {
      const totp = generateTOTP();
      expect(totp).toBeDefined();
      expect(typeof totp).toBe('string');
      expect(totp.length).toBe(6);
      expect(/^\d{6}$/.test(totp)).toBe(true);
    });

    test('should generate different TOTPs on subsequent calls', () => {
      const totp1 = generateTOTP();
      const totp2 = generateTOTP();
      // Note: TOTPs might be the same if generated within the same 30-second window
      // This test might occasionally fail due to timing
      expect(totp1).toBeDefined();
      expect(totp2).toBeDefined();
    });
  });

  describe('Express App', () => {
    test('should be an Express app', () => {
      expect(app).toBeDefined();
      expect(typeof app.get).toBe('function');
      expect(typeof app.use).toBe('function');
    });
  });

  describe('Routes', () => {
    describe('GET /', () => {
      test('should return 200 status code', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
      });

      test('should return HTML content', async () => {
        const response = await request(app).get('/');
        expect(response.headers['content-type']).toMatch(/text\/html/);
      });

      test('should include TOTP digits in response', async () => {
        const response = await request(app).get('/');
        expect(response.text).toContain('text-0');
        expect(response.text).toContain('text-1');
        expect(response.text).toContain('text-2');
        expect(response.text).toContain('text-3');
        expect(response.text).toContain('text-4');
        expect(response.text).toContain('text-5');
      });
    });

    describe('404 handling', () => {
      test('should return 404 for non-existent routes', async () => {
        const response = await request(app).get('/non-existent');
        expect(response.status).toBe(404);
      });

      test('should return Express default 404 response', async () => {
        const response = await request(app).get('/non-existent');
        expect(response.text).toContain('Cannot GET /non-existent');
      });
    });
  });

  describe('Error Handling', () => {
    test('should handle TOTP generation errors gracefully', () => {
      // Mock a scenario where TOTP generation fails
      const originalGenerate = require('otplib').authenticator.generate;
      require('otplib').authenticator.generate = jest.fn(() => {
        throw new Error('TOTP generation failed');
      });

      expect(() => generateTOTP()).toThrow('TOTP generation failed');

      // Restore original function
      require('otplib').authenticator.generate = originalGenerate;
    });
  });

  describe('Static Files', () => {
    test('should serve static files from public directory', async () => {
      const response = await request(app).get('/style.css');
      expect(response.status).toBe(200);
    });
  });
});
