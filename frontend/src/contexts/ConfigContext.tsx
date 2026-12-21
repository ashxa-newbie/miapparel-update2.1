import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { apiClient, ApiClientError, isAbortError } from '../lib/api';
import type { CategoryInfo, Product, SiteConfig } from '../types';

interface AppData {
  config: SiteConfig | null;
  categories: CategoryInfo[];
  products: Product[];
  loading: boolean;
  error: string | null;
  retry: () => void;
}

const ConfigContext = createContext<AppData>({
  config: null,
  categories: [],
  products: [],
  loading: true,
  error: null,
  retry: () => {},
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [reloadToken, setReloadToken] = useState(0);
  const [data, setData] = useState<Omit<AppData, 'retry'>>({
    config: null,
    categories: [],
    products: [],
    loading: true,
    error: null,
  });

  const retry = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    setData((prev) => ({
      ...prev,
      loading: true,
      error: null,
    }));

    Promise.all([
      apiClient.getConfig(controller.signal),
      apiClient.getCategories(controller.signal),
      apiClient.getProducts({ limit: 50 }, controller.signal),
    ])
      .then(([configRes, categoriesRes, productsRes]) => {
        if (controller.signal.aborted) return;
        setData({
          config: configRes.data,
          categories: categoriesRes.data,
          products: productsRes.data,
          loading: false,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (isAbortError(err) || controller.signal.aborted) return;
        const message =
          err instanceof ApiClientError
            ? err.message
            : 'Gagal memuat data website dari server. Silakan coba lagi.';
        setData((prev) => ({
          ...prev,
          loading: false,
          error: message,
        }));
      });

    return () => {
      controller.abort();
    };
  }, [reloadToken]);

  return (
    <ConfigContext.Provider value={{ ...data, retry }}>
      {children}
    </ConfigContext.Provider>
  );
}

export const useAppConfig = () => useContext(ConfigContext);
