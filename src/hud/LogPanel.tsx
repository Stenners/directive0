import type { LogEntry } from "../types/game";

interface LogPanelProps {
  logs: LogEntry[];
}

export function LogPanel({ logs }: LogPanelProps) {
  const sortedLogs = [...logs].reverse();
  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  const getLogTypeClass = (type: LogEntry["type"]) => {
    switch (type) {
      case "success":
        return "log-success";
      case "warning":
        return "log-warning";
      case "error":
        return "log-error";
      default:
        return "log-info";
    }
  };

  const getLogCategoryClass = (category: LogEntry["category"]) => {
    return `log-category-${category}`;
  };

  return (
    <div className="log-panel">
      <div className="log-panel-header">
        <h3>System Logs</h3>
      </div>

      <div className="log-content">
        {sortedLogs.length === 0 ? (
          <p className="no-logs">No logs available</p>
        ) : (
          sortedLogs.map((log) => (
            <div
              key={log.id}
              className={`log-entry ${getLogTypeClass(
                log.type
              )} ${getLogCategoryClass(log.category)}`}
            >
              <div className="log-header">
                <span className="log-time">
                  {formatTimestamp(log.timestamp)}
                </span>
                <span className={`log-type ${getLogTypeClass(log.type)}`}>
                  {log.type.toUpperCase()}
                </span>
              </div>
              <div className="log-message">{log.message}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
