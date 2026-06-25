--
-- PostgreSQL database dump
--


-- Dumped from database version 17.9
-- Dumped by pg_dump version 17.9

-- Started on 2026-06-23 10:11:52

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

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 251 (class 1259 OID 17478)
-- Name: academy_partners; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.academy_partners (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    logo_url character varying(255) NOT NULL
);


ALTER TABLE public.academy_partners OWNER TO postgres;

--
-- TOC entry 250 (class 1259 OID 17477)
-- Name: academy_partners_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.academy_partners_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.academy_partners_id_seq OWNER TO postgres;

--
-- TOC entry 5037 (class 0 OID 0)
-- Dependencies: 250
-- Name: academy_partners_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.academy_partners_id_seq OWNED BY public.academy_partners.id;


--
-- TOC entry 247 (class 1259 OID 17460)
-- Name: academy_team; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.academy_team (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    role text NOT NULL,
    experience text NOT NULL,
    photo_url character varying(255) NOT NULL
);


ALTER TABLE public.academy_team OWNER TO postgres;

--
-- TOC entry 246 (class 1259 OID 17459)
-- Name: academy_team_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.academy_team_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.academy_team_id_seq OWNER TO postgres;

--
-- TOC entry 5038 (class 0 OID 0)
-- Dependencies: 246
-- Name: academy_team_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.academy_team_id_seq OWNED BY public.academy_team.id;


--
-- TOC entry 259 (class 1259 OID 17515)
-- Name: academy_vacancies; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.academy_vacancies (
    id integer NOT NULL,
    category_id integer,
    title character varying(255) NOT NULL,
    city character varying(100) DEFAULT 'г. Москва'::character varying,
    greeting_text text,
    tasks text[],
    requirements text[],
    conditions text[],
    footer_text text,
    responsibilities text[],
    benefits text[]
);


ALTER TABLE public.academy_vacancies OWNER TO postgres;

--
-- TOC entry 258 (class 1259 OID 17514)
-- Name: academy_vacancies_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.academy_vacancies_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.academy_vacancies_id_seq OWNER TO postgres;

--
-- TOC entry 5039 (class 0 OID 0)
-- Dependencies: 258
-- Name: academy_vacancies_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.academy_vacancies_id_seq OWNED BY public.academy_vacancies.id;


--
-- TOC entry 249 (class 1259 OID 17469)
-- Name: academy_values; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.academy_values (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    description text NOT NULL,
    icon_url character varying(255) NOT NULL
);


ALTER TABLE public.academy_values OWNER TO postgres;

--
-- TOC entry 248 (class 1259 OID 17468)
-- Name: academy_values_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.academy_values_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.academy_values_id_seq OWNER TO postgres;

--
-- TOC entry 5040 (class 0 OID 0)
-- Dependencies: 248
-- Name: academy_values_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.academy_values_id_seq OWNED BY public.academy_values.id;


--
-- TOC entry 218 (class 1259 OID 17190)
-- Name: age_groups; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.age_groups (
    id integer NOT NULL,
    key_name character varying(50) NOT NULL,
    title character varying(100) NOT NULL,
    age_range character varying(50) NOT NULL,
    icon_path character varying(255) NOT NULL
);


ALTER TABLE public.age_groups OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 17189)
-- Name: age_groups_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.age_groups_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.age_groups_id_seq OWNER TO postgres;

--
-- TOC entry 5041 (class 0 OID 0)
-- Dependencies: 217
-- Name: age_groups_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.age_groups_id_seq OWNED BY public.age_groups.id;


--
-- TOC entry 255 (class 1259 OID 17496)
-- Name: career_stories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.career_stories (
    id integer NOT NULL,
    student_name character varying(255) NOT NULL,
    course_name character varying(255) NOT NULL,
    review_text text NOT NULL,
    rating numeric(2,1) DEFAULT 4.8,
    avatar_url character varying(255) NOT NULL
);


ALTER TABLE public.career_stories OWNER TO postgres;

--
-- TOC entry 254 (class 1259 OID 17495)
-- Name: career_stories_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.career_stories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.career_stories_id_seq OWNER TO postgres;

--
-- TOC entry 5042 (class 0 OID 0)
-- Dependencies: 254
-- Name: career_stories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.career_stories_id_seq OWNED BY public.career_stories.id;


--
-- TOC entry 253 (class 1259 OID 17486)
-- Name: career_vacancies; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.career_vacancies (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    description text NOT NULL,
    salary_from integer NOT NULL,
    bg_color character varying(50) DEFAULT '#bae6fd'::character varying
);


ALTER TABLE public.career_vacancies OWNER TO postgres;

--
-- TOC entry 252 (class 1259 OID 17485)
-- Name: career_vacancies_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.career_vacancies_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.career_vacancies_id_seq OWNER TO postgres;

--
-- TOC entry 5043 (class 0 OID 0)
-- Dependencies: 252
-- Name: career_vacancies_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.career_vacancies_id_seq OWNED BY public.career_vacancies.id;


--
-- TOC entry 229 (class 1259 OID 17306)
-- Name: course_gallery; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.course_gallery (
    id integer NOT NULL,
    course_id integer,
    image_url text NOT NULL,
    sort_order integer DEFAULT 0
);


ALTER TABLE public.course_gallery OWNER TO postgres;

--
-- TOC entry 228 (class 1259 OID 17305)
-- Name: course_gallery_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.course_gallery_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.course_gallery_id_seq OWNER TO postgres;

--
-- TOC entry 5044 (class 0 OID 0)
-- Dependencies: 228
-- Name: course_gallery_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.course_gallery_id_seq OWNED BY public.course_gallery.id;


--
-- TOC entry 226 (class 1259 OID 17268)
-- Name: course_modules; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.course_modules (
    id integer NOT NULL,
    course_id integer,
    sort_order integer NOT NULL,
    title character varying(255) NOT NULL,
    description text NOT NULL
);


ALTER TABLE public.course_modules OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 17267)
-- Name: course_modules_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.course_modules_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.course_modules_id_seq OWNER TO postgres;

--
-- TOC entry 5045 (class 0 OID 0)
-- Dependencies: 225
-- Name: course_modules_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.course_modules_id_seq OWNED BY public.course_modules.id;


--
-- TOC entry 227 (class 1259 OID 17290)
-- Name: course_teachers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.course_teachers (
    course_id integer NOT NULL,
    teacher_id integer NOT NULL
);


ALTER TABLE public.course_teachers OWNER TO postgres;

--
-- TOC entry 231 (class 1259 OID 17339)
-- Name: courses; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.courses (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    description text NOT NULL,
    full_description text,
    duration character varying(50),
    discount_badge character varying(50),
    age_group_key character varying(50),
    direction_title character varying(100),
    level_complexity character varying(50),
    type_learning character varying(50),
    card_color character varying(20) DEFAULT 'blue'::character varying,
    age_text character varying(100),
    lessons_count character varying(100),
    sub_title character varying(255),
    price numeric,
    schedule_info character varying(255),
    goals text[],
    benefits text[],
    program_content text,
    owl_welcome_img character varying(255),
    owl_footer_img character varying(255),
    goal_icons character varying(255)[]
);


ALTER TABLE public.courses OWNER TO postgres;

--
-- TOC entry 230 (class 1259 OID 17338)
-- Name: courses_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.courses_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.courses_id_seq OWNER TO postgres;

--
-- TOC entry 5046 (class 0 OID 0)
-- Dependencies: 230
-- Name: courses_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.courses_id_seq OWNED BY public.courses.id;


--
-- TOC entry 239 (class 1259 OID 17410)
-- Name: event_days; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.event_days (
    id integer NOT NULL,
    event_id integer,
    day_title character varying(255) NOT NULL,
    day_content text NOT NULL
);


ALTER TABLE public.event_days OWNER TO postgres;

--
-- TOC entry 238 (class 1259 OID 17409)
-- Name: event_days_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.event_days_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.event_days_id_seq OWNER TO postgres;

--
-- TOC entry 5047 (class 0 OID 0)
-- Dependencies: 238
-- Name: event_days_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.event_days_id_seq OWNED BY public.event_days.id;


--
-- TOC entry 243 (class 1259 OID 17438)
-- Name: event_gallery; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.event_gallery (
    id integer NOT NULL,
    event_id integer,
    image_url character varying(255) NOT NULL
);


