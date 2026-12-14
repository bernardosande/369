-- Keep the level, the active duration and the prescribed exercises of each completed workout.
alter table public.cali_workout_logs
  add column if not exists level smallint check (level between 1 and 3),
  add column if not exists duration_seconds integer check (duration_seconds between 0 and 86400),
  add column if not exists exercises jsonb check (exercises is null or jsonb_typeof(exercises) = 'array');

-- Replace the one-argument version so PostgREST never sees two overloads.
-- The new arguments default to null, so clients that send only the day keep working.
drop function if exists public.complete_cali_workout(integer);

create function public.complete_cali_workout(
  p_day_index integer,
  p_level integer default null,
  p_duration_seconds integer default null,
  p_exercises jsonb default null
)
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
  if student_id is null or p_day_index is null or p_day_index < 1
     or (p_level is not null and p_level not between 1 and 3)
     or (p_duration_seconds is not null and p_duration_seconds not between 0 and 86400)
     or (p_exercises is not null and (jsonb_typeof(p_exercises) <> 'array' or jsonb_array_length(p_exercises) > 100)) then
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
    insert into public.cali_workout_logs as log (profile_id, day_index, level, duration_seconds, exercises)
      values (student_id, p_day_index, p_level, p_duration_seconds, p_exercises)
      returning log.completed_at into saved_at;
  end if;

  update public.cali_profiles as profile
    set current_day_index = active_day + 1
    where profile.id = student_id;

  return query select saved_at, active_day + 1;
end;
$$;

revoke execute on function public.complete_cali_workout(integer, integer, integer, jsonb) from public, anon;
grant execute on function public.complete_cali_workout(integer, integer, integer, jsonb) to authenticated;
