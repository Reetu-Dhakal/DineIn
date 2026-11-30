declare global {
  namespace Express {
    interface Request {
      staff?: {
        userId: string;
        role: "waiter" | "kitchen";
      };
    }
  }
}

export {};