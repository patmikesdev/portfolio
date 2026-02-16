Reasons why I'm abandoning SSR for the time being
 
- wrote almost entire src code for CSR only, would have necessitated major rewrite of entire app basically,
for instance, any component that utilized useLayoutEffect could not be rendered properly on the server it said

- suspect that search engine bots may have become sophisticated enough to be able to index SPA's, saw some inklings
of that in a few StackOverflow posts

- Don't have necessary documentation for react-router, 

- was still a good exercise in getting to understand a lot more about how webpack worked