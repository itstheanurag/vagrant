import { Test, TestingModule } from '@nestjs/testing';
import { NotesService } from './notes.service';
import { NotesRepository } from '../repositories';
import { CreateNoteRequestDto } from '../dto';
import { NotesModel } from '../models';


     const notes =  [
        {
            "id" : "b7f6a953-0f15-4fd5-8111-a906ef32833f",
            "text" : "cookies are cool",
            "user" : "2bzqbq",
            "createdAt" : "2023-08-28T06:00:58.948Z",
            "updatedAt" : "2023-08-28T06:00:58.948Z",
            "deletedAt" : null
        },
        {
            "id" : "858c7b6f-5641-41f3-aaf3-39e8651965c7",
            "text" : "Something worth remembering",
            "user" : "5anw69",
            "createdAt" : "2023-08-28T06:34:57.314Z",
            "updatedAt" : "2023-08-28T06:34:57.314Z",
            "deletedAt" : null
        },
    ]
    

describe('NotesService', () => {
  let notesService: NotesService;
  let notesRepository: NotesRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotesService,
        {
          provide: NotesRepository,
          useValue: {
            create: jest.fn(),
            getAll: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();

    notesService = module.get<NotesService>(NotesService);
    notesRepository = module.get<NotesRepository>(NotesRepository);
  });

  it('notesService should be defined', () => {
    expect(notesService).toBeDefined();
  });

  it('notesRepository should be defined', () => {
    expect(notesRepository).toBeDefined();
  });

  describe("createNote", () => {
    const data: CreateNoteRequestDto = {
        text: 'somet test',
        user: 'hf39jh'
    }

    it('should call the create method of repository', async () => {
        await notesService.createNote(data);
        expect(notesRepository.create).toBeCalled();
    })

    it('should call the create method of repository with data', async () => {
        await notesService.createNote(data);
        expect(notesRepository.create).toBeCalledWith(data);
    })

    it("should create a note with the provided data", async () => {
        jest.spyOn(notesRepository, 'create').mockImplementationOnce(async (data) => {
            return { id: '85yb98fr', ...data } as NotesModel;
        });
        const createdNote = await notesService.createNote(data);
        expect(createdNote).toBeDefined();
    })

    it("should have a defined id for the created note", async () => {
        jest.spyOn(notesRepository, 'create').mockResolvedValueOnce({id: '85yb98fr', ...data} as NotesModel)
        const createdNote = await notesService.createNote(data);
        expect(createdNote.id).toBeDefined();
    })
  })

  describe("findAll", () => {
    const userId = "5anw69"; 
  
    it("should return all notes for a user", async () => {
      // Arrange
      const expectedNotes = notes.filter((note) => note.user === userId) as any;
      jest.spyOn(notesRepository, 'getAll').mockResolvedValueOnce(expectedNotes)
      const result = await notesService.getNotesForUser(userId);
      expect(result).toEqual(expectedNotes);
    });
  
    it("should return an empty array if there are no notes for a user", async () => {
      // Arrange
      const expectedEmptyArray: NotesModel[] = [];
  
      jest.spyOn(notesRepository, 'getAll').mockResolvedValueOnce([]);
      const result = await notesService.getNotesForUser(userId);
      expect(result).toEqual(expectedEmptyArray);
    });
  });


  describe("deleteNote", () => {
    const noteId = 'testNoteId';
    it("should call the delete method of repository with the correct id", async () => {
        // Arrange
        await notesService.delete(noteId);
        expect(notesRepository.delete).toHaveBeenCalledWith(noteId);
      });
    
      it("should return the number of deleted notes", async () => {
        jest.spyOn(notesRepository, 'delete').mockResolvedValueOnce(1); // Assuming 1 note was deleted
        const deletedCount = await notesService.delete(noteId);
        expect(deletedCount).toBe(1);
      });
  })

});