import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://localhost:8000/api', // Kembalikan /api di sini
    // withCredentials: true, // Hapus atau komentari baris ini
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

export default apiClient;