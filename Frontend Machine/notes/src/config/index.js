export const BACKEND_BASE_URL = "192.168.33.11";
export const BACKEND_PORT = "3001";
// .env file not working for now

export const BACKEND_URL = BACKEND_BASE_URL+ ':' + BACKEND_PORT
export const GET_NOTES_URL =  BACKEND_URL + '/notes';
export const POST_NOTES_URL = BACKEND_URL + '/notes';
export const DELETE_NOTE_URL = BACKEND_URL + '/notes';
