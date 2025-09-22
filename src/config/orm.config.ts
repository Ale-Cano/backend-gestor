import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSourceOptions } from 'typeorm';


export default (): TypeOrmModuleOptions & DataSourceOptions => ({
type: 'postgres',
host: process.env.DB_HOST || 'localhost',
port: Number(process.env.DB_PORT) || 5432,
username: process.env.DB_USERNAME || 'nexustask',
password: process.env.DB_PASSWORD || 'supersecret',
database: process.env.DB_NAME || 'nexustask',
autoLoadEntities: true,
synchronize: false, // ¡Usar migraciones!
migrations: [__dirname + '/../migrations/*.{ts,js}'],
});