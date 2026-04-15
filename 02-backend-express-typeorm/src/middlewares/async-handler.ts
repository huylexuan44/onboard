import type { NextFunction, Request, RequestHandler, Response } from "express";

/** Bọc handler async để lỗi được chuyển tới error middleware. */
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>,
): RequestHandler {
  return (req, res, next) => {
    void fn(req, res, next).catch(next);
  };
}
