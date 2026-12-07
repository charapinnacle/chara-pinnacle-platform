-- The vacancies "Invite to job" offers in a conversation with a worker (FR-P2 AC4): the open, visible vacancies of the
-- caller's organisation, without those invite_to_job refuses for this worker, the ones the worker applied to and the ones
-- with an invitation still waiting. The organisation cannot read the worker of a conversation, so the list is filtered
-- here; the answer holds vacancies only, never who the worker is or which vacancy the worker applied to beyond what the
-- organisation's own applicants already show.

-- The caller and the conversation are checked as by invite_to_job: release 2c off, CHARA_NOT_FOUND; no session, an unknown
-- conversation, one the caller takes no part in, the worker's own side or a conversation without a worker, CHARA_FORBIDDEN;
-- an owner or admin at aal1, CHARA_FORBIDDEN aal2_required. Ordered by title.
create function public.invitable_vacancies(p_conversation uuid) returns table (id uuid, title text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_side uuid;
  v_worker uuid;
begin
  perform private.connection_caller();
  perform private.participant_conversation(p_conversation);
  v_side := (select s.organization_id from private.conversation_side(p_conversation) s);
  select p.user_id into v_worker from public.conversation_participants p
  where p.conversation_id = p_conversation and p.user_id is not null;
  if v_side is null or v_worker is null then
    raise exception 'CHARA_FORBIDDEN' using errcode = '42501';
  end if;

  return query
  select j.id, j.title from public.jobs j
  where j.organization_id = v_side and j.status = 'open' and j.moderation_state = 'visible' and j.deleted_at is null
    and not exists (select 1 from public.job_applications a where a.job_id = j.id and a.worker_user_id = v_worker)
    and not exists (
      select 1 from public.connections c
      where c.to_user_id = v_worker and c.job_id = j.id and c.kind = 'invite_to_job' and c.status = 'sent'
    )
  order by j.title, j.id;
end;
$$;

revoke all on function public.invitable_vacancies(uuid) from public, anon, authenticated, service_role;
grant execute on function public.invitable_vacancies(uuid) to authenticated;
