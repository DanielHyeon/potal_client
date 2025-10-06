import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { toast } from 'sonner@2.0.3';

interface WebSocketContextType {
  isConnected: boolean;
  lastMessage: any;
  sendMessage: (message: any) => void;
  connectionStatus: 'connecting' | 'connected' | 'disconnected' | 'error';
}

const WebSocketContext = createContext<WebSocketContextType>({
  isConnected: false,
  lastMessage: null,
  sendMessage: () => {},
  connectionStatus: 'disconnected'
});

export const useWebSocket = () => useContext(WebSocketContext);

interface WebSocketProviderProps {
  children: ReactNode;
  url?: string;
}

export function WebSocketProvider({ children, url = 'wss://api.insurance-ai.com/ws' }: WebSocketProviderProps) {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<any>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected' | 'error'>('disconnected');
  const [reconnectAttempts, setReconnectAttempts] = useState(0);

  const connect = () => {
    try {
      setConnectionStatus('connecting');
      
      // 실제 WebSocket 연결 대신 시뮬레이션
      // const ws = new WebSocket(url);
      
      // 시뮬레이션을 위한 가짜 WebSocket 객체
      const mockSocket = {
        readyState: 1, // OPEN
        send: (data: string) => {
          console.log('Sending message:', data);
        },
        close: () => {
          setIsConnected(false);
          setConnectionStatus('disconnected');
        },
        addEventListener: (event: string, handler: any) => {
          // 이벤트 리스너 시뮬레이션
        }
      } as any;

      setSocket(mockSocket);
      setIsConnected(true);
      setConnectionStatus('connected');
      setReconnectAttempts(0);
      
      toast.success('실시간 데이터 연결이 설정되었습니다.');

      // 실시간 데이터 시뮬레이션
      const interval = setInterval(() => {
        const mockData = generateMockData();
        setLastMessage(mockData);
      }, 5000);

      // 연결 안정성 시뮬레이션
      const stabilityCheck = setInterval(() => {
        const random = Math.random();
        if (random < 0.05) { // 5% 확률로 연결 문제 시뮬레이션
          setConnectionStatus('error');
          toast.warning('연결 상태가 불안정합니다. 재연결을 시도합니다.');
          
          setTimeout(() => {
            setConnectionStatus('connected');
            toast.success('연결이 복구되었습니다.');
          }, 2000);
        }
      }, 30000);

      return () => {
        clearInterval(interval);
        clearInterval(stabilityCheck);
      };

    } catch (error) {
      setConnectionStatus('error');
      setIsConnected(false);
      toast.error('실시간 연결에 실패했습니다.');
      
      // 자동 재연결 시도
      if (reconnectAttempts < 5) {
        setTimeout(() => {
          setReconnectAttempts(prev => prev + 1);
          connect();
        }, Math.pow(2, reconnectAttempts) * 1000);
      }
    }
  };

  const sendMessage = (message: any) => {
    if (socket && isConnected) {
      socket.send(JSON.stringify(message));
    } else {
      toast.error('연결이 끊어져 있습니다. 메시지를 전송할 수 없습니다.');
    }
  };

  const generateMockData = () => {
    const eventTypes = ['new_claim', 'approval_update', 'system_alert', 'performance_metric'];
    const randomType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
    
    switch (randomType) {
      case 'new_claim':
        return {
          type: 'new_claim',
          data: {
            id: `CLAIM-${Date.now()}`,
            customerName: `고객${Math.floor(Math.random() * 1000)}`,
            amount: Math.floor(Math.random() * 10000000),
            timestamp: new Date().toISOString()
          }
        };
      case 'approval_update':
        return {
          type: 'approval_update',
          data: {
            claimId: `CLAIM-${Math.floor(Math.random() * 100000)}`,
            status: Math.random() > 0.5 ? 'approved' : 'rejected',
            confidence: Math.random() * 100,
            timestamp: new Date().toISOString()
          }
        };
      case 'system_alert':
        return {
          type: 'system_alert',
          data: {
            level: Math.random() > 0.7 ? 'warning' : 'info',
            message: '시스템 성능 메트릭 업데이트',
            timestamp: new Date().toISOString()
          }
        };
      case 'performance_metric':
        return {
          type: 'performance_metric',
          data: {
            accuracy: 90 + Math.random() * 10,
            throughput: 1000 + Math.random() * 500,
            errorRate: Math.random() * 0.5,
            timestamp: new Date().toISOString()
          }
        };
      default:
        return null;
    }
  };

  useEffect(() => {
    connect();
    
    return () => {
      if (socket) {
        socket.close();
      }
    };
  }, []);

  const contextValue = {
    isConnected,
    lastMessage,
    sendMessage,
    connectionStatus
  };

  return (
    <WebSocketContext.Provider value={contextValue}>
      {children}
    </WebSocketContext.Provider>
  );
}