import axios from 'axios';

const API_BASE_URL = 'https://api.bettingapp.com/api';

class WalletService {
  async getWalletBalance(userId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/wallet/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch wallet balance');
    }
  }

  async getTransactionHistory(userId, limit = 50) {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/wallet/${userId}/transactions?limit=${limit}`
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch transactions');
    }
  }

  async deposit(userId, amount, paymentMethod) {
    try {
      const transaction = {
        id: Math.random().toString(36).substr(2, 9),
        userId,
        type: 'deposit',
        amount,
        paymentMethod,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      const response = await axios.post(
        `${API_BASE_URL}/wallet/${userId}/deposit`,
        transaction
      );
      return response.data || transaction;
    } catch (error) {
      throw new Error('Deposit failed');
    }
  }

  async withdraw(userId, amount, bankDetails) {
    try {
      const transaction = {
        id: Math.random().toString(36).substr(2, 9),
        userId,
        type: 'withdrawal',
        amount,
        bankDetails,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      const response = await axios.post(
        `${API_BASE_URL}/wallet/${userId}/withdraw`,
        transaction
      );
      return response.data || transaction;
    } catch (error) {
      throw new Error('Withdrawal failed');
    }
  }

  async getPaymentMethods(userId) {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/wallet/${userId}/payment-methods`
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch payment methods');
    }
  }

  async addPaymentMethod(userId, paymentData) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/wallet/${userId}/payment-methods`,
        paymentData
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to add payment method');
    }
  }

  async calculateWinning(betAmount, odds) {
    return betAmount * odds;
  }

  async calculateLoss(betAmount) {
    return -betAmount;
  }

  async getWalletStats(userId) {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/wallet/${userId}/stats`
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch wallet statistics');
    }
  }
}

export const walletService = new WalletService();
