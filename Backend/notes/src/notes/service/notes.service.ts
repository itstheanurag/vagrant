import { Injectable } from '@nestjs/common';
import { CreateNoteRequestDto } from '../dto';
import { NotesRepository } from '../repositories';

@Injectable()
export class NotesService {
    constructor(private readonly notesRepository: NotesRepository){}
    
    async createNote(data: CreateNoteRequestDto): Promise<any> {
        return await this.notesRepository.create(data);
    }

    async getNotesForUser(id: string): Promise<any> {
        return await this.notesRepository.getAll(id)
    }

    async delete(id:string): Promise<number> {
       return await this.notesRepository.delete(id);
    }
}