ALTER TABLE public.event_gallery OWNER TO postgres;

--
-- TOC entry 242 (class 1259 OID 17437)
-- Name: event_gallery_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.event_gallery_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.event_gallery_id_seq OWNER TO postgres;

--
-- TOC entry 5048 (class 0 OID 0)
-- Dependencies: 242
-- Name: event_gallery_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.event_gallery_id_seq OWNED BY public.event_gallery.id;


--
-- TOC entry 241 (class 1259 OID 17424)
-- Name: event_speakers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.event_speakers (
    id integer NOT NULL,
    event_id integer,
    name character varying(255) NOT NULL,
    university character varying(255),
    experience text,
    photo_url character varying(255)
);


ALTER TABLE public.event_speakers OWNER TO postgres;

--
-- TOC entry 240 (class 1259 OID 17423)
-- Name: event_speakers_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.event_speakers_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.event_speakers_id_seq OWNER TO postgres;

--
-- TOC entry 5049 (class 0 OID 0)
-- Dependencies: 240
-- Name: event_speakers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.event_speakers_id_seq OWNED BY public.event_speakers.id;


--
-- TOC entry 237 (class 1259 OID 17398)
-- Name: events; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.events (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    sub_title character varying(255),
    event_date date NOT NULL,
    event_type character varying(100) DEFAULT 'Встреча'::character varying,
    card_color character varying(50) DEFAULT 'blue'::character varying,
    description text,
    full_program_text text,
    owl_text character varying(255),
    owl_img character varying(255),
    features_json jsonb DEFAULT '[]'::jsonb
);


ALTER TABLE public.events OWNER TO postgres;

--
-- TOC entry 236 (class 1259 OID 17397)
-- Name: events_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.events_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.events_id_seq OWNER TO postgres;

--
-- TOC entry 5050 (class 0 OID 0)
-- Dependencies: 236
-- Name: events_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.events_id_seq OWNED BY public.events.id;


--
-- TOC entry 235 (class 1259 OID 17383)
-- Name: faqs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.faqs (
    id integer NOT NULL,
    course_id integer,
    question text NOT NULL,
    answer text NOT NULL
);


ALTER TABLE public.faqs OWNER TO postgres;

--
-- TOC entry 234 (class 1259 OID 17382)
-- Name: faqs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.faqs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.faqs_id_seq OWNER TO postgres;

--
-- TOC entry 5051 (class 0 OID 0)
-- Dependencies: 234
-- Name: faqs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.faqs_id_seq OWNED BY public.faqs.id;


--
-- TOC entry 222 (class 1259 OID 17212)
-- Name: features; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.features (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    description text NOT NULL,
    icon_path character varying(255) NOT NULL
);


ALTER TABLE public.features OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 17211)
-- Name: features_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.features_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.features_id_seq OWNER TO postgres;

--
-- TOC entry 5052 (class 0 OID 0)
-- Dependencies: 221
-- Name: features_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.features_id_seq OWNED BY public.features.id;


--
-- TOC entry 245 (class 1259 OID 17450)
-- Name: news; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.news (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    publication_date date DEFAULT CURRENT_DATE NOT NULL,
    intro_text text NOT NULL,
    main_image_url character varying(255),
    body_text_part1 text,
    body_text_part2 text
);


ALTER TABLE public.news OWNER TO postgres;

--
-- TOC entry 244 (class 1259 OID 17449)
-- Name: news_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.news_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.news_id_seq OWNER TO postgres;

--
-- TOC entry 5053 (class 0 OID 0)
-- Dependencies: 244
-- Name: news_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.news_id_seq OWNED BY public.news.id;


--
-- TOC entry 224 (class 1259 OID 17221)
-- Name: reviews; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.reviews (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    role character varying(255) NOT NULL,
    text text NOT NULL,
    rating numeric(3,2),
    avatar_url character varying(255) NOT NULL
);


ALTER TABLE public.reviews OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 17220)
-- Name: reviews_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.reviews_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.reviews_id_seq OWNER TO postgres;

--
-- TOC entry 5054 (class 0 OID 0)
-- Dependencies: 223
-- Name: reviews_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.reviews_id_seq OWNED BY public.reviews.id;


--
-- TOC entry 220 (class 1259 OID 17199)
-- Name: tags; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tags (
    id integer NOT NULL,
    age_group_key character varying(50),
    title character varying(100) NOT NULL,
    is_highlighted boolean DEFAULT false
);


ALTER TABLE public.tags OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 17198)
-- Name: tags_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tags_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tags_id_seq OWNER TO postgres;

--
-- TOC entry 5055 (class 0 OID 0)
-- Dependencies: 219
-- Name: tags_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tags_id_seq OWNED BY public.tags.id;


--
-- TOC entry 233 (class 1259 OID 17369)
-- Name: teachers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.teachers (
    id integer NOT NULL,
    course_id integer,
    name character varying(255) NOT NULL,
    university character varying(255),
    experience text,
    photo_url character varying(255)
);


ALTER TABLE public.teachers OWNER TO postgres;

--
-- TOC entry 232 (class 1259 OID 17368)
-- Name: teachers_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.teachers_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.teachers_id_seq OWNER TO postgres;

--
-- TOC entry 5056 (class 0 OID 0)
-- Dependencies: 232
-- Name: teachers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.teachers_id_seq OWNED BY public.teachers.id;


--
-- TOC entry 261 (class 1259 OID 17540)
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    email character varying(150) NOT NULL,
    password character varying(255) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.users OWNER TO postgres;

--
-- TOC entry 260 (class 1259 OID 17539)
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- TOC entry 5057 (class 0 OID 0)
-- Dependencies: 260
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- TOC entry 257 (class 1259 OID 17506)
-- Name: vacancy_categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.vacancy_categories (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    slug character varying(100) NOT NULL
);


ALTER TABLE public.vacancy_categories OWNER TO postgres;

--
-- TOC entry 256 (class 1259 OID 17505)
-- Name: vacancy_categories_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.vacancy_categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.vacancy_categories_id_seq OWNER TO postgres;

--
-- TOC entry 5058 (class 0 OID 0)
-- Dependencies: 256
-- Name: vacancy_categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.vacancy_categories_id_seq OWNED BY public.vacancy_categories.id;


--
-- TOC entry 4773 (class 2604 OID 17481)
-- Name: academy_partners id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.academy_partners ALTER COLUMN id SET DEFAULT nextval('public.academy_partners_id_seq'::regclass);


--
-- TOC entry 4771 (class 2604 OID 17463)
-- Name: academy_team id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.academy_team ALTER COLUMN id SET DEFAULT nextval('public.academy_team_id_seq'::regclass);


--
-- TOC entry 4779 (class 2604 OID 17518)
-- Name: academy_vacancies id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.academy_vacancies ALTER COLUMN id SET DEFAULT nextval('public.academy_vacancies_id_seq'::regclass);


--
-- TOC entry 4772 (class 2604 OID 17472)
-- Name: academy_values id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.academy_values ALTER COLUMN id SET DEFAULT nextval('public.academy_values_id_seq'::regclass);


--
-- TOC entry 4750 (class 2604 OID 17193)
-- Name: age_groups id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.age_groups ALTER COLUMN id SET DEFAULT nextval('public.age_groups_id_seq'::regclass);


--
-- TOC entry 4776 (class 2604 OID 17499)
-- Name: career_stories id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.career_stories ALTER COLUMN id SET DEFAULT nextval('public.career_stories_id_seq'::regclass);


--
-- TOC entry 4774 (class 2604 OID 17489)
-- Name: career_vacancies id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.career_vacancies ALTER COLUMN id SET DEFAULT nextval('public.career_vacancies_id_seq'::regclass);


--
-- TOC entry 4756 (class 2604 OID 17309)
-- Name: course_gallery id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.course_gallery ALTER COLUMN id SET DEFAULT nextval('public.course_gallery_id_seq'::regclass);


--
-- TOC entry 4755 (class 2604 OID 17271)
-- Name: course_modules id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.course_modules ALTER COLUMN id SET DEFAULT nextval('public.course_modules_id_seq'::regclass);


--
-- TOC entry 4758 (class 2604 OID 17342)
-- Name: courses id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.courses ALTER COLUMN id SET DEFAULT nextval('public.courses_id_seq'::regclass);


