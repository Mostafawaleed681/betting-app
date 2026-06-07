import axios from 'axios';

const API_BASE_URL = 'https://api.bettingapp.com/api';

class RewardsService {
  async getAvailableRewards() {
    try {
      const response = await axios.get(`${API_BASE_URL}/rewards/available`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch rewards');
    }
  }

  async getUserRewards(userId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/rewards/user/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch user rewards');
    }
  }

  async claimReward(userId, rewardId) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/rewards/${rewardId}/claim`,
        { userId }
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to claim reward');
    }
  }

  async getDailyBonus(userId) {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/rewards/daily-bonus/${userId}`
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch daily bonus');
    }
  }

  async claimDailyBonus(userId) {
    try {
      const bonus = {
        id: Math.random().toString(36).substr(2, 9),
        userId,
        type: 'daily_bonus',
        amount: 50,
        claimedAt: new Date().toISOString()
      };

      const response = await axios.post(
        `${API_BASE_URL}/rewards/daily-bonus/claim`,
        bonus
      );
      return response.data || bonus;
    } catch (error) {
      throw new Error('Failed to claim daily bonus');
    }
  }

  async getReferralRewards(userId) {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/rewards/referral/${userId}`
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch referral rewards');
    }
  }

  async getLoyaltyPoints(userId) {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/rewards/loyalty/${userId}`
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch loyalty points');
    }
  }

  async redeemLoyaltyPoints(userId, pointsAmount) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/rewards/loyalty/redeem`,
        { userId, pointsAmount }
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to redeem loyalty points');
    }
  }

  async getPromotionalOffers() {
    try {
      const response = await axios.get(`${API_BASE_URL}/rewards/promotions`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch promotional offers');
    }
  }

  async getRewardHistory(userId) {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/rewards/history/${userId}`
      );
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch reward history');
    }
  }
}

export const rewardsService = new RewardsService();
