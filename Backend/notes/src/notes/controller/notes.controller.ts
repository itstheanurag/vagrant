import { Body, Controller, Get,Delete, Post, ValidationPipe, HttpStatus, Param } from '@nestjs/common';
import { CreateNoteRequestDto } from '../dto';
import { NotesService } from '../service';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';

@ApiTags("NOTES")
@Controller('notes')
export class NotesController {
    constructor(private readonly notesService: NotesService){}

    @Post()
    async createNote(
        @Body(new ValidationPipe()) data: CreateNoteRequestDto
    ): Promise<any>{
        return await this.notesService.createNote(data);
    }

    @ApiOperation({
        description: "Deletes a note by taking its id",
        summary: 'delete note',
    })
    @ApiParam({
        name: "id",
        description: 'notes id',
        required: true,
        example: '7310be9c-7e08-40ae-bf42-5a03a1f3e949'
    })
    @Get(':id')
    async getNotes(
        @Param('id') id: string,
    ): Promise<any> {
        return await this.notesService.getNotesForUser(id);
    }

    @ApiOperation({
        description: "Deletes a note by taking its id",
        summary: 'delete note',
    })
    @ApiParam({
        name: "id",
        description: 'notes id',
        required: true,
        example: '7310be9c-7e08-40ae-bf42-5a03a1f3e949'
    })
    @Delete(':id')
    async deleteNotes(
        @Param('id') id: string,
    ): Promise<number> {
        return await this.notesService.delete(id);
    }
    
}
