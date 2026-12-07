-- Serialize completions per student and commit the log and the next day together.
create or replace function public.complete_cali_workout(p_day_index integer)
returns table (completed_at timestamptz, next_day_index integer)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  student_id uuid := auth.uid();
  active_day integer;
  saved_at timestamptz;
begin
  if student_id is null or p_day_index is null or p_day_index < 1 then
    raise exception 'Invalid workout completion';
  end if;

  select coalesce(profile.current_day_index, 1)
    into active_day
    from public.cali_profiles as profile
    where profile.id = student_id
    for update;

  if not found or p_day_index > active_day then
    raise exception 'Workout is not available';
  end if;

  -- A previous request may have succeeded even if the client lost its response.
  select min(log.completed_at)
    into saved_at
    from public.cali_workout_logs as log
    where log.profile_id = student_id and log.day_index = p_day_index;

  if p_day_index < active_day then
    if saved_at is null then
      raise exception 'Workout is not available';
    end if;
    return query select saved_at, active_day;
    return;
  end if;

  -- Reconcile logs left by the old two-request flow without counting them again.
  if saved_at is null then
    insert into public.cali_workout_logs as log (profile_id, day_index)
      values (student_id, p_day_index)
      returning log.completed_at into saved_at;
  end if;

  update public.cali_profiles as profile
    set current_day_index = active_day + 1
    where profile.id = student_id;

  return query select saved_at, active_day + 1;
end;
$$;

revoke execute on function public.complete_cali_workout(integer) from public, anon;
grant execute on function public.complete_cali_workout(integer) to authenticated;
