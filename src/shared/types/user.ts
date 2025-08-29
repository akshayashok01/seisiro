// shared/types/user.ts
export interface User {
    id: string;              // 👈 add this
    name: string;
    email: string;
    phoneNumber: string;
    roleType: string;
    isActive: boolean;
    isDeleted: boolean;
    lastModified?: string;
  }
  