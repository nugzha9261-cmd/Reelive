CREATE OR REPLACE FUNCTION public.user_has_active_premium(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = _user_id AND is_premium = true
      AND (lifetime_purchase = true OR premium_expires_at IS NULL OR premium_expires_at > now())
  )
$$;
REVOKE EXECUTE ON FUNCTION public.user_has_active_premium(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.user_has_active_premium(uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.enforce_free_journey_limit()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF current_user IN ('authenticated', 'anon') AND NOT public.user_has_active_premium(NEW.user_id) THEN
    IF (SELECT count(*) FROM public.journeys WHERE user_id = NEW.user_id) >= 1 THEN
      RAISE EXCEPTION 'FREE_LIMIT_REACHED: Free plan allows 1 journey. Upgrade to Premium for more.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.enforce_free_compilation_limit()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF current_user IN ('authenticated', 'anon') AND NEW.is_draft = false
     AND (TG_OP = 'INSERT' OR OLD.is_draft = true)
     AND NOT public.user_has_active_premium(NEW.user_id) THEN
    IF (SELECT count(*) FROM public.compilations WHERE user_id = NEW.user_id AND is_draft = false AND id <> NEW.id) >= 1 THEN
      RAISE EXCEPTION 'FREE_LIMIT_REACHED: Free plan allows 1 compilation. Upgrade to Premium for more.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER enforce_free_journey_limit BEFORE INSERT ON public.journeys
  FOR EACH ROW EXECUTE FUNCTION public.enforce_free_journey_limit();
CREATE TRIGGER enforce_free_compilation_limit BEFORE INSERT OR UPDATE ON public.compilations
  FOR EACH ROW EXECUTE FUNCTION public.enforce_free_compilation_limit();