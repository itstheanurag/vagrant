import axios from "axios";
import { GET_NOTES_URL, POST_NOTES_URL, DELETE_NOTE_URL } from "../config";


export async function findNotes(userId) {
    const response = await axios.get(`http://${GET_NOTES_URL}/${userId}`);
    return response.data;
}


export async function createNoteForUser(text, userId) {
   try {
    const data = {
        text,
        user: userId
    };
    const response = await axios.post(`http://${POST_NOTES_URL}`, data);
    return response.data;

  }catch (error) {
    throw error; 
  }
}

export async function deleteNoteById(id) {
    try {
        await axios.delete(`http://${DELETE_NOTE_URL}/${id}`)
    } catch(error) {
        throw error;
    }
}

