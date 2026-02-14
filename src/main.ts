import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);

    const allowedOrigins = configService
      .get<string>('CORS_ORIGIN')
      ?.split(',') || [
      'http://localhost:4005',
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:4005/graphql',
    ];

    app.enableCors({
      origin: (origin, callback) => {
        // Allow requests with no origin (like mobile apps, curl, postman)
        // console.log({origin})
        if (!origin) return callback(null, true);

        // Check if the origin is allowed
        if (allowedOrigins.includes(origin)) {
          return callback(null, true);
        } else {
          return callback(new Error('Not allowed by CORS'));
        }
      },
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
      credentials: true, // Allow cookies and authorization headers
    });
    app.use((req, res, next) => {
      res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
      res.setHeader('Cross-Origin-Embedder-Policy', 'credentialless');
      next();
    });

    const PORT = configService.get<number>('PORT') || 4005;
    await app.listen(PORT);
    console.log(
      `🚀 GraphQL API running at: ${process.env.NODE_ENV === 'production' ? process.env.API_URL : `http://localhost:${PORT}/graphql`}`,
    );
  } catch (error) {
    console.error('❌ Error starting the application:', error);
  }
}
bootstrap();
