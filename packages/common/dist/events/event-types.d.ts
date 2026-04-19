export type EventPayload = Record<string, any>;
export interface Event<T = EventPayload> {
    type: string;
    payload: T;
    occurredAt: string;
    metadata?: {
        version?: number;
        correlationId?: string;
    };
}
//# sourceMappingURL=event-types.d.ts.map