// An error that carries an HTTP status code. Throw it from anywhere in a
// request (route, middleware or lib function) and the error handler sends
// its status and message to the client.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
