SET session_replication_role = replica;

--
-- PostgreSQL database dump
--

-- \restrict dv8QdceTgXMN398VXz02LNcSARpdf0bZJqb50AnhVvUhMJYS5H2PTelZNdy83iQ

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: audit_log_entries; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."audit_log_entries" ("instance_id", "id", "payload", "created_at", "ip_address") VALUES
	('00000000-0000-0000-0000-000000000000', '9810c3b5-dec8-4dc5-a12f-d623475a7e5d', '{"action":"user_signedup","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"team","traits":{"provider":"email","user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:02:33.430581+00', ''),
	('00000000-0000-0000-0000-000000000000', '10d5207c-52e1-4e9b-992c-a279fd4addd1', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:02:35.557011+00', ''),
	('00000000-0000-0000-0000-000000000000', '73afe723-d269-4422-b99a-8c1a3a6c35fb', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:02:38.505319+00', ''),
	('00000000-0000-0000-0000-000000000000', 'a6490c58-9611-4337-b8b5-d197b275f8e0', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:02:39.532482+00', ''),
	('00000000-0000-0000-0000-000000000000', '41dfbc8e-8ea2-482c-8833-9fd753700080', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:07:55.422716+00', ''),
	('00000000-0000-0000-0000-000000000000', '95f7f29d-cb38-4bea-a896-ea55060a1b19', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:07:57.626047+00', ''),
	('00000000-0000-0000-0000-000000000000', '16ebe455-16cb-4bde-a1f4-2f45eb85103d', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:08:00.308125+00', ''),
	('00000000-0000-0000-0000-000000000000', 'bd3cea06-1cc8-4d40-89fa-1ca45cb91796', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:08:01.463467+00', ''),
	('00000000-0000-0000-0000-000000000000', 'bd2afae8-14d3-4b37-9fdc-6b781a4a59f0', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:08:25.847178+00', ''),
	('00000000-0000-0000-0000-000000000000', 'a8ceabf1-49a8-4114-9fb3-de07c3d24537', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:08:54.427463+00', ''),
	('00000000-0000-0000-0000-000000000000', 'f108fa3d-38e7-495f-ac4f-5d7fdcbb6504', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:08:56.512854+00', ''),
	('00000000-0000-0000-0000-000000000000', '366aac62-3d64-41ad-a4c2-554ef953a7a9', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:08:58.959192+00', ''),
	('00000000-0000-0000-0000-000000000000', '6891429d-fc7a-41fb-a269-45885ecee243', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:09:00.129028+00', ''),
	('00000000-0000-0000-0000-000000000000', '37ef1409-1580-4d8d-be7e-b0d2f82acce3', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:09:33.604523+00', ''),
	('00000000-0000-0000-0000-000000000000', '0609166b-b165-4030-ac41-95f8f9ce3814', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:09:54.005324+00', ''),
	('00000000-0000-0000-0000-000000000000', 'f9793416-b6ea-4033-a6d4-550bfb3cae1a', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:09:55.672801+00', ''),
	('00000000-0000-0000-0000-000000000000', '9ba0c4ea-b36b-450d-8565-55ea8ced74c8', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:09:58.604885+00', ''),
	('00000000-0000-0000-0000-000000000000', '9286ddae-906d-4463-b289-2f0c4d220218', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:09:59.655728+00', ''),
	('00000000-0000-0000-0000-000000000000', '925167aa-6046-4be0-81a8-947f5e70b8fd', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:10:26.601262+00', ''),
	('00000000-0000-0000-0000-000000000000', '310c023d-f86d-4604-bb9a-c6dcfc5c2a02', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:10:28.640012+00', ''),
	('00000000-0000-0000-0000-000000000000', '5d1df908-69a5-4dd3-ba51-7f0a09803d14', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:10:31.669756+00', ''),
	('00000000-0000-0000-0000-000000000000', '75a17283-9b17-4bf1-997c-afd2bb63dc23', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:10:32.758656+00', ''),
	('00000000-0000-0000-0000-000000000000', '6585508e-1e02-4a8e-a70e-029bce04bc61', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:10:39.966227+00', ''),
	('00000000-0000-0000-0000-000000000000', '054dbec6-eddd-4ec4-baa3-1daff953bb94', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:10:42.081029+00', ''),
	('00000000-0000-0000-0000-000000000000', 'ed7cfe96-89a3-421f-bcb1-f7cc2809b95e', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:10:45.136298+00', ''),
	('00000000-0000-0000-0000-000000000000', '4ddf56f1-d023-4b44-8862-3a91dfae9d1d', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:10:46.361822+00', ''),
	('00000000-0000-0000-0000-000000000000', '165f0769-c53b-403b-b4fe-feac9948b75b', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:11:41.593994+00', ''),
	('00000000-0000-0000-0000-000000000000', '6e5574cb-7051-44ce-a0e8-82581640dd56', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:11:43.708086+00', ''),
	('00000000-0000-0000-0000-000000000000', '130d0145-972f-4c1a-873a-516359f1a93e', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:11:47.549814+00', ''),
	('00000000-0000-0000-0000-000000000000', 'e743e96a-2806-497b-a234-b44d0b7ce6a0', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:11:48.874467+00', ''),
	('00000000-0000-0000-0000-000000000000', 'c9c5fc61-dc1a-41b9-b2a5-8c09ad47c1a9', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:12:01.789438+00', ''),
	('00000000-0000-0000-0000-000000000000', '7af1607d-8ef2-415e-b245-c6563268de32', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:12:03.737539+00', ''),
	('00000000-0000-0000-0000-000000000000', '4a9c8b10-d45c-4a70-85cb-cb08c86043c6', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:12:07.104459+00', ''),
	('00000000-0000-0000-0000-000000000000', 'adcae328-d34a-4fa6-8867-049b3682e3e9', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:12:08.336919+00', ''),
	('00000000-0000-0000-0000-000000000000', '32413e9b-5634-48ed-8a77-98d65d41a335', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:12:21.483203+00', ''),
	('00000000-0000-0000-0000-000000000000', '04454431-f3d5-4e96-b13b-4bfeb1eb684c', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:12:23.535168+00', ''),
	('00000000-0000-0000-0000-000000000000', '2a75cd26-24fd-4101-93b9-cb303033dd93', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:12:26.802597+00', ''),
	('00000000-0000-0000-0000-000000000000', 'a401ecf4-8816-4f90-9a0d-cdff7123cd71', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:12:28.044102+00', ''),
	('00000000-0000-0000-0000-000000000000', 'f2dd1bb7-a4ef-4d17-83aa-5473fac0b4f4', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:13:10.930046+00', ''),
	('00000000-0000-0000-0000-000000000000', '8c68ecd1-8875-4ac5-8da3-e49732e1c3b1', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:13:12.844695+00', ''),
	('00000000-0000-0000-0000-000000000000', '245fd094-249a-4112-ae09-0d0bf8b7671d', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:13:15.996287+00', ''),
	('00000000-0000-0000-0000-000000000000', '4f41aef5-0af2-443a-8716-27bdb78a6e75', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:13:17.271816+00', ''),
	('00000000-0000-0000-0000-000000000000', '33793f1e-be99-452a-9bdb-f4180b714c67', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:13:23.296239+00', ''),
	('00000000-0000-0000-0000-000000000000', 'd256e20e-c6b1-4fa9-a3e4-320605228480', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:13:24.92344+00', ''),
	('00000000-0000-0000-0000-000000000000', 'b5ea6280-b2bb-42b3-b142-0f1717eef5e8', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:13:27.933759+00', ''),
	('00000000-0000-0000-0000-000000000000', 'e52a6b81-f737-438d-8cfc-f0507b49264d', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:13:29.134587+00', ''),
	('00000000-0000-0000-0000-000000000000', '025e3652-7c15-4ad2-aff6-701a7f5c992b', '{"action":"user_modified","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"user","traits":{"user_email":"e2e-admin@uchkun.local","user_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","user_phone":""}}', '2026-09-06 00:13:35.063821+00', ''),
	('00000000-0000-0000-0000-000000000000', '7aeb95be-a28c-41c1-88ad-4db82947e0a9', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:13:36.801655+00', ''),
	('00000000-0000-0000-0000-000000000000', '5dd1dda1-a97f-4372-98ba-902e85d4646e', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:13:40.064135+00', ''),
	('00000000-0000-0000-0000-000000000000', '30f537c3-657e-4fae-b3c1-5efebe840270', '{"action":"login","actor_id":"277dda5a-4d8a-42bf-b25a-ff66e71e1cf0","actor_username":"e2e-admin@uchkun.local","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2026-09-06 00:13:41.319816+00', '');


--
-- Data for Name: custom_oauth_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: flow_state; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: users; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."users" ("instance_id", "id", "aud", "role", "email", "encrypted_password", "email_confirmed_at", "invited_at", "confirmation_token", "confirmation_sent_at", "recovery_token", "recovery_sent_at", "email_change_token_new", "email_change", "email_change_sent_at", "last_sign_in_at", "raw_app_meta_data", "raw_user_meta_data", "is_super_admin", "created_at", "updated_at", "phone", "phone_confirmed_at", "phone_change", "phone_change_token", "phone_change_sent_at", "email_change_token_current", "email_change_confirm_status", "banned_until", "reauthentication_token", "reauthentication_sent_at", "is_sso_user", "deleted_at", "is_anonymous") VALUES
	('00000000-0000-0000-0000-000000000000', '277dda5a-4d8a-42bf-b25a-ff66e71e1cf0', 'authenticated', 'authenticated', 'e2e-admin@uchkun.local', '$2a$10$Sh6L7.SsmGLlHSU7fnkd6.fajCXbHryzrgx7LapsK6uoYFFFfoSea', '2026-09-06 00:13:35.06158+00', NULL, '', NULL, '', NULL, '', '', NULL, '2026-09-06 00:13:41.320285+00', '{"provider": "email", "providers": ["email"]}', '{"email_verified": true}', NULL, '2026-09-06 00:02:33.42724+00', '2026-09-06 00:13:41.321419+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, false);


--
-- Data for Name: identities; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."identities" ("provider_id", "user_id", "identity_data", "provider", "last_sign_in_at", "created_at", "updated_at", "id") VALUES
	('277dda5a-4d8a-42bf-b25a-ff66e71e1cf0', '277dda5a-4d8a-42bf-b25a-ff66e71e1cf0', '{"sub": "277dda5a-4d8a-42bf-b25a-ff66e71e1cf0", "email": "e2e-admin@uchkun.local", "email_verified": false, "phone_verified": false}', 'email', '2026-09-06 00:02:33.430123+00', '2026-09-06 00:02:33.430139+00', '2026-09-06 00:02:33.430139+00', '656bc126-899e-4c7d-86c6-1ee8d68723b4');


--
-- Data for Name: instances; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: oauth_clients; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: sessions; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."sessions" ("id", "user_id", "created_at", "updated_at", "factor_id", "aal", "not_after", "refreshed_at", "user_agent", "ip", "tag", "oauth_client_id", "refresh_token_hmac_key", "refresh_token_counter", "scopes") VALUES
	('848219db-4808-4ab0-b1e0-c6627b460252', '277dda5a-4d8a-42bf-b25a-ff66e71e1cf0', '2026-09-06 00:13:36.803831+00', '2026-09-06 00:13:36.803831+00', NULL, 'aal1', NULL, NULL, 'node', '172.18.0.1', NULL, NULL, NULL, NULL, NULL),
	('2c7f918f-f13b-425b-8140-3b91a9960629', '277dda5a-4d8a-42bf-b25a-ff66e71e1cf0', '2026-09-06 00:13:40.065203+00', '2026-09-06 00:13:40.065203+00', NULL, 'aal1', NULL, NULL, 'node', '172.18.0.1', NULL, NULL, NULL, NULL, NULL),
	('2af18b6e-5fc3-4f59-8528-ba54dc8b7977', '277dda5a-4d8a-42bf-b25a-ff66e71e1cf0', '2026-09-06 00:13:41.320316+00', '2026-09-06 00:13:41.320316+00', NULL, 'aal1', NULL, NULL, 'node', '172.18.0.1', NULL, NULL, NULL, NULL, NULL);


--
-- Data for Name: mfa_amr_claims; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."mfa_amr_claims" ("session_id", "created_at", "updated_at", "authentication_method", "id") VALUES
	('848219db-4808-4ab0-b1e0-c6627b460252', '2026-09-06 00:13:36.810172+00', '2026-09-06 00:13:36.810172+00', 'password', 'e4d546c6-06e1-4e23-861e-ede2c0e3b92a'),
	('2c7f918f-f13b-425b-8140-3b91a9960629', '2026-09-06 00:13:40.066972+00', '2026-09-06 00:13:40.066972+00', 'password', '9d71a0c8-e200-454b-9148-e00bc313a115'),
	('2af18b6e-5fc3-4f59-8528-ba54dc8b7977', '2026-09-06 00:13:41.321592+00', '2026-09-06 00:13:41.321592+00', 'password', 'fb29c1a3-2282-4a8b-8fdb-8c4c46ea70c7');


--
-- Data for Name: mfa_factors; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: mfa_challenges; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: oauth_authorizations; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: oauth_client_states; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: oauth_consents; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: one_time_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: refresh_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."refresh_tokens" ("instance_id", "id", "token", "user_id", "revoked", "created_at", "updated_at", "parent", "session_id") VALUES
	('00000000-0000-0000-0000-000000000000', 34, '4zvbmog4b644', '277dda5a-4d8a-42bf-b25a-ff66e71e1cf0', false, '2026-09-06 00:13:36.807374+00', '2026-09-06 00:13:36.807374+00', NULL, '848219db-4808-4ab0-b1e0-c6627b460252'),
	('00000000-0000-0000-0000-000000000000', 35, '3yrdyqulufow', '277dda5a-4d8a-42bf-b25a-ff66e71e1cf0', false, '2026-09-06 00:13:40.066207+00', '2026-09-06 00:13:40.066207+00', NULL, '2c7f918f-f13b-425b-8140-3b91a9960629'),
	('00000000-0000-0000-0000-000000000000', 36, 'w4obtvb6thoq', '277dda5a-4d8a-42bf-b25a-ff66e71e1cf0', false, '2026-09-06 00:13:41.321037+00', '2026-09-06 00:13:41.321037+00', NULL, '2af18b6e-5fc3-4f59-8528-ba54dc8b7977');


--
-- Data for Name: sso_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: saml_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: saml_relay_states; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: sso_domains; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: webauthn_challenges; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: webauthn_credentials; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: disciplines; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."disciplines" ("id", "slug", "color", "icon") VALUES
	(1, 'mathematics', 'discipline-mathematics', 'sigma'),
	(2, 'physics', 'discipline-physics', 'atom'),
	(3, 'astronomy', 'discipline-astronomy', 'telescope'),
	(4, 'chemistry', 'discipline-chemistry', 'flask'),
	(5, 'biology', 'discipline-biology', 'leaf'),
	(6, 'medicine', 'discipline-medicine', 'heart-pulse'),
	(7, 'earth', 'discipline-earth', 'globe'),
	(8, 'technology', 'discipline-technology', 'cog');


--
-- Data for Name: discipline_translations; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."discipline_translations" ("discipline_id", "locale", "name") VALUES
	(1, 'en', 'Mathematics'),
	(1, 'tr', 'Matematik'),
	(1, 'ru', 'Математика'),
	(1, 'ky', 'Математика'),
	(2, 'en', 'Physics'),
	(2, 'tr', 'Fizik'),
	(2, 'ru', 'Физика'),
	(2, 'ky', 'Физика'),
	(3, 'en', 'Astronomy & Space'),
	(3, 'tr', 'Astronomi ve Uzay'),
	(3, 'ru', 'Астрономия и космос'),
	(3, 'ky', 'Астрономия жана космос'),
	(4, 'en', 'Chemistry'),
	(4, 'tr', 'Kimya'),
	(4, 'ru', 'Химия'),
	(4, 'ky', 'Химия'),
	(5, 'en', 'Biology'),
	(5, 'tr', 'Biyoloji'),
	(5, 'ru', 'Биология'),
	(5, 'ky', 'Биология'),
	(6, 'en', 'Medicine'),
	(6, 'tr', 'Tıp'),
	(6, 'ru', 'Медицина'),
	(6, 'ky', 'Медицина'),
	(7, 'en', 'Earth & Climate'),
	(7, 'tr', 'Yer Bilimleri ve İklim'),
	(7, 'ru', 'Науки о Земле и климат'),
	(7, 'ky', 'Жер илимдери жана климат'),
	(8, 'en', 'Technology & Engineering'),
	(8, 'tr', 'Teknoloji ve Mühendislik'),
	(8, 'ru', 'Технологии и инженерия'),
	(8, 'ky', 'Технология жана инженерия');


--
-- Data for Name: eras; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."eras" ("id", "slug", "start_year", "end_year", "sort_order", "color") VALUES
	(1, 'ancient', -700, 500, 1, 'era-ancient'),
	(2, 'golden-age', 500, 1400, 2, 'era-golden'),
	(3, 'revolution', 1400, 1700, 3, 'era-revolution'),
	(4, 'enlightenment', 1700, 1800, 4, 'era-enlightenment'),
	(5, 'industrial', 1800, 1900, 5, 'era-industrial'),
	(6, 'modern', 1900, 1945, 6, 'era-modern'),
	(7, 'information', 1945, 2000, 7, 'era-information'),
	(8, 'today', 2000, NULL, 8, 'era-today');


--
-- Data for Name: era_translations; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."era_translations" ("era_id", "locale", "name", "tagline", "description") VALUES
	(1, 'en', 'The Ancient World', 'Nature instead of gods: for the first time, someone asked "why?"', NULL),
	(1, 'tr', 'Antik Dünya', 'Tanrılar yerine doğa: ilk kez "neden?" diye soruldu', NULL),
	(1, 'ru', 'Древний мир', 'Природа вместо богов: впервые кто-то спросил «почему?»', NULL),
	(1, 'ky', 'Байыркы дүйнө', 'Кудайлардын ордуна табият: биринчи жолу «эмне үчүн?» деген суроо берилди', NULL),
	(2, 'en', 'The Islamic Golden Age and the Middle Ages', 'From Baghdad to Samarkand: knowledge was preserved, multiplied and measured', NULL),
	(2, 'tr', 'İslam Altın Çağı ve Orta Çağ', 'Bağdat''tan Semerkant''a: bilgi korundu, çoğaldı, ölçüldü', NULL),
	(2, 'ru', 'Золотой век ислама и Средневековье', 'От Багдада до Самарканда: знание сохранили, умножили и измерили', NULL),
	(2, 'ky', 'Ислам алтын доору жана Орто кылымдар', 'Багдаддан Самаркандга чейин: билим сакталды, көбөйдү, өлчөндү', NULL),
	(3, 'en', 'Renaissance and the Scientific Revolution', 'The Earth left the center; experiment defeated the book', NULL),
	(3, 'tr', 'Rönesans ve Bilimsel Devrim', 'Dünya merkezden çıktı, deney kitaba galip geldi', NULL),
	(3, 'ru', 'Возрождение и научная революция', 'Земля покинула центр; опыт победил книгу', NULL),
	(3, 'ky', 'Кайра жаралуу жана илимий революция', 'Жер борбордон чыкты; тажрыйба китепти жеңди', NULL),
	(4, 'en', 'The Enlightenment', 'Classification, measurement, electricity: nature began to be read like a machine', NULL),
	(4, 'tr', 'Aydınlanma', 'Sınıflandırma, ölçüm, elektrik: doğa bir makine gibi okunmaya başlandı', NULL),
	(4, 'ru', 'Просвещение', 'Классификация, измерение, электричество: природу стали читать как машину', NULL),
	(4, 'ky', 'Агартуу доору', 'Классификация, өлчөө, электр: табият машина сыяктуу окула баштады', NULL),
	(5, 'en', 'The Nineteenth Century', 'Energy, evolution, germs, electromagnetism: the foundations of the modern world', NULL),
	(5, 'tr', '19. Yüzyıl', 'Enerji, evrim, mikroplar, elektromanyetizma: modern dünyanın temelleri', NULL),
	(5, 'ru', 'XIX век', 'Энергия, эволюция, микробы, электромагнетизм: основы современного мира', NULL),
	(5, 'ky', 'XIX кылым', 'Энергия, эволюция, микробдор, электромагнетизм: заманбап дүйнөнүн негиздери', NULL),
	(6, 'en', 'The Age of Modern Physics', 'The atom was split, spacetime was bent, certainty ended', NULL),
	(6, 'tr', 'Modern Fizik Çağı', 'Atom parçalandı, uzay-zaman büküldü, kesinlik bitti', NULL),
	(6, 'ru', 'Эпоха современной физики', 'Атом расщепили, пространство-время искривили, определённость закончилась', NULL),
	(6, 'ky', 'Заманбап физика доору', 'Атом бөлүндү, мейкиндик-убакыт ийилди, так билүү аяктады', NULL),
	(7, 'en', 'The Information Age', 'Transistor, DNA, space, the internet: science became everyday life', NULL),
	(7, 'tr', 'Bilgi Çağı', 'Transistör, DNA, uzay, internet: bilim gündelik hayat oldu', NULL),
	(7, 'ru', 'Информационная эпоха', 'Транзистор, ДНК, космос, интернет: наука стала повседневностью', NULL),
	(7, 'ky', 'Маалымат доору', 'Транзистор, ДНК, космос, интернет: илим күнүмдүк жашоого айланды', NULL),
	(8, 'en', 'Today', 'Genome, Higgs, gravitational waves, AI: the story continues', NULL),
	(8, 'tr', 'Bugün', 'Genom, Higgs, kütleçekim dalgaları, yapay zekâ: hikâye sürüyor', NULL),
	(8, 'ru', 'Сегодня', 'Геном, Хиггс, гравитационные волны, ИИ: история продолжается', NULL),
	(8, 'ky', 'Бүгүн', 'Геном, Хиггс, гравитациялык толкундар, жасалма интеллект: окуя уланууда', NULL);


--
-- Data for Name: events; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."events" ("id", "slug", "year", "year_end", "precision", "era_id", "importance", "status", "drafted_by", "research_note", "source_locale", "image_path", "image_credit", "image_license", "image_source_url", "created_by", "created_at", "updated_at", "deleted_at", "lat", "lng", "place_precision") VALUES
	('2c037733-fb2d-4a32-8e1c-214c3bc51139', 'thales-natural-explanations', -585, NULL, 'circa', 1, 5, 'published', 'human', NULL, 'en', NULL, NULL, NULL, NULL, NULL, '2026-09-05 19:23:24.182221+00', '2026-09-05 19:23:24.182221+00', NULL, 37.53060, 27.27780, 'city'),
	('13968fbd-2168-4a57-ab7c-5f9501dec2db', 'euclid-elements', -300, NULL, 'circa', 1, 5, 'published', 'human', NULL, 'en', NULL, NULL, NULL, NULL, NULL, '2026-09-05 19:23:24.182221+00', '2026-09-05 19:23:24.182221+00', NULL, 31.20010, 29.91870, 'city'),
	('2e3a9d79-5529-4961-bf07-8cbfe14e29ff', 'archimedes-buoyancy-levers', -250, NULL, 'circa', 1, 5, 'published', 'human', NULL, 'en', NULL, NULL, NULL, NULL, NULL, '2026-09-05 19:23:24.182221+00', '2026-09-05 19:23:24.182221+00', NULL, 37.07550, 15.28660, 'city'),
	('19f30e92-7864-48ee-94ed-9a4aef30def0', 'eratosthenes-earth-circumference', -240, NULL, 'circa', 1, 5, 'published', 'human', NULL, 'en', NULL, NULL, NULL, NULL, NULL, '2026-09-05 19:23:24.182221+00', '2026-09-05 19:23:24.182221+00', NULL, 31.20010, 29.91870, 'city'),
	('628d9b63-c16d-4d72-a462-73659d60f52c', 'al-khwarizmi-algebra', 820, NULL, 'circa', 2, 5, 'published', 'human', NULL, 'en', NULL, NULL, NULL, NULL, NULL, '2026-09-05 19:23:24.182221+00', '2026-09-05 19:23:24.182221+00', NULL, 33.31520, 44.36610, 'city'),
	('cbc2228a-de4c-447d-8357-fc7c2b0bc089', 'ibn-al-haytham-optics', 1021, NULL, 'circa', 2, 5, 'published', 'human', NULL, 'en', NULL, NULL, NULL, NULL, NULL, '2026-09-05 19:23:24.182221+00', '2026-09-05 19:23:24.182221+00', NULL, 30.04440, 31.23570, 'city'),
	('3b6c825f-28e4-46e1-93f2-139361c2d40e', 'ulugh-beg-observatory', 1420, 1437, 'circa', 3, 5, 'published', 'human', NULL, 'en', NULL, NULL, NULL, NULL, NULL, '2026-09-05 19:23:24.182221+00', '2026-09-05 19:23:24.182221+00', NULL, 39.67530, 67.00530, 'exact'),
	('901e0f12-4e7e-40f3-b3a1-960d092fc54f', 'copernicus-heliocentrism', 1543, NULL, 'exact', 3, 5, 'published', 'human', NULL, 'en', NULL, NULL, NULL, NULL, NULL, '2026-09-05 19:23:24.182221+00', '2026-09-05 19:23:24.182221+00', NULL, 54.35860, 19.68070, 'city'),
	('9b6d833f-7476-438e-b2f7-3fa3c4c6f4ba', 'newton-principia', 1687, NULL, 'exact', 3, 5, 'published', 'human', NULL, 'en', NULL, NULL, NULL, NULL, NULL, '2026-09-05 19:23:24.182221+00', '2026-09-05 19:23:24.182221+00', NULL, 52.20530, 0.12180, 'city'),
	('a4b14838-c4f5-47f5-ad06-2cc2fed7d1eb', 'transistor', 1947, NULL, 'exact', 7, 5, 'published', 'human', NULL, 'en', NULL, NULL, NULL, NULL, NULL, '2026-09-05 19:23:24.182221+00', '2026-09-05 19:23:24.182221+00', NULL, 40.68360, -74.40070, 'exact');


--
-- Data for Name: event_disciplines; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."event_disciplines" ("event_id", "discipline_id", "is_primary") VALUES
	('2c037733-fb2d-4a32-8e1c-214c3bc51139', 2, true),
	('2c037733-fb2d-4a32-8e1c-214c3bc51139', 3, false),
	('13968fbd-2168-4a57-ab7c-5f9501dec2db', 1, true),
	('2e3a9d79-5529-4961-bf07-8cbfe14e29ff', 1, false),
	('2e3a9d79-5529-4961-bf07-8cbfe14e29ff', 2, true),
	('19f30e92-7864-48ee-94ed-9a4aef30def0', 3, true),
	('19f30e92-7864-48ee-94ed-9a4aef30def0', 7, false),
	('628d9b63-c16d-4d72-a462-73659d60f52c', 1, true),
	('cbc2228a-de4c-447d-8357-fc7c2b0bc089', 2, true),
	('3b6c825f-28e4-46e1-93f2-139361c2d40e', 3, true),
	('901e0f12-4e7e-40f3-b3a1-960d092fc54f', 3, true),
	('9b6d833f-7476-438e-b2f7-3fa3c4c6f4ba', 1, false),
	('9b6d833f-7476-438e-b2f7-3fa3c4c6f4ba', 2, true),
	('9b6d833f-7476-438e-b2f7-3fa3c4c6f4ba', 3, false),
	('a4b14838-c4f5-47f5-ad06-2cc2fed7d1eb', 2, true),
	('a4b14838-c4f5-47f5-ad06-2cc2fed7d1eb', 8, false);


--
-- Data for Name: event_links; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."event_links" ("from_event_id", "to_event_id", "type", "note") VALUES
	('9b6d833f-7476-438e-b2f7-3fa3c4c6f4ba', '13968fbd-2168-4a57-ab7c-5f9501dec2db', 'builds_on', 'The Principia is written in the geometric style of the Elements'),
	('cbc2228a-de4c-447d-8357-fc7c2b0bc089', '13968fbd-2168-4a57-ab7c-5f9501dec2db', 'builds_on', 'Geometry of rays, corrected by experiment'),
	('628d9b63-c16d-4d72-a462-73659d60f52c', '13968fbd-2168-4a57-ab7c-5f9501dec2db', 'builds_on', 'Geometric proofs of algebraic rules'),
	('9b6d833f-7476-438e-b2f7-3fa3c4c6f4ba', '2e3a9d79-5529-4961-bf07-8cbfe14e29ff', 'builds_on', 'Mathematical treatment of physical force'),
	('901e0f12-4e7e-40f3-b3a1-960d092fc54f', '3b6c825f-28e4-46e1-93f2-139361c2d40e', 'builds_on', 'Better tables exposed the strain in Ptolemy''s system'),
	('9b6d833f-7476-438e-b2f7-3fa3c4c6f4ba', '901e0f12-4e7e-40f3-b3a1-960d092fc54f', 'builds_on', 'A moving Earth needed a physics that could explain it');


--
-- Data for Name: people; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: event_people; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: event_translations; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."event_translations" ("event_id", "locale", "title", "summary", "body", "why_it_matters", "if_you_were_there", "status", "search", "updated_at", "place_name") VALUES
	('2c037733-fb2d-4a32-8e1c-214c3bc51139', 'en', 'Thales looks for natural causes', 'A man in Miletus proposes that the world can be explained without gods. The story that he predicted an eclipse is probably legend, but the habit of asking "why" is real.', NULL, 'It marks the moment explanation moved from myth to nature. Every later science inherits this habit.', 'Almost everyone around you believed storms, plagues and eclipses were messages from the gods.', 'human', '''ask'':33B ''caus'':5A ''eclips'':25B ''explain'':16B ''god'':18B ''habit'':31B ''legend'':28B ''look'':2A ''man'':7B ''miletus'':9B ''natur'':4A ''predict'':23B ''probabl'':27B ''propos'':10B ''real'':36B ''stori'':20B ''thale'':1A ''without'':17B ''world'':13B', '2026-09-05 19:23:24.182221+00', 'Miletus'),
	('13968fbd-2168-4a57-ab7c-5f9501dec2db', 'en', 'Euclid writes the Elements', 'Thirteen books that build all of geometry from a handful of definitions and five postulates. It stayed a textbook for over two thousand years.', NULL, 'It showed that knowledge can be built step by step from agreed starting points. Newton, Spinoza and Lincoln all learned to argue from it.', 'There was no such thing as a proof that everyone had to accept; arguments were settled by authority or rhetoric.', 'human', '''book'':6B ''build'':8B ''definit'':16B ''element'':4A ''euclid'':1A ''five'':18B ''geometri'':11B ''hand'':14B ''postul'':19B ''stay'':21B ''textbook'':23B ''thirteen'':5B ''thousand'':27B ''two'':26B ''write'':2A ''year'':28B', '2026-09-05 19:23:24.182221+00', 'Alexandria'),
	('2e3a9d79-5529-4961-bf07-8cbfe14e29ff', 'en', 'Archimedes: buoyancy, levers and the value of pi', 'In Syracuse, Archimedes works out why things float, how levers multiply force, and squeezes pi between two numbers using polygons.', NULL, 'He treated physical questions as mathematical ones, centuries before anyone else did it systematically.', 'Nobody could say why a ship of wood floats while a coin sinks; "heaviness" was a property of the thing, not a comparison.', 'human', '''archimed'':1A,11B ''buoyanc'':2A ''float'':16B ''forc'':20B ''lever'':3A,18B ''multipli'':19B ''number'':26B ''pi'':8A,23B ''polygon'':28B ''squeez'':22B ''syracus'':10B ''thing'':15B ''two'':25B ''use'':27B ''valu'':6A ''work'':12B', '2026-09-05 19:23:24.182221+00', 'Syracuse'),
	('19f30e92-7864-48ee-94ed-9a4aef30def0', 'en', 'Eratosthenes measures the Earth', 'Using the angle of a shadow in Alexandria and the distance to a well in Syene, a librarian computes the circumference of the planet to within a few percent.', NULL, 'A single clever measurement replaced guesswork about the size of the world. Columbus, seventeen centuries later, used a worse estimate.', 'Most people knew the Earth was round; almost no one had any idea how big it was.', 'human', '''alexandria'':12B ''angl'':7B ''circumfer'':25B ''comput'':23B ''distanc'':15B ''earth'':4A ''eratosthen'':1A ''librarian'':22B ''measur'':2A ''percent'':33B ''planet'':28B ''shadow'':10B ''syen'':20B ''use'':5B ''well'':18B ''within'':30B', '2026-09-05 19:23:24.182221+00', 'Alexandria'),
	('628d9b63-c16d-4d72-a462-73659d60f52c', 'en', 'Al-Khwarizmi founds algebra', 'In Baghdad, a scholar from Khwarezm writes a book on "restoring and balancing" equations. Its title gives us the word algebra; his name gives us algorithm.', NULL, 'Algebra turned specific arithmetic tricks into general methods. Every equation you have ever solved descends from this book.', 'Calculations were done in words and with counting boards; there was no symbol for an unknown quantity.', 'human', '''al'':2A ''al-khwarizmi'':1A ''algebra'':5A,26B ''algorithm'':31B ''baghdad'':7B ''balanc'':18B ''book'':14B ''equat'':19B ''found'':4A ''give'':22B,29B ''khwarezm'':11B ''khwarizmi'':3A ''name'':28B ''restor'':16B ''scholar'':9B ''titl'':21B ''us'':23B,30B ''word'':25B ''write'':12B', '2026-09-05 19:23:24.182221+00', 'Baghdad'),
	('cbc2228a-de4c-447d-8357-fc7c2b0bc089', 'en', 'Ibn al-Haytham explains vision with experiments', 'In Cairo, working in a darkened room, Ibn al-Haytham shows that we see because light enters the eye, not because the eye sends out rays, and insists that claims be tested.', NULL, 'His Book of Optics is one of the first sustained uses of controlled experiment. Kepler and Galileo read it in Latin.', 'The learned view, from Euclid and Ptolemy, was that the eye emitted rays that touched objects.', 'human', '''al'':3A,18B ''al-haytham'':2A,17B ''cairo'':10B ''claim'':39B ''darken'':14B ''enter'':26B ''experi'':8A ''explain'':5A ''eye'':28B,32B ''haytham'':4A,19B ''ibn'':1A,16B ''insist'':37B ''light'':25B ''ray'':35B ''room'':15B ''see'':23B ''send'':33B ''show'':20B ''test'':41B ''vision'':6A ''work'':11B', '2026-09-05 19:23:24.182221+00', 'Cairo'),
	('3b6c825f-28e4-46e1-93f2-139361c2d40e', 'en', 'Ulugh Beg builds the Samarkand observatory', 'A ruler-astronomer in Samarkand builds a giant sextant and, with his team, catalogues over a thousand stars with naked-eye precision unmatched until Tycho Brahe.', NULL, 'It was the finest observatory of its age and proof that careful instruments beat inherited tables. Its catalogue was still used in Europe centuries later.', 'Star positions came from Ptolemy, already twelve centuries old and drifting further from the sky each year.', 'human', '''astronom'':10B ''beg'':2A ''brahe'':34B ''build'':3A,13B ''catalogu'':21B ''eye'':29B ''giant'':15B ''nake'':28B ''naked-ey'':27B ''observatori'':6A ''precis'':30B ''ruler'':9B ''ruler-astronom'':8B ''samarkand'':5A,12B ''sextant'':16B ''star'':25B ''team'':20B ''thousand'':24B ''tycho'':33B ''ulugh'':1A ''unmatch'':31B', '2026-09-05 19:23:24.182221+00', 'Samarkand'),
	('901e0f12-4e7e-40f3-b3a1-960d092fc54f', 'en', 'Copernicus puts the Sun at the center', 'Published as he lay dying, On the Revolutions argues that the Earth moves around the Sun. The idea was old; the full mathematical system was new.', NULL, 'It began the long demotion of humanity from the center of the universe and forced physics to explain a moving Earth.', 'Common sense and every authority agreed: the ground does not move, and the heavens turn around us.', 'human', '''argu'':16B ''around'':21B ''center'':7A ''copernicus'':1A ''die'':12B ''earth'':19B ''full'':29B ''idea'':25B ''lay'':11B ''mathemat'':30B ''move'':20B ''new'':33B ''old'':27B ''publish'':8B ''put'':2A ''revolut'':15B ''sun'':4A,23B ''system'':31B', '2026-09-05 19:23:24.182221+00', 'Frombork'),
	('9b6d833f-7476-438e-b2f7-3fa3c4c6f4ba', 'en', 'Newton publishes the Principia', 'The fall of an apple and the orbit of the Moon obey one law. Sky and earth become one physics.', NULL, 'For two and a half centuries, all of physics was built on this book. It made the universe look like a machine that could be understood.', 'Nobody knew why planets kept moving; for most people the sky was still a different realm with different rules.', 'human', '''appl'':9B ''becom'':22B ''earth'':21B ''fall'':6B ''law'':18B ''moon'':15B ''newton'':1A ''obey'':16B ''one'':17B,23B ''orbit'':12B ''physic'':24B ''principia'':4A ''publish'':2A ''sky'':19B', '2026-09-05 19:23:24.182221+00', 'Cambridge'),
	('a4b14838-c4f5-47f5-ad06-2cc2fed7d1eb', 'en', 'The transistor is invented', 'At Bell Labs, Bardeen, Brattain and Shockley make a tiny crystal amplify an electric signal. Every computer, phone and satellite descends from it.', NULL, 'It turned quantum mechanics into a manufacturable switch. There are now more transistors on Earth than grains of sand on its beaches.', 'Electronics meant hot, fragile glass vacuum tubes; a computer filled a room and failed every few hours.', 'human', '''amplifi'':16B ''bardeen'':8B ''bell'':6B ''brattain'':9B ''comput'':21B ''crystal'':15B ''descend'':25B ''electr'':18B ''everi'':20B ''invent'':4A ''lab'':7B ''make'':12B ''phone'':22B ''satellit'':24B ''shockley'':11B ''signal'':19B ''tini'':14B ''transistor'':2A', '2026-09-05 19:23:24.182221+00', 'Murray Hill');


--
-- Data for Name: person_translations; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: profiles; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."profiles" ("id", "role", "ui_locale", "created_at") VALUES
	('277dda5a-4d8a-42bf-b25a-ff66e71e1cf0', 'admin', 'en', '2026-09-06 00:02:33.427112+00');


--
-- Data for Name: sources; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: buckets; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: buckets_analytics; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: buckets_vectors; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: iceberg_namespaces; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: iceberg_tables; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: objects; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: s3_multipart_uploads; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: s3_multipart_uploads_parts; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: vector_indexes; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: hooks; Type: TABLE DATA; Schema: supabase_functions; Owner: supabase_functions_admin
--



--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: supabase_auth_admin
--

SELECT pg_catalog.setval('"auth"."refresh_tokens_id_seq"', 36, true);


--
-- Name: hooks_id_seq; Type: SEQUENCE SET; Schema: supabase_functions; Owner: supabase_functions_admin
--

SELECT pg_catalog.setval('"supabase_functions"."hooks_id_seq"', 1, false);


--
-- PostgreSQL database dump complete
--

-- \unrestrict dv8QdceTgXMN398VXz02LNcSARpdf0bZJqb50AnhVvUhMJYS5H2PTelZNdy83iQ

RESET ALL;
