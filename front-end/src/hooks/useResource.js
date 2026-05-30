import { useCallback, useState } from 'react';
import * as resourceService from '../services/resourceService';

export const useResource = (token, config) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      const data = await resourceService.listResource(token, config.endpoint);
      const nextItems = Array.isArray(data) ? data : [];
      setItems(nextItems);
      return nextItems;
    } finally {
      setLoading(false);
    }
  }, [config.endpoint, token]);

  const saveItem = useCallback(
    async (payload) => {
      setLoading(true);
      try {
        const id = payload.id || payload._id;
        const cleanPayload = { ...payload };
        delete cleanPayload.id;
        delete cleanPayload._id;

        const saved = id
          ? await resourceService.updateResource(token, config.endpoint, id, cleanPayload)
          : await resourceService.createResource(token, config.endpoint, cleanPayload);

        await loadItems();
        return saved;
      } finally {
        setLoading(false);
      }
    },
    [config.endpoint, loadItems, token],
  );

  const removeItem = useCallback(
    async (item) => {
      const id = item._id || item[config.idField];
      if (!id) {
        throw new Error('Missing record id');
      }

      setLoading(true);
      try {
        await resourceService.deleteResource(token, config.endpoint, id);
        await loadItems();
      } finally {
        setLoading(false);
      }
    },
    [config.endpoint, config.idField, loadItems, token],
  );

  return {
    items,
    loading,
    loadItems,
    saveItem,
    removeItem,
  };
};
