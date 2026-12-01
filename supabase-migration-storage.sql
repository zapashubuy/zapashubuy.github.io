-- ZapasHub: separa imagenes del JSON del catalogo para evitar timeouts.
-- Ejecutar una sola vez en Supabase > SQL Editor, con el proyecto ycgdumekvayhtwqkykgc.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'zapashub-images',
  'zapashub-images',
  true,
  10485760,
  array['image/webp', 'image/jpeg', 'image/png']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read ZapasHub images" on storage.objects;
create policy "Public can read ZapasHub images"
  on storage.objects for select to public
  using (bucket_id = 'zapashub-images');

drop policy if exists "ZapasHub admin can upload images" on storage.objects;
create policy "ZapasHub admin can upload images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'zapashub-images'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'zapashub.uy@gmail.com'
  );

drop policy if exists "ZapasHub admin can update images" on storage.objects;
create policy "ZapasHub admin can update images"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'zapashub-images'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'zapashub.uy@gmail.com'
  )
  with check (
    bucket_id = 'zapashub-images'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'zapashub.uy@gmail.com'
  );

drop policy if exists "ZapasHub admin can delete images" on storage.objects;
create policy "ZapasHub admin can delete images"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'zapashub-images'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'zapashub.uy@gmail.com'
  );

create or replace function public.get_public_store_state()
returns jsonb
language sql
stable
security definer
set search_path = ''
set statement_timeout = '60s'
as $$
  select jsonb_build_object(
    'catalog',
    coalesce((
      select jsonb_agg(item.product order by item.product_order)
      from jsonb_array_elements(state.catalog) with ordinality as item(product, product_order)
      where item.product ->> 'published' = 'true'
    ), '[]'::jsonb),
    'settings', state.settings
  )
  from public.store_state as state
  where state.id = 1;
$$;

create or replace function public.get_admin_store_state()
returns jsonb
language sql
stable
security definer
set search_path = ''
set statement_timeout = '60s'
as $$
  select jsonb_build_object('catalog', state.catalog, 'settings', state.settings)
  from public.store_state as state
  where state.id = 1
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'zapashub.uy@gmail.com';
$$;

create or replace function public.save_admin_store_state(p_catalog jsonb, p_settings jsonb)
returns void
language plpgsql
security definer
set search_path = ''
set statement_timeout = '60s'
as $$
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'zapashub.uy@gmail.com' then
    raise exception 'Only the ZapasHub administrator can save the catalog.' using errcode = '42501';
  end if;
  if jsonb_typeof(p_catalog) <> 'array' then
    raise exception 'Catalog must be a JSON array.' using errcode = '22023';
  end if;
  insert into public.store_state (id, catalog, settings, updated_at)
  values (1, p_catalog, coalesce(p_settings, '{}'::jsonb), now())
  on conflict (id) do update
    set catalog = excluded.catalog,
        settings = excluded.settings,
        updated_at = excluded.updated_at;
end;
$$;

revoke all on function public.get_public_store_state() from public;
grant execute on function public.get_public_store_state() to anon, authenticated;
revoke all on function public.get_admin_store_state() from public;
grant execute on function public.get_admin_store_state() to authenticated;
revoke all on function public.save_admin_store_state(jsonb, jsonb) from public;
grant execute on function public.save_admin_store_state(jsonb, jsonb) to authenticated;