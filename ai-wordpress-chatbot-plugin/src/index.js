// AI WordPress Chatbot Plugin — core logic
function shouldShowChat(pageViews,dismissed) {
  return pageViews>=1 && !dismissed;
}
module.exports = { shouldShowChat };
