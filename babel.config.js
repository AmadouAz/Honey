module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Unistyles avant React Compiler (qui vient du preset)
    plugins: [['react-native-unistyles/plugin', { root: 'src' }]],
  };
};
