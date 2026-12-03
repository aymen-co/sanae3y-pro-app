// Typed wrappers around the API endpoints, plus React hooks that load data
// from the server with a static fallback so the offline preview keeps working.

import { useEffect, useState } from 'react';
import { apiFetch } from './client';
import { getSession, useSession } from './session';
import { categories as staticCategories, type Category } from '../data/categories';

export type OrderStatus = 'current' | 'completed' | 'canceled';

export type Order = {
  id: number;
  requestId: number | null;
  categoryId: string;
  details: string;
  price: number | null;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
};

export type ServiceRequest = {
  id: number;
  categoryId: string;
  details: string;
  price: number | null;
  status: 'pending' | 'accepted' | 'canceled';
  createdAt: string;
};

export async function fetchCategories(): Promise<Omit<Category, 'image'>[]> {
  const data = await apiFetch<{ categories: Omit<Category, 'image'>[] }>('/categories');
  return data.categories;
}

// Categories from the API, merged with the bundled images. Falls back to the
// bundled static list when the API is unreachable (offline preview).
export function useCategories(): Category[] {
  const [remote, setRemote] = useState<Omit<Category, 'image'>[] | null>(null);
  useEffect(() => {
    let active = true;
    fetchCategories()
      .then((list) => active && setRemote(list))
      .catch(() => active && setRemote(null));
    return () => {
      active = false;
    };
  }, []);
  if (!remote || remote.length === 0) return staticCategories;
  return remote.map((c) => {
    const local = staticCategories.find((s) => s.id === c.id);
    return { ...c, image: local ? local.image : '' };
  });
}

export async function createRequest(input: {
  categoryId: string;
  details: string;
  price?: number;
}): Promise<{ request: ServiceRequest; order: Order }> {
  const session = getSession();
  if (!session) throw new Error('سجل الدخول أولاً لإرسال الطلب.');
  return apiFetch('/requests', { method: 'POST', body: input, token: session.token });
}

export async function fetchOrders(status?: OrderStatus): Promise<Order[]> {
  const session = getSession();
  if (!session) return [];
  const query = status ? `?status=${status}` : '';
  const data = await apiFetch<{ orders: Order[] }>(`/orders${query}`, { token: session.token });
  return data.orders;
}

export async function cancelOrder(id: number): Promise<Order> {
  const session = getSession();
  if (!session) throw new Error('سجل الدخول أولاً.');
  const data = await apiFetch<{ order: Order }>(`/orders/${id}/cancel`, {
    method: 'POST',
    token: session.token,
  });
  return data.order;
}

export function useOrders(status: OrderStatus): { orders: Order[]; loading: boolean; reload: () => void } {
  const session = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!session) {
      setOrders([]);
      return;
    }
    let active = true;
    setLoading(true);
    fetchOrders(status)
      .then((list) => active && setOrders(list))
      .catch(() => active && setOrders([]))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [status, session?.token, tick]);
  return { orders, loading, reload: () => setTick((t) => t + 1) };
}
