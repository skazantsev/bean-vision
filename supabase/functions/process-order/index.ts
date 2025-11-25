import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const statusFlow = {
  pending: 'preparing',
  preparing: 'ready',
  ready: 'completed',
};

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const body = await req.text();
  const { orderId } = body ? JSON.parse(body) : {};
  
  if (!orderId) {
    return new Response(JSON.stringify({ error: 'orderId required' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
  
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  );

  while (true) {
    const { data: order } = await supabase
      .from('orders')
      .select('status')
      .eq('id', orderId)
      .single();

    if (!order || order.status === 'completed' || order.status === 'cancelled') {
      return new Response(JSON.stringify({ finished: true, status: order?.status }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const nextStatus = statusFlow[order.status as keyof typeof statusFlow];
    if (nextStatus) {
      await supabase
        .from('orders')
        .update({ status: nextStatus })
        .eq('id', orderId);
    }

    await new Promise(resolve => setTimeout(resolve, 5000));
  }
});
