import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-store';
import type { RedisClientOptions } from 'redis';
import { TransactionModule } from './transaction/transaction.module';
import { Transaction } from './transaction/entities/transaction.entity';

@Module({
  imports: [
    // 1. Módulo de Configuração (para .env)
    ConfigModule.forRoot({
      isGlobal: true, // Torna as variáveis de ambiente globais
      envFilePath: '.env', // Você pode especificar um arquivo .env
    }),

    // 2. Módulo de Cache (Conexão com Redis)
    CacheModule.registerAsync<RedisClientOptions>({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        store: redisStore,
        // Puxa as configurações do .env (ou do docker-compose.yml)
        host: configService.get<string>('REDIS_HOST', 'localhost'),
        port: configService.get<number>('REDIS_PORT', 6379),
        ttl: 300, // Tempo de vida padrão do cache (5 minutos)
      }),
      isGlobal: true, // Torna o serviço de Cache global
    }),

    // 3. Módulo do Banco de Dados (Conexão com PostgreSQL via TypeORM)
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        // Puxa as configurações do .env (ou do docker-compose.yml)
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        
        // Carrega automaticamente as entidades listadas
        entities: [Transaction], 
        
        // Sincroniza o schema (use 'false' em produção)
        synchronize: true, 
      }),
    }),

    // 4. Módulo da sua Feature
    TransactionModule,
  ],
  controllers: [], // Sem controllers globais
  providers: [],   // Sem providers globais
})
export class AppModule {}