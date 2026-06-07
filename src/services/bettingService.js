import axios from 'axios';

const API_BASE_URL = 'https://api.bettingapp.com/api';

class BettingService {
  async getAvailableEvents() {
    try {
      const response = await axios.get(`${API_BASE_URL}/events`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch events');
    }
  }

  async getEventDetails(eventId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/events/${eventId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch event details');
    }
  }

  async getOdds(eventId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/odds/${eventId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch odds');
    }
  }

  async placeBet(userId, betData) {
    try {
      const bet = {
        id: Math.random().toString(36).substr(2, 9),
        userId,
        ...betData,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const response = await axios.post(`${API_BASE_URL}/bets`, bet);
      return response.data || bet;
    } catch (error) {
      throw new Error('Failed to place bet');
    }
  }

  async getUserBets(userId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/bets/user/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch user bets');
    }
  }

  async getBetDetails(betId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/bets/${betId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch bet details');
    }
  }

  async cancelBet(betId, userId) {
    try {
      const response = await axios.put(`${API_BASE_URL}/bets/${betId}`, {
        status: 'cancelled',
        cancelledBy: userId,
        cancelledAt: new Date().toISOString()
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to cancel bet');
    }
  }

  async getLiveMatches() {
    try {
      const response = await axios.get(`${API_BASE_URL}/matches/live`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch live matches');
    }
  }

  async getBettingStats(userId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/stats/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch betting statistics');
    }
  }
}

export const bettingService = new BettingService();