--
-- TOC entry 4766 (class 2604 OID 17413)
-- Name: event_days id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_days ALTER COLUMN id SET DEFAULT nextval('public.event_days_id_seq'::regclass);


--
-- TOC entry 4768 (class 2604 OID 17441)
-- Name: event_gallery id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_gallery ALTER COLUMN id SET DEFAULT nextval('public.event_gallery_id_seq'::regclass);


--
-- TOC entry 4767 (class 2604 OID 17427)
-- Name: event_speakers id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_speakers ALTER COLUMN id SET DEFAULT nextval('public.event_speakers_id_seq'::regclass);


--
-- TOC entry 4762 (class 2604 OID 17401)
-- Name: events id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.events ALTER COLUMN id SET DEFAULT nextval('public.events_id_seq'::regclass);


--
-- TOC entry 4761 (class 2604 OID 17386)
-- Name: faqs id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faqs ALTER COLUMN id SET DEFAULT nextval('public.faqs_id_seq'::regclass);


--
-- TOC entry 4753 (class 2604 OID 17215)
-- Name: features id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.features ALTER COLUMN id SET DEFAULT nextval('public.features_id_seq'::regclass);


--
-- TOC entry 4769 (class 2604 OID 17453)
-- Name: news id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.news ALTER COLUMN id SET DEFAULT nextval('public.news_id_seq'::regclass);


--
-- TOC entry 4754 (class 2604 OID 17224)
-- Name: reviews id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reviews ALTER COLUMN id SET DEFAULT nextval('public.reviews_id_seq'::regclass);


--
-- TOC entry 4751 (class 2604 OID 17202)
-- Name: tags id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags ALTER COLUMN id SET DEFAULT nextval('public.tags_id_seq'::regclass);


--
-- TOC entry 4760 (class 2604 OID 17372)
-- Name: teachers id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.teachers ALTER COLUMN id SET DEFAULT nextval('public.teachers_id_seq'::regclass);


--
-- TOC entry 4781 (class 2604 OID 17543)
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- TOC entry 4778 (class 2604 OID 17509)
-- Name: vacancy_categories id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vacancy_categories ALTER COLUMN id SET DEFAULT nextval('public.vacancy_categories_id_seq'::regclass);


--
-- TOC entry 5021 (class 0 OID 17478)
-- Dependencies: 251
-- Data for Name: academy_partners; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.academy_partners (id, name, logo_url) VALUES (1, 'Тинькофф', 'http://localhost:5000/uploads/partner-tinkoff.png');
INSERT INTO public.academy_partners (id, name, logo_url) VALUES (2, 'Альфа Банк', 'http://localhost:5000/uploads/partner-alfa.png');
INSERT INTO public.academy_partners (id, name, logo_url) VALUES (3, 'ВКонтакте', 'http://localhost:5000/uploads/partner-vk.png');
INSERT INTO public.academy_partners (id, name, logo_url) VALUES (4, 'Авито', 'http://localhost:5000/uploads/partner-avito.png');


