export default class DataFetcher {
  async getUser(id) {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
      const user = await response.json();
      return user;
    } catch (error) {
      console.error("Error may be proxy:", error);
      return null;
    }
  }
}
