require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { Pool } = require('pg')
const path = require('path')
const bcrypt = require('bcryptjs');
const app = express()
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
})

app.get('/api/content', async (req, res) => {
    try {
        const result = await pool.query('SELECT key_name, text_content FROM main_page_content')
        const contentMap = {}
        result.rows.forEach(row => {
            contentMap[row.key_name] = row.text_content
        })
        res.json(contentMap)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/api/navigation/tabs', async (req, res) => {
    try {
        const groups = await pool.query('SELECT * FROM age_groups ORDER BY id ASC')
        const tags = await pool.query('SELECT * FROM tags')
        
        const response = groups.rows.map(group => ({
            ...group,
            tags: tags.rows.filter(tag => tag.age_group_key === group.key_name)
        }))
        res.json(response)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/api/features', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM features ORDER BY id ASC')
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/api/stats', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM stats LIMIT 1')
        res.json(result.rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/api/reviews', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM reviews ORDER BY id DESC')
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.post('/api/applications', async (req, res) => {
    try {
        const { name, phone, email } = req.body
        const result = await pool.query(
            'INSERT INTO applications (name, phone, email) VALUES ($1, $2, $3) RETURNING *',
            [name, phone, email]
        )
        res.status(201).json(result.rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})
app.get('/api/courses', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM courses ORDER BY id ASC;');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Ошибка сервера при получении курсов');
  }
});
app.get('/api/courses/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const courseResult = await pool.query('SELECT * FROM courses WHERE id = $1', [id]);
        if (courseResult.rows.length === 0) {
            return res.status(404).json({ error: 'Курс не найден' });
        }
        
        const courseData = courseResult.rows[0];

        const teachersResult = await pool.query('SELECT * FROM teachers WHERE course_id = $1 ORDER BY id ASC', [id]);
        
        const faqsResult = await pool.query('SELECT * FROM faqs WHERE course_id = $1 ORDER BY id ASC', [id]);
        res.json({
            ...courseData,
            teachers: teachersResult.rows,
            faqs: faqsResult.rows
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Ошибка сервера при сборе полной информации о курсе');
    }
});
app.get('/api/events', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM events ORDER BY event_date DESC, id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Ошибка при получении списка мероприятий');
  }
});

app.get('/api/events/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const eventResult = await pool.query('SELECT * FROM events WHERE id = $1', [id]);
    
    if (eventResult.rows.length === 0) {
      return res.status(404).json({ error: 'Мероприятие не найдено' });
    }

    const daysResult = await pool.query('SELECT * FROM event_days WHERE event_id = $1 ORDER BY id ASC', [id]);
    const speakersResult = await pool.query('SELECT * FROM event_speakers WHERE event_id = $1 ORDER BY id ASC', [id]);
    const galleryResult = await pool.query('SELECT * FROM event_gallery WHERE event_id = $1 ORDER BY id ASC', [id]);

    res.json({
      ...eventResult.rows[0],
      days: daysResult.rows,
      speakers: speakersResult.rows,
      gallery: galleryResult.rows
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Ошибка сервера при сборке данных мероприятия');
  }
});
app.get('/api/news', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, title, publication_date, intro_text, main_image_url FROM news ORDER BY publication_date DESC, id ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера при получении новостей' });
    }
});

app.get('/api/news/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM news WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Новость не найдена' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера при получении детализации новости' });
    }
});
app.get('/api/about-info', async (req, res) => {
    try {
        const teamRes = await pool.query('SELECT * FROM academy_team ORDER BY id ASC');
        const valuesRes = await pool.query('SELECT * FROM academy_values ORDER BY id ASC');
        const partnersRes = await pool.query('SELECT * FROM academy_partners ORDER BY id ASC');
        const pageData = {
            founder: {
                name: 'Имя Фамилия',
                title: 'Основатель Академии будущего ХОД',
                quote: 'Все началось с любви к шахматам. Я хотел предвидеть ход противника, хотел просчитать его действия... Вскоре идея небольшой академии шахмат превратилась в план создания Академии Будущего, где дети смогут учиться тому, что им нравится.'
            },
            stats: {
                courses: 600,
                teachers: 82,
                graduates: 14795
            },
            team: teamRes.rows,
            values: valuesRes.rows,
            partners: partnersRes.rows
        };
        
        res.json(pageData);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка загрузки данных страницы о нас' });
    }
});
app.get('/api/career-info', async (req, res) => {
    try {
        const vacanciesRes = await pool.query('SELECT * FROM career_vacancies ORDER BY id ASC');
        const storiesRes = await pool.query('SELECT * FROM career_stories ORDER BY id ASC');
        const partnersRes = await pool.query('SELECT * FROM academy_partners ORDER BY id ASC'); // из таблицы 'О нас'
        
        res.json({
            stats: {
                vacancies_count: 600,
                employed_percent: 82,
                avg_salary: 98795
            },
            vacancies: vacanciesRes.rows,
            stories: storiesRes.rows,
            partners: partnersRes.rows
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сборки данных Центра Карьеры' });
    }
});

app.get('/api/vacancies-page', async (req, res) => {
    try {
        const categoriesResult = await pool.query('SELECT * FROM vacancy_categories ORDER BY id ASC');
        
        const vacanciesResult = await pool.query(`
            SELECT v.*, c.slug as category_slug, c.name as category_name 
            FROM academy_vacancies v
            JOIN vacancy_categories c ON v.category_id = c.id
            ORDER BY v.id DESC
        `);

        res.json({
            categories: categoriesResult.rows,
            vacancies: vacanciesResult.rows
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера при получении вакансий' });
    }
});
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Заполните все поля' });
        }

        const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userExists.rows.length > 0) {
            return res.status(400).json({ error: 'Пользователь с таким e-mail уже зарегистрирован' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await pool.query(
            'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
            [name, email, hashedPassword]
        );

        res.status(201).json(newUser.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера при регистрации' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Заполните все поля' });
        }

        const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            return res.status(400).json({ error: 'Неверный e-mail или пароль' });
        }

        const user = userResult.rows[0];

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Неверный e-mail или пароль' });
        }

        res.json({
            id: user.id,
            name: user.name,
            email: user.email
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера при авторизации' });
    }
});
const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))