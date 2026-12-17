begin;
select set_config('request.jwt.claim.sub',gen_random_uuid()::text,true);
insert into auth.users(id) values (auth.uid());
set local role authenticated;
do $$
declare t jsonb;
begin
 perform public.save_favorite(1,true);
 perform public.save_favorite(1,true);
 perform public.book_stay('RNT-FFFFFFFFFFFFFFFF',1,current_date+1,current_date+3,2,370);
 perform public.book_stay('RNT-FFFFFFFFFFFFFFFF',1,current_date+1,current_date+3,2,370);
 perform public.import_travel('[{"reference":"RNT-7777777777777777","propertyId":1,"checkIn":"2025-01-01","checkOut":"2025-01-02","guests":2,"total":185,"currency":"EUR"}]',array[1]::bigint[]);
 t:=public.travel_data();
 if jsonb_array_length(t->'trips')<>2 or jsonb_array_length(t->'favorites')<>1 then raise exception 'incorrect count'; end if;
 begin
  perform public.book_stay('RNT-1111111111111111',1,current_date+1,current_date+3,2,1);
  raise exception 'bad price accepted';
 exception when raise_exception then if sqlerrm <> 'Price changed' then raise; end if; end;
 begin
  perform public.book_stay('RNT-CCCCCCCCCCCCCCCC',1,current_date+1,current_date+3,4,370);
  raise exception 'bad capacity accepted';
 exception when raise_exception then if sqlerrm <> 'Invalid stay' then raise; end if; end;
 perform public.cancel_stay('RNT-FFFFFFFFFFFFFFFF');
 if not exists(select from public.bookings where cancelled_at is not null) then raise exception 'cancel failed'; end if;
 perform public.save_favorite(1,false);
 if exists(select from public.favorites) then raise exception 'delete failed'; end if;
 perform public.save_favorite(1,true);
 perform set_config('request.jwt.claim.sub',gen_random_uuid()::text,true);
 if public.travel_data() <> '{"trips":[],"favorites":[]}'::jsonb then raise exception 'cross account read'; end if;
 if has_function_privilege('anon','public.travel_data()','execute') or has_table_privilege('authenticated','public.bookings','insert') then raise exception 'grant error'; end if;
end $$;
select 'passed' as checks;
rollback;
