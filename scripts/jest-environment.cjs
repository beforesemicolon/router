// Use the supported Jest extension point with our maintained jsdom version.
// The standard Jest environment currently depends on jsdom 26 and parse5 7.
const { default: BaseJSDOMEnvironment } = require('@jest/environment-jsdom-abstract');
const jsdom = require('jsdom');

module.exports = class RouterJSDOMEnvironment extends BaseJSDOMEnvironment {
  constructor(config, context) {
    super(config, context, jsdom);
  }
};
