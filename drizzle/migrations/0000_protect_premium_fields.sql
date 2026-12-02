CREATE OR REPLACE FUNCTION public.protect_premium_fields()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF current_user IN ('authenticated', 'anon') THEN
    IF TG_OP = 'INSERT' THEN
      NEW.is_premium := false;
      NEW.lifetime_purchase := false;
      NEW.premium_expires_at := NULL;
      NEW.active_product_id := NULL;
      NEW.revenuecat_customer_id := NULL;
      NEW.premium_updated_at := NULL;
    ELSE
      NEW.is_premium := OLD.is_premium;
      NEW.lifetime_purchase := OLD.lifetime_purchase;
      NEW.premium_expires_at := OLD.premium_expires_at;
      NEW.active_product_id := OLD.active_product_id;
      NEW.revenuecat_customer_id := OLD.revenuecat_customer_id;
      NEW.premium_updated_at := OLD.premium_updated_at;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS protect_premium_fields ON public.profiles;
CREATE TRIGGER protect_premium_fields
BEFORE INSERT OR UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.protect_premium_fields();