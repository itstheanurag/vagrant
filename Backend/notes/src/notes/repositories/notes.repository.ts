import { InjectModel } from "@nestjs/sequelize";
import { NotesModel } from "../models";
import { Injectable } from "@nestjs/common";
import { CreateNoteRequestDto } from "../dto";

@Injectable()
export class NotesRepository {
    constructor(
        @InjectModel(NotesModel)
        private readonly notesModel: typeof NotesModel
    ){}

    async create(data: CreateNoteRequestDto): Promise<NotesModel> {
        return await this.notesModel.create(data);
    }

    async getAll(userIp: string): Promise<NotesModel[]> {
        return await this.notesModel.findAll({
            where: {
                user: userIp
            }
        })
    }

    async delete(id: string): Promise<number> {
        return await this.notesModel.destroy({
            where: {
                id
            }
        })
    }
}