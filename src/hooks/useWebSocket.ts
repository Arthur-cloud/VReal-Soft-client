import { useEffect, useCallback, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { api } from "../store/api/generatedApi";
import { API_CONFIG } from "../config/constants";
import type {
  WebSocketEventMap,
  WebSocketEventListener,
} from "../types/websocket.types";

// Singleton socket instance
let socket: Socket | null = null;

export function useWebSocket() {
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const dispatch = useAppDispatch();
  const isConnectedRef = useRef(false);

  useEffect(() => {
    if (!accessToken) {
      if (socket?.connected) {
        socket.disconnect();
        socket = null;
        isConnectedRef.current = false;
      }
      return;
    }

    // Don't reconnect if already connected
    if (socket?.connected) {
      return;
    }

    // Connect to WebSocket server
    socket = io(API_CONFIG.WS_URL, {
      auth: { token: accessToken },
      autoConnect: true,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socket.on("connect", () => {
      isConnectedRef.current = true;
    });

    socket.on("disconnect", () => {
      isConnectedRef.current = false;
    });

    socket.on("connect_error", (error) => {
      console.error("WebSocket connection error:", error);
    });

    // File events
    socket.on("file:created", () => {
      dispatch(api.util.invalidateTags(["files"]));
    });

    socket.on("file:updated", () => {
      dispatch(api.util.invalidateTags(["files"]));
    });

    socket.on("file:deleted", () => {
      dispatch(api.util.invalidateTags(["files"]));
    });

    socket.on("file:shared", () => {
      dispatch(api.util.invalidateTags(["files", "permissions"]));
    });

    // Folder events
    socket.on("folder:created", () => {
      dispatch(api.util.invalidateTags(["folders"]));
    });

    socket.on("folder:updated", () => {
      dispatch(api.util.invalidateTags(["folders"]));
    });

    socket.on("folder:deleted", () => {
      dispatch(api.util.invalidateTags(["folders"]));
    });

    socket.on("folder:shared", () => {
      dispatch(api.util.invalidateTags(["folders", "permissions"]));
    });

    // Permission events
    socket.on("permission:granted", () => {
      // Invalidate both permissions and related resources
      dispatch(api.util.invalidateTags(["permissions", "files", "folders"]));
    });

    socket.on("permission:revoked", () => {
      dispatch(api.util.invalidateTags(["permissions", "files", "folders"]));
    });

    socket.on("permission:updated", () => {
      dispatch(api.util.invalidateTags(["permissions", "files", "folders"]));
    });

    return () => {
      if (socket?.connected) {
        socket.disconnect();
        socket = null;
        isConnectedRef.current = false;
      }
    };
  }, [accessToken, dispatch]);

  // Type-safe event listener subscription
  const subscribe = useCallback(
    <K extends keyof WebSocketEventMap>(
      event: K,
      listener: WebSocketEventListener<K>
    ) => {
      if (!socket) return () => {};

      socket.on(event, listener as any);

      // Return cleanup function
      return () => {
        socket?.off(event, listener as any);
      };
    },
    []
  );

  return {
    socket,
    isConnected: isConnectedRef.current,
    subscribe,
  };
}
