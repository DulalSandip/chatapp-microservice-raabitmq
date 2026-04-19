import { z } from "zod";
interface EnvOptions {
    source?: NodeJS.ProcessEnv;
    serviceName?: string;
}
export declare const createEnv: (schema: z.ZodObject<any>, options?: EnvOptions) => {
    [x: string]: any;
};
export {};
//# sourceMappingURL=env.d.ts.map