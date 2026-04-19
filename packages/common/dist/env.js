export const createEnv = (schema, options = {}) => {
    const { source = process.env, serviceName = "service" } = options;
    const result = schema.safeParse(source);
    if (!result.success) {
        console.error(`[${serviceName}] Invalid environment variables`, result.error.format());
        process.exit(1); // stop app immediately
    }
    return result.data;
};
//# sourceMappingURL=env.js.map