import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './config/database.config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoginController } from './login/login.controller';
import { UserController } from './user/user.controller';
import { UserModule } from './user/user.module';
import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';

@Module({
  imports: [TypeOrmModule.forRoot(databaseConfig), UserModule, ProductsModule, CategoriesModule],
  controllers: [AppController, LoginController, UserController],
  providers: [AppService],
})
export class AppModule {}
