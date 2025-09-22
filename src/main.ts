import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
const app = await NestFactory.create(AppModule);


app.useGlobalPipes(new ValidationPipe({
whitelist: true,
forbidNonWhitelisted: true,
transform: true,
}));


// CORS
app.enableCors({
origin: process.env.FRONTEND_URL || 'http://localhost:5173',
credentials: true,
});


const port = process.env.PORT || 5441;
await app.listen(port);
console.log(`Server running on http://localhost:${port}`);
}
bootstrap();