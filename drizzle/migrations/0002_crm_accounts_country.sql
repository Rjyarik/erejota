ALTER TABLE public.crm_accounts ADD COLUMN country text;
UPDATE public.crm_accounts SET country = CASE WHEN city IN ('Москва') THEN 'ru' ELSE 'es' END WHERE country IS NULL;