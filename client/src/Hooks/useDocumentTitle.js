import { useLayoutEffect } from 'react';

const useDocumentTitle = (title) => {
  useLayoutEffect(() => {
    if (title) {
      document.title = title;
    } else {
      document.title = 'swiftGST - Your one stop solution for GST requiremeents';
    }
  }, [title]);
};

export default useDocumentTitle;
