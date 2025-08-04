import { Module } from '@nestjs/common';
import { NotesController } from './controller';
import { NotesService } from './service';
import { SequelizeModule } from '@nestjs/sequelize';
import { NotesModel } from './models';
import { NotesRepository } from './repositories';

@Module({
  imports: [
    SequelizeModule.forFeature([NotesModel])
  ],
  controllers: [NotesController],
  providers: [NotesService, NotesRepository]
})
export class NotesModule {}
