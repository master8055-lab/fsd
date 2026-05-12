// modules.js - Custom Node.js Module
// Returns today's date and time
exports.getDateTime = function() {
  var now = new Date();
  return {
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString(),
    full: now.toString()
  };
};

exports.greet = function(name) {
  return 'Hello, ' + name + '! Welcome to the module.';
};