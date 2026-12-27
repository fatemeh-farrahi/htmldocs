# examDotin
Dotin
import {
  useQuery,
  useMutation,
  useQueryClient
} from '@tanstack/react-query';

function Orders({ accountId, status, page }) {
  const queryClient = useQueryClient();

  const queryKey = ['orders', accountId, status, page];

  const { data, isPending, isError } = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await fetch(
        `/api/orders?accountId=${accountId}&status=${status}&page=${page}`
      );

      if (!res.ok) throw new Error('Fetch failed');

      return res.json();
    },
    staleTime: 60_000
  });

  const mutation = useMutation({
    mutationFn: async ({ id, name }) => {
      const res = await fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name })
      });

      if (!res.ok) throw new Error('Update failed');
    },

    onMutate: async ({ id, name }) => {
      await queryClient.cancelQueries({ queryKey });

      const previousOrders =
        queryClient.getQueryData(queryKey);

      queryClient.setQueryData(queryKey, old =>
        old?.map(order =>
          order.id === id
            ? { ...order, name }
            : order
        )
      );

      return { previousOrders };
    },

    onError: (error, variables, context) => {
      queryClient.setQueryData(
        queryKey,
        context?.previousOrders
      );
    },

    onSettled: () => {
      return queryClient.invalidateQueries({
        queryKey: ['orders', accountId]
      });
    }
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error</p>;

  return (
    <div>
      {data.map(order => (
        <div key={order.id}>
          <span>{order.name}</span>

          <button
            disabled={mutation.isPending}
            onClick={() =>
              mutation.mutate({
                id: order.id,
                name: 'New name'
              })
            }
          >
            Edit
          </button>
        </div>
      ))}

      {mutation.isError && <p>Update failed</p>}
    </div>
  );
}
