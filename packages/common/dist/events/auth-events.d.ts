import { Event, EventPayload } from "./event-types";
export declare const AUTH_EVENT_EXCHANGE = "auth.events";
export declare const AUTH_USER_REGISTERED_ROUTING_KEY = "auth.user.registered";
export interface AuthUserRegisteredPayload extends EventPayload {
    id: string;
    email: string;
    displayName: string;
}
export type AuthUserRegisteredEvent = Event<AuthUserRegisteredPayload>;
//# sourceMappingURL=auth-events.d.ts.map