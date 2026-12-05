"use client";

import { createContext, useContext, type ReactNode } from "react";

type AdminAccessValue = {
  canEdit: boolean;
};

const AdminAccessContext = createContext<AdminAccessValue>({ canEdit: false });

export function AdminAccessProvider({
  canEdit,
  children,
}: AdminAccessValue & { children: ReactNode }) {
  return (
    <AdminAccessContext.Provider value={{ canEdit }}>
      {children}
    </AdminAccessContext.Provider>
  );
}

export function useAdminAccess() {
  return useContext(AdminAccessContext);
}
