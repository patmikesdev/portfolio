Was getting the following deprecation warnings 

> (node:34729) [DEP_WEBPACK_DEV_SERVER_ON_AFTER_SETUP_MIDDLEWARE] DeprecationWarning: 'onAfterSetupMiddleware' option is deprecated. Please use the 'setupMiddlewares' option.   
- at Server.normalizeOptions (/Users/patrick.mikes.885494/Desktop/Portfolio/node_modules/webpack-dev-server/lib/Server.js:1446:8)   
- at Server.start (/Users/patrick.mikes.885494/Desktop/Portfolio/node_modules/webpack-dev-server/lib/Server.js:3309:16)   
- at Server.startCallback (/Users/patrick.mikes.885494/Desktop/Portfolio/node_modules/webpack-dev-server/lib/Server.js:3402:10)   
- at file:///Users/patrick.mikes.885494/Desktop/Portfolio/scripts/CRA/start.js:121:15   
- at processTicksAndRejections (node:internal/process/task_queues:94:5)   

> (node:34729) [DEP_WEBPACK_DEV_SERVER_ON_BEFORE_SETUP_MIDDLEWARE] DeprecationWarning: 'onBeforeSetupMiddleware' option is deprecated. Please use the 'setupMiddlewares' option.
- at Server.normalizeOptions (/Users/patrick.mikes.885494/Desktop/Portfolio/node_modules/webpack-dev-server/lib/Server.js:1455:8)
- at Server.start (/Users/patrick.mikes.885494/Desktop/Portfolio/node_modules/webpack-dev-server/lib/Server.js:3309:16)
- at Server.startCallback (/Users/patrick.mikes.885494/Desktop/Portfolio/node_modules/webpack-dev-server/lib/Server.js:3402:10)
- at file:///Users/patrick.mikes.885494/Desktop/Portfolio/scripts/CRA/start.js:121:15
- at processTicksAndRejections (node:internal/process/task_queues:94:5)

Looked into actual src code for `node_modules/webpack-dev-server/lib/Server.js`
Unclear how they wanted me to use setupMiddlewares as a replacement, plus devdocs doesn't say anything about this option being deprecated, and there is a comment in Server.js where this deprecation warning is being thrown saying that it's supposed to be removed on next major update (unsure if they're saying onBefore/AfterSetupMiddleware is going to be removed or the deprecation warning will be removed)
in any case, just commented these lines out, starting @ 1440

```js
 if (options.onAfterSetupMiddleware) {
      // TODO: remove in the next major release
      util.deprecate(
        () => {},
        "'onAfterSetupMiddleware' option is deprecated. Please use the 'setupMiddlewares' option.",
        `DEP_WEBPACK_DEV_SERVER_ON_AFTER_SETUP_MIDDLEWARE`
      )();
    }

    if (options.onBeforeSetupMiddleware) {
      // TODO: remove in the next major release
      util.deprecate(
        () => {},
        "'onBeforeSetupMiddleware' option is deprecated. Please use the 'setupMiddlewares' option.",
        `DEP_WEBPACK_DEV_SERVER_ON_BEFORE_SETUP_MIDDLEWARE`
      )();
    }
```