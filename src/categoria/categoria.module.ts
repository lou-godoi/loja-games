import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Categoria } from './entities/categoria.entity';
import { CategoriaController } from './controller/categoria.controller';
import { CategoriaService } from './services/categoria.service';

@Module({
  imports: [TypeOrmModule.forFeature([Categoria])], // aqui ta a categoria
  controllers: [CategoriaController],               // registra o controller de categoria
  providers: [CategoriaService],                   // registra o service de categoria
  exports: [TypeOrmModule]
})
export class CategoriaModule {}