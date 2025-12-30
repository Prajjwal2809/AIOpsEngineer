export type Severity= "low" | "medium" | "high" | "criticial";

export interface LogEvent {

    id: string;
    timestamp: number;
    service: string;
    level: "info" | "warn" | "error";
    message: string;
    metadata?: Record<string, unknown>;
}


export interface MetricEvent{
    id: string;
    timestamp: number;
    service: string;
    metric: string;
    value: number;
}

export interface Incident {
    id: string;
    service: string;
    severity: Severity;
    status: "open" | "resolved";
    startedAt: number;
    resolvedAt?: number;
    summary?: string;
}