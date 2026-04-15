function stringOrDefault(key: string, fallback: string): string {
  const v = process.env[key];
  return v !== undefined && v.length > 0 ? v : fallback;
}

export const env = {
  get port(): number {
    const n = Number(process.env.PORT);
    return Number.isFinite(n) && n > 0 ? n : 3000;
  },
  get databaseUrl(): string | undefined {
    const u = process.env.DATABASE_URL?.trim();
    return u && u.length > 0 ? u : undefined;
  },
  get pgHost(): string {
    return stringOrDefault("PGHOST", "localhost");
  },
  get pgPort(): number {
    const n = Number(process.env.PGPORT);
    return Number.isFinite(n) && n > 0 ? n : 5432;
  },
  get pgUser(): string {
    return stringOrDefault("PGUSER", "postgres");
  },
  get pgPassword(): string {
    return stringOrDefault("PGPASSWORD", "postgres");
  },
  get pgDatabase(): string {
    return stringOrDefault("PGDATABASE", "todoapp");
  },
  /** Bật SSL (ví dụ managed Postgres trên cloud). */
  get pgSsl(): boolean {
    return process.env.PGSSL === "true" || process.env.PGSSL === "1";
  },
  get typeOrmSync(): boolean {
    return process.env.TYPEORM_SYNC !== "false";
  },
};