--
-- TOC entry 5017 (class 0 OID 17460)
-- Dependencies: 247
-- Data for Name: academy_team; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.academy_team (id, name, role, experience, photo_url) VALUES (1, 'Имя Фамилия 1', 'Выпускница Гарвардского Университета.', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/speaker1.png');
INSERT INTO public.academy_team (id, name, role, experience, photo_url) VALUES (2, 'Имя Фамилия 2', 'Выпускник Гарвардского Университета.', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/speaker2.png');
INSERT INTO public.academy_team (id, name, role, experience, photo_url) VALUES (3, 'Имя Фамилия 3', 'Выпускница Гарвардского Университета.', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/speaker3.png');
INSERT INTO public.academy_team (id, name, role, experience, photo_url) VALUES (4, 'Имя Фамилия 4', 'Выпускник Гарвардского Университета.', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/speaker4.png');
INSERT INTO public.academy_team (id, name, role, experience, photo_url) VALUES (5, 'Имя Фамилия 5', 'Выпускник Гарвардского Университета.', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/speaker1.png');


--
-- TOC entry 5029 (class 0 OID 17515)
-- Dependencies: 259
-- Data for Name: academy_vacancies; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.academy_vacancies (id, category_id, title, city, greeting_text, tasks, requirements, conditions, footer_text, responsibilities, benefits) VALUES (1, 6, 'Дизайнер', 'г. Москва', 'Сейчас мы стремительно растем, поэтому ищем старшего Influence marketing менеджера / UI-дизайнера!', NULL, '{"опыт работы в дизайне/маркетинге от 4-х лет","глубокое погружение в сферу и понимание трендов","сильные навыки презентации проектов"}', NULL, NULL, '{"подбирать и работать с лидерами мнений в Instagram, YouTube, Telegram и Twitch","самостоятельно искать и анализировать референсы, изучать стратегии других брендов","управлять командой дизайна"}', '{"профессиональная команда, готовая вдохновлять","удобный офис в центре, гибкое начало дня","ДМС сразу после испытательного срока"}');
INSERT INTO public.academy_vacancies (id, category_id, title, city, greeting_text, tasks, requirements, conditions, footer_text, responsibilities, benefits) VALUES (2, 6, '3D-Моделлер / Визуализатор', 'г. Санкт-Петербург', 'Ищем талантливого специалиста по созданию трехмерных миров для наших образовательных платформ.', NULL, '{"Отличное владение Blender / Maya / 3ds Max","Понимание пайплайна создания моделей для игр","Наличие портфолио обязательно"}', NULL, NULL, '{"Разработка low-poly и high-poly моделей","Текстурирование и запекание карт","Интеграция ассетов в движки"}', '{"Официальное трудоустройство","Удаленный или гибридный формат работы на выбор","Предоставляем мощное рабочее железо"}');
INSERT INTO public.academy_vacancies (id, category_id, title, city, greeting_text, tasks, requirements, conditions, footer_text, responsibilities, benefits) VALUES (3, 2, 'Разработчик игр (Unity / C#)', 'г. Москва', 'Мы расширяем линейку игровых курсов и ищем практикующего разработчика для менторства и внутренних проектов.', NULL, '{"Опыт коммерческой разработки на Unity от 2 лет","Знание паттернов проектирования и ООП","Опыт выпуска игр на мобильные платформы"}', NULL, NULL, '{"Разработка игровой механики на Unity","Архитектурное проектирование игровых модулей","Проведение код-ревью"}', '{"Конкурентная зарплата по результатам собеседования","Бесплатное обучение на любых курсах Академии","Уютный офис с печеньем и игровыми консолями"}');
INSERT INTO public.academy_vacancies (id, category_id, title, city, greeting_text, tasks, requirements, conditions, footer_text, responsibilities, benefits) VALUES (4, 2, 'Геймдизайнер (Проектирование уровней)', 'г. Москва', 'Ищем человека, способного превратить скучный программный код в захватывающее приключение для студентов.', NULL, '{"Понимание психологии игроков и UX","Опыт работы с игровыми движками","Умение четко формулировать свои мысли"}', NULL, NULL, '{"Разработка баланса игровых систем","Написание дизайн-документации","Создание прототипов уровней"}', '{"Гибкий график работы","Посещение профильных игровых конференций за счет компании"}');
INSERT INTO public.academy_vacancies (id, category_id, title, city, greeting_text, tasks, requirements, conditions, footer_text, responsibilities, benefits) VALUES (5, 3, 'Веб-разработчик (Fullstack React/Node.js)', 'г. Москва', 'В нашу команду разработки ядра образовательной экосистемы требуется сильный инженер.', NULL, '{"Уверенное знание JavaScript / TypeScript","Опыт коммерческой веб-разработки от 3 лет","Умение писать чистый и тестируемый код"}', NULL, NULL, '{"Разработка клиентской части на React/Next.js","Оптимизация производительности серверной части на Node.js","Проектирование баз данных PostgreSQL"}', '{"Полное соблюдение ТК РФ","Годовые бонусы по результатам KPI","Обучение английскому языку за счет компании"}');


--
-- TOC entry 5019 (class 0 OID 17469)
-- Dependencies: 249
-- Data for Name: academy_values; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.academy_values (id, title, description, icon_url) VALUES (1, 'Содержание обучения', 'Содержание обучения должно быть актуальным, а методика проверенная годами.', 'http://localhost:5000/uploads/Group 797.png');
INSERT INTO public.academy_values (id, title, description, icon_url) VALUES (2, 'Педагог', 'Педагог - прежде всего личность компетентная и харизматичная.', 'http://localhost:5000/uploads/Group 801.png');
INSERT INTO public.academy_values (id, title, description, icon_url) VALUES (3, 'Точка развития', 'Точка развития образования - ребенок, его интересы и потребности.', 'http://localhost:5000/uploads/teens.png');
INSERT INTO public.academy_values (id, title, description, icon_url) VALUES (4, 'Прогрессом правит', 'Прогрессом правит любовь к знаниям.', 'http://localhost:5000/uploads/Group 798.png');
INSERT INTO public.academy_values (id, title, description, icon_url) VALUES (5, 'Технологии правят', 'Технологии правят миром, а человек эти технологии создает.', 'http://localhost:5000/uploads/Group 800.png');


--
-- TOC entry 4988 (class 0 OID 17190)
-- Dependencies: 218
-- Data for Name: age_groups; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.age_groups (id, key_name, title, age_range, icon_path) VALUES (1, 'kids', 'Дети', '8 — 14 лет', 'children.png');
INSERT INTO public.age_groups (id, key_name, title, age_range, icon_path) VALUES (2, 'teens', 'Подростки', '14 — 18 лет', 'teens.png');
INSERT INTO public.age_groups (id, key_name, title, age_range, icon_path) VALUES (3, 'adults', 'Взрослые', '18 — ∞', 'adult.png');


--
-- TOC entry 5025 (class 0 OID 17496)
-- Dependencies: 255
-- Data for Name: career_stories; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.career_stories (id, student_name, course_name, review_text, rating, avatar_url) VALUES (1, 'Имя Фамилия', 'WEB-разработчик', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut feugiat nisl at augue dapibus, id tristique lorem placerat. Curabitur pellentesque est bibendum urna facilisis varius.', 4.8, 'http://localhost:5000/uploads/speaker1.png');
INSERT INTO public.career_stories (id, student_name, course_name, review_text, rating, avatar_url) VALUES (2, 'Имя Фамилия', 'WEB-разработчик', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut feugiat nisl at augue dapibus, id tristique lorem placerat. Curabitur pellentesque est bibendum urna facilisis varius.', 4.9, 'http://localhost:5000/uploads/speaker2.png');
INSERT INTO public.career_stories (id, student_name, course_name, review_text, rating, avatar_url) VALUES (3, 'Имя Фамилия', 'WEB-разработчик', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut feugiat nisl at augue dapibus, id tristique lorem placerat. Curabitur pellentesque est bibendum urna facilisis varius.', 4.7, 'http://localhost:5000/uploads/speaker3.png');


--
-- TOC entry 5023 (class 0 OID 17486)
-- Dependencies: 253
-- Data for Name: career_vacancies; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.career_vacancies (id, title, description, salary_from, bg_color) VALUES (1, 'Графический дизайнер', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque quis tellus feugiat, posuere magna et.', 80000, '#dbeafe');
INSERT INTO public.career_vacancies (id, title, description, salary_from, bg_color) VALUES (2, 'Веб-разработчик', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque quis tellus feugiat, posuere magna et.', 90000, '#dcfce7');
INSERT INTO public.career_vacancies (id, title, description, salary_from, bg_color) VALUES (3, 'Графический дизайнер', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque quis tellus feugiat, posuere magna et.', 80000, '#ffedd5');
INSERT INTO public.career_vacancies (id, title, description, salary_from, bg_color) VALUES (4, 'Графический дизайнер', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque quis tellus feugiat, posuere magna et.', 80000, '#e0f2fe');
INSERT INTO public.career_vacancies (id, title, description, salary_from, bg_color) VALUES (5, 'Веб-разработчик', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque quis tellus feugiat, posuere magna et.', 90000, '#fef9c3');


--
-- TOC entry 4999 (class 0 OID 17306)
-- Dependencies: 229
-- Data for Name: course_gallery; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.course_gallery (id, course_id, image_url, sort_order) VALUES (1, 1, 'slide1.png', 1);
INSERT INTO public.course_gallery (id, course_id, image_url, sort_order) VALUES (2, 1, 'slide2.png', 2);
INSERT INTO public.course_gallery (id, course_id, image_url, sort_order) VALUES (3, 1, 'slide3.png', 3);


--
-- TOC entry 4996 (class 0 OID 17268)
-- Dependencies: 226
-- Data for Name: course_modules; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.course_modules (id, course_id, sort_order, title, description) VALUES (1, 1, 1, 'Основы разработки', 'Изучение языков программирования, настройка среды и базовые концепции');
INSERT INTO public.course_modules (id, course_id, sort_order, title, description) VALUES (2, 1, 2, 'Интерфейсы и UX', 'Проектирование удобного пользовательского опыта и визуальный дизайн');
INSERT INTO public.course_modules (id, course_id, sort_order, title, description) VALUES (3, 1, 3, 'Backend интеграция', 'Работа с API, серверами и базами данных для ваших приложений');
INSERT INTO public.course_modules (id, course_id, sort_order, title, description) VALUES (4, 1, 4, 'Дипломный проект', 'Создание собственного приложения для портфолио и подготовка к трудоустройству');


--
-- TOC entry 4997 (class 0 OID 17290)
-- Dependencies: 227
-- Data for Name: course_teachers; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.course_teachers (course_id, teacher_id) VALUES (1, 1);
INSERT INTO public.course_teachers (course_id, teacher_id) VALUES (1, 2);


--
-- TOC entry 5001 (class 0 OID 17339)
-- Dependencies: 231
-- Data for Name: courses; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.courses (id, title, description, full_description, duration, discount_badge, age_group_key, direction_title, level_complexity, type_learning, card_color, age_text, lessons_count, sub_title, price, schedule_info, goals, benefits, program_content, owl_welcome_img, owl_footer_img, goal_icons) VALUES (2, 'Робототехника LEGO', 'Проектирование, сборка и программирование роботов на базе актуальных конструкторов LEGO.', 'Занятия робототехникой открывают ребенку мир современных технологий через понятную и увлекательную игру в конструктор, трансформирующуюся в серьезные инженерные навыки.', '12 месяцев', NULL, 'kids', 'Робототехника', 'beginner', 'course', 'orange', NULL, NULL, 'Инженерия и основы кода с ранних лет', 5200, '1 раз в неделю по 3 академических часа', '{"Понять базовые законы физики и механики","Научиться собирать устойчивые конструкции","Освоить блочное программирование","Защитить собственный проект робота-помощника"}', '{"Практика с первого занятия","Фирменные наборы LEGO Education","Участие в городских соревнованиях","Развитие мелкой моторики","Опытные наставники","Сертификат академии"}', 'Курс состоит из 4 модулей: Простые механизмы, Электроника и датчики, Логические блоки в ПО, и Финальная подготовка робота к автоматическому прохождению полосы препятствий.', NULL, NULL, NULL);
INSERT INTO public.courses (id, title, description, full_description, duration, discount_badge, age_group_key, direction_title, level_complexity, type_learning, card_color, age_text, lessons_count, sub_title, price, schedule_info, goals, benefits, program_content, owl_welcome_img, owl_footer_img, goal_icons) VALUES (3, 'Frontend Разработчик: Старт', 'Освоение разметки HTML, стилизации CSS и программирования интерфейсов на JavaScript.', 'Web-разработка — это идеальный мостик для подростка в индустрию IT. Результат виден сразу на экране, что поддерживает высокую мотивацию к обучению.', '9 месяцев', NULL, 'teens', 'Web-разработка', 'user', 'profession', 'purple', NULL, NULL, 'Создание сайтов и веб-приложений', 6100, '2 раза в неделю по 2 академических часа', '{"Освоить семантическую верстку","Научиться делать адаптивные сайты под мобильные","Понять основы программирования на JS","Создать портфолио из 5 реальных проектов"}', '{"Актуальный стек (HTML5/CSS3/JS)","Командная разработка в Git","Доступ к закрытому комьюнити","Персональный менторинг","Подготовка к фрилансу","Разбор реальных кейсов"}', 'В программе: Структура веб-страниц, Flexbox и Grid, Анимации, Основы объектно-ориентированного программирования в JS, работа с API и деплой сайтов на бесплатные хостинги.', NULL, NULL, NULL);
INSERT INTO public.courses (id, title, description, full_description, duration, discount_badge, age_group_key, direction_title, level_complexity, type_learning, card_color, age_text, lessons_count, sub_title, price, schedule_info, goals, benefits, program_content, owl_welcome_img, owl_footer_img, goal_icons) VALUES (4, 'Python Data Scientist', 'Глубокое погружение в язык Python, работу с базами данных, анализ Big Data и нейросети.', 'Python — самый востребованный язык для анализа данных и ИИ. Данный курс рассчитан на подготовку специалистов уровня Middle с нуля.', '15 месяцев', NULL, 'adults', 'Python-разработчик', 'professional', 'profession', 'darkBlue', NULL, NULL, 'Профессия будущего: от синтаксиса до ИИ', 7800, '3 раза в неделю (вечернее время)', '{"Изучить Python на продвинутом уровне","Освоить SQL, PostgreSQL и базы данных","Научиться строить прогнозные математические модели","Разрабатывать и обучать нейросети"}', '{"Диплом о профессиональной переподготовке","Помощь Центра Карьеры и HR","Стажировки в компаниях-партнерах","10+ масштабных кейсов в портфолио","Пожизненный доступ к материалам","Регулярные хакатоны"}', 'Студенты проходят путь от базовых циклов до библиотек Pandas, NumPy, Matplotlib, веб-фреймворка Django, архитектур СУБД и библиотек машинного обучения TensorFlow / PyTorch.', NULL, NULL, NULL);
INSERT INTO public.courses (id, title, description, full_description, duration, discount_badge, age_group_key, direction_title, level_complexity, type_learning, card_color, age_text, lessons_count, sub_title, price, schedule_info, goals, benefits, program_content, owl_welcome_img, owl_footer_img, goal_icons) VALUES (5, 'Создание миров в Blender', 'Курс по трехмерной графике: создание моделей персонажей, локаций и подготовка их к анимации.', 'Трехмерная графика окружает нас в играх, кино и рекламе. Курс учит видеть форму, свет и пространство, превращая геймерский интерес в навык высокооплачиваемого 3D-художника.', '6 месяцев', NULL, 'teens', '3D-моделирование и дизайн', 'user', 'course', 'green', NULL, NULL, 'Объемная графика и скульптинг', 4800, '2 раза в неделю по 2 академических часа', '{"Освоить интерфейс и горячие клавиши Blender","Научиться технике Low-Poly и High-Poly","Понять принципы текстурирования и маппинга","Настроить реалистичный свет и рендер Cycles"}', '{"Портфолио на ArtStation","Подходит для будущих GameDev дизайнеров","Изучение Substance Painter","Практика на графических планшетах","Интенсивные воркшопы","Готовые ассеты для игр"}', 'Курс включает полигональное моделирование, работу со сплайнами, создание процедурных текстур, скульптинг анатомии существ и базовый сетап костей (риггинг) для анимации.', NULL, NULL, NULL);
INSERT INTO public.courses (id, title, description, full_description, duration, discount_badge, age_group_key, direction_title, level_complexity, type_learning, card_color, age_text, lessons_count, sub_title, price, schedule_info, goals, benefits, program_content, owl_welcome_img, owl_footer_img, goal_icons) VALUES (6, 'Инженер по тестированию (QA)', 'Освойте ручное и автоматизированное тестирование веб- и мобильных приложений.', 'Профессия QA-инженера считается лучшим способом войти в сферу разработки без глубоких знаний высшей математики и сложного кода на старте.', '7 месяцев', NULL, 'adults', 'Тестировщик ПО', 'beginner', 'profession', 'orange', NULL, NULL, 'Быстрый и надежный старт в IT', 5900, '2 раза в неделю по 2 академических часа', '{"Понять жизненный цикл разработки ПО","Научиться писать тест-кейсы и баг-репорты","Освоить инструменты Postman, Charles, DevTools","Написать автотесты на Python + Selenium"}', '{"Гарантия трудоустройства по договору","Симуляция работы в реальной Scrum-команде","Подготовка к международной сертификации","Английский для IT в подарок","Индивидуальные сессии с HR","Доступ к тренажерам 24/7"}', 'Обучение разделено на ручное тестирование (функциональное, регрессионное, API, БД) и автоматизацию на Python, автоматизирующую рутинные проверки сайтов.', NULL, NULL, NULL);
INSERT INTO public.courses (id, title, description, full_description, duration, discount_badge, age_group_key, direction_title, level_complexity, type_learning, card_color, age_text, lessons_count, sub_title, price, schedule_info, goals, benefits, program_content, owl_welcome_img, owl_footer_img, goal_icons) VALUES (1, 'Шахматная школа', 'Курс по шахматам для детей и подростков, направленный на развитие стратегического мышления.', 'Шахматы - это отличная идея для времяпрепровождения с родителями, детьми и друзьями. Игра дает полезные в жизни навыки: учит побеждать и проигрывать, развивает творческие способности, вырабатывает стрессоустойчивость.', '5 лет', NULL, 'teens', 'Шахматы', 'beginner', 'course', 'darkBlue', NULL, NULL, 'Развитие мышления и логики', 4350, '2 раза в неделю по 2 академических часа', '{"Привить любовь и интерес к шахматам","Получить удовольствие от процесса игры и побед","Научить анализировать свои и чужие ошибки с GM","Выйти на уровень КМС за время обучения"}', '{"Интересные уроки по шахматам","Шахматы для взрослых и детей","Обучение шахмат онлайн","Профессиональное обучение","Шахматные турниры","Сеанс одновременной игры с GM"}', 'Программа включает в себя изучение истории возникновения игры, дебюты, миттельшпиль, эндшпиль, стратегию и тактику игры. Пятилетний курс предполагает плавное доведение ребенка до уровня КМС.', 'http://localhost:5000/uploads/owl-welcome.svg', 'http://localhost:5000/uploads/owl-footer.svg', '{"http://localhost:5000/uploads/Group (6).png","http://localhost:5000/uploads/Group (7).png","http://localhost:5000/uploads/Group (8).png","http://localhost:5000/uploads/Group (9).png"}');


--
-- TOC entry 5009 (class 0 OID 17410)
-- Dependencies: 239
-- Data for Name: event_days; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.event_days (id, event_id, day_title, day_content) VALUES (1, 1, 'День первый', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam dignissim, neque sit amet aliquam cursus, ante urna porta mauris, eget venenatis risus turpis ac nisl. Aenean blandit, nulla tincidunt efficitur placerat, ante urna mauris lacus sed nibh.');
INSERT INTO public.event_days (id, event_id, day_title, day_content) VALUES (2, 1, 'День второй', 'Описание практической части второго дня интенсива, командная работа и разбор кейсов студентов.');
INSERT INTO public.event_days (id, event_id, day_title, day_content) VALUES (3, 1, 'День третий', 'Финальная защита проектов, подведение итогов, вручение сертификатов академии и призов.');
INSERT INTO public.event_days (id, event_id, day_title, day_content) VALUES (4, 5, 'День первый', 'Вводная интерактивная лекция и разбор основных направлений разработки.');
INSERT INTO public.event_days (id, event_id, day_title, day_content) VALUES (5, 5, 'День второй', 'Практический воркшоп в прямом эфире с ответами на вопросы.');


--
-- TOC entry 5013 (class 0 OID 17438)
-- Dependencies: 243
-- Data for Name: event_gallery; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.event_gallery (id, event_id, image_url) VALUES (7, 5, 'http://localhost:5000/uploads/gallery1.jpg');
INSERT INTO public.event_gallery (id, event_id, image_url) VALUES (8, 5, 'http://localhost:5000/uploads/gallery2.jpg');
INSERT INTO public.event_gallery (id, event_id, image_url) VALUES (9, 5, 'http://localhost:5000/uploads/gallery3.jpg');
INSERT INTO public.event_gallery (id, event_id, image_url) VALUES (1, 1, 'http://localhost:5000/uploads/gallery1.png');
INSERT INTO public.event_gallery (id, event_id, image_url) VALUES (2, 1, 'http://localhost:5000/uploads/gallery2.png');
INSERT INTO public.event_gallery (id, event_id, image_url) VALUES (3, 1, 'http://localhost:5000/uploads/gallery3.png');
INSERT INTO public.event_gallery (id, event_id, image_url) VALUES (4, 1, 'http://localhost:5000/uploads/gallery4.png');
INSERT INTO public.event_gallery (id, event_id, image_url) VALUES (5, 1, 'http://localhost:5000/uploads/gallery5.png');
INSERT INTO public.event_gallery (id, event_id, image_url) VALUES (6, 1, 'http://localhost:5000/uploads/gallery1.png');


--
-- TOC entry 5011 (class 0 OID 17424)
-- Dependencies: 241
-- Data for Name: event_speakers; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.event_speakers (id, event_id, name, university, experience, photo_url) VALUES (1, 1, 'Имя Фамилия 1', 'Выпускница Гарвардского Университета.', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/speaker1.png');
INSERT INTO public.event_speakers (id, event_id, name, university, experience, photo_url) VALUES (2, 1, 'Имя Фамилия 2', 'Выпускник Гарвардского Университета.', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/speaker2.png');
INSERT INTO public.event_speakers (id, event_id, name, university, experience, photo_url) VALUES (3, 1, 'Имя Фамилия 3', 'Выпускница Гарвардского Университета.', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/speaker3.png');
INSERT INTO public.event_speakers (id, event_id, name, university, experience, photo_url) VALUES (4, 1, 'Имя Фамилия 4', 'Выпускник Гарвардского Университета.', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/speaker4.png');
INSERT INTO public.event_speakers (id, event_id, name, university, experience, photo_url) VALUES (5, 5, 'Спикер Вебинара 1', 'Специалист по Data Science', '7 лет коммерческой разработки на Python.', 'http://localhost:5000/uploads/speaker1.png');
INSERT INTO public.event_speakers (id, event_id, name, university, experience, photo_url) VALUES (6, 5, 'Спикер Вебинара 2', 'Продуктовый Дизайнер', 'Ведущий интерфейсолог в крупной IT компании.', 'http://localhost:5000/uploads/speaker2.png');


--
-- TOC entry 5007 (class 0 OID 17398)
-- Dependencies: 237
-- Data for Name: events; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.events (id, title, sub_title, event_date, event_type, card_color, description, full_program_text, owl_text, owl_img, features_json) VALUES (1, 'День открытых дверей', 'Приглашаем всех желающих на бесплатную экскурсию в мир востребованных профессий и полезных навыков', '2026-11-25', 'Встреча', 'orange', 'Краткий анонс мероприятия в нескольких предложениях. Текст, который будет заинтересовывать пользователя.', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus. Cras condimentum, ligula eget varius eleifend, massa nibh imperdiet est, vel sagittis quam justo vestibulum eros.', 'Текст, призывающий записаться на мероприятие', 'http://localhost:5000/uploads/owl-event.svg', '[{"desc": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id.", "type": "cross", "title": "Заголовок 1"}, {"desc": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id.", "type": "circle", "title": "Заголовок 2"}, {"desc": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id.", "type": "triangle", "title": "Заголовок 3"}]');
INSERT INTO public.events (id, title, sub_title, event_date, event_type, card_color, description, full_program_text, owl_text, owl_img, features_json) VALUES (2, 'Заголовок мероприятия 2', 'Подпись к названию', '2026-11-16', 'Встреча', 'blue', 'Краткий анонс мероприятия в нескольких предложениях...', '', '', '', '[]');
INSERT INTO public.events (id, title, sub_title, event_date, event_type, card_color, description, full_program_text, owl_text, owl_img, features_json) VALUES (3, 'Заголовок мероприятия 3', 'Подпись к названию', '2026-11-16', 'Встреча', 'yellow', 'Краткий анонс мероприятия в нескольких предложениях...', '', '', '', '[]');
INSERT INTO public.events (id, title, sub_title, event_date, event_type, card_color, description, full_program_text, owl_text, owl_img, features_json) VALUES (4, 'Заголовок мероприятия 4', 'Подпись к названию', '2026-11-16', 'Встреча', 'purple', 'Краткий анонс мероприятия в нескольких предложениях...', '', '', '', '[]');
INSERT INTO public.events (id, title, sub_title, event_date, event_type, card_color, description, full_program_text, owl_text, owl_img, features_json) VALUES (5, 'Заголовок мероприятия 5', 'Подпись к названию', '2026-11-16', 'Вебинар', 'pink', 'Краткий анонс мероприятия в нескольких предложениях...', '', '', '', '[]');


--
-- TOC entry 5005 (class 0 OID 17383)
-- Dependencies: 235
-- Data for Name: faqs; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.faqs (id, course_id, question, answer) VALUES (1, 1, 'Кому подойдёт этот курс?', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam dignissim, neque sit amet aliquam cursus, ante urna porta mauris, eget venenatis risus turpis ac nisl.');
INSERT INTO public.faqs (id, course_id, question, answer) VALUES (2, 1, 'Что нужно ребенку для занятий?', 'Для онлайн-занятий потребуется компьютер или ноутбук со стабильным интернетом, веб-камера и микрофон.');
INSERT INTO public.faqs (id, course_id, question, answer) VALUES (3, 1, 'Где можно узнать расписание занятий?', 'Расписание подбирается индивидуально под вашу группу. Вы можете уточнить свободные слоты у менеджера.');
INSERT INTO public.faqs (id, course_id, question, answer) VALUES (4, 1, 'Что делать, если ребенок пропустит занятие?', 'Все наши занятия записываются. В случае пропуска ребенок сможет посмотреть видеозапись урока в личном кабинете.');


--
-- TOC entry 4992 (class 0 OID 17212)
-- Dependencies: 222
-- Data for Name: features; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.features (id, title, description, icon_path) VALUES (1, 'Передовой подход к образовательному процессу', '', 'Group 797.png');
INSERT INTO public.features (id, title, description, icon_path) VALUES (2, 'Непрерывное усовершенствование и пополнение базы курсов', '', 'Group 798.png');
INSERT INTO public.features (id, title, description, icon_path) VALUES (3, 'Только практикующие преподаватели', '', 'Group 800.png');
INSERT INTO public.features (id, title, description, icon_path) VALUES (4, 'Сопровождение на всех этапах. От начала обучения до трудоустройства', '', 'Group 801.png');


--
-- TOC entry 5015 (class 0 OID 17450)
-- Dependencies: 245
-- Data for Name: news; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.news (id, title, publication_date, intro_text, main_image_url, body_text_part1, body_text_part2) VALUES (1, 'Заголовок новости 1', '2021-11-16', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus. Cras condimentum, ligula eget varius eleifend, massa nibh imperdiet est, vel sagittis quam justo vestibulum eros.', 'http://localhost:5000/uploads/news1.jpg', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus. Cras condimentum, ligula eget varius eleifend, massa nibh imperdiet est, vel sagittis quam justo vestibulum eros. Cras dignissim mi quis fringilla feugiat. Proin malesuada luctus diam, vitae faucibus dolor venenatis vel. In hac habitasse platea dictumst. Vestibulum tristique porta aliquam. Suspendisse blandit et sapien sit amet sagittis.', 'Proin sit amet lorem consequat, elementum nibh vitae, congue quam. Nunc sapien sapien, commodo nec lorem a, elementum facilisis tortor. Sed porta ultrices orci, maximus tincidunt est sodales vel. Vestibulum lobortis turpis nibh. Vestibulum eros urna, gravida quis lorem at, facilisis pulvinar felis.');
INSERT INTO public.news (id, title, publication_date, intro_text, main_image_url, body_text_part1, body_text_part2) VALUES (2, 'Заголовок новости 2', '2021-11-16', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus.', 'http://localhost:5000/uploads/news2.jpg', 'Развернутый текст первой части для второй новости. Актуальные события из жизни ХОД Future Academy.', 'Развернутый текст второй части для второй новости после интерактивного медиа-блока.');
INSERT INTO public.news (id, title, publication_date, intro_text, main_image_url, body_text_part1, body_text_part2) VALUES (3, 'Заголовок новости 3', '2021-11-16', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus.', 'http://localhost:5000/uploads/news3.jpg', 'Развернутый текст первой части для третьей новости.', 'Развернутый текст второй части для третьей новости.');
INSERT INTO public.news (id, title, publication_date, intro_text, main_image_url, body_text_part1, body_text_part2) VALUES (4, 'Заголовок новости 4', '2021-11-16', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus.', 'http://localhost:5000/uploads/news4.jpg', 'Развернутый текст первой части для четвертой новости.', 'Развернутый текст второй части для четвертой новости.');
INSERT INTO public.news (id, title, publication_date, intro_text, main_image_url, body_text_part1, body_text_part2) VALUES (5, 'Заголовок новости 5', '2021-11-16', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus.', 'http://localhost:5000/uploads/news5.jpg', 'Развернутый текст первой части для пятой новости.', 'Развернутый текст второй части для пятой новости.');
INSERT INTO public.news (id, title, publication_date, intro_text, main_image_url, body_text_part1, body_text_part2) VALUES (6, 'Заголовок новости 6', '2021-11-16', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus.', 'http://localhost:5000/uploads/news6.jpg', 'Развернутый текст первой части для шестой новости.', 'Развернутый текст второй части для шестой новости.');


--
-- TOC entry 4994 (class 0 OID 17221)
-- Dependencies: 224
-- Data for Name: reviews; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.reviews (id, name, role, text, rating, avatar_url) VALUES (2, 'Имя Фамилия', 'Студент курса «WEB-разработчик»', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut feugiat nisl at augue dapibus, id tristique lorem placerat. Curabitur pellentesque est bibendum urna facilisis varius. In hac habitasse platea dictumst. In ut dui sodales.', 4.87, 'avatar1.png');
INSERT INTO public.reviews (id, name, role, text, rating, avatar_url) VALUES (4, 'Имя Фамилия', 'Студент курса «WEB-разработчик»', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut feugiat nisl at augue dapibus, id tristique lorem placerat. Curabitur pellentesque est bibendum urna facilisis varius. In hac habitasse platea dictumst. In ut dui sodales.', 4.87, 'avatar1.png');
INSERT INTO public.reviews (id, name, role, text, rating, avatar_url) VALUES (6, 'Имя Фамилия', 'Студент курса «WEB-разработчик»', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut feugiat nisl at augue dapibus, id tristique lorem placerat. Curabitur pellentesque est bibendum urna facilisis varius. In hac habitasse platea dictumst. In ut dui sodales.', 4.87, 'avatar1.png');
INSERT INTO public.reviews (id, name, role, text, rating, avatar_url) VALUES (1, 'Имя Фамилия', 'Студент курса «WEB-разработчик»', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut feugiat nisl at augue dapibus, id tristique lorem placerat. Curabitur pellentesque est bibendum urna facilisis varius. In hac habitasse platea dictumst. In ut dui sodales.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut feugiat nisl at augue dapibus, id tristique lorem placerat. Curabitur pellentesque est bibendum urna facilisis varius. In hac habitasse platea dictumst. In ut dui sodales.', 4.30, 'avatar1.png');
INSERT INTO public.reviews (id, name, role, text, rating, avatar_url) VALUES (3, 'Имя Фамилия', 'Студент курса «WEB-разработчик»', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut feugiat nisl at augue dapibus, id tristique lorem placerat. Curabitur pellentesque est bibendum urna facilisis varius. In hac habitasse platea dictumst. In ut dui sodales.', 3.00, 'avatar1.png');
INSERT INTO public.reviews (id, name, role, text, rating, avatar_url) VALUES (5, 'Имя Фамилия', 'Студент курса «WEB-разработчик»', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut feugiat nisl at augue dapibus, id tristique lorem placerat. Curabitur pellentesque est bibendum urna facilisis varius. In hac habitasse platea dictumst. In ut dui sodales.', 2.00, 'avatar1.png');


--
-- TOC entry 4990 (class 0 OID 17199)
-- Dependencies: 220
-- Data for Name: tags; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.tags (id, age_group_key, title, is_highlighted) VALUES (1, 'kids', 'Робототехника', false);
INSERT INTO public.tags (id, age_group_key, title, is_highlighted) VALUES (2, 'kids', 'Создание игр', false);
INSERT INTO public.tags (id, age_group_key, title, is_highlighted) VALUES (3, 'kids', 'Шахматы', false);
INSERT INTO public.tags (id, age_group_key, title, is_highlighted) VALUES (4, 'teens', 'Web-разработка', false);
INSERT INTO public.tags (id, age_group_key, title, is_highlighted) VALUES (5, 'teens', 'Английский язык', true);
INSERT INTO public.tags (id, age_group_key, title, is_highlighted) VALUES (6, 'teens', 'Блогинг', false);
INSERT INTO public.tags (id, age_group_key, title, is_highlighted) VALUES (7, 'adults', '3D-моделирование и дизайн', false);
INSERT INTO public.tags (id, age_group_key, title, is_highlighted) VALUES (8, 'adults', 'Soft skills', false);
INSERT INTO public.tags (id, age_group_key, title, is_highlighted) VALUES (9, 'adults', 'Мультимедиа', false);


--
-- TOC entry 5003 (class 0 OID 17369)
-- Dependencies: 233
-- Data for Name: teachers; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.teachers (id, course_id, name, university, experience, photo_url) VALUES (1, 1, 'Иван Иванов', 'Выпускник Гарвардского Университета', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/teacher1.jpg');
INSERT INTO public.teachers (id, course_id, name, university, experience, photo_url) VALUES (2, 1, 'Алексей Петров', 'Выпускник Гарвардского Университета', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/teacher2.jpg');
INSERT INTO public.teachers (id, course_id, name, university, experience, photo_url) VALUES (3, 1, 'Мария Сидорова', 'Выпускница Гарвардского Университета', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/teacher3.jpg');
INSERT INTO public.teachers (id, course_id, name, university, experience, photo_url) VALUES (4, 1, 'Дмитрий Кузнецов', 'Выпускник Гарвардского Университета', 'Более 10 лет играет в шахматы и участвует в турнирах.', 'http://localhost:5000/uploads/teacher4.jpg');


--
-- TOC entry 5031 (class 0 OID 17540)
-- Dependencies: 261
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 5027 (class 0 OID 17506)
-- Dependencies: 257
-- Data for Name: vacancy_categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.vacancy_categories (id, name, slug) VALUES (1, 'Робототехника', 'robotics');
INSERT INTO public.vacancy_categories (id, name, slug) VALUES (2, 'Создание игр', 'game-dev');
INSERT INTO public.vacancy_categories (id, name, slug) VALUES (3, 'Web-разработка', 'web-dev');
INSERT INTO public.vacancy_categories (id, name, slug) VALUES (4, 'Мультимедиа', 'multimedia');
INSERT INTO public.vacancy_categories (id, name, slug) VALUES (5, 'Шахматы', 'chess');
INSERT INTO public.vacancy_categories (id, name, slug) VALUES (6, '3D-моделирование и дизайн', '3d-design');
INSERT INTO public.vacancy_categories (id, name, slug) VALUES (7, 'Английский язык', 'english');
INSERT INTO public.vacancy_categories (id, name, slug) VALUES (8, 'Блогинг', 'blogging');
INSERT INTO public.vacancy_categories (id, name, slug) VALUES (9, 'Soft skills', 'soft-skills');


--
-- TOC entry 5059 (class 0 OID 0)
-- Dependencies: 250
-- Name: academy_partners_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.academy_partners_id_seq', 4, true);


--
-- TOC entry 5060 (class 0 OID 0)
-- Dependencies: 246
-- Name: academy_team_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.academy_team_id_seq', 5, true);


--
-- TOC entry 5061 (class 0 OID 0)
-- Dependencies: 258
-- Name: academy_vacancies_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.academy_vacancies_id_seq', 5, true);


--
-- TOC entry 5062 (class 0 OID 0)
-- Dependencies: 248
-- Name: academy_values_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.academy_values_id_seq', 5, true);


--
-- TOC entry 5063 (class 0 OID 0)
-- Dependencies: 217
-- Name: age_groups_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.age_groups_id_seq', 3, true);


--
-- TOC entry 5064 (class 0 OID 0)
-- Dependencies: 254
-- Name: career_stories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.career_stories_id_seq', 3, true);


--
-- TOC entry 5065 (class 0 OID 0)
-- Dependencies: 252
-- Name: career_vacancies_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.career_vacancies_id_seq', 5, true);


--
-- TOC entry 5066 (class 0 OID 0)
-- Dependencies: 228
-- Name: course_gallery_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.course_gallery_id_seq', 3, true);


--
-- TOC entry 5067 (class 0 OID 0)
-- Dependencies: 225
-- Name: course_modules_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.course_modules_id_seq', 4, true);


--
-- TOC entry 5068 (class 0 OID 0)
-- Dependencies: 230
-- Name: courses_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.courses_id_seq', 6, true);


--
-- TOC entry 5069 (class 0 OID 0)
-- Dependencies: 238
-- Name: event_days_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.event_days_id_seq', 5, true);


--
-- TOC entry 5070 (class 0 OID 0)
-- Dependencies: 242
-- Name: event_gallery_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.event_gallery_id_seq', 9, true);


--
-- TOC entry 5071 (class 0 OID 0)
-- Dependencies: 240
-- Name: event_speakers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.event_speakers_id_seq', 6, true);


--
-- TOC entry 5072 (class 0 OID 0)
-- Dependencies: 236
-- Name: events_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.events_id_seq', 5, true);


--
-- TOC entry 5073 (class 0 OID 0)
-- Dependencies: 234
-- Name: faqs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.faqs_id_seq', 4, true);


--
-- TOC entry 5074 (class 0 OID 0)
-- Dependencies: 221
-- Name: features_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.features_id_seq', 4, true);


--
-- TOC entry 5075 (class 0 OID 0)
-- Dependencies: 244
-- Name: news_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.news_id_seq', 6, true);


--
-- TOC entry 5076 (class 0 OID 0)
-- Dependencies: 223
-- Name: reviews_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.reviews_id_seq', 6, true);


--
-- TOC entry 5077 (class 0 OID 0)
-- Dependencies: 219
-- Name: tags_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tags_id_seq', 9, true);


--
-- TOC entry 5078 (class 0 OID 0)
-- Dependencies: 232
-- Name: teachers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.teachers_id_seq', 4, true);


--
-- TOC entry 5079 (class 0 OID 0)
-- Dependencies: 260
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 1, true);


--
-- TOC entry 5080 (class 0 OID 0)
-- Dependencies: 256
-- Name: vacancy_categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.vacancy_categories_id_seq', 9, true);


--
-- TOC entry 4820 (class 2606 OID 17483)
-- Name: academy_partners academy_partners_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.academy_partners
    ADD CONSTRAINT academy_partners_pkey PRIMARY KEY (id);


--
-- TOC entry 4816 (class 2606 OID 17467)
-- Name: academy_team academy_team_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.academy_team
    ADD CONSTRAINT academy_team_pkey PRIMARY KEY (id);


--
-- TOC entry 4830 (class 2606 OID 17523)
-- Name: academy_vacancies academy_vacancies_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.academy_vacancies
    ADD CONSTRAINT academy_vacancies_pkey PRIMARY KEY (id);


--
-- TOC entry 4818 (class 2606 OID 17476)
-- Name: academy_values academy_values_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.academy_values
    ADD CONSTRAINT academy_values_pkey PRIMARY KEY (id);


--
-- TOC entry 4784 (class 2606 OID 17197)
-- Name: age_groups age_groups_key_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.age_groups
    ADD CONSTRAINT age_groups_key_name_key UNIQUE (key_name);


--
-- TOC entry 4786 (class 2606 OID 17195)
-- Name: age_groups age_groups_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.age_groups
    ADD CONSTRAINT age_groups_pkey PRIMARY KEY (id);


--
-- TOC entry 4824 (class 2606 OID 17504)
-- Name: career_stories career_stories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.career_stories
    ADD CONSTRAINT career_stories_pkey PRIMARY KEY (id);


--
-- TOC entry 4822 (class 2606 OID 17494)
-- Name: career_vacancies career_vacancies_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.career_vacancies
    ADD CONSTRAINT career_vacancies_pkey PRIMARY KEY (id);


--
-- TOC entry 4798 (class 2606 OID 17314)
-- Name: course_gallery course_gallery_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.course_gallery
    ADD CONSTRAINT course_gallery_pkey PRIMARY KEY (id);


--
-- TOC entry 4794 (class 2606 OID 17275)
-- Name: course_modules course_modules_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.course_modules
    ADD CONSTRAINT course_modules_pkey PRIMARY KEY (id);


--
-- TOC entry 4796 (class 2606 OID 17294)
-- Name: course_teachers course_teachers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.course_teachers
    ADD CONSTRAINT course_teachers_pkey PRIMARY KEY (course_id, teacher_id);


--
-- TOC entry 4800 (class 2606 OID 17347)
-- Name: courses courses_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.courses
    ADD CONSTRAINT courses_pkey PRIMARY KEY (id);


--
-- TOC entry 4808 (class 2606 OID 17417)
-- Name: event_days event_days_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_days
    ADD CONSTRAINT event_days_pkey PRIMARY KEY (id);


--
-- TOC entry 4812 (class 2606 OID 17443)
-- Name: event_gallery event_gallery_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_gallery
    ADD CONSTRAINT event_gallery_pkey PRIMARY KEY (id);


--
-- TOC entry 4810 (class 2606 OID 17431)
-- Name: event_speakers event_speakers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_speakers
    ADD CONSTRAINT event_speakers_pkey PRIMARY KEY (id);


--
-- TOC entry 4806 (class 2606 OID 17408)
-- Name: events events_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_pkey PRIMARY KEY (id);


--
-- TOC entry 4804 (class 2606 OID 17390)
-- Name: faqs faqs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faqs
    ADD CONSTRAINT faqs_pkey PRIMARY KEY (id);


--
-- TOC entry 4790 (class 2606 OID 17219)
-- Name: features features_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.features
    ADD CONSTRAINT features_pkey PRIMARY KEY (id);


--
-- TOC entry 4814 (class 2606 OID 17458)
-- Name: news news_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.news
    ADD CONSTRAINT news_pkey PRIMARY KEY (id);


--
-- TOC entry 4792 (class 2606 OID 17228)
-- Name: reviews reviews_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_pkey PRIMARY KEY (id);


--
-- TOC entry 4788 (class 2606 OID 17205)
-- Name: tags tags_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags
    ADD CONSTRAINT tags_pkey PRIMARY KEY (id);


--
-- TOC entry 4802 (class 2606 OID 17376)
-- Name: teachers teachers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.teachers
    ADD CONSTRAINT teachers_pkey PRIMARY KEY (id);


--
-- TOC entry 4832 (class 2606 OID 17550)
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- TOC entry 4834 (class 2606 OID 17548)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- TOC entry 4826 (class 2606 OID 17511)
-- Name: vacancy_categories vacancy_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vacancy_categories
    ADD CONSTRAINT vacancy_categories_pkey PRIMARY KEY (id);


--
-- TOC entry 4828 (class 2606 OID 17513)
-- Name: vacancy_categories vacancy_categories_slug_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vacancy_categories
    ADD CONSTRAINT vacancy_categories_slug_key UNIQUE (slug);


--
-- TOC entry 4841 (class 2606 OID 17524)
-- Name: academy_vacancies academy_vacancies_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.academy_vacancies
    ADD CONSTRAINT academy_vacancies_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.vacancy_categories(id) ON DELETE CASCADE;


--
-- TOC entry 4838 (class 2606 OID 17418)
-- Name: event_days event_days_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_days
    ADD CONSTRAINT event_days_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(id) ON DELETE CASCADE;


--
-- TOC entry 4840 (class 2606 OID 17444)
-- Name: event_gallery event_gallery_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_gallery
    ADD CONSTRAINT event_gallery_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(id) ON DELETE CASCADE;


--
-- TOC entry 4839 (class 2606 OID 17432)
-- Name: event_speakers event_speakers_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_speakers
    ADD CONSTRAINT event_speakers_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(id) ON DELETE CASCADE;


--
-- TOC entry 4837 (class 2606 OID 17391)
-- Name: faqs faqs_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.faqs
    ADD CONSTRAINT faqs_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON DELETE CASCADE;


--
-- TOC entry 4835 (class 2606 OID 17206)
-- Name: tags tags_age_group_key_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags
    ADD CONSTRAINT tags_age_group_key_fkey FOREIGN KEY (age_group_key) REFERENCES public.age_groups(key_name) ON DELETE CASCADE;


--
-- TOC entry 4836 (class 2606 OID 17377)
-- Name: teachers teachers_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.teachers
    ADD CONSTRAINT teachers_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON DELETE CASCADE;


-- Completed on 2026-06-23 10:11:53

--
-- PostgreSQL database dump complete
--


