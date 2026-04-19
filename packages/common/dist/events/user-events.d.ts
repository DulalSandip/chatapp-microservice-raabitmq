import { Event, EventPayload } from "./event-types";
export declare const USER_EVENTS_EXCHANGE = "user.events";
export declare const USER_CREATED_ROUTING_KEY = "user.created";
export interface UserCreatedPayload extends EventPayload {
    id: string;
    email: string;
    displayName: string;
}
export type UserCreatedEvent = Event<UserCreatedPayload>;
//# sourceMappingURL=user-events.d.ts.map