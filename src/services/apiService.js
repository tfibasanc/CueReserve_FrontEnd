import api from '@/utils/api';

// ==================== AUTH SERVICES ====================
export const authService = {
  async login(email, password) {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  async register(name, email, password) {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },

  async logout() {
    await api.post('/auth/logout');
  },

  async getCurrentUser() {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// ==================== TABLE SERVICES ====================
export const tableService = {
  async getAllTables() {
    const response = await api.get('/tables');
    return response.data;
  },

  async getTableById(id) {
    const response = await api.get(`/tables/${id}`);
    return response.data;
  },

  async createTable(tableData) {
    const response = await api.post('/tables', tableData);
    return response.data;
  },

  async updateTable(id, tableData) {
    const response = await api.put(`/tables/${id}`, tableData);
    return response.data;
  },

  async deleteTable(id) {
    const response = await api.delete(`/tables/${id}`);
    return response.data;
  },
};

// ==================== BOOKING SERVICES ====================
export const bookingService = {
  async getAllBookings() {
    const response = await api.get('/bookings');
    return response.data;
  },

  async getUserBookings(userId) {
    const response = await api.get(`/bookings/user/${userId}`);
    return response.data;
  },

  async getBookingById(id) {
    const response = await api.get(`/bookings/${id}`);
    return response.data;
  },

  async createBooking(bookingData) {
    const response = await api.post('/bookings', bookingData);
    return response.data;
  },

  async updateBookingStatus(id, status) {
    const response = await api.patch(`/bookings/${id}/status`, { status });
    return response.data;
  },

  async cancelBooking(id) {
    const response = await api.patch(`/bookings/${id}/cancel`);
    return response.data;
  },
};

// ==================== USER SERVICES ====================
export const userService = {
  async getAllUsers() {
    const response = await api.get('/users');
    return response.data;
  },

  async getUserById(id) {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  async updateUser(id, userData) {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  },

  async deleteUser(id) {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
};

// ==================== STATS SERVICES ====================
export const statsService = {
  async getDashboardStats() {
    const response = await api.get('/stats/dashboard');
    return response.data;
  },

  async getRevenueStats(period) {
    const response = await api.get(`/stats/revenue?period=${period}`);
    return response.data;
  },
};
