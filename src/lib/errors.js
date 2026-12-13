// Turns an error into a short message a person can understand
// (what happened + what to do), instead of "Request failed with status code 500".
export function getErrorMessage(error) {
  if (error?.isNetworkError) return "We couldn't reach the server. Check your internet connection and try again."
  if (error?.code === "ECONNABORTED") return "The request took too long. Please try again."
  if (error?.status === 404) return "We couldn't find that. It may have been removed."
  if (error?.status === 429) return "Too many requests right now. Please wait a moment and try again."
  if (error?.status >= 500) return "The server had a problem. Please try again in a moment."
  return "Something went wrong. Please try again."
}
