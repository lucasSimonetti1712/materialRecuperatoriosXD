import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';

const useSocket = (
  options = { withCredentials: false },
  serverUrl = "http://10.1.5.137:4000"
) => {
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef(null); // 🔒 Mantiene una sola instancia

  useEffect(() => {
    if (!socketRef.current) {
      socketRef.current = io(serverUrl, options);
    }

    const socketIo = socketRef.current;

    socketIo.on('connect', () => {
      setIsConnected(true);
      console.log('✅ WebSocket conectado');
    });

    socketIo.on('disconnect', () => {
      setIsConnected(false);
      console.log('❌ WebSocket desconectado');
    });

    // Limpieza (sin destruir la conexión)
    return () => {
      socketIo.off('connect');
      socketIo.off('disconnect');
    };
  }, [serverUrl]);

  return { socket: socketRef.current, isConnected };
};

export { useSocket };
