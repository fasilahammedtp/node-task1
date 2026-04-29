// 1)express.js
// #expressjs is a framework for node.js used to build servers and apis easily.
// it simplifies routing,request handling,and middleware usage,making backend development faster

// 2)Exxpress.js request and response
// #in express.js ,the request represemt the incoming data from the client ,such as url,method,parameters,query,body and headers.
// #the response is used to send data back to the client,we can use methods like send and JSON to return data,status to set status codes,and redirect or render to control the response

// 3)GET and POST
// #GET mthod is used to fetch data from the server and data us send via url
// #POST method is used to send data to the server and data is send in the request body

// 4)expressjs routing 
// #Routing expressjs is used to define different URLs and handle requests based on those paths using methods like GET,POST,PUT and DELETE

// 5)expressjs middleware
// #middleware is a function that runs btw the request and response.it is used to modify request or response and must call next() to pass control
// -->there are different types of middleware in express such as application middleware,route middleware,nuilt in middleware,third party middleware and error handling middleware
// -->application middleware runs for all request
// -->route middleware runs for specific routing
// -->built in middleware handles tasks like JSON parsing 
// -->third-party middleware adds extra packages like CORS
// -->error handling middleware is used to catch and handle errors in the application

// 6)POSTMAN
// #postman is an api testing tool,we use it to send HTTP requests like GET and POST to our backend server and check the response. it helps us to test our apis without needing a frontend

// 7)body parser in express
// #body parser is middleware in express used to read data from request body like JSON or form data


// 8)static file
// #static files are files like images ,css,or pdfs that are served directly by the server
// --->we use express.static() to make them accessible through A url

// 9)req.params and req.query
// #req params is used to get values from URL path like /user/10 and req.query is used to get query parameter like?name=fasil