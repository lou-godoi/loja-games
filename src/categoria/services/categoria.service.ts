import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Categoria } from "../entities/categoria.entity";

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>
  ) {}

  // 1. Listar tudo
  async findAll(): Promise<Categoria[]> {
    return await this.categoriaRepository.find({
      relations: { produto: true },
    });
  }

  // 2. Buscar por ID
  async findById(id: number): Promise<Categoria> {
    let categoria = await this.categoriaRepository.findOne({
      where: { id },
      relations: { produto: true },
    });

    if (!categoria)
      throw new HttpException("Categoria não encontrada!", HttpStatus.NOT_FOUND);

    return categoria;
  }

  // 3. Buscar por Tipo (Descrição)
  async findByTipo(tipo: string): Promise<Categoria[]> {
    return await this.categoriaRepository.find({
      where: { tipo: ILike(`%${tipo}%`) },
      relations: { produto: true },
    });
  }

  // 4. Criar
  async create(categoria: Categoria): Promise<Categoria> {
    return await this.categoriaRepository.save(categoria);
  }

  // 5. Atualizar
  async update(categoria: Categoria): Promise<Categoria> {
    let buscaCategoria = await this.findById(categoria.id);
    return await this.categoriaRepository.save(categoria);
  }

  // 6. Deletar
  async delete(id: number): Promise<DeleteResult> {
    let buscaCategoria = await this.findById(id);
    return await this.categoriaRepository.delete(id);
  }
}