"use client";

import React, { createContext, useContext, useState } from "react";

const ModalContext = createContext({
  counselingModalOpen: false,
  openCounselingModal: () => {},
  closeCounselingModal: () => {},
});

export const useModal = () => useContext(ModalContext);

export function ModalProvider({ children }) {
  const [counselingModalOpen, setCounselingModalOpen] = useState(false);

  const openCounselingModal = () => setCounselingModalOpen(true);
  const closeCounselingModal = () => setCounselingModalOpen(false);

  return (
    <ModalContext.Provider
      value={{
        counselingModalOpen,
        openCounselingModal,
        closeCounselingModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export default ModalContext;
