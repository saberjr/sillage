// Minimal stub for expo-sqlite in Jest environment
module.exports = {
  openDatabaseAsync: jest.fn().mockResolvedValue({}),
};
