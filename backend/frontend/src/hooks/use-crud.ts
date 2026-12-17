"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api-client";

interface WithId {
  id: number;
}

export function createCrudHooks<TEntity extends WithId, TSave>(
  queryKey: string,
  basePath: string,
  defaultListQuery: string = ""
) {
  function useList(extraQuery?: string) {
    const query = extraQuery ? `${defaultListQuery}${extraQuery}` : defaultListQuery;
    return useQuery<TEntity[]>({
      queryKey: [queryKey, "list", query],
      queryFn: () => api.get<TEntity[]>(`${basePath}${query}`),
    });
  }

  function useCreate() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: (input: TSave) => api.post<TEntity>(basePath, input),
      onSuccess: () => queryClient.invalidateQueries({ queryKey: [queryKey] }),
    });
  }

  function useUpdate() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: ({ id, input }: { id: number; input: TSave }) =>
        api.post<TEntity>(`${basePath}/${id}`, input),
      onSuccess: () => queryClient.invalidateQueries({ queryKey: [queryKey] }),
    });
  }

  function useDelete() {
    const queryClient = useQueryClient();
    return useMutation({
      // POST, not DELETE: the Plesk/IIS host blocks the raw DELETE verb before it reaches the API.
      mutationFn: (id: number) => api.post<void>(`${basePath}/${id}/delete`),
      onSuccess: () => queryClient.invalidateQueries({ queryKey: [queryKey] }),
    });
  }

  return { useList, useCreate, useUpdate, useDelete };
}
