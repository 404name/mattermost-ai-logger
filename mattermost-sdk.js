(function attachMattermostSdk(globalScope) {
  class MattermostApiClient {
    constructor(baseUrl, token) {
      this.baseUrl = (baseUrl || '').replace(/\/+$/, '');
      this.token = token || '';
    }

    setToken(token) {
      this.token = token || '';
    }

    setBaseUrl(url) {
      this.baseUrl = (url || '').replace(/\/+$/, '');
    }

    async request(path, options = {}) {
      if (!this.baseUrl) {
        throw new Error('Mattermost URL 不能为空');
      }
      if (!this.token) {
        throw new Error('Mattermost Token 不能为空');
      }

      const response = await fetch(`${this.baseUrl}/api/v4${path}`, {
        ...options,
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${this.token}`,
          ...(options.headers || {}),
        },
      });

      if (!response.ok) {
        const body = await response.text();
        throw new Error(`Mattermost API 请求失败 (${response.status}) ${body}`.trim());
      }

      if (response.status === 204) return null;
      return response.json();
    }

    getMe() {
      return this.request('/users/me');
    }

    getTeamsForUser(userId) {
      return this.request(`/users/${userId}/teams`);
    }

    getChannelsForTeamForUser(userId, teamId, page = 0, perPage = 60) {
      return this.request(`/users/${userId}/teams/${teamId}/channels?page=${page}&per_page=${perPage}`);
    }

    getDirectMessageChannels(userId) {
      return this.request(`/users/${userId}/channels/direct`);
    }

    getPostsForChannel(channelId, page = 0, perPage = 30) {
      return this.request(`/channels/${channelId}/posts?page=${page}&per_page=${perPage}`);
    }
  }

  globalScope.MattermostApiClient = MattermostApiClient;
})(window);
