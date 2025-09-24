let ioInstance = null;

export function initNotifications(io) {
  ioInstance = io;
}

export function notifyUser(userId, event, payload) {
  if (!ioInstance) return;
  ioInstance.to(String(userId)).emit(event, payload);
}

export function registerSocket(io) {
  io.on('connection', (socket) => {
    // Client should emit 'register' with their userId after auth
    socket.on('register', (userId) => {
      socket.join(String(userId));
    });
  });
}
