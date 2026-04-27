import { useState } from 'react';

const useDrawer = () => {
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const onOpenDrawer = () => {
    setDrawerOpen(true);
  };

  const onCloseDrawer = () => {
    setDrawerOpen(false);
  };

  return { isDrawerOpen, onOpenDrawer, onCloseDrawer };
};

export default useDrawer;
